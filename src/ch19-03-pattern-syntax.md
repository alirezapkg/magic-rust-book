<span id="pattern-syntax"></span>
## سینتکس Pattern

توی این بخش، همهٔ سینتکس‌هایی که توی patternها معتبرن رو یه‌جا جمع می‌کنیم و
می‌گیم چرا و کی ممکنه بخواید از هر کدوم استفاده کنید.

<span id="matching-literals"></span>
### match کردن با لیترال‌ها

همون‌طور که توی فصل ۶ دیدید، می‌تونید patternها رو مستقیم با لیترال‌ها match
کنید. این کد چندتا مثال نشون می‌ده:

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/no-listing-01-literals/src/main.rs:here}}
```

این کد `one` رو چاپ می‌کنه، چون مقدار `x` برابر `1` هست. این سینتکس وقتی به
درد می‌خوره که بخواید کدتون با گرفتن یه مقدار مشخص خاص، کاری انجام بده.

<span id="matching-named-variables"></span>
### match کردن با متغیرهای نام‌دار

متغیرهای نام‌دار patternهای غیرقابل ردی هستن که با هر مقداری match می‌شن و
توی این کتاب بارها ازشون استفاده کردیم. ولی وقتی توی عبارت‌های `match`،
`if let` یا `while let` از متغیرهای نام‌دار استفاده می‌کنید، یه پیچیدگی هست.
چون هر کدوم از این جور عبارت‌ها یه scope جدید شروع می‌کنن، متغیرهایی که
به‌عنوان بخشی از یه pattern داخل این عبارت‌ها تعریف بشن، مثل همهٔ متغیرهای
دیگه، متغیرهای هم‌نام بیرون این ساختارها رو shadow می‌کنن. توی لیست 19-11 یه
متغیر به اسم `x` با مقدار `Some(5)` و یه متغیر به اسم `y` با مقدار `10`
تعریف می‌کنیم. بعد یه عبارت `match` روی مقدار `x` می‌سازیم. به patternهای
توی armهای match و `println!` آخرش نگاه کنید و قبل از اینکه این کد رو اجرا
کنید یا بیشتر بخونید، سعی کنید حدس بزنید کد چی چاپ می‌کنه.

<Listing number="19-11" file-name="src/main.rs" caption="A `match` expression with an arm that introduces a new variable which shadows an existing variable `y`">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-11/src/main.rs:here}}
```

</Listing>

بیاید قدم به قدم ببینیم وقتی عبارت `match` اجرا می‌شه چه اتفاقی میفته.
pattern توی arm اول match با مقدار تعریف‌شدهٔ `x` جور نیست، پس کد ادامه
می‌ده.

pattern توی arm دوم match یه متغیر جدید به اسم `y` معرفی می‌کنه که با هر
مقداری داخل یه مقدار `Some` match می‌شه. چون توی یه scope جدید داخل عبارت
`match` هستیم، این یه متغیر `y` جدیده، نه اون `y`ای که اول با مقدار `10`
تعریف کردیم. این `y` جدید با هر مقداری داخل یه `Some` match می‌شه، که همون
چیزیه که توی `x` داریم. پس این `y` جدید به مقدار داخلی `Some` توی `x` bind
می‌شه. اون مقدار `5` هست، پس عبارت این arm اجرا می‌شه و `Matched, y = 5` رو
چاپ می‌کنه.

اگه `x` به‌جای `Some(5)` یه مقدار `None` بود، patternهای دو تا arm اول جور
نمی‌شدن، پس مقدار با خط زیرین match می‌شد. توی pattern اون arm خط زیرین، متغیر
`x` رو معرفی نکردیم، پس `x` توی عبارت هنوز همون `x` بیرونیه که shadow نشده.
توی این حالت فرضی، `match` مقدار `Default case, x = None` رو چاپ می‌کرد.

وقتی عبارت `match` تموم می‌شه، scopeش هم تموم می‌شه و همراهش scope مربوط به
`y` داخلی هم. `println!` آخر، `at the end: x = Some(5), y = 10` رو تولید
می‌کنه.

