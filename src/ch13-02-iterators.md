<span id="processing-a-series-of-items-with-iterators"></span>
## پردازش یه دنباله از آیتم‌ها با Iteratorها

الگوی iterator بهتون اجازه می‌ده یه کار رو به نوبت روی یه دنباله از آیتم‌ها انجام بدید. iterator مسئول منطق رفتن سراغ هر آیتم و تشخیص اینه که دنباله کی تموم شده. وقتی از iteratorها استفاده می‌کنید، لازم نیست خودتون دوباره اون منطق رو پیاده‌سازی کنید.

توی راست، iteratorها _تنبل_ هستن، یعنی تا وقتی متدهایی رو فراخوانی نکنید که iterator رو مصرف می‌کنن تا تمومش کنن، هیچ اثری ندارن. مثلاً کد لیست 13-10 با فراخوانی متد `iter` که روی `Vec<T>` تعریف شده، یه iterator روی آیتم‌های vector `v1` می‌سازه. این کد به‌تنهایی هیچ کار به‌دردبخوری نمی‌کنه.

<Listing number="13-10" file-name="src/main.rs" caption="Creating an iterator">

```rust
{{#rustdoc_include ../listings/ch13-functional-features/listing-13-10/src/main.rs:here}}
```

</Listing>

iterator توی متغیر `v1_iter` ذخیره می‌شه. وقتی یه iterator ساختیم، می‌تونیم به شکل‌های مختلفی ازش استفاده کنیم. توی لیست 3-5 با یه حلقهٔ `for` روی یه array چرخیدیم تا روی هر کدوم از آیتم‌هاش یه مقدار کد اجرا کنیم. پشت صحنه، این کار ضمنی یه iterator ساخت و بعد مصرفش کرد، ولی تا الان از توضیح اینکه دقیقاً چطور کار می‌کنه گذشتیم.

توی مثال لیست 13-11، ساختن iterator رو از استفاده ازش توی حلقهٔ `for` جدا می‌کنیم. وقتی حلقهٔ `for` با iterator توی `v1_iter` فراخوانی می‌شه، هر عنصر iterator توی یه تکرار حلقه استفاده می‌شه که هر مقدار رو چاپ می‌کنه.

<Listing number="13-11" file-name="src/main.rs" caption="Using an iterator in a `for` loop">

```rust
{{#rustdoc_include ../listings/ch13-functional-features/listing-13-11/src/main.rs:here}}
```

</Listing>

توی زبان‌هایی که کتابخونهٔ استانداردشون iterator نداره، احتمالاً همین قابلیت رو این‌طوری می‌نوشتید: یه متغیر رو از index 0 شروع می‌کردید، با اون متغیر توی vector index می‌زدید تا یه مقدار بگیرید، و مقدار متغیر رو توی یه حلقه زیاد می‌کردید تا به تعداد کل آیتم‌های vector برسه.

iteratorها همهٔ اون منطق رو براتون انجام می‌دن و کد تکراری‌ای رو که ممکنه توش اشتباه کنید کم می‌کنن. iteratorها بهتون انعطاف بیشتری می‌دن تا از همون منطق با خیلی از دنباله‌های مختلف استفاده کنید، نه فقط ساختمان داده‌هایی که می‌شه توشون index زد، مثل vectorها. بیاید ببینیم iteratorها چطور این کار رو می‌کنن.

<span id="the-iterator-trait-and-the-next-method"></span>
### trait `Iterator` و متد `next`

همهٔ iteratorها یه trait به اسم `Iterator` رو پیاده‌سازی می‌کنن که توی کتابخونهٔ استاندارد تعریف شده. تعریف این trait این شکلیه:

```rust
pub trait Iterator {
    type Item;

    fn next(&mut self) -> Option<Self::Item>;

    // methods with default implementations elided
}
```

دقت کنید که این تعریف از سینتکس جدیدی استفاده می‌کنه: `type Item` و `Self::Item` که یه associated type با این trait تعریف می‌کنن. دربارهٔ associated typeها توی فصل ۲۰ عمیق‌تر حرف می‌زنیم. فعلاً فقط لازمه بدونید این کد می‌گه برای پیاده‌سازی trait `Iterator` باید یه نوع `Item` هم تعریف کنید، و این نوع `Item` توی نوع برگشتی متد `next` استفاده می‌شه. به عبارت دیگه، نوع `Item` همون نوعیه که iterator برمی‌گردونه.

trait `Iterator` از پیاده‌سازی‌کننده‌ها فقط می‌خواد یه متد تعریف کنن: متد `next` که هر بار یه آیتم از iterator رو داخل یه `Some` برمی‌گردونه و وقتی چرخیدن تموم شد، `None` برمی‌گردونه.

