<!-- Old headings. Do not remove or links may break. -->

<a id="treating-smart-pointers-like-regular-references-with-the-deref-trait"></a>
<a id="treating-smart-pointers-like-regular-references-with-deref"></a>

<span id="treating-smart-pointers-like-regular-references"></span>
## رفتار با اشاره‌گرهای هوشمند مثل Referenceهای معمولی

پیاده‌سازی trait `Deref` بهتون اجازه می‌ده رفتار _عملگر dereference_ یعنی `*` رو سفارشی کنید (با عملگر ضرب یا glob اشتباه نگیریدش). اگه `Deref` رو طوری پیاده‌سازی کنید که بشه با یه اشاره‌گر هوشمند مثل یه reference معمولی رفتار کرد، می‌تونید کدی بنویسید که روی referenceها کار کنه و همون کد رو با اشاره‌گرهای هوشمند هم استفاده کنید.

اول بیاید ببینیم عملگر dereference با referenceهای معمولی چطور کار می‌کنه. بعد سعی می‌کنیم یه نوع سفارشی تعریف کنیم که مثل `Box<T>` رفتار کنه و ببینیم چرا عملگر dereference روی نوع تازه‌تعریف‌شده‌مون مثل یه reference کار نمی‌کنه. بررسی می‌کنیم که پیاده‌سازی trait `Deref` چطور باعث می‌شه اشاره‌گرهای هوشمند شبیه referenceها کار کنن. بعد قابلیت deref coercion راست رو می‌بینیم و اینکه چطور بهمون اجازه می‌ده هم با referenceها و هم با اشاره‌گرهای هوشمند کار کنیم.

<!-- Old headings. Do not remove or links may break. -->

<a id="following-the-pointer-to-the-value-with-the-dereference-operator"></a>
<a id="following-the-pointer-to-the-value"></a>

<span id="following-the-reference-to-the-value"></span>
### دنبال کردن reference تا مقدار

یه reference معمولی یه نوع اشاره‌گره، و یه راه برای فکر کردن به اشاره‌گر اینه که یه فلش به مقداری تصورش کنید که جای دیگه‌ای ذخیره شده. توی لیست 15-6، یه reference به یه مقدار `i32` می‌سازیم و بعد با عملگر dereference، reference رو تا مقدار دنبال می‌کنیم.

<Listing number="15-6" file-name="src/main.rs" caption="استفاده از عملگر dereference برای دنبال کردن یه reference تا یه مقدار `i32`">

```rust
{{#rustdoc_include ../listings/ch15-smart-pointers/listing-15-06/src/main.rs}}
```

</Listing>

متغیر `x` یه مقدار `i32` یعنی `5` رو نگه می‌داره. `y` رو برابر یه reference به `x` می‌ذاریم. می‌تونیم بررسی کنیم که `x` برابر `5` هست. ولی اگه بخوایم مقداری رو که توی `y` هست بررسی کنیم، باید از `*y` استفاده کنیم تا reference رو تا مقداری که بهش اشاره می‌کنه دنبال کنیم (اسم _dereference_ از همین میاد) و کامپایلر بتونه مقدار واقعی رو مقایسه کنه. وقتی `y` رو dereference کنیم، به عدد صحیحی که `y` بهش اشاره می‌کنه دسترسی داریم و می‌تونیم با `5` مقایسه‌ش کنیم.

اگه به‌جاش بخوایم `assert_eq!(5, y);` رو بنویسیم، این خطای کامپایل رو می‌گیریم:

```console
{{#include ../listings/ch15-smart-pointers/output-only-01-comparing-to-reference/output.txt}}
```

مقایسهٔ یه عدد با یه reference به یه عدد مجاز نیست، چون نوع‌هاشون فرق داره. باید از عملگر dereference استفاده کنیم تا reference رو تا مقداری که بهش اشاره می‌کنه دنبال کنیم.

<span id="using-boxt-like-a-reference"></span>
### استفاده از `Box<T>` مثل یه Reference