برای نوشتن یه عبارت `match` که مقدار `x` و `y` بیرونی رو با هم مقایسه کنه،
نه اینکه یه متغیر جدید معرفی کنه که متغیر `y` موجود رو shadow کنه، باید
به‌جاش از یه شرط match guard استفاده کنیم. جلوتر توی بخش [«اضافه کردن شرط با
Match Guardها»](#adding-conditionals-with-match-guards)<!-- ignore -->
دربارهٔ match guardها حرف می‌زنیم.

<!-- Old headings. Do not remove or links may break. -->
<a id="multiple-patterns"></a>

<span id="matching-multiple-patterns"></span>
### match کردن با چندتا pattern

توی عبارت‌های `match` می‌تونید با سینتکس `|` با چندتا pattern match کنید، که
همون عملگر _یا_ (or) برای patternهاست. مثلاً توی کد زیر، مقدار `x` رو با
armهای match مقایسه می‌کنیم که اولیش یه گزینهٔ _یا_ داره، یعنی اگه مقدار `x`
با هر کدوم از مقدارهای اون arm جور باشه، کد همون arm اجرا می‌شه:

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/no-listing-02-multiple-patterns/src/main.rs:here}}
```

این کد `one or two` رو چاپ می‌کنه.

<span id="matching-ranges-of-values-with-"></span>
### match کردن با بازه‌ای از مقدارها با `..=`

سینتکس `..=` بهمون اجازه می‌ده با یه بازه از مقدارها که سر و تهش هم جزوشه
match کنیم. توی کد زیر، وقتی یه pattern با هر کدوم از مقدارهای توی بازهٔ
داده‌شده جور باشه، اون arm اجرا می‌شه:

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/no-listing-03-ranges/src/main.rs:here}}
```

اگه `x` برابر `1`، `2`، `3`، `4` یا `5` باشه، arm اول match می‌شه. این
سینتکس وقتی چندتا مقدار برای match کردن دارید، از بیان همین ایده با عملگر
`|` راحت‌تره؛ اگه از `|` استفاده می‌کردیم، باید `1 | 2 | 3 | 4 | 5` رو
می‌نوشتیم. نوشتن یه بازه خیلی کوتاه‌تره، مخصوصاً اگه بخوایم مثلاً با هر عددی
بین 1 و 1,000 match کنیم!

کامپایلر موقع کامپایل بررسی می‌کنه که بازه خالی نباشه، و چون تنها نوع‌هایی
که راست می‌تونه بگه بازه‌شون خالیه یا نه `char` و مقدارهای عددی هستن،
بازه‌ها فقط با مقدارهای عددی یا `char` مجازن.

اینم یه مثال با استفاده از بازه‌هایی از مقدارهای `char`:

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/no-listing-04-ranges-of-char/src/main.rs:here}}
```

راست می‌تونه بفهمه که `'c'` توی بازهٔ pattern اوله و `early ASCII letter` رو چاپ می‌کنه.

<span id="destructuring-to-break-apart-values"></span>
### Destructure کردن برای جدا کردن بخش‌های مقدارها

می‌تونیم با patternها structها، enumها و tupleها رو هم destructure کنیم تا
از بخش‌های مختلف این مقدارها استفاده کنیم. بیاید هر کدوم رو یکی‌یکی ببینیم.

<!-- Old headings. Do not remove or links may break. -->

<a id="destructuring-structs"></a>

<span id="structs"></span>
#### Structها

لیست 19-12 یه struct `Point` با دو تا field به اسم‌های `x` و `y` رو نشون
می‌ده که می‌تونیم با یه pattern و یه دستور `let` از هم بازش کنیم.

<Listing number="19-12" file-name="src/main.rs" caption="Destructuring a struct’s fields into separate variables">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-12/src/main.rs}}
```

</Listing>

این کد متغیرهای `a` و `b` رو می‌سازه که با مقدار fieldهای `x` و `y` از
struct `p` match می‌شن. این مثال نشون می‌ده که لازم نیست اسم متغیرهای توی
pattern با اسم fieldهای struct یکی باشه. ولی معمولاً اسم متغیرها رو با اسم
fieldها یکی می‌ذارن تا راحت‌تر یادشون بمونه کدوم متغیر از کدوم field اومده.
به خاطر همین استفادهٔ رایج، و چون نوشتن `let Point { x: x, y: y } = p;` کلی
تکرار داره، راست برای patternهایی که با fieldهای struct match می‌شن یه شکل
کوتاه داره: فقط کافیه اسم field struct رو بنویسید و متغیرهایی که از pattern
ساخته می‌شن همون اسم‌ها رو دارن. لیست 19-13 مثل کد لیست 19-12 رفتار می‌کنه،
ولی متغیرهایی که توی pattern `let` ساخته می‌شن به‌جای `a` و `b`، `x` و `y`
هستن.

