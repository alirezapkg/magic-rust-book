<!-- Old headings. Do not remove or links may break. -->

<a id="using-trait-objects-that-allow-for-values-of-different-types"></a>

<span id="using-trait-objects-to-abstract-over-shared-behavior"></span>
## استفاده از Trait Objectها برای انتزاع رفتار مشترک

توی فصل ۸ گفتیم که یکی از محدودیت‌های vectorها اینه که فقط می‌تونن عنصرهایی
از یه نوع رو ذخیره کنن. توی لیست 8-9 یه راه برای دور زدنش پیدا کردیم و یه
enum به اسم `SpreadsheetCell` تعریف کردیم که variantهایی برای نگه‌داشتن عدد
صحیح، عدد اعشاری و متن داشت. یعنی می‌تونستیم توی هر خونه نوع متفاوتی از داده
رو ذخیره کنیم و بازم یه vector داشته باشیم که یه ردیف از خونه‌ها رو نشون
بده. وقتی آیتم‌هایی که می‌خوایم به‌جای هم به کار ببریم یه مجموعهٔ ثابت از
نوع‌ها باشن که موقع کامپایل کدمون می‌شناسیمشون، این راه‌حل کاملاً خوبیه.

ولی گاهی می‌خوایم کاربر کتابخونه‌مون بتونه مجموعهٔ نوع‌هایی که توی یه موقعیت
خاص معتبرن رو گسترش بده. برای اینکه نشون بدیم چطور می‌شه این کار رو کرد، یه
نمونه ابزار رابط کاربری گرافیکی (GUI) می‌سازیم که روی یه لیست از آیتم‌ها
می‌چرخه و متد `draw` رو روی هر کدوم فراخوانی می‌کنه تا روی صفحه بکشدش—یه
تکنیک رایج برای ابزارهای GUI. یه library crate به اسم `gui` می‌سازیم که
ساختار یه کتابخونهٔ GUI رو توی خودش داره. این crate ممکنه چندتا نوع آماده
برای استفادهٔ بقیه داشته باشه، مثل `Button` یا `TextField`. علاوه بر این،
کاربرهای `gui` می‌خوان نوع‌های خودشون رو هم بسازن که بشه کشیدشون: مثلاً یه
برنامه‌نویس ممکنه یه `Image` اضافه کنه و یکی دیگه یه `SelectBox`.

موقع نوشتن کتابخونه نمی‌تونیم همهٔ نوع‌هایی که بقیهٔ برنامه‌نویس‌ها ممکنه
بخوان بسازن رو بدونیم و تعریف کنیم. ولی می‌دونیم که `gui` باید حساب کلی
مقدار از نوع‌های مختلف رو نگه داره و متد `draw` رو روی هر کدوم از این
مقدارها با نوع‌های متفاوت فراخوانی کنه. لازم نیست دقیقاً بدونه وقتی متد
`draw` رو فراخوانی می‌کنیم چی می‌شه، فقط باید بدونه که اون مقدار این متد رو
داره تا بتونیم فراخوانیش کنیم.

توی زبانی که وراثت داره، برای این کار شاید یه کلاس به اسم `Component` تعریف
کنیم که یه متد به اسم `draw` داره. کلاس‌های دیگه، مثل `Button`، `Image` و
`SelectBox`، از `Component` ارث می‌برن و این‌طوری متد `draw` رو هم به ارث
می‌برن. هر کدوم می‌تونن متد `draw` رو override کنن تا رفتار خاص خودشون رو
تعریف کنن، ولی فریم‌ورک می‌تونه با همهٔ این نوع‌ها طوری برخورد کنه که انگار
نمونه‌های `Component` هستن و `draw` رو روشون فراخوانی کنه. ولی چون راست
وراثت نداره، یه راه دیگه لازم داریم تا کتابخونهٔ `gui` رو طوری بچینیم که
کاربرها بتونن نوع‌های جدیدی بسازن که با کتابخونه سازگار باشن.