می‌تونیم کد لیست 15-6 رو طوری بازنویسی کنیم که به‌جای reference از یه `Box<T>` استفاده کنه؛ عملگر dereference روی `Box<T>` توی لیست 15-7 همون‌طوری کار می‌کنه که عملگر dereference روی reference توی لیست 15-6 کار می‌کنه.

<Listing number="15-7" file-name="src/main.rs" caption="استفاده از عملگر dereference روی یه `Box<i32>`">

```rust
{{#rustdoc_include ../listings/ch15-smart-pointers/listing-15-07/src/main.rs}}
```

</Listing>

فرق اصلی لیست 15-7 با لیست 15-6 اینه که اینجا `y` رو به‌جای یه reference که به مقدار `x` اشاره می‌کنه، یه نمونه از box می‌ذاریم که به یه کپی از مقدار `x` اشاره می‌کنه. توی آخرین بررسی می‌تونیم از عملگر dereference برای دنبال کردن اشاره‌گر box استفاده کنیم، درست مثل وقتی که `y` یه reference بود. بعد با تعریف نوع box خودمون می‌بینیم چی توی `Box<T>` خاصه که بهمون اجازه می‌ده از عملگر dereference استفاده کنیم.

<span id="defining-our-own-smart-pointer"></span>
### تعریف اشاره‌گر هوشمند خودمون

بیاید یه نوع wrapper شبیه نوع `Box<T>` کتابخونهٔ استاندارد بسازیم تا ببینیم نوع‌های اشاره‌گر هوشمند به‌طور پیش‌فرض چه رفتار متفاوتی با referenceها دارن. بعد می‌بینیم چطور قابلیت استفاده از عملگر dereference رو بهش اضافه کنیم.

> نکته: یه فرق بزرگ بین نوع `MyBox<T>` که می‌خوایم بسازیم و `Box<T>` واقعی هست: نسخهٔ ما داده‌ش رو روی heap ذخیره نمی‌کنه. توی این مثال روی `Deref` تمرکز می‌کنیم، پس اینکه داده واقعاً کجا ذخیره می‌شه به اندازهٔ رفتار شبیه اشاره‌گرش مهم نیست.

نوع `Box<T>` در نهایت به شکل یه tuple struct با یه عنصر تعریف شده، پس لیست 15-8 هم یه نوع `MyBox<T>` رو به همون شکل تعریف می‌کنه. یه تابع `new` هم تعریف می‌کنیم تا مثل تابع `new`ای باشه که روی `Box<T>` تعریف شده.

<Listing number="15-8" file-name="src/main.rs" caption="تعریف یه نوع `MyBox<T>`">

```rust
{{#rustdoc_include ../listings/ch15-smart-pointers/listing-15-08/src/main.rs:here}}
```

</Listing>

یه struct به اسم `MyBox` تعریف می‌کنیم و یه پارامتر generic `T` اعلان می‌کنیم، چون می‌خوایم نوعمون بتونه مقدارهایی از هر نوعی رو نگه داره. نوع `MyBox` یه tuple struct با یه عنصر از نوع `T` هست. تابع `MyBox::new` یه پارامتر از نوع `T` می‌گیره و یه نمونهٔ `MyBox` برمی‌گردونه که مقدار داده‌شده رو نگه می‌داره.

بیاید تابع `main` لیست 15-7 رو به لیست 15-8 اضافه کنیم و طوری تغییرش بدیم که به‌جای `Box<T>` از نوع `MyBox<T>`ای که تعریف کردیم استفاده کنه. کد لیست 15-9 کامپایل نمی‌شه، چون راست نمی‌دونه چطور `MyBox` رو dereference کنه.