<Listing number="19-13" file-name="src/main.rs" caption="Destructuring struct fields using struct field shorthand">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-13/src/main.rs}}
```

</Listing>

این کد متغیرهای `x` و `y` رو می‌سازه که با fieldهای `x` و `y` از متغیر `p`
match می‌شن. نتیجه اینه که متغیرهای `x` و `y` مقدارهای struct `p` رو دارن.

می‌تونیم به‌جای ساختن متغیر برای همهٔ fieldها، از لیترال‌ها هم به‌عنوان بخشی
از pattern struct استفاده کنیم. این کار بهمون اجازه می‌ده بعضی از fieldها رو
برای مقدارهای خاصی بررسی کنیم و در عین حال برای destructure کردن بقیهٔ
fieldها متغیر بسازیم.

توی لیست 19-14 یه عبارت `match` داریم که مقدارهای `Point` رو به سه حالت
تقسیم می‌کنه: نقطه‌هایی که درست روی محور `x` هستن (که وقتی درسته که
`y = 0`)، روی محور `y` هستن (`x = 0`)، یا روی هیچ‌کدوم از محورها نیستن.

<Listing number="19-14" file-name="src/main.rs" caption="Destructuring and matching literal values in one pattern">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-14/src/main.rs:here}}
```

</Listing>

arm اول با هر نقطه‌ای که روی محور `x` باشه match می‌شه، چون مشخص کرده که
field `y` وقتی جوره که مقدارش با لیترال `0` یکی باشه. این pattern بازم یه
متغیر `x` می‌سازه که می‌تونیم توی کد این arm ازش استفاده کنیم.

همین‌طور arm دوم با هر نقطه‌ای روی محور `y` match می‌شه، چون مشخص کرده که
field `x` وقتی جوره که مقدارش `0` باشه، و یه متغیر `y` هم برای مقدار field
`y` می‌سازه. arm سوم هیچ لیترالی مشخص نمی‌کنه، پس با هر `Point` دیگه‌ای
match می‌شه و برای هر دو field `x` و `y` متغیر می‌سازه.

توی این مثال، مقدار `p` با arm دوم match می‌شه، چون `x` برابر `0` هست، پس
این کد `On the y axis at 7` رو چاپ می‌کنه.

یادتون باشه که یه عبارت `match` بعد از پیدا کردن اولین pattern جور، دیگه
بقیهٔ armها رو بررسی نمی‌کنه؛ پس با اینکه `Point { x: 0, y: 0 }` هم روی محور
`x` هست و هم روی محور `y`، این کد فقط `On the x axis at 0` رو چاپ می‌کنه.

<!-- Old headings. Do not remove or links may break. -->

<a id="destructuring-enums"></a>

<span id="enums"></span>
#### Enumها

توی این کتاب enumها رو destructure کردیم (مثلاً توی لیست 6-5 فصل ۶)، ولی
هنوز صریح نگفتیم که pattern مربوط به destructure کردن یه enum متناظر با
شکلیه که دادهٔ ذخیره‌شده توی enum تعریف شده. به‌عنوان مثال، توی لیست 19-15
از enum `Message` لیست 6-2 استفاده می‌کنیم و یه `match` با patternهایی
می‌نویسیم که هر مقدار داخلی رو destructure می‌کنن.

<Listing number="19-15" file-name="src/main.rs" caption="Destructuring enum variants that hold different kinds of values">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-15/src/main.rs}}
```

</Listing>

این کد `Change color to red 0, green 160, and blue 255` رو چاپ می‌کنه. مقدار
`msg` رو عوض کنید تا اجرا شدن کد بقیهٔ armها رو ببینید.

برای variantهایی از enum که هیچ داده‌ای ندارن، مثل `Message::Quit`، مقدار رو
بیشتر از این نمی‌تونیم destructure کنیم. فقط می‌تونیم با خود مقدار لیترال
`Message::Quit` match کنیم و هیچ متغیری توی اون pattern نیست.

برای variantهایی از enum که شبیه structن، مثل `Message::Move`، می‌تونیم از
patternی شبیه همونی که برای match کردن structها می‌نویسیم استفاده کنیم. بعد
از اسم variant آکولاد می‌ذاریم و بعد fieldها رو با متغیرها می‌نویسیم تا
بخش‌ها رو جدا کنیم و توی کد این arm به کار ببریم. اینجا مثل لیست 19-13 از
شکل کوتاه استفاده می‌کنیم.

برای variantهایی از enum که شبیه tupleن، مثل `Message::Write` که یه tuple با
یه عنصر داره و `Message::ChangeColor` که یه tuple با سه تا عنصر داره،
pattern شبیه همونیه که برای match کردن tupleها می‌نویسیم. تعداد متغیرهای توی
pattern باید با تعداد عنصرهای variantای که داریم match می‌کنیم یکی باشه.

<!-- Old headings. Do not remove or links may break. -->

<a id="destructuring-nested-structs-and-enums"></a>

<span id="nested-structs-and-enums"></span>
#### Structها و Enumهای تودرتو

تا اینجا همهٔ مثال‌هامون structها یا enumها رو فقط توی یه سطح match می‌کردن،
ولی match کردن روی آیتم‌های تودرتو هم جواب می‌ده! مثلاً می‌تونیم کد لیست
19-15 رو بازسازی (refactor) کنیم تا توی پیام `ChangeColor` از رنگ‌های RGB و
HSV پشتیبانی کنه، همون‌طور که توی لیست 19-16 می‌بینید.

<Listing number="19-16" caption="Matching on nested enums">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-16/src/main.rs}}
```

