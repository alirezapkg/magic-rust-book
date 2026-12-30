<span id="defining-and-instantiating-structs"></span>
## تعریف و نمونه‌سازی Structها

structها شبیه tupleهایی هستن که توی بخش [«نوع Tuple»][tuples]<!-- ignore --> دیدیم، چون هر دو چندتا مقدار مرتبط رو نگه می‌دارن. مثل tupleها، بخش‌های یه struct هم می‌تونن نوع‌های مختلفی داشته باشن. ولی برخلاف tupleها، توی struct برای هر تیکهٔ داده اسم می‌ذارید تا معلوم باشه مقدارها چه معنی‌ای دارن. همین اسم‌ها باعث می‌شن structها از tupleها انعطاف‌پذیرتر باشن: برای مشخص کردن مقدارهای یه نمونه یا دسترسی بهشون، لازم نیست به ترتیب داده‌ها تکیه کنید.

برای تعریف یه struct، کلیدواژهٔ `struct` رو می‌نویسیم و برای کل struct یه اسم می‌ذاریم. اسم struct باید نشون بده تیکه‌های داده‌ای که کنار هم گذاشته شدن چه معنی‌ای دارن. بعد، داخل آکولادها، اسم و نوع تیکه‌های داده رو تعریف می‌کنیم که بهشون می‌گیم _field_. مثلاً لیست 5-1 یه struct رو نشون می‌ده که اطلاعات یه حساب کاربری رو ذخیره می‌کنه.

<Listing number="5-1" file-name="src/main.rs" caption="تعریف struct `User`">

```rust
{{#rustdoc_include ../listings/ch05-using-structs-to-structure-related-data/listing-05-01/src/main.rs:here}}
```

</Listing>

برای استفاده از struct بعد از تعریفش، یه _نمونه_ ازش می‌سازیم و برای هر field یه مقدار مشخص تعیین می‌کنیم. برای ساختن نمونه، اسم struct رو می‌نویسیم و بعدش آکولادهایی میاریم که جفت‌های _`key: value`_ توشونه؛ keyها اسم fieldها هستن و valueها داده‌ای که می‌خوایم توی اون fieldها ذخیره کنیم. لازم نیست fieldها رو به همون ترتیبی بنویسیم که توی struct اعلان کردیم. به عبارت دیگه، تعریف struct مثل یه قالب کلی برای نوعه و نمونه‌ها اون قالب رو با دادهٔ مشخص پر می‌کنن تا مقدارهایی از اون نوع بسازن. مثلاً می‌تونیم یه کاربر مشخص رو مثل لیست 5-2 اعلان کنیم.

<Listing number="5-2" file-name="src/main.rs" caption="ساختن یه نمونه از struct `User`">

```rust
{{#rustdoc_include ../listings/ch05-using-structs-to-structure-related-data/listing-05-02/src/main.rs:here}}
```

</Listing>

برای گرفتن یه مقدار مشخص از struct، از نقطه استفاده می‌کنیم. مثلاً برای دسترسی به آدرس ایمیل این کاربر می‌نویسیم `user1.email`. اگه نمونه mutable باشه، می‌تونیم با همین نقطه و مقدار دادن به یه field مشخص، مقدارش رو عوض کنیم. لیست 5-3 نشون می‌ده چطور مقدار field `email` رو توی یه نمونهٔ mutable از `User` تغییر بدیم.

<Listing number="5-3" file-name="src/main.rs" caption="تغییر مقدار field `email` توی یه نمونهٔ `User`">

```rust
{{#rustdoc_include ../listings/ch05-using-structs-to-structure-related-data/listing-05-03/src/main.rs:here}}
```

</Listing>

دقت کنید که کل نمونه باید mutable باشه؛ راست اجازه نمی‌ده فقط بعضی از fieldها رو mutable کنیم. مثل هر عبارت دیگه‌ای، می‌تونیم نمونهٔ جدید struct رو به‌عنوان آخرین عبارت بدنهٔ تابع بسازیم تا به‌طور ضمنی برگردونده بشه.

لیست 5-4 یه تابع `build_user` رو نشون می‌ده که با email و username داده‌شده یه نمونهٔ `User` برمی‌گردونه. field `active` مقدار `true` می‌گیره و `sign_in_count` مقدار `1`.

<Listing number="5-4" file-name="src/main.rs" caption="تابع `build_user` که یه email و username می‌گیره و یه نمونهٔ `User` برمی‌گردونه">

```rust
{{#rustdoc_include ../listings/ch05-using-structs-to-structure-related-data/listing-05-04/src/main.rs:here}}
```