<span id="defining-a-trait-for-common-behavior"></span>
### تعریف یه Trait برای رفتار مشترک

برای پیاده‌سازی رفتاری که می‌خوایم `gui` داشته باشه، یه trait به اسم `Draw`
تعریف می‌کنیم که یه متد به اسم `draw` داره. بعد می‌تونیم یه vector تعریف
کنیم که trait object می‌گیره. یه _trait object_ هم به یه نمونه از نوعی اشاره
می‌کنه که trait مورد نظرمون رو پیاده‌سازی کرده و هم به یه جدول که موقع اجرا
برای پیدا کردن متدهای trait روی اون نوع استفاده می‌شه. برای ساختن یه trait
object، اول یه جور اشاره‌گر مشخص می‌کنیم، مثل یه reference یا یه اشاره‌گر
هوشمند `Box<T>`، بعد کلیدواژهٔ `dyn` و بعد trait مربوطه. (دربارهٔ اینکه چرا
trait objectها باید از یه اشاره‌گر استفاده کنن، توی بخش [«نوع‌های با اندازهٔ
پویا و trait `Sized`»][dynamically-sized]<!-- ignore --> فصل ۲۰ حرف
می‌زنیم.) می‌تونیم trait objectها رو به‌جای یه نوع generic یا مشخص به کار
ببریم. هر جا از یه trait object استفاده کنیم، سیستم نوع راست موقع کامپایل
مطمئن می‌شه که هر مقداری که اونجا استفاده بشه، trait مربوط به اون trait
object رو پیاده‌سازی کرده. در نتیجه لازم نیست موقع کامپایل همهٔ نوع‌های ممکن
رو بدونیم.

گفتیم که توی راست، به structها و enumها «شیء» نمی‌گیم تا با اشیای زبان‌های
دیگه قاطی نشن. توی یه struct یا enum، دادهٔ توی fieldهای struct و رفتار توی
بلوک‌های `impl` از هم جدان، در حالی که توی زبان‌های دیگه، به داده و رفتاری
که توی یه مفهوم ترکیب شدن معمولاً می‌گن شیء. trait objectها با اشیای
زبان‌های دیگه این فرق رو دارن که نمی‌تونیم به یه trait object داده اضافه
کنیم. trait objectها به اندازهٔ اشیای زبان‌های دیگه کاربرد عمومی ندارن: هدف
مشخصشون اینه که انتزاع روی رفتار مشترک رو ممکن کنن.

لیست 18-3 نشون می‌ده چطور یه trait به اسم `Draw` با یه متد به اسم `draw`
تعریف کنیم.

<Listing number="18-3" file-name="src/lib.rs" caption="Definition of the `Draw` trait">

```rust,noplayground
{{#rustdoc_include ../listings/ch18-oop/listing-18-03/src/lib.rs}}
```

</Listing>

این سینتکس باید از بحث تعریف traitها توی فصل ۱۰ براتون آشنا باشه. حالا
می‌رسیم به یه سینتکس جدید: لیست 18-4 یه struct به اسم `Screen` تعریف می‌کنه
که یه vector به اسم `components` داره. این vector از نوع `Box<dyn Draw>` هست
که یه trait objectه؛ جانشین هر نوعی توی یه `Box` که trait `Draw` رو
پیاده‌سازی کرده باشه.

<Listing number="18-4" file-name="src/lib.rs" caption="Definition of the `Screen` struct with a `components` field holding a vector of trait objects that implement the `Draw` trait">

```rust,noplayground
{{#rustdoc_include ../listings/ch18-oop/listing-18-04/src/lib.rs:here}}
```

</Listing>

روی struct `Screen` یه متد به اسم `run` تعریف می‌کنیم که متد `draw` رو روی
هر کدوم از `components`هاش فراخوانی می‌کنه، همون‌طور که توی لیست 18-5
می‌بینید.