</Listing>

pattern مربوط به arm اول توی عبارت `match` با یه variant
`Message::ChangeColor` از enum match می‌شه که یه variant `Color::Rgb` توشه؛
بعد pattern به سه تا مقدار داخلی `i32` bind می‌شه. pattern مربوط به arm دوم
هم با یه variant `Message::ChangeColor` match می‌شه، ولی enum داخلی به‌جاش
با `Color::Hsv` جوره. می‌تونیم این شرط‌های پیچیده رو توی یه عبارت `match`
بنویسیم، با اینکه پای دو تا enum وسطه.

<!-- Old headings. Do not remove or links may break. -->

<a id="destructuring-structs-and-tuples"></a>

<span id="structs-and-tuples"></span>
#### Structها و Tupleها

می‌تونیم patternهای destructure کردن رو به شکل‌های حتی پیچیده‌تری هم با هم
ترکیب و تودرتو کنیم. مثال زیر یه destructure پیچیده رو نشون می‌ده که توش
structها و tupleها رو داخل یه tuple گذاشتیم و همهٔ مقدارهای پایه‌ای رو ازش
بیرون می‌کشیم:

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/no-listing-05-destructuring-structs-and-tuples/src/main.rs:here}}
```

این کد بهمون اجازه می‌ده نوع‌های پیچیده رو به بخش‌های سازنده‌شون بشکنیم تا
بتونیم از مقدارهایی که برامون مهمن جداگانه استفاده کنیم.

destructure کردن با patternها یه راه راحته برای اینکه از بخش‌های مختلف
مقدارها، مثلاً مقدار هر field توی یه struct، جدا از هم استفاده کنیم.

<span id="ignoring-values-in-a-pattern"></span>
### نادیده گرفتن مقدارها توی یه Pattern

دیدید که گاهی نادیده گرفتن مقدارها توی یه pattern به درد می‌خوره، مثلاً توی
arm آخر یه `match`، تا یه حالت همه‌گیر داشته باشیم که در واقع هیچ کاری
نمی‌کنه ولی همهٔ مقدارهای ممکن باقی‌مونده رو در نظر می‌گیره. چندتا راه برای
نادیده گرفتن کل یه مقدار یا بخش‌هایی از اون توی یه pattern هست: استفاده از
pattern `_` (که دیدیدش)، استفاده از pattern `_` داخل یه pattern دیگه،
استفاده از اسمی که با خط زیرین شروع می‌شه، یا استفاده از `..` برای نادیده
گرفتن بخش‌های باقی‌موندهٔ یه مقدار. بیاید ببینیم چطور و چرا از هر کدوم از
این patternها استفاده کنیم.

<!-- Old headings. Do not remove or links may break. -->

<a id="ignoring-an-entire-value-with-_"></a>

<span id="an-entire-value-with-_"></span>
#### کل یه مقدار با `_`

از خط زیرین به‌عنوان یه pattern wildcard استفاده کردیم که با هر مقداری match
می‌شه ولی به مقدار bind نمی‌شه. این مخصوصاً به‌عنوان arm آخر یه عبارت
`match` به درد می‌خوره، ولی می‌تونیم توی هر patternی ازش استفاده کنیم، از
جمله پارامترهای تابع، همون‌طور که توی لیست 19-17 می‌بینید.

<Listing number="19-17" file-name="src/main.rs" caption="Using `_` in a function signature">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-17/src/main.rs}}
```

</Listing>

این کد مقدار `3` که به‌عنوان آرگومان اول پاس داده شده رو کاملاً نادیده
می‌گیره و `This code only uses the y parameter: 4` رو چاپ می‌کنه.