می‌تونیم متد `next` رو مستقیم روی iteratorها فراخوانی کنیم؛ لیست 13-12 نشون می‌ده فراخوانی‌های پشت سر هم `next` روی iteratorای که از vector ساخته شده چه مقدارهایی برمی‌گردونن.

<Listing number="13-12" file-name="src/lib.rs" caption="Calling the `next` method on an iterator">

```rust,noplayground
{{#rustdoc_include ../listings/ch13-functional-features/listing-13-12/src/lib.rs:here}}
```

</Listing>

دقت کنید که لازم بود `v1_iter` رو mutable کنیم: فراخوانی متد `next` روی یه iterator، وضعیت داخلی‌ای رو که iterator باهاش حساب می‌کنه کجای دنباله‌ست تغییر می‌ده. به عبارت دیگه، این کد iterator رو _مصرف_ می‌کنه، یعنی تمومش می‌کنه. هر فراخوانی `next` یه آیتم از iterator رو می‌خوره. وقتی از حلقهٔ `for` استفاده کردیم لازم نبود `v1_iter` رو mutable کنیم، چون حلقه مالکیت `v1_iter` رو گرفت و پشت صحنه mutableش کرد.

این رو هم دقت کنید که مقدارهایی که از فراخوانی‌های `next` می‌گیریم، referenceهای immutable به مقدارهای توی vector هستن. متد `iter` یه iterator روی referenceهای immutable تولید می‌کنه. اگه بخوایم iteratorای بسازیم که مالکیت `v1` رو بگیره و مقدارهای تحت مالکیت برگردونه، می‌تونیم به‌جای `iter`، `into_iter` رو فراخوانی کنیم. به همین شکل، اگه بخوایم روی referenceهای mutable بچرخیم، می‌تونیم به‌جای `iter`، `iter_mut` رو فراخوانی کنیم.

<span id="methods-that-consume-the-iterator"></span>
### متدهایی که Iterator رو مصرف می‌کنن

trait `Iterator` چندتا متد مختلف با پیاده‌سازی پیش‌فرض داره که کتابخونهٔ استاندارد فراهمشون کرده؛ می‌تونید با نگاه کردن به مستندات API کتابخونهٔ استاندارد برای trait `Iterator` با این متدها آشنا بشید. بعضی از این متدها توی تعریفشون متد `next` رو فراخوانی می‌کنن، برای همینه که موقع پیاده‌سازی trait `Iterator` باید متد `next` رو پیاده‌سازی کنید.

به متدهایی که `next` رو فراخوانی می‌کنن می‌گن _adapterهای مصرف‌کننده_، چون فراخوانیشون iterator رو تموم می‌کنه. یه مثالش متد `sum` هست که مالکیت iterator رو می‌گیره و با فراخوانی پشت سر هم `next` روی آیتم‌ها می‌چرخه و این‌طوری iterator رو مصرف می‌کنه. همین‌طور که می‌چرخه، هر آیتم رو به یه مجموع در حال محاسبه اضافه می‌کنه و وقتی چرخیدن تموم شد مجموع رو برمی‌گردونه. لیست 13-13 یه تست داره که استفاده از متد `sum` رو نشون می‌ده.

<Listing number="13-13" file-name="src/lib.rs" caption="Calling the `sum` method to get the total of all items in the iterator">

```rust,noplayground
{{#rustdoc_include ../listings/ch13-functional-features/listing-13-13/src/lib.rs:here}}
```

</Listing>

بعد از فراخوانی `sum` اجازه نداریم از `v1_iter` استفاده کنیم، چون `sum` مالکیت iteratorای رو که روش فراخوانی می‌شه می‌گیره.

<span id="methods-that-produce-other-iterators"></span>
### متدهایی که Iteratorهای دیگه تولید می‌کنن

_iterator adapterها_ متدهایی هستن که روی trait `Iterator` تعریف شدن و iterator رو مصرف نمی‌کنن. به‌جاش با تغییر دادن یه جنبه از iterator اصلی، iteratorهای متفاوتی تولید می‌کنن.

لیست 13-14 یه مثال از فراخوانی متد iterator adapter `map` رو نشون می‌ده که یه closure می‌گیره تا موقع چرخیدن روی آیتم‌ها، روی هر آیتم فراخوانیش کنه. متد `map` یه iterator جدید برمی‌گردونه که آیتم‌های تغییرکرده رو تولید می‌کنه. closure اینجا یه iterator جدید می‌سازه که توش هر آیتم vector یکی زیاد می‌شه.

<Listing number="13-14" file-name="src/main.rs" caption="Calling the iterator adapter `map` to create a new iterator">

```rust,not_desired_behavior
{{#rustdoc_include ../listings/ch13-functional-features/listing-13-14/src/main.rs:here}}
```

</Listing>

ولی این کد یه هشدار تولید می‌کنه:

```console
{{#include ../listings/ch13-functional-features/listing-13-14/output.txt}}
```

کد لیست 13-14 هیچ کاری نمی‌کنه؛ closureای که نوشتیم هیچ‌وقت فراخوانی نمی‌شه. هشدار دلیلش رو یادمون میاره: iterator adapterها تنبلن و اینجا لازمه iterator رو مصرف کنیم.

برای درست کردن این هشدار و مصرف iterator، از متد `collect` استفاده می‌کنیم که توی لیست 12-1 با `env::args` استفاده‌ش کردیم. این متد iterator رو مصرف می‌کنه و مقدارهای حاصل رو توی یه نوع دادهٔ کالکشن جمع می‌کنه.

توی لیست 13-15، نتیجهٔ چرخیدن روی iteratorای رو که از فراخوانی `map` برمی‌گرده توی یه vector جمع می‌کنیم. این vector آخرش همهٔ آیتم‌های vector اصلی رو داره که هر کدوم یکی زیاد شدن.

<Listing number="13-15" file-name="src/main.rs" caption="Calling the `map` method to create a new iterator, and then calling the `collect` method to consume the new iterator and create a vector">

```rust
{{#rustdoc_include ../listings/ch13-functional-features/listing-13-15/src/main.rs:here}}
```

</Listing>

چون `map` یه closure می‌گیره، می‌تونیم هر عملیاتی رو که می‌خوایم روی هر آیتم انجام بشه مشخص کنیم. این یه مثال عالیه از اینکه closureها چطور بهتون اجازه می‌دن یه رفتار رو سفارشی کنید و در عین حال از رفتار چرخیدنی که trait `Iterator` فراهم می‌کنه دوباره استفاده کنید.

می‌تونید چندتا فراخوانی iterator adapter رو زنجیره کنید تا کارهای پیچیده رو به شکلی خوانا انجام بدید. ولی چون همهٔ iteratorها تنبلن، باید یکی از متدهای adapter مصرف‌کننده رو فراخوانی کنید تا از فراخوانی‌های iterator adapterها نتیجه بگیرید.

<!-- Old headings. Do not remove or links may break. -->

<a id="using-closures-that-capture-their-environment"></a>

<span id="closures-that-capture-their-environment"></span>
### Closureهایی که محیطشون رو می‌گیرن

خیلی از iterator adapterها closure به‌عنوان آرگومان می‌گیرن و معمولاً closureهایی که به‌عنوان آرگومان به iterator adapterها می‌دیم closureهایی هستن که محیطشون رو می‌گیرن.

برای این مثال از متد `filter` استفاده می‌کنیم که یه closure می‌گیره. closure یه آیتم از iterator می‌گیره و یه `bool` برمی‌گردونه. اگه closure مقدار `true` برگردونه، اون مقدار توی iteratorای که `filter` تولید می‌کنه میاد. اگه closure مقدار `false` برگردونه، اون مقدار نمیاد.

توی لیست 13-16 از `filter` با closureای استفاده می‌کنیم که متغیر `shoe_size` رو از محیطش می‌گیره تا روی یه کالکشن از نمونه‌های struct `Shoe` بچرخه. فقط کفش‌هایی رو برمی‌گردونه که سایز مشخص‌شده رو دارن.

<Listing number="13-16" file-name="src/lib.rs" caption="Using the `filter` method with a closure that captures `shoe_size`">

```rust,noplayground
{{#rustdoc_include ../listings/ch13-functional-features/listing-13-16/src/lib.rs}}
```

</Listing>

تابع `shoes_in_size` مالکیت یه vector از کفش‌ها و یه سایز کفش رو به‌عنوان پارامتر می‌گیره. یه vector برمی‌گردونه که فقط کفش‌های سایز مشخص‌شده رو داره.

توی بدنهٔ `shoes_in_size`، `into_iter` رو فراخوانی می‌کنیم تا iteratorای بسازیم که مالکیت vector رو می‌گیره. بعد `filter` رو فراخوانی می‌کنیم تا اون iterator رو به یه iterator جدید تبدیل کنیم که فقط عنصرهایی رو داره که closure براشون `true` برمی‌گردونه.

closure پارامتر `shoe_size` رو از محیط می‌گیره و مقدارش رو با سایز هر کفش مقایسه می‌کنه و فقط کفش‌های سایز مشخص‌شده رو نگه می‌داره. در آخر، فراخوانی `collect` مقدارهایی رو که iterator تغییرکرده برمی‌گردونه توی یه vector جمع می‌کنه که تابع برش می‌گردونه.

تست نشون می‌ده که وقتی `shoes_in_size` رو فراخوانی می‌کنیم، فقط کفش‌هایی رو می‌گیریم که سایزشون همون مقداریه که مشخص کردیم.