</Listing>

منطقیه که اسم پارامترهای تابع رو مثل اسم fieldهای struct بذاریم، ولی اینکه مجبور باشیم اسم fieldها و متغیرهای `email` و `username` رو تکرار کنیم یه کم خسته‌کننده‌ست. اگه struct تعداد field بیشتری داشت، تکرار هر اسم از این هم اعصاب‌خردکن‌تر می‌شد. خوشبختانه یه راه کوتاه و راحت هست!

<!-- Old headings. Do not remove or links may break. -->

<a id="using-the-field-init-shorthand-when-variables-and-fields-have-the-same-name"></a>

<span id="using-the-field-init-shorthand"></span>
### استفاده از Field Init Shorthand

چون توی لیست 5-4 اسم پارامترها و اسم fieldهای struct دقیقاً یکیه، می‌تونیم با سینتکس _field init shorthand_ تابع `build_user` رو طوری بازنویسی کنیم که دقیقاً همون رفتار رو داشته باشه ولی تکرار `username` و `email` رو نداشته باشه، همون‌طور که توی لیست 5-5 می‌بینید.

<Listing number="5-5" file-name="src/main.rs" caption="تابع `build_user` که از field init shorthand استفاده می‌کنه، چون پارامترهای `username` و `email` هم‌اسم fieldهای struct هستن">

```rust
{{#rustdoc_include ../listings/ch05-using-structs-to-structure-related-data/listing-05-05/src/main.rs:here}}
```

</Listing>

اینجا داریم یه نمونهٔ جدید از struct `User` می‌سازیم که یه field به اسم `email` داره. می‌خوایم مقدار field `email` رو برابر مقدار پارامتر `email` از تابع `build_user` بذاریم. چون field `email` و پارامتر `email` هم‌اسمن، کافیه به‌جای `email: email` فقط بنویسیم `email`.

<!-- Old headings. Do not remove or links may break. -->

<a id="creating-instances-from-other-instances-with-struct-update-syntax"></a>

<span id="creating-instances-with-struct-update-syntax"></span>
### ساختن نمونه‌ها با Struct Update Syntax

خیلی وقت‌ها لازم می‌شه یه نمونهٔ جدید از یه struct بسازیم که بیشتر مقدارهاش از یه نمونهٔ دیگه از همون نوع بیاد، ولی بعضی‌هاشون عوض بشه. این کار رو می‌تونید با struct update syntax انجام بدید.

اول توی لیست 5-6 نشون می‌دیم چطور یه نمونهٔ جدید `User` رو توی `user2` به روش معمولی و بدون update syntax بسازیم. برای `email` یه مقدار جدید می‌ذاریم ولی بقیه رو از همون مقدارهای `user1` برمی‌داریم که توی لیست 5-2 ساختیم.

<Listing number="5-6" file-name="src/main.rs" caption="ساختن یه نمونهٔ جدید `User` با همهٔ مقدارهای `user1` به‌جز یکی">

```rust
{{#rustdoc_include ../listings/ch05-using-structs-to-structure-related-data/listing-05-06/src/main.rs:here}}
```

</Listing>

با struct update syntax می‌تونیم با کد کمتری به همون نتیجه برسیم، همون‌طور که توی لیست 5-7 می‌بینید. سینتکس `..` مشخص می‌کنه fieldهای باقی‌مونده که صریح مقداردهی نشدن، باید همون مقدار fieldهای نمونهٔ داده‌شده رو داشته باشن.

<Listing number="5-7" file-name="src/main.rs" caption="استفاده از struct update syntax برای دادن مقدار جدید `email` به یه نمونهٔ `User` و برداشتن بقیهٔ مقدارها از `user1`">

```rust
{{#rustdoc_include ../listings/ch05-using-structs-to-structure-related-data/listing-05-07/src/main.rs:here}}
```

</Listing>

کد لیست 5-7 هم یه نمونه توی `user2` می‌سازه که مقدار `email` متفاوتی داره ولی مقدار fieldهای `username`، `active` و `sign_in_count` رو از `user1` گرفته. `..user1` باید آخر بیاد تا مشخص کنه هر field باقی‌مونده باید مقدارش رو از field متناظرش توی `user1` بگیره، ولی می‌تونیم برای هر تعداد field که بخوایم و به هر ترتیبی مقدار مشخص کنیم، فرقی هم نمی‌کنه ترتیب fieldها توی تعریف struct چی باشه.