توی بیشتر موارد، وقتی دیگه یه پارامتر خاص تابع رو لازم ندارید، امضا رو عوض
می‌کنید تا پارامتر استفاده‌نشده توش نباشه. نادیده گرفتن یه پارامتر تابع
مخصوصاً وقتی به درد می‌خوره که مثلاً دارید یه trait رو پیاده‌سازی می‌کنید و
یه امضای نوع خاص لازم دارید، ولی بدنهٔ تابع توی پیاده‌سازی شما یکی از
پارامترها رو لازم نداره. این‌طوری دیگه هشدار کامپایلر دربارهٔ پارامترهای
استفاده‌نشدهٔ تابع رو نمی‌گیرید، در حالی که اگه به‌جاش یه اسم می‌ذاشتید
می‌گرفتید.

<!-- Old headings. Do not remove or links may break. -->

<a id="ignoring-parts-of-a-value-with-a-nested-_"></a>

<span id="parts-of-a-value-with-a-nested-_"></span>
#### بخش‌هایی از یه مقدار با `_` تودرتو

می‌تونیم از `_` داخل یه pattern دیگه هم استفاده کنیم تا فقط بخشی از یه مقدار
رو نادیده بگیریم؛ مثلاً وقتی می‌خوایم فقط بخشی از یه مقدار رو بررسی کنیم ولی
توی کد متناظری که می‌خوایم اجرا بشه، بقیهٔ بخش‌ها به کارمون نمیان. لیست
19-18 کدی رو نشون می‌ده که مسئول مدیریت مقدار یه تنظیمه. نیاز کسب‌وکار اینه
که کاربر نتونه سفارشی‌سازی موجود یه تنظیم رو بازنویسی کنه، ولی بتونه تنظیم
رو خالی کنه و اگه الان خالیه بهش مقدار بده.

<Listing number="19-18" caption="Using an underscore within patterns that match `Some` variants when we don’t need to use the value inside the `Some`">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-18/src/main.rs:here}}
```

</Listing>

این کد اول `Can't overwrite an existing customized value` و بعد
`setting is Some(5)` رو چاپ می‌کنه. توی arm اول match، لازم نیست با مقدارهای
داخل هیچ‌کدوم از variantهای `Some` match کنیم یا ازشون استفاده کنیم، ولی
باید حالتی رو بررسی کنیم که `setting_value` و `new_setting_value` هر دو
variant `Some` باشن. توی اون حالت، دلیل اینکه `setting_value` رو تغییر
نمی‌دیم چاپ می‌کنیم و اونم تغییر نمی‌کنه.

توی همهٔ حالت‌های دیگه (اگه `setting_value` یا `new_setting_value` برابر
`None` باشه) که با pattern `_` توی arm دوم بیان شدن، می‌خوایم
`new_setting_value` بشه `setting_value`.

می‌تونیم توی چند جای یه pattern هم از خط زیرین استفاده کنیم تا مقدارهای خاصی
رو نادیده بگیریم. لیست 19-19 یه مثال از نادیده گرفتن مقدار دوم و چهارم یه
tuple پنج‌تایی رو نشون می‌ده.

<Listing number="19-19" caption="Ignoring multiple parts of a tuple">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-19/src/main.rs:here}}
```

</Listing>

این کد `Some numbers: 2, 8, 32` رو چاپ می‌کنه و مقدارهای `4` و `16` نادیده
گرفته می‌شن.

<!-- Old headings. Do not remove or links may break. -->

<a id="ignoring-an-unused-variable-by-starting-its-name-with-_"></a>

<span id="an-unused-variable-by-starting-its-name-with-_"></span>
#### یه متغیر استفاده‌نشده، با شروع اسمش با `_`

اگه یه متغیر بسازید ولی هیچ‌جا ازش استفاده نکنید، راست معمولاً یه هشدار
می‌ده، چون متغیر استفاده‌نشده می‌تونه یه باگ باشه. ولی گاهی خوبه که بتونید
متغیری بسازید که فعلاً ازش استفاده نمی‌کنید، مثلاً وقتی دارید یه نمونهٔ
اولیه می‌سازید یا تازه یه پروژه رو شروع کردید. توی این موقعیت، می‌تونید با
شروع کردن اسم متغیر با یه خط زیرین، به راست بگید دربارهٔ اون متغیر
استفاده‌نشده هشدار نده. توی لیست 19-20 دو تا متغیر استفاده‌نشده می‌سازیم،
ولی وقتی این کد رو کامپایل کنیم، باید فقط دربارهٔ یکیشون هشدار بگیریم.

<Listing number="19-20" file-name="src/main.rs" caption="Starting a variable name with an underscore to avoid getting unused variable warnings">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-20/src/main.rs}}
```

</Listing>

اینجا یه هشدار دربارهٔ استفاده نکردن از متغیر `y` می‌گیریم، ولی دربارهٔ
استفاده نکردن از `_x` هشداری نمی‌گیریم.

