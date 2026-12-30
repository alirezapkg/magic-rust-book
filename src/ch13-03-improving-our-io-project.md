<span id="improving-our-io-project"></span>
## بهتر کردن پروژهٔ I/O

با این دانش جدید دربارهٔ iteratorها، می‌تونیم پروژهٔ I/O فصل ۱۲ رو بهتر کنیم و با استفاده از iteratorها بعضی جاهای کد رو واضح‌تر و خلاصه‌تر کنیم. بیاید ببینیم iteratorها چطور می‌تونن پیاده‌سازی تابع `Config::build` و تابع `search` رو بهتر کنن.

<span id="removing-a-clone-using-an-iterator"></span>
### حذف یه `clone` با استفاده از Iterator

توی لیست 12-6 کدی اضافه کردیم که یه slice از مقدارهای `String` رو می‌گرفت و با index زدن توی slice و clone کردن مقدارها یه نمونه از struct `Config` می‌ساخت تا struct `Config` مالک اون مقدارها باشه. توی لیست 13-17، پیاده‌سازی تابع `Config::build` رو همون‌طور که توی لیست 12-23 بود تکرار کردیم.

<Listing number="13-17" file-name="src/main.rs" caption="Reproduction of the `Config::build` function from Listing 12-23">

```rust,ignore
{{#rustdoc_include ../listings/ch13-functional-features/listing-12-23-reproduced/src/main.rs:ch13}}
```

</Listing>

اون موقع گفتیم نگران فراخوانی‌های غیربهینهٔ `clone` نباشید چون بعداً حذفشون می‌کنیم. خب، اون موقع الانه!

اینجا به `clone` نیاز داشتیم چون توی پارامتر `args` یه slice با عنصرهای `String` داریم، ولی تابع `build` مالک `args` نیست. برای برگردوندن مالکیت یه نمونهٔ `Config`، مجبور بودیم مقدارهای fieldهای `query` و `file_path` از `Config` رو clone کنیم تا نمونهٔ `Config` بتونه مالک مقدارهای خودش باشه.

با دانش جدیدمون دربارهٔ iteratorها، می‌تونیم تابع `build` رو طوری تغییر بدیم که به‌جای قرض گرفتن یه slice، مالکیت یه iterator رو به‌عنوان آرگومانش بگیره. به‌جای کدی که طول slice رو بررسی می‌کنه و توی جاهای مشخص index می‌زنه، از قابلیت‌های iterator استفاده می‌کنیم. این روشن می‌کنه که تابع `Config::build` داره چی کار می‌کنه، چون iterator به مقدارها دسترسی پیدا می‌کنه.

وقتی `Config::build` مالکیت iterator رو بگیره و دیگه از عملیات index زدنی که قرض می‌گیرن استفاده نکنه، می‌تونیم به‌جای فراخوانی `clone` و یه تخصیص حافظهٔ جدید، مقدارهای `String` رو از iterator به داخل `Config` move کنیم.

<span id="using-the-returned-iterator-directly"></span>
#### استفادهٔ مستقیم از Iterator برگشتی

فایل _src/main.rs_ پروژهٔ I/Oتون رو باز کنید که باید این شکلی باشه:

<span class="filename">Filename: src/main.rs</span>

```rust,ignore
{{#rustdoc_include ../listings/ch13-functional-features/listing-12-24-reproduced/src/main.rs:ch13}}
```

اول شروع تابع `main` رو که توی لیست 12-24 داشتیم به کد لیست 13-18 تغییر می‌دیم که این بار از یه iterator استفاده می‌کنه. این کد تا وقتی `Config::build` رو هم به‌روزرسانی نکنیم کامپایل نمی‌شه.