دقت کنید که struct update syntax مثل انتساب از `=` استفاده می‌کنه؛ چون داده رو move می‌کنه، درست مثل چیزی که توی بخش [«تعامل متغیرها و داده با Move»][move]<!-- ignore --> دیدیم. توی این مثال بعد از ساختن `user2` دیگه نمی‌تونیم از `user1` استفاده کنیم، چون `String` توی field `username` از `user1` به `user2` move شده. اگه به `user2` برای هر دوی `email` و `username` مقدار `String` جدید می‌دادیم و فقط از مقدارهای `active` و `sign_in_count` نمونهٔ `user1` استفاده می‌کردیم، اون‌وقت `user1` بعد از ساختن `user2` هم معتبر می‌موند. هم `active` و هم `sign_in_count` نوع‌هایی دارن که trait `Copy` رو پیاده‌سازی می‌کنن، پس همون رفتاری که توی بخش [«دادهٔ فقط روی Stack: Copy»][copy]<!-- ignore --> گفتیم اینجا هم صدق می‌کنه. توی این مثال هنوز می‌تونیم از `user1.email` هم استفاده کنیم، چون مقدارش از `user1` move نشده.

<!-- Old headings. Do not remove or links may break. -->

<a id="using-tuple-structs-without-named-fields-to-create-different-types"></a>

<span id="creating-different-types-with-tuple-structs"></span>
### ساختن نوع‌های مختلف با Tuple Structها

راست از structهایی که شبیه tuple هستن هم پشتیبانی می‌کنه که بهشون می‌گن _tuple struct_. tuple structها اون معنای اضافه‌ای رو که اسم struct میاره دارن، ولی fieldهاشون اسم ندارن و فقط نوع دارن. tuple structها وقتی به درد می‌خورن که بخواید برای کل tuple یه اسم بذارید و اون رو به نوعی متفاوت از tupleهای دیگه تبدیل کنید، و وقتی که اسم گذاشتن روی تک‌تک fieldها مثل یه struct معمولی، زیاده‌گویی یا اضافی باشه.

برای تعریف یه tuple struct، با کلیدواژهٔ `struct` و اسم struct شروع کنید و بعدش نوع‌های توی tuple رو بنویسید. مثلاً اینجا دو تا tuple struct به اسم `Color` و `Point` تعریف می‌کنیم و ازشون استفاده می‌کنیم:

<Listing file-name="src/main.rs">

```rust
{{#rustdoc_include ../listings/ch05-using-structs-to-structure-related-data/no-listing-01-tuple-structs/src/main.rs}}
```

</Listing>

دقت کنید که مقدارهای `black` و `origin` نوع‌های متفاوتی دارن، چون نمونه‌هایی از tuple structهای متفاوتن. هر struct که تعریف می‌کنید نوع خودشه، حتی اگه نوع fieldهای توی structها یکی باشه. مثلاً تابعی که پارامتری از نوع `Color` می‌گیره نمی‌تونه یه `Point` رو به‌عنوان آرگومان بگیره، با اینکه هر دو نوع از سه تا مقدار `i32` تشکیل شدن. جدا از این، نمونه‌های tuple struct شبیه tuple هستن: می‌تونید اون‌ها رو به تیکه‌های جداشون destructure کنید و با یه `.` و بعدش index، به هر مقدار دسترسی پیدا کنید. برخلاف tupleها، موقع destructure کردن tuple structها باید اسم نوع struct رو هم بنویسید. مثلاً می‌نویسیم `let Point(x, y, z) = origin;` تا مقدارهای نقطهٔ `origin` رو به متغیرهای `x`، `y` و `z` destructure کنیم.

<!-- Old headings. Do not remove or links may break. -->

<a id="unit-like-structs-without-any-fields"></a>

<span id="defining-unit-like-structs"></span>
### تعریف Unit-Like Structها

می‌تونید structهایی هم تعریف کنید که هیچ fieldی ندارن! به این‌ها می‌گن _unit-like struct_، چون رفتارشون شبیه `()` هست، همون نوع unit که توی بخش [«نوع Tuple»][tuples]<!-- ignore --> گفتیم. unit-like structها وقتی به درد می‌خورن که لازمه یه trait رو روی یه نوع پیاده‌سازی کنید ولی داده‌ای ندارید که بخواید توی خود اون نوع ذخیره کنید. traitها رو توی فصل ۱۰ بررسی می‌کنیم. این یه مثال از اعلان و نمونه‌سازی یه unit struct به اسم `AlwaysEqual` هست:

<Listing file-name="src/main.rs">

```rust
{{#rustdoc_include ../listings/ch05-using-structs-to-structure-related-data/no-listing-04-unit-like-structs/src/main.rs}}
```