دقت کنید که بین استفاده از `_` تنها و استفاده از اسمی که با خط زیرین شروع
می‌شه یه فرق ظریف هست. سینتکس `_x` هنوز مقدار رو به متغیر bind می‌کنه، ولی
`_` اصلاً bind نمی‌کنه. برای نشون دادن موردی که این فرق مهمه، لیست 19-21
بهمون یه خطا می‌ده.

<Listing number="19-21" caption="An unused variable starting with an underscore still binds the value, which might take ownership of the value.">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-21/src/main.rs:here}}
```

</Listing>

خطا می‌گیریم چون مقدار `s` بازم به `_s` move می‌شه و این نمی‌ذاره دوباره از
`s` استفاده کنیم. ولی استفاده از خط زیرین تنها هیچ‌وقت به مقدار bind نمی‌شه.
لیست 19-22 بدون هیچ خطایی کامپایل می‌شه، چون `s` به `_` move نمی‌شه.

<Listing number="19-22" caption="Using an underscore does not bind the value.">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-22/src/main.rs:here}}
```

</Listing>

این کد بدون مشکل کار می‌کنه، چون هیچ‌وقت `s` رو به چیزی bind نمی‌کنیم؛ پس
move نمی‌شه.

<a id="ignoring-remaining-parts-of-a-value-with-"></a>

<span id="remaining-parts-of-a-value-with-"></span>
#### بخش‌های باقی‌موندهٔ یه مقدار با `..`

برای مقدارهایی که بخش‌های زیادی دارن، می‌تونیم با سینتکس `..` از بخش‌های
خاصی استفاده کنیم و بقیه رو نادیده بگیریم، بدون اینکه لازم باشه برای هر
مقداری که نادیده می‌گیریم یه خط زیرین بذاریم. pattern `..` هر بخشی از یه مقدار
که صریح توی بقیهٔ pattern باهاش match نکردیم رو نادیده می‌گیره. توی لیست
19-23 یه struct `Point` داریم که یه مختصات توی فضای سه‌بعدی رو نگه می‌داره.
توی عبارت `match` فقط می‌خوایم با مختصات `x` کار کنیم و مقدارهای fieldهای
`y` و `z` رو نادیده بگیریم.

<Listing number="19-23" caption="Ignoring all fields of a `Point` except for `x` by using `..`">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-23/src/main.rs:here}}
```

</Listing>

مقدار `x` رو می‌نویسیم و بعد فقط pattern `..` رو می‌ذاریم. این از نوشتن
`y: _` و `z: _` سریع‌تره، مخصوصاً وقتی با structهایی کار می‌کنیم که کلی
field دارن و فقط یکی دو تا field به کارمون میان.

سینتکس `..` به هر تعداد مقداری که لازم باشه باز می‌شه. لیست 19-24 نشون می‌ده
چطور از `..` با یه tuple استفاده کنیم.

<Listing number="19-24" file-name="src/main.rs" caption="Matching only the first and last values in a tuple and ignoring all other values">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-24/src/main.rs}}
```

</Listing>

توی این کد، مقدار اول و آخر با `first` و `last` match می‌شن. `..` با همهٔ
چیزهای وسط match می‌شه و نادیده‌شون می‌گیره.

ولی استفاده از `..` نباید مبهم باشه. اگه معلوم نباشه کدوم مقدارها قراره
match بشن و کدوم‌ها نادیده گرفته بشن، راست بهمون خطا می‌ده. لیست 19-25 یه
مثال از استفادهٔ مبهم از `..` رو نشون می‌ده، پس کامپایل نمی‌شه.