<Listing number="18-5" file-name="src/lib.rs" caption="A `run` method on `Screen` that calls the `draw` method on each component">

```rust,noplayground
{{#rustdoc_include ../listings/ch18-oop/listing-18-05/src/lib.rs:here}}
```

</Listing>

این با تعریف یه struct که از یه پارامتر نوع generic با trait boundها استفاده
می‌کنه فرق داره. یه پارامتر نوع generic در هر لحظه فقط می‌تونه با یه نوع
مشخص جایگزین بشه، ولی trait objectها اجازه می‌دن موقع اجرا چندتا نوع مشخص
جای trait object بشینن. مثلاً می‌تونستیم struct `Screen` رو با یه نوع
generic و یه trait bound تعریف کنیم، مثل لیست 18-6.

<Listing number="18-6" file-name="src/lib.rs" caption="An alternate implementation of the `Screen` struct and its `run` method using generics and trait bounds">

```rust,noplayground
{{#rustdoc_include ../listings/ch18-oop/listing-18-06/src/lib.rs:here}}
```

</Listing>

این ما رو محدود می‌کنه به یه نمونهٔ `Screen` که لیست کامپوننت‌هاش یا همه از
نوع `Button` هستن یا همه از نوع `TextField`. اگه قراره همیشه فقط کالکشن‌های
یکدست داشته باشید، استفاده از genericها و trait boundها بهتره، چون موقع
کامپایل تعریف‌ها monomorphize می‌شن تا از نوع‌های مشخص استفاده کنن.

از طرف دیگه، با روش trait objectها، یه نمونهٔ `Screen` می‌تونه یه `Vec<T>`
داشته باشه که هم `Box<Button>` توشه و هم `Box<TextField>`. بیاید ببینیم این
چطور کار می‌کنه و بعد دربارهٔ تأثیرش روی کارایی موقع اجرا حرف می‌زنیم.

<span id="implementing-the-trait"></span>
### پیاده‌سازی Trait

حالا چندتا نوع اضافه می‌کنیم که trait `Draw` رو پیاده‌سازی می‌کنن. نوع
`Button` رو خودمون می‌نویسیم. بازم می‌گیم، پیاده‌سازی واقعی یه کتابخونهٔ GUI
خارج از محدودهٔ این کتابه، پس متد `draw` پیاده‌سازی به‌دردبخوری توی بدنه‌ش
نداره. برای اینکه تصور کنیم پیاده‌سازیش چه شکلی می‌تونه باشه، یه struct
`Button` ممکنه fieldهای `width`، `height` و `label` رو داشته باشه، همون‌طور
که توی لیست 18-7 می‌بینید.

<Listing number="18-7" file-name="src/lib.rs" caption="A `Button` struct that implements the `Draw` trait">

```rust,noplayground
{{#rustdoc_include ../listings/ch18-oop/listing-18-07/src/lib.rs:here}}
```

</Listing>

fieldهای `width`، `height` و `label` روی `Button` با fieldهای بقیهٔ
کامپوننت‌ها فرق دارن؛ مثلاً یه نوع `TextField` ممکنه همین fieldها رو
به‌اضافهٔ یه field `placeholder` داشته باشه. هر کدوم از نوع‌هایی که می‌خوایم
روی صفحه بکشیم trait `Draw` رو پیاده‌سازی می‌کنن، ولی توی متد `draw` کد
متفاوتی دارن که مشخص می‌کنه اون نوع خاص چطور کشیده بشه، همون‌طور که `Button`
اینجا داره (البته همون‌طور که گفتیم، بدون کد واقعی GUI). مثلاً نوع `Button`
ممکنه یه بلوک `impl` دیگه هم داشته باشه که متدهای مربوط به اتفاق‌های بعد از
کلیک کاربر روی دکمه توشه. این جور متدها برای نوع‌هایی مثل `TextField` معنی
ندارن.

