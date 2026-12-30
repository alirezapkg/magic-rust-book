<span id="advanced-types"></span>
## نوع‌های پیشرفته

سیستم نوع راست یه سری ویژگی داره که تا اینجا بهشون اشاره کردیم ولی هنوز
درباره‌شون حرف نزدیم. اول دربارهٔ newtypeها به‌طور کلی حرف می‌زنیم و
می‌بینیم چرا به‌عنوان نوع به درد می‌خورن. بعد می‌ریم سراغ نام‌های مستعار نوع
(type alias)، ویژگی‌ای شبیه newtypeها ولی با معنای کمی متفاوت. دربارهٔ نوع
`!` و نوع‌های با اندازهٔ پویا هم حرف می‌زنیم.

<!-- Old headings. Do not remove or links may break. -->

<a id="using-the-newtype-pattern-for-type-safety-and-abstraction"></a>

<span id="type-safety-and-abstraction-with-the-newtype-pattern"></span>
### ایمنی نوع و انتزاع با الگوی Newtype

این بخش فرض می‌کنه بخش قبلی یعنی [«پیاده‌سازی Traitهای خارجی با الگوی
Newtype»][newtype]<!-- ignore --> رو خوندید. الگوی newtype برای کارهایی
بیشتر از چیزهایی که تا اینجا گفتیم هم به درد می‌خوره، از جمله اینکه به‌شکل
ایستا تضمین کنه مقدارها هیچ‌وقت با هم قاطی نمی‌شن و اینکه واحد یه مقدار رو
نشون بده. یه مثال از استفاده از newtypeها برای نشون دادن واحدها رو توی لیست
20-16 دیدید: یادتون هست که structهای `Millimeters` و `Meters` مقدارهای `u32`
رو توی یه newtype گذاشته بودن. اگه تابعی می‌نوشتیم که یه پارامتر از نوع
`Millimeters` داشت، نمی‌تونستیم برنامه‌ای رو کامپایل کنیم که اشتباهی سعی
می‌کنه اون تابع رو با یه مقدار از نوع `Meters` یا یه `u32` ساده فراخوانی
کنه.

می‌تونیم با الگوی newtype بعضی از جزئیات پیاده‌سازی یه نوع رو هم پشت یه
انتزاع بذاریم: نوع جدید می‌تونه یه API عمومی داشته باشه که با API نوع داخلی
خصوصی فرق داره.

newtypeها می‌تونن پیاده‌سازی داخلی رو هم پنهان کنن. مثلاً می‌تونیم یه نوع
`People` بدیم که یه `HashMap<i32, String>` رو توی خودش می‌ذاره که شناسهٔ هر
شخص رو کنار اسمش ذخیره می‌کنه. کدی که از `People` استفاده می‌کنه فقط با API
عمومی‌ای که ما می‌دیم کار می‌کنه، مثل یه متد برای اضافه کردن یه رشتهٔ اسم به
کالکشن `People`؛ اون کد لازم نیست بدونه که از درون یه شناسهٔ `i32` به هر اسم
می‌دیم. الگوی newtype یه راه سبک برای رسیدن به کپسوله‌سازی و پنهان کردن
جزئیات پیاده‌سازیه که توی بخش [«کپسوله‌سازی که جزئیات پیاده‌سازی رو پنهان
می‌کنه»][encapsulation-that-hides-implementation-details]<!-- ignore --> فصل
۱۸ درباره‌ش حرف زدیم.

<!-- Old headings. Do not remove or links may break. -->

<a id="creating-type-synonyms-with-type-aliases"></a>

<span id="type-synonyms-and-type-aliases"></span>
### مترادف‌های نوع و نام‌های مستعار نوع

راست این امکان رو می‌ده که یه _نام مستعار نوع (type alias)_ تعریف کنید و به
یه نوع موجود یه اسم دیگه بدید. برای این کار از کلیدواژهٔ `type` استفاده
می‌کنیم. مثلاً می‌تونیم نام مستعار `Kilometers` رو برای `i32` این‌طوری
بسازیم:

```rust
{{#rustdoc_include ../listings/ch20-advanced-features/no-listing-04-kilometers-alias/src/main.rs:here}}
```