<Listing number="13-18" file-name="src/main.rs" caption="Passing the return value of `env::args` to `Config::build`">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch13-functional-features/listing-13-18/src/main.rs:here}}
```

</Listing>

تابع `env::args` یه iterator برمی‌گردونه! به‌جای اینکه مقدارهای iterator رو توی یه vector جمع کنیم و بعد یه slice به `Config::build` بدیم، حالا مالکیت iteratorای رو که `env::args` برمی‌گردونه مستقیم به `Config::build` می‌دیم.

بعد باید تعریف `Config::build` رو به‌روزرسانی کنیم. بیاید امضای `Config::build` رو مثل لیست 13-19 تغییر بدیم. این هنوز کامپایل نمی‌شه، چون باید بدنهٔ تابع رو هم به‌روزرسانی کنیم.

<Listing number="13-19" file-name="src/main.rs" caption="Updating the signature of `Config::build` to expect an iterator">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch13-functional-features/listing-13-19/src/main.rs:here}}
```

</Listing>

مستندات کتابخونهٔ استاندارد برای تابع `env::args` نشون می‌ده که نوع iteratorای که برمی‌گردونه `std::env::Args` هست و اون نوع trait `Iterator` رو پیاده‌سازی می‌کنه و مقدارهای `String` برمی‌گردونه.

امضای تابع `Config::build` رو به‌روزرسانی کردیم تا پارامتر `args` به‌جای `&[String]` یه نوع generic با trait boundهای `impl Iterator<Item = String>` داشته باشه. این استفاده از سینتکس `impl Trait` که توی بخش [«استفاده از Traitها به‌عنوان پارامتر»][impl-trait]<!-- ignore --> فصل ۱۰ ازش حرف زدیم، یعنی `args` می‌تونه هر نوعی باشه که trait `Iterator` رو پیاده‌سازی می‌کنه و آیتم‌های `String` برمی‌گردونه.

چون مالکیت `args` رو می‌گیریم و با چرخیدن روش تغییرش می‌دیم، می‌تونیم کلیدواژهٔ `mut` رو به مشخصات پارامتر `args` اضافه کنیم تا mutable بشه.

<!-- Old headings. Do not remove or links may break. -->

<a id="using-iterator-trait-methods-instead-of-indexing"></a>

<span id="using-iterator-trait-methods"></span>
#### استفاده از متدهای trait `Iterator`

بعد بدنهٔ `Config::build` رو درست می‌کنیم. چون `args` trait `Iterator` رو پیاده‌سازی می‌کنه، می‌دونیم که می‌تونیم متد `next` رو روش فراخوانی کنیم! لیست 13-20 کد لیست 12-23 رو طوری به‌روزرسانی می‌کنه که از متد `next` استفاده کنه.

<Listing number="13-20" file-name="src/main.rs" caption="Changing the body of `Config::build` to use iterator methods">

```rust,ignore,noplayground
{{#rustdoc_include ../listings/ch13-functional-features/listing-13-20/src/main.rs:here}}
```

</Listing>

یادتون باشه که اولین مقدار توی مقدار برگشتی `env::args` اسم برنامه‌ست. می‌خوایم اون رو نادیده بگیریم و به مقدار بعدی برسیم، پس اول `next` رو فراخوانی می‌کنیم و با مقدار برگشتیش هیچ کاری نمی‌کنیم. بعد `next` رو فراخوانی می‌کنیم تا مقداری رو که می‌خوایم توی field `query` از `Config` بذاریم بگیریم. اگه `next` یه `Some` برگردونه، با یه `match` مقدار رو درمیاریم. اگه `None` برگردونه، یعنی آرگومان کافی داده نشده و با یه مقدار `Err` زودتر برمی‌گردیم. همین کار رو برای مقدار `file_path` هم می‌کنیم.

<!-- Old headings. Do not remove or links may break. -->

<a id="making-code-clearer-with-iterator-adapters"></a>

<span id="clarifying-code-with-iterator-adapters"></span>
### واضح‌تر کردن کد با Iterator Adapterها

توی تابع `search` پروژهٔ I/Oمون هم می‌تونیم از iteratorها استفاده کنیم. این تابع توی لیست 13-21 همون‌طور که توی لیست 12-19 بود تکرار شده.

<Listing number="13-21" file-name="src/lib.rs" caption="The implementation of the `search` function from Listing 12-19">

```rust,ignore
{{#rustdoc_include ../listings/ch12-an-io-project/listing-12-19/src/lib.rs:ch13}}
```

</Listing>