<Listing number="19-25" file-name="src/main.rs" caption="An attempt to use `..` in an ambiguous way">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-25/src/main.rs}}
```

</Listing>

وقتی این مثال رو کامپایل می‌کنیم، این خطا رو می‌گیریم:

```console
{{#include ../listings/ch19-patterns-and-matching/listing-19-25/output.txt}}
```

راست نمی‌تونه تشخیص بده قبل از match کردن یه مقدار با `second` چندتا مقدار
توی tuple رو نادیده بگیره و بعد از اون چندتا مقدار دیگه رو. این کد می‌تونه
یعنی می‌خوایم `2` رو نادیده بگیریم، `second` رو به `4` bind کنیم و بعد `8`،
`16` و `32` رو نادیده بگیریم؛ یا می‌خوایم `2` و `4` رو نادیده بگیریم،
`second` رو به `8` bind کنیم و بعد `16` و `32` رو نادیده بگیریم؛ و همین‌طور
تا آخر. اسم متغیر `second` هیچ معنی خاصی برای راست نداره، پس خطای کامپایلر
می‌گیریم، چون استفاده از `..` توی دو جا به این شکل مبهمه.

<!-- Old headings. Do not remove or links may break. -->

<a id="extra-conditionals-with-match-guards"></a>

<span id="adding-conditionals-with-match-guards"></span>
### اضافه کردن شرط با Match Guardها

یه _match guard_ یه شرط `if` اضافه‌ست که بعد از pattern توی یه arm از
`match` نوشته می‌شه و برای اینکه اون arm انتخاب بشه، اونم باید برقرار باشه.
match guardها برای بیان ایده‌های پیچیده‌تر از چیزی که یه pattern به‌تنهایی
اجازه می‌ده به درد می‌خورن. ولی دقت کنید که فقط توی عبارت‌های `match` در
دسترسن، نه توی عبارت‌های `if let` یا `while let`.

این شرط می‌تونه از متغیرهایی استفاده کنه که توی pattern ساخته شدن. لیست
19-26 یه `match` رو نشون می‌ده که arm اولش pattern `Some(x)` رو داره و یه
match guard به شکل `if x % 2 == 0` هم داره (که اگه عدد زوج باشه `true`
می‌شه).

<Listing number="19-26" caption="Adding a match guard to a pattern">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-26/src/main.rs:here}}
```

</Listing>

این مثال `The number 4 is even` رو چاپ می‌کنه. وقتی `num` با pattern توی arm
اول مقایسه می‌شه، جوره، چون `Some(4)` با `Some(x)` match می‌شه. بعد match
guard بررسی می‌کنه که باقی‌موندهٔ تقسیم `x` بر 2 برابر 0 هست یا نه، و چون
هست، arm اول انتخاب می‌شه.

اگه `num` به‌جاش `Some(5)` بود، match guard توی arm اول `false` می‌شد، چون
باقی‌موندهٔ تقسیم 5 بر 2 برابر 1 هست که با 0 برابر نیست. بعد راست می‌رفت
سراغ arm دوم که match می‌شد، چون arm دوم match guard نداره و برای همین با هر
variant `Some` جوره.

هیچ راهی نیست که شرط `if x % 2 == 0` رو داخل یه pattern بیان کنیم، پس match
guard بهمون امکان بیان این منطق رو می‌ده. عیب این قدرت بیان اضافه اینه که
وقتی پای عبارت‌های match guard وسطه، کامپایلر سعی نمی‌کنه کامل بودن رو بررسی
کنه.

وقتی دربارهٔ لیست 19-11 حرف می‌زدیم، گفتیم که می‌تونیم با match guardها مشکل
shadow شدن توی pattern رو حل کنیم. یادتون هست که به‌جای استفاده از متغیر
بیرون `match`، توی pattern عبارت `match` یه متغیر جدید ساختیم. اون متغیر
جدید یعنی نمی‌تونستیم مقدار رو با متغیر بیرونی مقایسه کنیم. لیست 19-27 نشون
می‌ده چطور می‌تونیم با یه match guard این مشکل رو حل کنیم.

<Listing number="19-27" file-name="src/main.rs" caption="Using a match guard to test for equality with an outer variable">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-27/src/main.rs}}
```

</Listing>

این کد حالا `Default case, x = Some(5)` رو چاپ می‌کنه. pattern توی arm دوم
match متغیر `y` جدیدی معرفی نمی‌کنه که `y` بیرونی رو shadow کنه، یعنی
می‌تونیم توی match guard از `y` بیرونی استفاده کنیم. به‌جای اینکه pattern رو
`Some(y)` بنویسیم، که `y` بیرونی رو shadow می‌کرد، `Some(n)` می‌نویسیم. این
یه متغیر جدید `n` می‌سازه که هیچی رو shadow نمی‌کنه، چون بیرون `match`
متغیری به اسم `n` نیست.

match guard `if n == y` یه pattern نیست و برای همین متغیر جدیدی معرفی
نمی‌کنه. این `y` _همون_ `y` بیرونیه، نه یه `y` جدید که shadowش کرده باشه، و
می‌تونیم با مقایسهٔ `n` با `y` دنبال مقداری بگردیم که با `y` بیرونی برابر
باشه.

می‌تونید توی یه match guard از عملگر _یا_ یعنی `|` هم استفاده کنید تا چندتا
pattern مشخص کنید؛ شرط match guard روی همهٔ patternها اعمال می‌شه. لیست
19-28 اولویت رو وقتی نشون می‌ده که patternی که از `|` استفاده می‌کنه با یه
match guard ترکیب بشه. بخش مهم این مثال اینه که match guard `if y` روی `4`،
`5` _و_ `6` اعمال می‌شه، با اینکه شاید به نظر بیاد `if y` فقط روی `6` اعمال
می‌شه.

<Listing number="19-28" caption="Combining multiple patterns with a match guard">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-28/src/main.rs:here}}
```