<Listing number="15-9" file-name="src/main.rs" caption="تلاش برای استفاده از `MyBox<T>` همون‌طور که از referenceها و `Box<T>` استفاده کردیم">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch15-smart-pointers/listing-15-09/src/main.rs:here}}
```

</Listing>

این خطای کامپایلیه که می‌گیریم:

```console
{{#include ../listings/ch15-smart-pointers/listing-15-09/output.txt}}
```

نوع `MyBox<T>` ما رو نمی‌شه dereference کرد، چون این قابلیت رو روی نوعمون پیاده‌سازی نکردیم. برای اینکه بشه با عملگر `*` dereferenceش کرد، trait `Deref` رو پیاده‌سازی می‌کنیم.

<!-- Old headings. Do not remove or links may break. -->

<a id="treating-a-type-like-a-reference-by-implementing-the-deref-trait"></a>

<span id="implementing-the-deref-trait"></span>
### پیاده‌سازی trait `Deref`

همون‌طور که توی [«پیاده‌سازی یه Trait روی یه نوع»][impl-trait]<!-- ignore --> فصل ۱۰ گفتیم، برای پیاده‌سازی یه trait باید متدهای لازم اون trait رو پیاده‌سازی کنیم. trait `Deref` که کتابخونهٔ استاندارد فراهمش کرده، ازمون می‌خواد یه متد به اسم `deref` پیاده‌سازی کنیم که `self` رو قرض می‌گیره و یه reference به دادهٔ داخلی برمی‌گردونه. لیست 15-10 یه پیاده‌سازی `Deref` داره که به تعریف `MyBox<T>` اضافه می‌شه.

<Listing number="15-10" file-name="src/main.rs" caption="پیاده‌سازی `Deref` روی `MyBox<T>`">

```rust
{{#rustdoc_include ../listings/ch15-smart-pointers/listing-15-10/src/main.rs:here}}
```

</Listing>

سینتکس `type Target = T;` یه associated type برای استفادهٔ trait `Deref` تعریف می‌کنه. associated typeها یه راه کمی متفاوت برای اعلان یه پارامتر generic هستن، ولی فعلاً لازم نیست نگرانشون باشید؛ توی فصل ۲۰ با جزئیات بیشتری توضیحشون می‌دیم.

بدنهٔ متد `deref` رو با `&self.0` پر می‌کنیم تا `deref` یه reference به مقداری برگردونه که می‌خوایم با عملگر `*` بهش دسترسی داشته باشیم؛ از [«ساختن نوع‌های مختلف با Tuple Structها»][tuple-structs]<!-- ignore --> فصل ۵ یادتون بیاد که `.0` به اولین مقدار یه tuple struct دسترسی پیدا می‌کنه. تابع `main` لیست 15-9 که `*` رو روی مقدار `MyBox<T>` فراخوانی می‌کنه حالا کامپایل می‌شه و بررسی‌ها پاس می‌شن!

بدون trait `Deref`، کامپایلر فقط می‌تونه referenceهای `&` رو dereference کنه. متد `deref` به کامپایلر این توانایی رو می‌ده که یه مقدار از هر نوعی که `Deref` رو پیاده‌سازی کرده بگیره و متد `deref` رو فراخوانی کنه تا به referenceای برسه که بلده dereferenceش کنه.

وقتی توی لیست 15-9، `*y` رو نوشتیم، راست پشت صحنه در واقع این کد رو اجرا کرد:

```rust,ignore
*(y.deref())
```

راست عملگر `*` رو با یه فراخوانی متد `deref` و بعد یه dereference معمولی جایگزین می‌کنه تا لازم نباشه فکر کنیم که باید متد `deref` رو فراخوانی کنیم یا نه. این قابلیت راست بهمون اجازه می‌ده کدی بنویسیم که چه یه reference معمولی داشته باشیم و چه نوعی که `Deref` رو پیاده‌سازی می‌کنه، دقیقاً یه جور کار کنه.

دلیل اینکه متد `deref` یه reference به مقدار برمی‌گردونه و اینکه dereference معمولی بیرون پرانتزها توی `*(y.deref())` هنوز لازمه، به سیستم مالکیت برمی‌گرده. اگه متد `deref` به‌جای reference به مقدار، خود مقدار رو مستقیم برمی‌گردوند، مقدار از `self` به بیرون move می‌شد. ما نه اینجا و نه توی بیشتر مواردی که از عملگر dereference استفاده می‌کنیم، نمی‌خوایم مالکیت مقدار داخلی `MyBox<T>` رو بگیریم.

دقت کنید که هر بار که توی کدمون از `*` استفاده می‌کنیم، عملگر `*` فقط یه بار با یه فراخوانی متد `deref` و بعد یه فراخوانی عملگر `*` جایگزین می‌شه. چون جایگزین شدن عملگر `*` تا بی‌نهایت تکرار نمی‌شه، آخرش به داده‌ای از نوع `i32` می‌رسیم که با `5` توی `assert_eq!` لیست 15-9 جور درمیاد.

<!-- Old headings. Do not remove or links may break. -->

<a id="implicit-deref-coercions-with-functions-and-methods"></a>
<a id="using-deref-coercions-in-functions-and-methods"></a>

<span id="using-deref-coercion-in-functions-and-methods"></span>
### استفاده از Deref Coercion توی تابع‌ها و متدها

_deref coercion_ یه reference به نوعی که trait `Deref` رو پیاده‌سازی کرده رو به یه reference به یه نوع دیگه تبدیل می‌کنه. مثلاً deref coercion می‌تونه `&String` رو به `&str` تبدیل کنه، چون `String` trait `Deref` رو طوری پیاده‌سازی کرده که `&str` برمی‌گردونه. deref coercion یه راحتیه که راست روی آرگومان‌های تابع‌ها و متدها انجام می‌ده و فقط روی نوع‌هایی کار می‌کنه که trait `Deref` رو پیاده‌سازی کردن. وقتی یه reference به مقدار یه نوع مشخص رو به‌عنوان آرگومان به تابع یا متدی می‌دیم که با نوع پارامتر توی تعریف تابع یا متد جور نیست، خودکار اتفاق می‌افته. یه سری فراخوانی متد `deref`، نوعی رو که دادیم به نوعی که پارامتر لازم داره تبدیل می‌کنه.

deref coercion به راست اضافه شد تا برنامه‌نویس‌ها موقع نوشتن فراخوانی تابع‌ها و متدها مجبور نباشن اون‌قدر reference و dereference صریح با `&` و `*` اضافه کنن. قابلیت deref coercion بهمون اجازه می‌ده کد بیشتری هم بنویسیم که هم با referenceها و هم با اشاره‌گرهای هوشمند کار کنه.

برای دیدن deref coercion توی عمل، بیاید از نوع `MyBox<T>` که توی لیست 15-8 تعریف کردیم و پیاده‌سازی `Deref` که توی لیست 15-10 اضافه کردیم استفاده کنیم. لیست 15-11 تعریف تابعی رو نشون می‌ده که یه پارامتر string slice داره.

<Listing number="15-11" file-name="src/main.rs" caption="تابع `hello` که پارامتر `name` از نوع `&str` داره">

```rust
{{#rustdoc_include ../listings/ch15-smart-pointers/listing-15-11/src/main.rs:here}}
```

</Listing>

می‌تونیم تابع `hello` رو با یه string slice به‌عنوان آرگومان فراخوانی کنیم، مثلاً `hello("Rust");`. deref coercion این امکان رو می‌ده که `hello` رو با یه reference به مقداری از نوع `MyBox<String>` فراخوانی کنیم، همون‌طور که توی لیست 15-12 می‌بینید.

<Listing number="15-12" file-name="src/main.rs" caption="فراخوانی `hello` با یه reference به یه مقدار `MyBox<String>` که به‌خاطر deref coercion کار می‌کنه">

```rust
{{#rustdoc_include ../listings/ch15-smart-pointers/listing-15-12/src/main.rs:here}}
```

</Listing>

اینجا تابع `hello` رو با آرگومان `&m` فراخوانی می‌کنیم که یه reference به یه مقدار `MyBox<String>` هست. چون توی لیست 15-10، trait `Deref` رو روی `MyBox<T>` پیاده‌سازی کردیم، راست می‌تونه با فراخوانی `deref`، `&MyBox<String>` رو به `&String` تبدیل کنه. کتابخونهٔ استاندارد یه پیاده‌سازی `Deref` روی `String` داره که یه string slice برمی‌گردونه و این توی مستندات API `Deref` اومده. راست دوباره `deref` رو فراخوانی می‌کنه تا `&String` رو به `&str` تبدیل کنه که با تعریف تابع `hello` جوره.

اگه راست deref coercion رو پیاده‌سازی نکرده بود، برای فراخوانی `hello` با مقداری از نوع `&MyBox<String>` باید به‌جای کد لیست 15-12، کد لیست 15-13 رو می‌نوشتیم.

<Listing number="15-13" file-name="src/main.rs" caption="کدی که اگه راست deref coercion نداشت مجبور بودیم بنویسیم">

```rust
{{#rustdoc_include ../listings/ch15-smart-pointers/listing-15-13/src/main.rs:here}}
```

</Listing>

`(*m)` مقدار `MyBox<String>` رو به یه `String` dereference می‌کنه. بعد `&` و `[..]` یه string slice از `String` می‌گیرن که برابر کل رشته‌ست تا با امضای `hello` جور دربیاد. این کد بدون deref coercion با این همه نماد سخت‌تر خونده، نوشته و فهمیده می‌شه. deref coercion به راست اجازه می‌ده این تبدیل‌ها رو خودکار برامون انجام بده.

وقتی trait `Deref` برای نوع‌های مربوطه تعریف شده باشه، راست نوع‌ها رو تحلیل می‌کنه و هر چند بار که لازم باشه از `Deref::deref` استفاده می‌کنه تا به یه reference برسه که با نوع پارامتر جوره. تعداد دفعاتی که `Deref::deref` باید اضافه بشه موقع کامپایل مشخص می‌شه، پس استفاده از deref coercion هیچ جریمه‌ای موقع اجرا نداره!

<!-- Old headings. Do not remove or links may break. -->

<a id="how-deref-coercion-interacts-with-mutability"></a>

<span id="handling-deref-coercion-with-mutable-references"></span>
### مدیریت Deref Coercion با Referenceهای Mutable

همون‌طور که از trait `Deref` برای بازنویسی عملگر `*` روی referenceهای immutable استفاده می‌کنید، می‌تونید از trait `DerefMut` برای بازنویسی عملگر `*` روی referenceهای mutable استفاده کنید.

راست وقتی نوع‌ها و پیاده‌سازی‌های trait رو توی این سه حالت پیدا کنه، deref coercion انجام می‌ده:

1. از `&T` به `&U` وقتی `T: Deref<Target=U>`
2. از `&mut T` به `&mut U` وقتی `T: DerefMut<Target=U>`
3. از `&mut T` به `&U` وقتی `T: Deref<Target=U>`

دو تا حالت اول مثل همن، جز اینکه دومی mutable بودن رو پیاده‌سازی می‌کنه. حالت اول می‌گه اگه یه `&T` داشته باشید و `T` trait `Deref` رو به یه نوع `U` پیاده‌سازی کرده باشه، می‌تونید بی‌دردسر یه `&U` بگیرید. حالت دوم می‌گه همین deref coercion برای referenceهای mutable هم اتفاق می‌افته.

حالت سوم یه کم پیچیده‌تره: راست یه reference mutable رو هم به immutable تبدیل می‌کنه. ولی برعکسش _ممکن نیست_: referenceهای immutable هیچ‌وقت به mutable تبدیل نمی‌شن. به‌خاطر قوانین قرض‌گیری، اگه یه reference mutable داشته باشید، اون reference mutable باید تنها reference به اون داده باشه (وگرنه برنامه کامپایل نمی‌شه). تبدیل یه reference mutable به یه reference immutable هیچ‌وقت قوانین قرض‌گیری رو نمی‌شکنه. تبدیل یه reference immutable به mutable لازم داشت که reference immutable اولیه تنها reference immutable به اون داده باشه، ولی قوانین قرض‌گیری این رو تضمین نمی‌کنن. پس راست نمی‌تونه فرض کنه که تبدیل یه reference immutable به mutable ممکنه.

[impl-trait]: ch10-02-traits.html#implementing-a-trait-on-a-type
[tuple-structs]: ch05-01-defining-structs.html#creating-different-types-with-tuple-structs