حالا نام مستعار `Kilometers` یه _مترادف_ برای `i32` هست؛ برخلاف نوع‌های
`Millimeters` و `Meters` که توی لیست 20-16 ساختیم، `Kilometers` یه نوع جدید
و جدا نیست. با مقدارهایی که نوعشون `Kilometers` هست درست مثل مقدارهای نوع
`i32` برخورد می‌شه:

```rust
{{#rustdoc_include ../listings/ch20-advanced-features/no-listing-04-kilometers-alias/src/main.rs:there}}
```

چون `Kilometers` و `i32` یه نوع هستن، می‌تونیم مقدارهای هر دو نوع رو با هم
جمع کنیم و مقدارهای `Kilometers` رو به تابع‌هایی پاس بدیم که پارامتر `i32`
می‌گیرن. ولی با این روش، مزیت‌های بررسی نوعی که از الگوی newtype می‌گرفتیم
رو نداریم. به عبارت دیگه، اگه یه جایی مقدارهای `Kilometers` و `i32` رو با هم
قاطی کنیم، کامپایلر خطایی بهمون نمی‌ده.

کاربرد اصلی مترادف‌های نوع کم کردن تکراره. مثلاً ممکنه یه نوع طولانی مثل این
داشته باشیم:

```rust,ignore
Box<dyn Fn() + Send + 'static>
```

نوشتن این نوع طولانی توی امضای تابع‌ها و هر جای کد که لازمه نوع رو مشخص
کنیم، می‌تونه خسته‌کننده و پر از احتمال خطا باشه. پروژه‌ای رو تصور کنید که
پر از کدهایی مثل لیست 20-25 باشه.

<Listing number="20-25" caption="Using a long type in many places">

```rust
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-25/src/main.rs:here}}
```

</Listing>

یه نام مستعار نوع با کم کردن تکرار، مدیریت این کد رو راحت‌تر می‌کنه. توی
لیست 20-26 یه نام مستعار به اسم `Thunk` برای اون نوع طولانی معرفی کردیم و
می‌تونیم همهٔ جاهایی که از اون نوع استفاده شده رو با نام مستعار کوتاه‌تر
`Thunk` عوض کنیم.

<Listing number="20-26" caption="Introducing a type alias, `Thunk`, to reduce repetition">

```rust
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-26/src/main.rs:here}}
```

</Listing>

خوندن و نوشتن این کد خیلی راحت‌تره! انتخاب یه اسم معنادار برای نام مستعار
نوع می‌تونه منظورتون رو هم بهتر برسونه (_thunk_ کلمه‌ایه برای کدی که قراره
بعداً ارزیابی بشه، پس برای closureای که ذخیره می‌شه اسم مناسبیه).

نام‌های مستعار نوع خیلی وقت‌ها همراه نوع `Result<T, E>` هم برای کم کردن
تکرار استفاده می‌شن. ماژول `std::io` توی کتابخونهٔ استاندارد رو در نظر
بگیرید. عملیات‌های I/O معمولاً یه `Result<T, E>` برمی‌گردونن تا به
موقعیت‌هایی که عملیات شکست می‌خوره رسیدگی بشه. این کتابخونه یه struct
`std::io::Error` داره که همهٔ خطاهای ممکن I/O رو نشون می‌ده. خیلی از
تابع‌های `std::io` یه `Result<T, E>` برمی‌گردونن که `E` توش همون
`std::io::Error` هست، مثل این تابع‌های trait `Write`:

```rust,noplayground
{{#rustdoc_include ../listings/ch20-advanced-features/no-listing-05-write-trait/src/lib.rs}}
```

`Result<..., Error>` خیلی تکرار شده. برای همین `std::io` این تعریف نام
مستعار نوع رو داره:

```rust,noplayground
{{#rustdoc_include ../listings/ch20-advanced-features/no-listing-06-result-alias/src/lib.rs:here}}
```

چون این تعریف توی ماژول `std::io` هست، می‌تونیم از نام مستعار با مسیر کامل
`std::io::Result<T>` استفاده کنیم؛ یعنی یه `Result<T, E>` که `E` توش با
`std::io::Error` پر شده. امضای تابع‌های trait `Write` آخرش این شکلی می‌شه:

```rust,noplayground
{{#rustdoc_include ../listings/ch20-advanced-features/no-listing-06-result-alias/src/lib.rs:there}}
```

نام مستعار نوع به دو شکل کمک می‌کنه: نوشتن کد رو راحت‌تر می‌کنه _و_ توی کل
`std::io` یه رابط یکدست بهمون می‌ده. چون یه نام مستعاره، چیزی جز یه
`Result<T, E>` دیگه نیست، یعنی می‌تونیم هر متدی که روی `Result<T, E>` کار
می‌کنه رو باهاش استفاده کنیم، و همین‌طور سینتکس‌های خاصی مثل عملگر `?` رو.

<span id="the-never-type-that-never-returns"></span>
### نوع Never که هیچ‌وقت برنمی‌گرده

راست یه نوع خاص به اسم `!` داره که توی اصطلاح نظریهٔ نوع‌ها بهش _نوع خالی
(empty type)_ می‌گن، چون هیچ مقداری نداره. ما ترجیح می‌دیم بهش بگیم _نوع
never_، چون وقتی یه تابع هیچ‌وقت برنمی‌گرده، جای نوع برگشتی می‌شینه. اینم یه
مثال:

```rust,noplayground
{{#rustdoc_include ../listings/ch20-advanced-features/no-listing-07-never-type/src/lib.rs:here}}
```

این کد رو این‌طوری می‌خونیم: «تابع `bar` مقدار never برمی‌گردونه.» به
تابع‌هایی که never برمی‌گردونن می‌گن _تابع‌های واگرا (diverging)_. نمی‌تونیم
مقداری از نوع `!` بسازیم، پس `bar` هیچ‌وقت نمی‌تونه برگرده.

ولی نوعی که هیچ‌وقت نمی‌تونید مقداری ازش بسازید به چه دردی می‌خوره؟ کد لیست
2-5 رو یادتون بیارید، بخشی از بازی حدس عدد؛ یه تیکه‌ش رو اینجا توی لیست
20-27 دوباره آوردیم.

<Listing number="20-27" caption="A `match` with an arm that ends in `continue`">

```rust,ignore
{{#rustdoc_include ../listings/ch02-guessing-game-tutorial/listing-02-05/src/main.rs:ch19}}
```

</Listing>