اگه کسی که از کتابخونهٔ ما استفاده می‌کنه تصمیم بگیره یه struct `SelectBox`
با fieldهای `width`، `height` و `options` پیاده‌سازی کنه، trait `Draw` رو
روی نوع `SelectBox` هم پیاده‌سازی می‌کنه، همون‌طور که توی لیست 18-8
می‌بینید.

<Listing number="18-8" file-name="src/main.rs" caption="Another crate using `gui` and implementing the `Draw` trait on a `SelectBox` struct">

```rust,ignore
{{#rustdoc_include ../listings/ch18-oop/listing-18-08/src/main.rs:here}}
```

</Listing>

حالا کاربر کتابخونه‌مون می‌تونه تابع `main` خودش رو بنویسه و یه نمونه از
`Screen` بسازه. می‌تونه به این نمونهٔ `Screen` یه `SelectBox` و یه `Button`
اضافه کنه، با گذاشتن هر کدوم توی یه `Box<T>` تا به trait object تبدیل بشن.
بعد می‌تونه متد `run` رو روی نمونهٔ `Screen` فراخوانی کنه که `draw` رو روی
هر کدوم از کامپوننت‌ها فراخوانی می‌کنه. لیست 18-9 این پیاده‌سازی رو نشون
می‌ده.

<Listing number="18-9" file-name="src/main.rs" caption="Using trait objects to store values of different types that implement the same trait">

```rust,ignore
{{#rustdoc_include ../listings/ch18-oop/listing-18-09/src/main.rs:here}}
```

</Listing>

وقتی کتابخونه رو نوشتیم، نمی‌دونستیم ممکنه یکی نوع `SelectBox` رو اضافه کنه،
ولی پیاده‌سازی `Screen` ما تونست با این نوع جدید کار کنه و بکشدش، چون
`SelectBox`، trait `Draw` رو پیاده‌سازی می‌کنه، یعنی متد `draw` رو
پیاده‌سازی می‌کنه.

این مفهوم—اینکه فقط برامون مهم باشه یه مقدار به چه پیام‌هایی جواب می‌ده، نه
اینکه نوع مشخصش چیه—شبیه مفهوم _duck typing_ توی زبان‌های با نوع‌دهی پویاست:
اگه مثل اردک راه می‌ره و مثل اردک کواک‌کواک می‌کنه، پس باید اردک باشه! توی
پیاده‌سازی `run` روی `Screen` توی لیست 18-5، `run` لازم نداره نوع مشخص هر
کامپوننت رو بدونه. بررسی نمی‌کنه که یه کامپوننت نمونه‌ای از `Button` هست یا
`SelectBox`، فقط متد `draw` رو روش فراخوانی می‌کنه. با مشخص کردن
`Box<dyn Draw>` به‌عنوان نوع مقدارهای توی vector `components`، `Screen` رو
طوری تعریف کردیم که مقدارهایی لازم داشته باشه که بتونیم متد `draw` رو روشون
فراخوانی کنیم.

مزیت استفاده از trait objectها و سیستم نوع راست برای نوشتن کدی شبیه کدهای
duck typing اینه که هیچ‌وقت لازم نیست موقع اجرا بررسی کنیم یه مقدار متد خاصی
رو پیاده‌سازی کرده یا نه، و لازم نیست نگران باشیم که اگه یه مقدار متدی رو
پیاده‌سازی نکرده باشه ولی ما فراخوانیش کنیم، خطا بگیریم. اگه مقدارها
traitهایی که trait objectها لازم دارن رو پیاده‌سازی نکرده باشن، راست کدمون
رو کامپایل نمی‌کنه.

مثلاً لیست 18-10 نشون می‌ده اگه سعی کنیم یه `Screen` بسازیم که یه `String`
به‌عنوان کامپوننت داره چی می‌شه.