</Listing>

شرط match می‌گه که این arm فقط وقتی جوره که مقدار `x` برابر `4`، `5` یا `6`
باشه _و_ `y` هم `true` باشه. وقتی این کد اجرا می‌شه، pattern arm اول match
می‌شه چون `x` برابر `4` هست، ولی match guard `if y` برابر `false` هست، پس
arm اول انتخاب نمی‌شه. کد می‌ره سراغ arm دوم که match می‌شه و این برنامه
`no` رو چاپ می‌کنه. دلیلش اینه که شرط `if` روی کل pattern `4 | 5 | 6` اعمال
می‌شه، نه فقط روی مقدار آخر یعنی `6`. به عبارت دیگه، اولویت یه match guard
نسبت به یه pattern این‌طوریه:

```text
(4 | 5 | 6) if y => ...
```

نه این‌طوری:

```text
4 | 5 | (6 if y) => ...
```

بعد از اجرای کد، رفتار اولویت معلومه: اگه match guard فقط روی مقدار آخر
فهرستی که با عملگر `|` نوشته شده اعمال می‌شد، اون arm جور می‌شد و برنامه
`yes` رو چاپ می‌کرد.

<!-- Old headings. Do not remove or links may break. -->

<a id="-bindings"></a>

<span id="using--bindings"></span>
### استفاده از Bindingهای `@`

عملگر _at_ یعنی `@` بهمون اجازه می‌ده متغیری بسازیم که یه مقدار رو نگه
می‌داره، همون موقعی که داریم اون مقدار رو برای match شدن با یه pattern بررسی
می‌کنیم. توی لیست 19-29 می‌خوایم بررسی کنیم که field `id` توی
`Message::Hello` در بازهٔ `3..=7` باشه. می‌خوایم مقدار رو به متغیر `id` هم
bind کنیم تا بتونیم توی کد مربوط به اون arm ازش استفاده کنیم.

<Listing number="19-29" caption="Using `@` to bind to a value in a pattern while also testing it">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-29/src/main.rs:here}}
```

</Listing>

این مثال `Found an id in range: 5` رو چاپ می‌کنه. با نوشتن `id @` قبل از
بازهٔ `3..=7`، هر مقداری که با بازه جور بوده رو توی یه متغیر به اسم `id`
می‌گیریم و هم‌زمان بررسی هم می‌کنیم که مقدار با pattern بازه match بشه.

توی arm دوم که توی patternش فقط یه بازه نوشتیم، کد مربوط به arm متغیری نداره
که مقدار واقعی field `id` توش باشه. مقدار field `id` می‌تونست 10، 11 یا 12
باشه، ولی کدی که همراه اون patternه نمی‌دونه کدومه. کد اون pattern نمی‌تونه
از مقدار field `id` استفاده کنه، چون مقدار `id` رو توی یه متغیر ذخیره
نکردیم.

توی arm آخر که یه متغیر بدون بازه نوشتیم، مقدار رو توی یه متغیر به اسم `id`
داریم و می‌تونیم توی کد arm ازش استفاده کنیم. دلیلش اینه که از سینتکس کوتاه
field توی struct استفاده کردیم. ولی توی این arm، برخلاف دو تا arm اول، هیچ
بررسی‌ای روی مقدار field `id` انجام ندادیم: هر مقداری با این pattern match
می‌شه.

استفاده از `@` بهمون اجازه می‌ده توی یه pattern هم یه مقدار رو بررسی کنیم و
هم توی یه متغیر ذخیره‌ش کنیم.

<span id="summary"></span>
## خلاصه

patternهای راست برای تشخیص دادن انواع مختلف داده از هم خیلی به درد می‌خورن.
وقتی توی عبارت‌های `match` استفاده بشن، راست مطمئن می‌شه که patternهاتون
همهٔ مقدارهای ممکن رو پوشش می‌دن، وگرنه برنامه‌تون کامپایل نمی‌شه. patternها
توی دستورهای `let` و پارامترهای تابع، این ساختارها رو مفیدتر می‌کنن و اجازه
می‌دن مقدارها رو به بخش‌های کوچیک‌تر بشکنیم و اون بخش‌ها رو به متغیرها بدیم.
می‌تونیم بسته به نیازمون patternهای ساده یا پیچیده بسازیم.

حالا برای فصل یکی مونده به آخر کتاب، می‌ریم سراغ بعضی از جنبه‌های پیشرفتهٔ
ویژگی‌های مختلف راست.