اون موقع از بعضی جزئیات این کد گذشتیم. توی بخش [«ساختار کنترل جریان
`match`»][the-match-control-flow-construct]<!-- ignore --> فصل ۶ گفتیم که
همهٔ armهای `match` باید یه نوع برگردونن. پس مثلاً کد زیر کار نمی‌کنه:

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch20-advanced-features/no-listing-08-match-arms-different-types/src/main.rs:here}}
```

نوع `guess` توی این کد باید هم عدد صحیح _و_ هم رشته باشه، ولی راست می‌خواد
`guess` فقط یه نوع داشته باشه. پس `continue` چی برمی‌گردونه؟ چطور توی لیست
20-27 اجازه داشتیم از یه arm یه `u32` برگردونیم و یه arm دیگه داشته باشیم که
با `continue` تموم می‌شه؟

همون‌طور که شاید حدس زده باشید، `continue` یه مقدار `!` داره. یعنی وقتی راست
نوع `guess` رو حساب می‌کنه، به هر دو تا arm نگاه می‌کنه که اولی مقدار `u32`
و دومی مقدار `!` داره. چون `!` هیچ‌وقت نمی‌تونه مقداری داشته باشه، راست
تصمیم می‌گیره که نوع `guess` برابر `u32` هست.

توصیف رسمی این رفتار اینه که عبارت‌های نوع `!` می‌تونن به هر نوع دیگه‌ای
تبدیل (coerce) بشن. اجازه داریم این arm `match` رو با `continue` تموم کنیم
چون `continue` مقداری برنمی‌گردونه؛ به‌جاش کنترل رو برمی‌گردونه به اول حلقه،
پس توی حالت `Err` هیچ‌وقت مقداری به `guess` نمی‌دیم.

نوع never همراه ماکروی `panic!` هم به درد می‌خوره. تابع `unwrap` رو یادتون
بیارید که روی مقدارهای `Option<T>` فراخوانی می‌کنیم تا یا یه مقدار بده یا
panic کنه، با این تعریف:

```rust,ignore
{{#rustdoc_include ../listings/ch20-advanced-features/no-listing-09-unwrap-definition/src/lib.rs:here}}
```

توی این کد همون چیزی اتفاق میفته که توی `match` لیست 20-27 افتاد: راست
می‌بینه که `val` از نوع `T` و `panic!` از نوع `!` هست، پس نتیجهٔ کل عبارت
`match` می‌شه `T`. این کد کار می‌کنه چون `panic!` مقداری تولید نمی‌کنه؛
برنامه رو تموم می‌کنه. توی حالت `None`، مقداری از `unwrap` برنمی‌گردونیم، پس
این کد معتبره.

آخرین عبارتی که نوعش `!` هست، حلقهٔ loop هست:

```rust,ignore
{{#rustdoc_include ../listings/ch20-advanced-features/no-listing-10-loop-returns-never/src/main.rs:here}}
```

اینجا حلقه هیچ‌وقت تموم نمی‌شه، پس مقدار عبارت `!` هست. ولی اگه یه `break`
می‌ذاشتیم دیگه این‌طور نبود، چون حلقه وقتی به `break` می‌رسید تموم می‌شد.

<span id="dynamically-sized-types-and-the-sized-trait"></span>
### نوع‌های با اندازهٔ پویا و trait `Sized`

راست باید یه سری جزئیات رو دربارهٔ نوع‌هاش بدونه، مثلاً اینکه برای یه مقدار
از یه نوع خاص چقدر فضا تخصیص بده. این باعث می‌شه یه گوشه از سیستم نوعش اولش
یه کم گیج‌کننده باشه: مفهوم _نوع‌های با اندازهٔ پویا_. این نوع‌ها که گاهی
بهشون _DST_ یا _نوع‌های بدون اندازه (unsized)_ هم می‌گن، بهمون اجازه می‌دن
کدی بنویسیم که از مقدارهایی استفاده می‌کنه که اندازه‌شون رو فقط موقع اجرا
می‌تونیم بدونیم.

بیاید بریم سراغ جزئیات یه نوع با اندازهٔ پویا به اسم `str` که توی کل کتاب
ازش استفاده کردیم. درسته، نه `&str`، بلکه خود `str` به‌تنهایی یه DSTه. توی
خیلی از موارد، مثل ذخیره کردن متنی که کاربر وارد کرده، تا موقع اجرا
نمی‌تونیم بدونیم رشته چقدر طولانیه. یعنی نمی‌تونیم یه متغیر از نوع `str`
بسازیم و نمی‌تونیم یه آرگومان از نوع `str` هم بگیریم. کد زیر رو در نظر
بگیرید که کار نمی‌کنه:

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch20-advanced-features/no-listing-11-cant-create-str/src/main.rs:here}}
```

راست باید بدونه برای هر مقدار از یه نوع خاص چقدر حافظه تخصیص بده، و همهٔ
مقدارهای یه نوع باید به یه اندازه حافظه مصرف کنن. اگه راست می‌ذاشت این کد رو
بنویسیم، این دو تا مقدار `str` باید به یه اندازه جا می‌گرفتن. ولی طول‌هاشون
فرق داره: `s1` به ۱۲ بایت فضا نیاز داره و `s2` به ۱۵ بایت. برای همینه که
نمی‌شه متغیری ساخت که یه نوع با اندازهٔ پویا رو نگه داره.

پس چی کار کنیم؟ توی این مورد جوابش رو از قبل می‌دونید: نوع `s1` و `s2` رو
به‌جای `str`، string slice (یعنی `&str`) می‌ذاریم. از بخش [«String
Sliceها»][string-slices]<!-- ignore --> فصل ۴ یادتونه که ساختمان دادهٔ slice
فقط جای شروع و طول slice رو ذخیره می‌کنه. پس با اینکه `&T` یه مقدار تکیه که
آدرس حافظهٔ جایی که `T` هست رو ذخیره می‌کنه، یه string slice _دو تا_ مقداره:
آدرس `str` و طولش. برای همین می‌تونیم اندازهٔ یه مقدار string slice رو موقع
کامپایل بدونیم: دو برابر طول یه `usize`. یعنی همیشه اندازهٔ یه string slice
رو می‌دونیم، فرقی نمی‌کنه رشته‌ای که بهش اشاره می‌کنه چقدر طولانی باشه.
به‌طور کلی، توی راست از نوع‌های با اندازهٔ پویا همین‌طوری استفاده می‌شه: یه
مقدار فرادادهٔ (metadata) اضافه دارن که اندازهٔ اون اطلاعات پویا رو ذخیره
می‌کنه. قاعدهٔ طلایی نوع‌های با اندازهٔ پویا اینه که همیشه باید مقدارهاشون
رو پشت یه جور اشاره‌گر بذاریم.

می‌تونیم `str` رو با انواع اشاره‌گرها ترکیب کنیم: مثلاً `Box<str>` یا
`Rc<str>`. در واقع این رو قبلاً هم دیدید، ولی با یه نوع دیگه با اندازهٔ
پویا: traitها. هر trait یه نوع با اندازهٔ پویاست که می‌تونیم با اسم خود
trait بهش اشاره کنیم. توی بخش [«استفاده از Trait Objectها برای انتزاع رفتار
مشترک»][using-trait-objects-to-abstract-over-shared-behavior]<!-- ignore -->
فصل ۱۸ گفتیم که برای استفاده از traitها به‌عنوان trait object باید پشت یه
اشاره‌گر بذاریمشون، مثل `&dyn Trait` یا `Box<dyn Trait>` (`Rc<dyn Trait>` هم
جواب می‌ده).

برای کار با DSTها، راست trait `Sized` رو داره که مشخص می‌کنه اندازهٔ یه نوع
موقع کامپایل معلومه یا نه. این trait برای هر چیزی که اندازه‌ش موقع کامپایل
معلومه خودکار پیاده‌سازی می‌شه. علاوه بر این، راست ضمنی به هر تابع generic
یه bound روی `Sized` اضافه می‌کنه. یعنی با یه تعریف تابع generic مثل این:

```rust,ignore
{{#rustdoc_include ../listings/ch20-advanced-features/no-listing-12-generic-fn-definition/src/lib.rs}}
```

در واقع طوری برخورد می‌شه که انگار این رو نوشته باشیم:

```rust,ignore
{{#rustdoc_include ../listings/ch20-advanced-features/no-listing-13-generic-implicit-sized-bound/src/lib.rs}}
```

به‌طور پیش‌فرض، تابع‌های generic فقط روی نوع‌هایی کار می‌کنن که اندازه‌شون
موقع کامپایل معلومه. ولی می‌تونید با این سینتکس خاص این محدودیت رو شل‌تر
کنید:

```rust,ignore
{{#rustdoc_include ../listings/ch20-advanced-features/no-listing-14-generic-maybe-sized/src/lib.rs}}
```

یه trait bound روی `?Sized` یعنی «`T` ممکنه `Sized` باشه یا نباشه» و این
نشانه‌گذاری، پیش‌فرض اینکه نوع‌های generic باید موقع کامپایل اندازهٔ معلومی
داشته باشن رو لغو می‌کنه. سینتکس `?Trait` با این معنی فقط برای `Sized` در
دسترسه، نه برای هیچ trait دیگه‌ای.

این رو هم دقت کنید که نوع پارامتر `t` رو از `T` به `&T` تغییر دادیم. چون
ممکنه نوع `Sized` نباشه، باید پشت یه جور اشاره‌گر ازش استفاده کنیم. اینجا یه
reference رو انتخاب کردیم.

حالا می‌ریم سراغ تابع‌ها و closureها!

[encapsulation-that-hides-implementation-details]: ch18-01-what-is-oo.html#encapsulation-that-hides-implementation-details
[string-slices]: ch04-03-slices.html#string-slices
[the-match-control-flow-construct]: ch06-02-match.html#the-match-control-flow-construct
[using-trait-objects-to-abstract-over-shared-behavior]: ch18-02-trait-objects.html#using-trait-objects-to-abstract-over-shared-behavior
[newtype]: ch20-02-advanced-traits.html#implementing-external-traits-with-the-newtype-pattern