<Listing number="18-10" file-name="src/main.rs" caption="Attempting to use a type that doesn’t implement the trait object’s trait">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch18-oop/listing-18-10/src/main.rs}}
```

</Listing>

این خطا رو می‌گیریم چون `String`، trait `Draw` رو پیاده‌سازی نمی‌کنه:

```console
{{#include ../listings/ch18-oop/listing-18-10/output.txt}}
```

این خطا بهمون می‌گه یا داریم چیزی رو به `Screen` پاس می‌دیم که نمی‌خواستیم
پاس بدیم و باید یه نوع دیگه پاس بدیم، یا باید `Draw` رو روی `String`
پیاده‌سازی کنیم تا `Screen` بتونه `draw` رو روش فراخوانی کنه.

<!-- Old headings. Do not remove or links may break. -->

<a id="trait-objects-perform-dynamic-dispatch"></a>

<span id="performing-dynamic-dispatch"></span>
### انجام Dynamic Dispatch

از بخش [«کارایی کدی که از Genericها استفاده
می‌کنه»][performance-of-code-using-generics]<!-- ignore --> فصل ۱۰، فرایند
monomorphizationی که کامپایلر روی genericها انجام می‌ده رو یادتون بیارید:
کامپایلر برای هر نوع مشخصی که به‌جای یه پارامتر نوع generic استفاده می‌کنیم،
پیاده‌سازی‌های غیر generic از تابع‌ها و متدها تولید می‌کنه. کدی که از
monomorphization به دست میاد _static dispatch_ انجام می‌ده، یعنی کامپایلر
موقع کامپایل می‌دونه دارید کدوم متد رو فراخوانی می‌کنید. نقطهٔ مقابلش
_dynamic dispatch_ هست، یعنی وقتی که کامپایلر موقع کامپایل نمی‌تونه بگه
دارید کدوم متد رو فراخوانی می‌کنید. توی حالت‌های dynamic dispatch، کامپایلر
کدی تولید می‌کنه که موقع اجرا می‌فهمه کدوم متد رو باید فراخوانی کنه.

وقتی از trait objectها استفاده می‌کنیم، راست باید از dynamic dispatch
استفاده کنه. کامپایلر همهٔ نوع‌هایی که ممکنه با کد استفاده‌کننده از trait
objectها به کار برن رو نمی‌شناسه، پس نمی‌دونه باید کدوم متد رو که روی کدوم
نوع پیاده‌سازی شده فراخوانی کنه. به‌جاش راست موقع اجرا از اشاره‌گرهای داخل
trait object استفاده می‌کنه تا بفهمه کدوم متد رو فراخوانی کنه. این جست‌وجو
موقع اجرا هزینه‌ای داره که توی static dispatch وجود نداره. dynamic dispatch
نمی‌ذاره کامپایلر کد یه متد رو inline کنه و این هم به نوبهٔ خودش جلوی بعضی
بهینه‌سازی‌ها رو می‌گیره. راست یه سری قاعده هم داره که مشخص می‌کنن کجا
می‌تونید از dynamic dispatch استفاده کنید و کجا نه؛ به این‌ها می‌گن _dyn
compatibility_. اون قاعده‌ها خارج از محدودهٔ این بحثن، ولی می‌تونید بیشتر
درباره‌شون [توی مرجع راست][dyn-compatibility]<!-- ignore --> بخونید. با این
حال، توی کدی که توی لیست 18-5 نوشتیم انعطاف بیشتری به دست آوردیم و تونستیم
توی لیست 18-9 ازش استفاده کنیم، پس این یه بده‌بستانه که باید در نظر بگیرید.

[performance-of-code-using-generics]: ch10-01-syntax.html#performance-of-code-using-generics
[dynamically-sized]: ch20-03-advanced-types.html#dynamically-sized-types-and-the-sized-trait
[dyn-compatibility]: https://doc.rust-lang.org/reference/items/traits.html#dyn-compatibility