می‌تونیم این کد رو با متدهای iterator adapter خلاصه‌تر بنویسیم. این کار بهمون اجازه می‌ده یه vector میانی و mutable به اسم `results` هم نداشته باشیم. سبک برنامه‌نویسی تابعی ترجیح می‌ده مقدار وضعیت mutable رو به حداقل برسونه تا کد واضح‌تر بشه. حذف وضعیت mutable ممکنه یه بهبود توی آینده رو هم ممکن کنه تا جستجو موازی انجام بشه، چون دیگه لازم نیست دسترسی همزمان به vector `results` رو مدیریت کنیم. لیست 13-22 این تغییر رو نشون می‌ده.

<Listing number="13-22" file-name="src/lib.rs" caption="Using iterator adapter methods in the implementation of the `search` function">

```rust,ignore
{{#rustdoc_include ../listings/ch13-functional-features/listing-13-22/src/lib.rs:here}}
```

</Listing>

یادتون بیاد که هدف تابع `search` اینه که همهٔ خط‌های `contents` رو که `query` رو دارن برگردونه. شبیه مثال `filter` توی لیست 13-16، این کد از adapter `filter` استفاده می‌کنه تا فقط خط‌هایی رو نگه داره که `line.contains(query)` براشون `true` برمی‌گردونه. بعد خط‌های جور رو با `collect` توی یه vector دیگه جمع می‌کنیم. خیلی ساده‌تره! اگه دوست دارید، همین تغییر رو توی تابع `search_case_insensitive` هم بدید تا از متدهای iterator استفاده کنه.

برای یه بهبود دیگه، با حذف فراخوانی `collect` و عوض کردن نوع برگشتی به `impl Iterator<Item = &'a str>`، از تابع `search` یه iterator برگردونید تا خود تابع یه iterator adapter بشه. دقت کنید که باید تست‌ها رو هم به‌روزرسانی کنید! قبل و بعد از این تغییر با ابزار `minigrep`تون توی یه فایل بزرگ جستجو کنید تا فرق رفتارش رو ببینید. قبل از این تغییر، برنامه تا وقتی همهٔ نتیجه‌ها رو جمع نکرده هیچ نتیجه‌ای چاپ نمی‌کنه، ولی بعد از تغییر، نتیجه‌ها همین که هر خط جور پیدا بشه چاپ می‌شن، چون حلقهٔ `for` توی تابع `run` می‌تونه از تنبل بودن iterator استفاده کنه.

<!-- Old headings. Do not remove or links may break. -->

<a id="choosing-between-loops-or-iterators"></a>

<span id="choosing-between-loops-and-iterators"></span>
### انتخاب بین حلقه‌ها و Iteratorها

سؤال منطقی بعدی اینه که توی کد خودتون کدوم سبک رو انتخاب کنید و چرا: پیاده‌سازی اصلی لیست 13-21 یا نسخهٔ لیست 13-22 که از iteratorها استفاده می‌کنه (با فرض اینکه به‌جای برگردوندن iterator، همهٔ نتیجه‌ها رو قبل از برگردوندن جمع می‌کنیم). بیشتر برنامه‌نویس‌های راست سبک iterator رو ترجیح می‌دن. اولش یه کم سخت‌تره که دستتون بیاد، ولی وقتی حس iterator adapterهای مختلف و کاری که می‌کنن دستتون اومد، فهمیدن iteratorها می‌تونه راحت‌تر باشه. کد به‌جای ور رفتن با تیکه‌های مختلف حلقه و ساختن vectorهای جدید، روی هدف سطح بالای حلقه تمرکز می‌کنه. این کار یه مقدار از کد معمول رو کنار می‌ذاره تا مفهوم‌هایی که مخصوص این کد هستن، مثل شرط فیلتری که هر عنصر iterator باید ازش رد بشه، راحت‌تر دیده بشن.

ولی آیا این دو تا پیاده‌سازی واقعاً معادلن؟ شاید حس کنید حلقهٔ سطح پایین‌تر سریع‌تره. بیاید دربارهٔ کارایی حرف بزنیم.

[impl-trait]: ch10-02-traits.html#traits-as-parameters