</Listing>

برای تعریف `AlwaysEqual`، کلیدواژهٔ `struct` رو می‌نویسیم، بعد اسمی که می‌خوایم و بعد یه نقطه‌ویرگول. نه آکولاد لازمه نه پرانتز! بعد می‌تونیم به شکل مشابهی یه نمونه از `AlwaysEqual` رو توی متغیر `subject` بگیریم: با همون اسمی که تعریف کردیم، بدون آکولاد و پرانتز. فرض کنید بعداً می‌خوایم رفتاری برای این نوع پیاده‌سازی کنیم که هر نمونهٔ `AlwaysEqual` همیشه با هر نمونه از هر نوع دیگه‌ای برابر باشه، شاید برای اینکه موقع تست یه نتیجهٔ مشخص داشته باشیم. برای پیاده‌سازی این رفتار به هیچ داده‌ای نیاز نداریم! توی فصل ۱۰ می‌بینید چطور trait تعریف کنید و روی هر نوعی، از جمله unit-like structها، پیاده‌سازیش کنید.

<span id="ownership-of-struct-data"></span>
> ### مالکیت دادهٔ Struct
>
> توی تعریف struct `User` توی لیست 5-1، به‌جای نوع string slice یعنی `&str`، از نوع مالک‌دار `String` استفاده کردیم. این یه انتخاب آگاهانه‌ست، چون می‌خوایم هر نمونه از این struct مالک همهٔ داده‌هاش باشه و اون داده‌ها تا وقتی کل struct معتبره، معتبر بمونن.
>
> structها می‌تونن reference به داده‌ای که مال یه چیز دیگه‌ست هم ذخیره کنن، ولی برای این کار باید از _lifetimeها_ استفاده کرد؛ یه قابلیت راست که توی فصل ۱۰ درباره‌ش حرف می‌زنیم. lifetimeها تضمین می‌کنن داده‌ای که struct بهش reference داره تا وقتی struct معتبره، معتبر بمونه. فرض کنید سعی کنید بدون مشخص کردن lifetime یه reference توی struct ذخیره کنید، مثل این کد توی *src/main.rs*؛ کار نمی‌کنه:
>
> <Listing file-name="src/main.rs">
>
> <!-- CAN'T EXTRACT SEE https://github.com/rust-lang/mdBook/issues/1127 -->
>
> ```rust,ignore,does_not_compile
> struct User {
>     active: bool,
>     username: &str,
>     email: &str,
>     sign_in_count: u64,
> }
>
> fn main() {
>     let user1 = User {
>         active: true,
>         username: "someusername123",
>         email: "someone@example.com",
>         sign_in_count: 1,
>     };
> }
> ```
>
> </Listing>
>
> کامپایلر گله می‌کنه که به lifetime specifier نیاز داره:
>
> ```console
> $ cargo run
>    Compiling structs v0.1.0 (file:///projects/structs)
> error[E0106]: missing lifetime specifier
>  --> src/main.rs:3:15
>   |
> 3 |     username: &str,
>   |               ^ expected named lifetime parameter
>   |
> help: consider introducing a named lifetime parameter
>   |
> 1 ~ struct User<'a> {
> 2 |     active: bool,
> 3 ~     username: &'a str,
>   |
>
> error[E0106]: missing lifetime specifier
>  --> src/main.rs:4:12
>   |
> 4 |     email: &str,
>   |            ^ expected named lifetime parameter
>   |
> help: consider introducing a named lifetime parameter
>   |
> 1 ~ struct User<'a> {
> 2 |     active: bool,
> 3 |     username: &str,
> 4 ~     email: &'a str,
>   |
>
> For more information about this error, try `rustc --explain E0106`.
> error: could not compile `structs` (bin "structs") due to 2 previous errors
> ```
>
> توی فصل ۱۰ می‌گیم چطور این خطاها رو درست کنید تا بتونید referenceها رو توی structها ذخیره کنید، ولی فعلاً این‌جور خطاها رو با استفاده از نوع‌های مالک‌دار مثل `String` به‌جای referenceهایی مثل `&str` برطرف می‌کنیم.

<!-- manual-regeneration
for the error above
after running update-rustc.sh:
pbcopy < listings/ch05-using-structs-to-structure-related-data/no-listing-02-reference-in-struct/output.txt
paste above
add `> ` before every line -->

[tuples]: ch03-02-data-types.html#the-tuple-type
[move]: ch04-01-what-is-ownership.html#variables-and-data-interacting-with-move
[copy]: ch04-01-what-is-ownership.html#stack-only-data-copy