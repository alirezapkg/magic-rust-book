<span id="programming-a-guessing-game"></span>
# برنامه‌نویسی یه بازی حدس عدد

بیاید با کار روی یه پروژهٔ عملی، با هم بپریم وسط راست! این فصل چندتا از مفاهیم رایج راست رو بهتون معرفی می‌کنه و نشون می‌ده چطور توی یه برنامهٔ واقعی ازشون استفاده کنید. با `let`، `match`، متدها، تابع‌ها associated، crateهای خارجی و چیزهای دیگه آشنا می‌شید! توی فصل‌های بعدی این ایده‌ها رو با جزئیات بیشتری بررسی می‌کنیم. توی این فصل فقط اصول اولیه رو تمرین می‌کنید.

می‌خوایم یه مسئلهٔ کلاسیک برنامه‌نویسی برای تازه‌کارها رو پیاده‌سازی کنیم: بازی حدس عدد. این‌طوری کار می‌کنه: برنامه یه عدد صحیح تصادفی بین ۱ تا ۱۰۰ تولید می‌کنه. بعد از بازیکن می‌خواد یه حدس وارد کنه. وقتی حدس وارد شد، برنامه می‌گه حدس خیلی کم بوده یا خیلی زیاد. اگه حدس درست باشه، بازی یه پیام تبریک چاپ می‌کنه و تموم می‌شه.

<span id="setting-up-a-new-project"></span>
## راه‌اندازی یه پروژهٔ جدید

برای راه‌اندازی یه پروژهٔ جدید، برید به پوشهٔ _projects_ که توی فصل ۱ ساختید و با Cargo یه پروژهٔ جدید بسازید، این‌طوری:

```console
$ cargo new guessing_game
$ cd guessing_game
```

دستور اول، `cargo new`، اسم پروژه (`guessing_game`) رو به‌عنوان آرگومان اول می‌گیره. دستور دوم می‌ره توی پوشهٔ پروژهٔ جدید.

فایل _Cargo.toml_ ساخته‌شده رو ببینید:

<!-- manual-regeneration
cd listings/ch02-guessing-game-tutorial
rm -rf no-listing-01-cargo-new
cargo new no-listing-01-cargo-new --name guessing_game
cd no-listing-01-cargo-new
cargo run > output.txt 2>&1
cd ../../..
-->

<span class="filename">Filename: Cargo.toml</span>

```toml
{{#include ../listings/ch02-guessing-game-tutorial/no-listing-01-cargo-new/Cargo.toml}}
```

همون‌طور که توی فصل ۱ دیدید، `cargo new` یه برنامهٔ «درود، دنیا!» براتون می‌سازه. فایل _src/main.rs_ رو نگاه کنید:

<span class="filename">Filename: src/main.rs</span>

```rust
{{#rustdoc_include ../listings/ch02-guessing-game-tutorial/no-listing-01-cargo-new/src/main.rs}}
```

حالا بیاید این برنامهٔ «درود، دنیا!» رو با دستور `cargo run` توی یه قدم کامپایل و اجرا کنیم:

```console
{{#include ../listings/ch02-guessing-game-tutorial/no-listing-01-cargo-new/output.txt}}
```

دستور `run` وقتی به درد می‌خوره که باید سریع روی یه پروژه تکرار کنید و جلو برید؛ درست مثل کاری که توی این بازی می‌کنیم و هر تکرار رو قبل از رفتن سراغ بعدی، سریع تست می‌کنیم.

فایل _src/main.rs_ رو دوباره باز کنید. همهٔ کد رو توی همین فایل می‌نویسید.

<span id="processing-a-guess"></span>
## پردازش یه حدس

بخش اول برنامهٔ بازی حدس عدد از کاربر ورودی می‌گیره، اون رو پردازش می‌کنه و بررسی می‌کنه که ورودی به شکل مورد انتظار باشه. برای شروع، می‌ذاریم بازیکن یه حدس وارد کنه. کد لیست 2-1 رو توی _src/main.rs_ وارد کنید.

<Listing number="2-1" file-name="src/main.rs" caption="کدی که یه حدس از کاربر می‌گیره و چاپش می‌کنه">

```rust,ignore
{{#rustdoc_include ../listings/ch02-guessing-game-tutorial/listing-02-01/src/main.rs:all}}
```

</Listing>

این کد اطلاعات زیادی داره، پس بیاید خط به خط بریم جلو. برای اینکه ورودی کاربر رو بگیریم و بعد نتیجه رو به‌عنوان خروجی چاپ کنیم، باید کتابخونهٔ ورودی/خروجی `io` رو به scope بیاریم. کتابخونهٔ `io` از کتابخونهٔ استاندارد میاد که اسمش `std` هست:

```rust,ignore
{{#rustdoc_include ../listings/ch02-guessing-game-tutorial/listing-02-01/src/main.rs:io}}
```

راست به‌طور پیش‌فرض یه مجموعه از آیتم‌هایی رو که توی کتابخونهٔ استاندارد تعریف شدن، به scope هر برنامه‌ای میاره. به این مجموعه می‌گن _prelude_ و می‌تونید همهٔ محتواش رو توی [مستندات کتابخونهٔ استاندارد][prelude] ببینید.

اگه نوعی که می‌خواید ازش استفاده کنید توی prelude نباشه، باید خودتون صریح با دستور `use` به scope بیاریدش. کتابخونهٔ `std::io` کلی قابلیت مفید در اختیارتون می‌ذاره، از جمله گرفتن ورودی از کاربر.

همون‌طور که توی فصل ۱ دیدید، تابع `main` نقطهٔ ورود به برنامه‌ست:

```rust,ignore
{{#rustdoc_include ../listings/ch02-guessing-game-tutorial/listing-02-01/src/main.rs:main}}
```

سینتکس `fn` یه تابع جدید اعلان می‌کنه؛ پرانتزها، `()`، نشون می‌دن که پارامتری نداره؛ و آکولاد، `{`، بدنهٔ تابع رو شروع می‌کنه.

همون‌طور که توی فصل ۱ یاد گرفتید، `println!` یه ماکروئه که یه رشته رو روی صفحه چاپ می‌کنه:

```rust,ignore
{{#rustdoc_include ../listings/ch02-guessing-game-tutorial/listing-02-01/src/main.rs:print}}
```

این کد یه پیام چاپ می‌کنه که می‌گه بازی چیه و از کاربر ورودی می‌خواد.

<span id="storing-values-with-variables"></span>
### ذخیرهٔ مقادیر با متغیرها

بعد یه _متغیر_ می‌سازیم تا ورودی کاربر رو توش نگه داریم، این‌طوری:

```rust,ignore
{{#rustdoc_include ../listings/ch02-guessing-game-tutorial/listing-02-01/src/main.rs:string}}
```

حالا برنامه داره جالب می‌شه! توی همین خط کوچیک کلی اتفاق می‌افته. برای ساختن متغیر از دستور `let` استفاده می‌کنیم. این هم یه مثال دیگه:

```rust,ignore
let apples = 5;
```

این خط یه متغیر جدید به اسم `apples` می‌سازه و اون رو به مقدار `5` متصل می‌کنه. توی راست، متغیرها به‌طور پیش‌فرض immutable (تغییرناپذیر) هستن، یعنی وقتی به متغیر یه مقدار دادیم، دیگه اون مقدار عوض نمی‌شه. این مفهوم رو توی بخش [«متغیرها و تغییرپذیری»][variables-and-mutability]<!-- ignore --> توی فصل ۳ مفصل بررسی می‌کنیم. برای تغییرپذیر کردن یه متغیر، قبل از اسمش `mut` می‌ذاریم:

```rust,ignore
let apples = 5; // immutable
let mut bananas = 5; // mutable
```

> نکته: سینتکس `//` یه کامنت رو شروع می‌کنه که تا آخر خط ادامه داره. راست هر چیزی رو که توی کامنت‌ها باشه نادیده می‌گیره. کامنت‌ها رو توی [فصل ۳][comments]<!-- ignore --> با جزئیات بیشتری بررسی می‌کنیم.

برگردیم به برنامهٔ بازی حدس عدد. الان می‌دونید که `let mut guess` یه متغیر تغییرپذیر به اسم `guess` معرفی می‌کنه. علامت مساوی (`=`) به راست می‌گه که حالا می‌خوایم یه چیزی رو به متغیر متصل کنیم. سمت راست مساوی، مقداریه که `guess` بهش متصل می‌شه؛ یعنی نتیجهٔ فراخوانی `String::new`، تابعی که یه نمونهٔ جدید از `String` برمی‌گردونه. [`String`][string]<!-- ignore --> یه نوع رشته‌ست که کتابخونهٔ استاندارد فراهم می‌کنه و یه تیکه متنه که می‌تونه بزرگ بشه و UTF-8 encoded هست.

سینتکس `::` توی خط `::new` نشون می‌ده که `new` یه تابع associated برای نوع `String` هست. _تابع associated_ تابعیه که روی یه نوع پیاده‌سازی شده، که اینجا `String` هست. این تابع `new` یه رشتهٔ جدید و خالی می‌سازه. تابع `new` رو روی خیلی از نوع‌ها می‌بینید، چون یه اسم رایج برای تابعیه که یه مقدار جدید از یه چیزی می‌سازه.

پس در کل، خط `let mut guess = String::new();` یه متغیر تغییرپذیر ساخته که الان به یه نمونهٔ جدید و خالی از `String` متصله. آخیش!

<span id="receiving-user-input"></span>
### گرفتن ورودی کاربر

یادتونه که توی خط اول برنامه با `use std::io;` قابلیت ورودی/خروجی رو از کتابخونهٔ استاندارد آوردیم. حالا تابع `stdin` رو از ماژول `io` فراخوانی می‌کنیم که اجازه می‌ده ورودی کاربر رو مدیریت کنیم:

```rust,ignore
{{#rustdoc_include ../listings/ch02-guessing-game-tutorial/listing-02-01/src/main.rs:read}}
```

اگه اول برنامه ماژول `io` رو با `use std::io;` ایمپورت نکرده بودیم، باز هم می‌تونستیم با نوشتن فراخوانی تابع به شکل `std::io::stdin` ازش استفاده کنیم. تابع `stdin` یه نمونه از [`std::io::Stdin`][iostdin]<!-- ignore --> برمی‌گردونه؛ نوعی که نمایندهٔ یه handle به ورودی استاندارد ترمینالتونه.

بعد، خط `.read_line(&mut guess)` متد [`read_line`][read_line]<!-- ignore --> رو روی handle ورودی استاندارد فراخوانی می‌کنه تا از کاربر ورودی بگیره. `&mut guess` رو هم به‌عنوان آرگومان به `read_line` پاس می‌دیم تا بهش بگیم ورودی کاربر رو توی کدوم رشته ذخیره کنه. کل کار `read_line` اینه که هر چی کاربر توی ورودی استاندارد تایپ می‌کنه بگیره و به ته یه رشته اضافه کنه (بدون اینکه محتوای قبلیش رو پاک کنه)، برای همین اون رشته رو به‌عنوان آرگومان پاس می‌دیم. آرگومان رشته باید تغییرپذیر باشه تا متد بتونه محتوای رشته رو عوض کنه.

علامت `&` نشون می‌ده که این آرگومان یه _reference_ هست؛ یعنی راهی که بخش‌های مختلف کدتون بتونن به یه تیکه داده دسترسی داشته باشن، بدون اینکه لازم باشه اون داده چند بار توی حافظه کپی بشه. referenceها قابلیت پیچیده‌ای هستن و یکی از مزیت‌های بزرگ راست اینه که استفاده ازشون چقدر امن و راحته. برای تموم کردن این برنامه لازم نیست خیلی از اون جزئیات رو بدونید. فعلاً فقط باید بدونید که referenceها هم مثل متغیرها به‌طور پیش‌فرض immutable هستن. برای همین باید به‌جای `&guess` بنویسید `&mut guess` تا تغییرپذیر بشه. (فصل ۴ referenceها رو کامل‌تر توضیح می‌ده.)

<!-- Old headings. Do not remove or links may break. -->

<a id="handling-potential-failure-with-the-result-type"></a>

<span id="handling-potential-failure-with-result"></span>
### مدیریت شکست احتمالی با `Result`

هنوز داریم روی همین خط کد کار می‌کنیم. الان رسیدیم به سومین خط متن، ولی دقت کنید که هنوز بخشی از یه خط منطقی کده. بخش بعدی این متده:

```rust,ignore
{{#rustdoc_include ../listings/ch02-guessing-game-tutorial/listing-02-01/src/main.rs:expect}}
```

می‌تونستیم این کد رو این‌طوری هم بنویسیم:

```rust,ignore
io::stdin().read_line(&mut guess).expect("Failed to read line");
```

ولی خوندن یه خط بلند سخته، پس بهتره بشکنیمش. وقتی یه متد رو با سینتکس `.method_name()` فراخوانی می‌کنید، معمولاً کار عاقلانه‌ایه که با خط جدید و فاصله‌های دیگه، خط‌های بلند رو بشکنید. حالا بیاید ببینیم این خط چی‌کار می‌کنه.

همون‌طور که قبلاً گفتیم، `read_line` هر چی کاربر وارد کنه رو توی رشته‌ای می‌ذاره که بهش پاس دادیم، ولی یه مقدار `Result` هم برمی‌گردونه. [`Result`][result]<!-- ignore --> یه [_enumeration_][enums]<!-- ignore --> هست که معمولاً بهش می‌گن _enum_؛ نوعی که می‌تونه توی یکی از چند حالت ممکن باشه. به هر حالت ممکن می‌گیم _variant_.

[فصل ۶][enums]<!-- ignore --> enumها رو با جزئیات بیشتری پوشش می‌ده. هدف این نوع‌های `Result` اینه که اطلاعات مدیریت خطا رو توی خودشون نگه دارن.

variantهای `Result` این‌ها هستن: `Ok` و `Err`. variant `Ok` یعنی عملیات موفق بوده و مقدار تولیدشده رو توی خودش داره. variant `Err` یعنی عملیات شکست خورده و اطلاعاتی داره دربارهٔ اینکه چطور یا چرا شکست خورده.

مقدارهای نوع `Result`، مثل مقدارهای هر نوع دیگه‌ای، متدهایی دارن که روشون تعریف شده. هر نمونهٔ `Result` یه متد [`expect`][expect]<!-- ignore --> داره که می‌تونید فراخوانیش کنید. اگه این نمونهٔ `Result` یه مقدار `Err` باشه، `expect` باعث می‌شه برنامه crash کنه و پیامی رو که به‌عنوان آرگومان به `expect` دادید نشون بده. اگه متد `read_line` یه `Err` برگردونه، احتمالاً به خاطر خطاییه که از سیستم‌عامل اومده. اگه این نمونهٔ `Result` یه مقدار `Ok` باشه، `expect` مقداری رو که `Ok` نگه داشته برمی‌داره و فقط همون رو بهتون برمی‌گردونه تا بتونید ازش استفاده کنید. اینجا اون مقدار، تعداد بایت‌های ورودی کاربره.

اگه `expect` رو فراخوانی نکنید، برنامه کامپایل می‌شه، ولی یه هشدار می‌گیرید:

```console
{{#include ../listings/ch02-guessing-game-tutorial/no-listing-02-without-expect/output.txt}}
```

راست هشدار می‌ده که از مقدار `Result` که `read_line` برگردونده استفاده نکردید؛ یعنی برنامه یه خطای احتمالی رو مدیریت نکرده.

راه درستِ خلاص شدن از این هشدار اینه که واقعاً کد مدیریت خطا بنویسید، ولی اینجا فقط می‌خوایم وقتی مشکلی پیش اومد برنامه crash کنه، پس می‌تونیم از `expect` استفاده کنیم. بازیابی از خطاها رو توی [فصل ۹][recover]<!-- ignore --> یاد می‌گیرید.

<span id="printing-values-with-println-placeholders"></span>
### چاپ مقادیر با placeholderهای `println!`

جدا از آکولاد بسته، توی کدی که تا الان نوشتیم فقط یه خط دیگه مونده که درباره‌ش حرف بزنیم:

```rust,ignore
{{#rustdoc_include ../listings/ch02-guessing-game-tutorial/listing-02-01/src/main.rs:print_guess}}
```

این خط رشته‌ای رو چاپ می‌کنه که حالا ورودی کاربر توشه. آکولادهای `{}` یه placeholder هستن: `{}` رو مثل چنگک‌های کوچولوی خرچنگ تصور کنید که یه مقدار رو سر جاش نگه می‌دارن. وقتی مقدار یه متغیر رو چاپ می‌کنید، اسم متغیر می‌تونه بره داخل آکولادها. وقتی می‌خواید نتیجهٔ یه عبارت رو چاپ کنید، توی رشتهٔ فرمت آکولاد خالی بذارید و بعد از رشتهٔ فرمت، عبارت‌ها رو با کاما جدا کنید و به همون ترتیبی بنویسید که قراره توی آکولادهای خالی چاپ بشن. چاپ یه متغیر و نتیجهٔ یه عبارت توی یه فراخوانی `println!` این شکلی می‌شه:

```rust
let x = 5;
let y = 10;

println!("x = {x} and y + 2 = {}", y + 2);
```

این کد `x = 5 and y + 2 = 12` رو چاپ می‌کنه.

<span id="testing-the-first-part"></span>
### تست بخش اول

بیاید بخش اول بازی حدس عدد رو تست کنیم. با `cargo run` اجراش کنید:

<!-- manual-regeneration
cd listings/ch02-guessing-game-tutorial/listing-02-01/
cargo clean
cargo run
input 6 -->

```console
$ cargo run
   Compiling guessing_game v0.1.0 (file:///projects/guessing_game)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 6.44s
     Running `target/debug/guessing_game`
Guess the number!
Please input your guess.
6
You guessed: 6
```

تا اینجا بخش اول بازی تمومه: از صفحه‌کلید ورودی می‌گیریم و بعد چاپش می‌کنیم.

<span id="generating-a-secret-number"></span>
## تولید یه عدد مخفی

حالا باید یه عدد مخفی تولید کنیم که کاربر سعی می‌کنه حدسش بزنه. عدد مخفی باید هر بار فرق کنه تا بازی کردن برای بار دوم و سوم هم کیف بده. از یه عدد تصادفی بین ۱ تا ۱۰۰ استفاده می‌کنیم تا بازی خیلی سخت نشه. راست هنوز قابلیت تولید عدد تصادفی رو توی کتابخونهٔ استانداردش نداره. ولی تیم راست یه [`rand` crate][randcrate] با همین قابلیت ارائه می‌ده.

<!-- Old headings. Do not remove or links may break. -->
<a id="using-a-crate-to-get-more-functionality"></a>

<span id="increasing-functionality-with-a-crate"></span>
### اضافه کردن قابلیت با یه crate

یادتونه که crate یه مجموعه از فایل‌های کد منبع راسته. پروژه‌ای که داریم می‌سازیم یه binary crate هست، یعنی یه برنامهٔ اجرایی. crate `rand` یه library crate هست؛ کدی توشه که قراره توی برنامه‌های دیگه استفاده بشه و خودش به‌تنهایی اجرا نمی‌شه.

هماهنگ کردن crateهای خارجی جاییه که Cargo واقعاً می‌درخشه. قبل از اینکه بتونیم کدی بنویسیم که از `rand` استفاده کنه، باید فایل _Cargo.toml_ رو تغییر بدیم تا crate `rand` به‌عنوان وابستگی اضافه بشه. الان اون فایل رو باز کنید و این خط رو پایینش، زیر عنوان بخش `[dependencies]` که Cargo براتون ساخته، اضافه کنید. حواستون باشه `rand` رو دقیقاً همون‌طور که اینجا هست و با همین شمارهٔ نسخه بنویسید، وگرنه ممکنه مثال‌های کد این آموزش کار نکنن:

<!-- When updating the version of `rand` used, also update the version of `rand` used in these files so they all match:

* ch01-01-installation.md
* ch07-04-bringing-paths-into-scope-with-the-use-keyword.md
* ch14-03-cargo-workspaces.md
-->

<span class="filename">Filename: Cargo.toml</span>

```toml
{{#include ../listings/ch02-guessing-game-tutorial/listing-02-02/Cargo.toml:8:}}
```

توی فایل _Cargo.toml_، هر چیزی که بعد از یه عنوان میاد جزو همون بخشه تا وقتی که بخش دیگه‌ای شروع بشه. توی `[dependencies]` به Cargo می‌گید پروژه‌تون به کدوم crateهای خارجی وابسته‌ست و کدوم نسخه‌هاشون رو لازم دارید. اینجا crate `rand` رو با مشخص‌کنندهٔ نسخهٔ semantic `0.10.1` مشخص می‌کنیم. Cargo از [Semantic Versioning][semver]<!-- ignore --> (که گاهی بهش می‌گن _SemVer_) سر در میاره که یه استاندارد برای نوشتن شمارهٔ نسخه‌هاست. مشخص‌کنندهٔ `0.10.1` در واقع خلاصه‌شدهٔ `^0.10.1` هست، یعنی هر نسخه‌ای که حداقل 0.10.1 باشه ولی کمتر از 0.11.0.

از نظر Cargo، API عمومی این نسخه‌ها با نسخهٔ 0.10.1 سازگاره، و این مشخصات تضمین می‌کنه که آخرین patch releaseای رو بگیرید که هنوز با کد این فصل کامپایل می‌شه. تضمینی نیست که نسخهٔ 0.11.0 یا بالاتر همون APIای رو داشته باشه که مثال‌های بعدی ازش استفاده می‌کنن.

حالا بدون اینکه کد رو تغییر بدیم، بیاید پروژه رو build کنیم، همون‌طور که توی لیست 2-2 می‌بینید.

<!-- manual-regeneration
cd listings/ch02-guessing-game-tutorial/listing-02-02/
rm Cargo.lock
cargo clean
cargo build -->

<Listing number="2-2" caption="خروجی اجرای `cargo build` بعد از اضافه کردن crate `rand` به‌عنوان وابستگی">

```console
$ cargo build
    Updating crates.io index
     Locking 8 packages to latest Rust 1.96.0 compatible versions
  Downloaded rand_core v0.10.1
  Downloaded chacha20 v0.10.1
  Downloaded rand v0.10.1
  Downloaded 3 crates (162.9KiB) in 0.59s
   Compiling libc v0.2.186
   Compiling rand_core v0.10.1
   Compiling getrandom v0.4.3
   Compiling cfg-if v1.0.4
   Compiling chacha20 v0.10.1
   Compiling rand v0.10.1
   Compiling guessing_game v0.1.0 (file:///projects/guessing_game)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 2.03s
```

</Listing>

ممکنه شمارهٔ نسخه‌های متفاوتی ببینید (ولی به لطف SemVer همه‌شون با کد سازگارن!) و خط‌های متفاوتی (بسته به سیستم‌عامل)، و ممکنه ترتیب خط‌ها هم فرق کنه.

وقتی یه وابستگی خارجی اضافه می‌کنیم، Cargo آخرین نسخهٔ هر چیزی رو که اون وابستگی لازم داره از _registry_ می‌گیره که یه کپی از داده‌های [Crates.io][cratesio] هست. Crates.io جاییه که آدم‌های اکوسیستم راست پروژه‌های متن‌باز راستشون رو منتشر می‌کنن تا بقیه ازشون استفاده کنن.

بعد از به‌روزرسانی registry، Cargo بخش `[dependencies]` رو نگاه می‌کنه و هر crateای رو که فهرست شده ولی هنوز دانلود نشده، دانلود می‌کنه. اینجا با اینکه فقط `rand` رو به‌عنوان وابستگی نوشتیم، Cargo crateهای دیگه‌ای رو هم که `rand` برای کار کردن بهشون وابسته‌ست گرفت. بعد از دانلود crateها، راست کامپایلشون می‌کنه و بعد پروژه رو با وابستگی‌های آماده کامپایل می‌کنه.

اگه بلافاصله و بدون هیچ تغییری دوباره `cargo build` رو اجرا کنید، به‌جز خط `Finished` خروجی‌ای نمی‌بینید. Cargo می‌دونه که وابستگی‌ها رو قبلاً دانلود و کامپایل کرده و شما هم توی فایل _Cargo.toml_ چیزی درباره‌شون عوض نکردید. اینم می‌دونه که کدتون رو تغییر ندادید، پس اون رو هم دوباره کامپایل نمی‌کنه. وقتی کاری برای انجام دادن نیست، خیلی ساده خارج می‌شه.

اگه فایل _src/main.rs_ رو باز کنید، یه تغییر جزئی بدید، ذخیره‌ش کنید و دوباره build کنید، فقط دو خط خروجی می‌بینید:

<!-- manual-regeneration
cd listings/ch02-guessing-game-tutorial/listing-02-02/
touch src/main.rs
cargo build -->

```console
$ cargo build
   Compiling guessing_game v0.1.0 (file:///projects/guessing_game)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s
```

این خط‌ها نشون می‌دن که Cargo فقط build رو با همون تغییر کوچیکتون توی فایل _src/main.rs_ به‌روز می‌کنه. وابستگی‌هاتون تغییر نکردن، پس Cargo می‌دونه که می‌تونه دوباره از چیزهایی که قبلاً برای اون‌ها دانلود و کامپایل کرده استفاده کنه.

<!-- Old headings. Do not remove or links may break. -->
<a id="ensuring-reproducible-builds-with-the-cargo-lock-file"></a>

<span id="ensuring-reproducible-builds"></span>
#### تضمین buildهای تکرارپذیر (reproducible)

Cargo یه سازوکار داره که تضمین می‌کنه هر بار که شما یا هر کس دیگه‌ای کدتون رو build می‌کنه، همون artifact ساخته بشه: Cargo فقط از نسخه‌هایی از وابستگی‌ها استفاده می‌کنه که مشخص کردید، تا وقتی که خودتون چیز دیگه‌ای بگید. مثلاً فرض کنید هفتهٔ بعد نسخهٔ 0.10.2 از crate `rand` منتشر بشه و یه رفع باگ مهم توش باشه، ولی یه regression هم داشته باشه که کدتون رو خراب کنه. برای مدیریت این وضعیت، راست اولین باری که `cargo build` رو اجرا می‌کنید فایل _Cargo.lock_ رو می‌سازه، برای همین الان این فایل رو توی پوشهٔ _guessing_game_ داریم.

وقتی یه پروژه رو برای اولین بار build می‌کنید، Cargo همهٔ نسخه‌هایی از وابستگی‌ها رو که با معیارها جور درمیان پیدا می‌کنه و توی فایل _Cargo.lock_ می‌نویسه. دفعه‌های بعد که پروژه رو build می‌کنید، Cargo می‌بینه که فایل _Cargo.lock_ وجود داره و به‌جای اینکه دوباره همهٔ زحمت پیدا کردن نسخه‌ها رو بکشه، از همون نسخه‌هایی که اونجا مشخص شده استفاده می‌کنه. این‌طوری خودبه‌خود یه build تکرارپذیر دارید. به عبارت دیگه، به لطف فایل _Cargo.lock_ پروژه‌تون روی 0.10.1 می‌مونه تا وقتی خودتون صریح ارتقاش بدید. چون فایل _Cargo.lock_ برای buildهای تکرارپذیر مهمه، معمولاً همراه بقیهٔ کد پروژه توی کنترل نسخه commit می‌شه.

<span id="updating-a-crate-to-get-a-new-version"></span>
#### به‌روزرسانی یه crate برای گرفتن نسخهٔ جدید

وقتی _واقعاً می‌خواید_ یه crate رو به‌روز کنید، Cargo دستور `update` رو داره که فایل _Cargo.lock_ رو نادیده می‌گیره و همهٔ آخرین نسخه‌هایی رو که با مشخصات شما توی _Cargo.toml_ جور درمیان پیدا می‌کنه. بعد Cargo اون نسخه‌ها رو توی فایل _Cargo.lock_ می‌نویسه. در غیر این صورت، Cargo به‌طور پیش‌فرض فقط دنبال نسخه‌های بزرگ‌تر از 0.10.1 و کوچک‌تر از 0.11.0 می‌گرده. اگه crate `rand` دو نسخهٔ جدید 0.10.2 و 0.999.0 رو منتشر کرده باشه، با اجرای `cargo update` این رو می‌بینید:

<!-- manual-regeneration
cd listings/ch02-guessing-game-tutorial/listing-02-02/
cargo update
assuming there is a new version of rand; otherwise use another update
as a guide to creating the hypothetical output shown here -->

```console
$ cargo update
    Updating crates.io index
     Locking 1 package to latest Rust 1.96.0 compatible version
    Updating rand v0.10.1 -> v0.10.2 (available: v0.999.0)
```

Cargo نسخهٔ 0.999.0 رو نادیده می‌گیره. اینجا یه تغییر هم توی فایل _Cargo.lock_ می‌بینید که نشون می‌ده نسخهٔ crate `rand` که الان استفاده می‌کنید 0.10.2 هست. برای استفاده از نسخهٔ 0.999.0 `rand` یا هر نسخه‌ای توی سری 0.999._x_، باید فایل _Cargo.toml_ رو به این شکل عوض کنید (واقعاً این تغییر رو ندید، چون مثال‌های بعدی فرض می‌کنن که دارید از `rand` 0.10 استفاده می‌کنید):

```toml
[dependencies]
rand = "0.999.0"
```

دفعهٔ بعد که `cargo build` رو اجرا کنید، Cargo فهرست crateهای موجود توی registry رو به‌روز می‌کنه و نیازمندی‌های `rand` شما رو طبق نسخهٔ جدیدی که مشخص کردید دوباره بررسی می‌کنه.

حرف برای گفتن دربارهٔ [Cargo][doccargo]<!-- ignore --> و [اکوسیستمش][doccratesio]<!-- ignore --> خیلی زیاده که توی فصل ۱۴ سراغش می‌ریم، ولی فعلاً همین‌قدر کافیه. Cargo استفادهٔ دوباره از کتابخونه‌ها رو خیلی راحت می‌کنه، برای همین راستی‌ها می‌تونن پروژه‌های کوچیک‌تری بنویسن که از کنار هم گذاشتن چندتا بسته ساخته شدن.

<span id="generating-a-random-number"></span>
### تولید یه عدد تصادفی

بیاید با `rand` یه عدد برای حدس زدن تولید کنیم. قدم بعدی به‌روزرسانی _src/main.rs_ هست، همون‌طور که توی لیست 2-3 می‌بینید.

<Listing number="2-3" file-name="src/main.rs" caption="اضافه کردن کد برای تولید یه عدد تصادفی">

```rust,ignore
{{#rustdoc_include ../listings/ch02-guessing-game-tutorial/listing-02-03/src/main.rs:all}}
```

</Listing>

اول خط `use rand::prelude::*;` رو اضافه می‌کنیم. ماژول `prelude` پرکاربردترین بخش‌های crate `rand` رو توی خودش داره و `use` اون آیتم‌ها رو توی scope برنامه‌مون در دسترس می‌ذاره.

بعد دو خط وسط کد اضافه می‌کنیم. توی خط اول، تابع `rand::rng` رو فراخوانی می‌کنیم که همون تولیدکنندهٔ عدد تصادفی‌ای رو بهمون می‌ده که می‌خوایم ازش استفاده کنیم: یکی که مخصوص نخ اجرای فعلیه و seedش رو از سیستم‌عامل می‌گیره. بعد متد `random_range` رو روی این تولیدکنندهٔ عدد تصادفی فراخوانی می‌کنیم. این متد رو trait `RngExt` تعریف کرده که بخشی از ماژول `rand::prelude` هست و با دستور `use rand::prelude::*;` به scope آوردیمش. متد `random_range` یه عبارت range رو به‌عنوان آرگومان می‌گیره و یه عدد تصادفی توی اون بازه تولید می‌کنه. نوع عبارت range که اینجا استفاده می‌کنیم به شکل `start..=end` هست و هم کران پایین و هم کران بالا رو شامل می‌شه، پس برای گرفتن یه عدد بین ۱ و ۱۰۰ باید بنویسیم `1..=100`.

> نکته: قرار نیست خودتون از قبل بدونید چی رو باید به scope بیارید و کدوم متدها و تابع‌ها یه crate رو فراخوانی کنید؛ برای همین هر crate مستنداتی داره که طرز استفاده ازش رو توضیح می‌ده. یه قابلیت باحال دیگهٔ Cargo اینه که با اجرای دستور `cargo doc --open`، مستندات همهٔ وابستگی‌هاتون به‌صورت محلی ساخته می‌شه و توی مرورگر باز می‌شه. مثلاً اگه به قابلیت‌های دیگهٔ crate `rand` علاقه دارید، `cargo doc --open` رو اجرا کنید و توی نوار کناری سمت چپ روی `rand` کلیک کنید.

خط جدید دوم عدد مخفی رو چاپ می‌کنه. این کار موقع توسعهٔ برنامه به درد می‌خوره تا بتونیم تستش کنیم، ولی توی نسخهٔ نهایی حذفش می‌کنیم. اگه برنامه همون اول کار جواب رو چاپ کنه که دیگه بازی نمی‌شه!

برنامه رو چند بار اجرا کنید:

<!-- manual-regeneration
cd listings/ch02-guessing-game-tutorial/listing-02-03/
cargo run
4
cargo run
5
-->

```console
$ cargo run
   Compiling guessing_game v0.1.0 (file:///projects/guessing_game)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.02s
     Running `target/debug/guessing_game`
Guess the number!
The secret number is: 7
Please input your guess.
4
You guessed: 4

$ cargo run
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.02s
     Running `target/debug/guessing_game`
Guess the number!
The secret number is: 83
Please input your guess.
5
You guessed: 5
```

باید هر بار عددهای تصادفی متفاوتی بگیرید و همه‌شون باید بین ۱ و ۱۰۰ باشن. اگه هشدار گرفتید، با خیال راحت می‌تونید نادیده‌شون بگیرید. اگه خطا گرفتید، لطفاً چک کنید که توی *Cargo.toml* مقدار `rand = "0.10.1"` رو داشته باشید، چون ممکنه نسخه‌های آیندهٔ `rand` یه API متفاوت داشته باشن، ولی هر نسخه‌ای از سری `0.10` باید با کد این فصل کار کنه.

<span id="comparing-the-guess-to-the-secret-number"></span>
## مقایسهٔ حدس با عدد مخفی

حالا که ورودی کاربر و یه عدد تصادفی داریم، می‌تونیم با هم مقایسه‌شون کنیم. این قدم رو توی لیست 2-4 می‌بینید. دقت کنید که این کد هنوز کامپایل نمی‌شه و دلیلش رو توضیح می‌دیم.

<Listing number="2-4" file-name="src/main.rs" caption="مدیریت مقدارهای برگشتی ممکن از مقایسهٔ دو عدد">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch02-guessing-game-tutorial/listing-02-04/src/main.rs:here}}
```

</Listing>

اول یه دستور `use` دیگه اضافه می‌کنیم که نوعی به اسم `std::cmp::Ordering` رو از کتابخونهٔ استاندارد به scope میاره. نوع `Ordering` هم یه enum دیگه‌ست و این variantها رو داره: `Less`، `Greater` و `Equal`. این‌ها سه نتیجهٔ ممکن وقتی هستن که دو تا مقدار رو مقایسه می‌کنید.

بعد پنج خط جدید به پایین کد اضافه می‌کنیم که از نوع `Ordering` استفاده می‌کنن. متد `cmp` دو تا مقدار رو مقایسه می‌کنه و می‌شه روی هر چیزی که قابل مقایسه باشه فراخوانیش کرد. این متد یه reference به چیزی که می‌خواید باهاش مقایسه کنید می‌گیره: اینجا داره `guess` رو با `secret_number` مقایسه می‌کنه. بعد یکی از variantهای enum `Ordering` رو که با دستور `use` به scope آوردیم برمی‌گردونه. با یه عبارت [`match`][match]<!-- ignore --> تصمیم می‌گیریم که قدم بعدی چیه، بر اساس اینکه فراخوانی `cmp` با مقدارهای `guess` و `secret_number` کدوم variant از `Ordering` رو برگردونده.

یه عبارت `match` از چندتا _arm_ تشکیل شده. هر arm یه _pattern_ برای تطبیق داره و کدی که باید اجرا بشه اگه مقدار داده‌شده به `match` با pattern اون arm جور دربیاد. راست مقداری رو که به `match` دادید می‌گیره و به ترتیب pattern هر arm رو نگاه می‌کنه. patternها و ساختار `match` از قابلیت‌های قدرتمند راست هستن: اجازه می‌دن موقعیت‌های مختلفی رو که ممکنه کدتون باهاشون روبه‌رو بشه بیان کنید و مطمئن می‌شن که همه‌شون رو مدیریت می‌کنید. این قابلیت‌ها رو به ترتیب توی فصل ۶ و فصل ۱۹ مفصل بررسی می‌کنیم.

بیاید با همین عبارت `match` که اینجا داریم یه مثال رو مرور کنیم. فرض کنید کاربر ۵۰ رو حدس زده و عدد مخفی‌ای که این بار به‌صورت تصادفی تولید شده ۳۸ هست.

وقتی کد ۵۰ رو با ۳۸ مقایسه می‌کنه، متد `cmp` مقدار `Ordering::Greater` رو برمی‌گردونه، چون ۵۰ از ۳۸ بزرگ‌تره. عبارت `match` مقدار `Ordering::Greater` رو می‌گیره و شروع می‌کنه به بررسی pattern هر arm. به pattern اولین arm، یعنی `Ordering::Less`، نگاه می‌کنه و می‌بینه که مقدار `Ordering::Greater` با `Ordering::Less` جور درنمیاد، پس کد اون arm رو نادیده می‌گیره و می‌ره سراغ arm بعدی. pattern arm بعدی `Ordering::Greater` هست که با `Ordering::Greater` _جور درمیاد_! کد مربوط به اون arm اجرا می‌شه و `Too big!` رو روی صفحه چاپ می‌کنه. عبارت `match` بعد از اولین تطبیق موفق تموم می‌شه، پس توی این سناریو دیگه به arm آخر نگاه نمی‌کنه.

ولی کد لیست 2-4 هنوز کامپایل نمی‌شه. بیاید امتحانش کنیم:

<!--
The error numbers in this output should be that of the code **WITHOUT** the
anchor or snip comments
-->

```console
{{#include ../listings/ch02-guessing-game-tutorial/listing-02-04/output.txt}}
```

اصل خطا می‌گه که _mismatched types_ (نوع‌های ناهمخوان) داریم. راست یه سیستم نوع قوی و static داره. ولی type inference (استنباط نوع) هم داره. وقتی نوشتیم `let mut guess = String::new()`، راست تونست استنباط کنه که `guess` باید یه `String` باشه و مجبورمون نکرد نوعش رو بنویسیم. از طرف دیگه، `secret_number` یه نوع عددیه. چندتا از نوع‌های عددی راست می‌تونن مقداری بین ۱ و ۱۰۰ داشته باشن: `i32`، یه عدد ۳۲-بیتی؛ `u32`، یه عدد ۳۲-بیتی بدون علامت؛ `i64`، یه عدد ۶۴-بیتی؛ و چندتای دیگه. اگه چیز دیگه‌ای مشخص نشده باشه، راست به‌طور پیش‌فرض از `i32` استفاده می‌کنه که نوع `secret_number` هم همینه، مگه اینکه جای دیگه‌ای اطلاعات نوعی اضافه کنید که باعث بشه راست نوع عددی دیگه‌ای استنباط کنه. دلیل خطا اینه که راست نمی‌تونه یه رشته و یه نوع عددی رو با هم مقایسه کنه.

در نهایت می‌خوایم اون `String`ای رو که برنامه به‌عنوان ورودی می‌خونه به یه نوع عددی تبدیل کنیم تا بتونیم از نظر عددی با عدد مخفی مقایسه‌ش کنیم. برای این کار این خط رو به بدنهٔ تابع `main` اضافه می‌کنیم:

<span class="filename">Filename: src/main.rs</span>

```rust,ignore
{{#rustdoc_include ../listings/ch02-guessing-game-tutorial/no-listing-03-convert-string-to-number/src/main.rs:here}}
```

اون خط اینه:

```rust,ignore
let guess: u32 = guess.trim().parse().expect("Please type a number!");
```

یه متغیر به اسم `guess` می‌سازیم. ولی صبر کنید، مگه برنامه از قبل یه متغیر به اسم `guess` نداره؟ چرا داره، ولی راست لطف می‌کنه و اجازه می‌ده مقدار قبلی `guess` رو با یه مقدار جدید shadow کنیم. _Shadowing_ باعث می‌شه بتونیم دوباره از اسم متغیر `guess` استفاده کنیم و مثلاً مجبور نباشیم دو تا متغیر جدا مثل `guess_str` و `guess` بسازیم. این رو توی [فصل ۳][shadowing]<!-- ignore --> با جزئیات بیشتری توضیح می‌دیم، ولی فعلاً بدونید که این قابلیت معمولاً وقتی استفاده می‌شه که می‌خواید یه مقدار رو از یه نوع به نوع دیگه تبدیل کنید.

این متغیر جدید رو به عبارت `guess.trim().parse()` متصل می‌کنیم. `guess` توی این عبارت به همون متغیر `guess` اصلی اشاره داره که ورودی رو به‌صورت رشته توی خودش داشت. متد `trim` روی یه نمونهٔ `String` هر فاصلهٔ خالی‌ای رو که اول و آخر رشته باشه حذف می‌کنه، و باید این کار رو قبل از تبدیل رشته به `u32` بکنیم، چون این نوع فقط می‌تونه دادهٔ عددی داشته باشه. کاربر باید <kbd>enter</kbd> رو بزنه تا کار `read_line` راه بیفته و حدسش وارد بشه، و این کار یه کاراکتر خط جدید به رشته اضافه می‌کنه. مثلاً اگه کاربر <kbd>5</kbd> رو تایپ کنه و <kbd>enter</kbd> رو بزنه، `guess` این شکلی می‌شه: `5\n`. اون `\n` یعنی «خط جدید». (روی Windows، زدن <kbd>enter</kbd> یه carriage return و یه خط جدید تولید می‌کنه، یعنی `\r\n`.) متد `trim` اون `\n` یا `\r\n` رو حذف می‌کنه و فقط `5` می‌مونه.

متد [`parse` روی رشته‌ها][parse]<!-- ignore --> یه رشته رو به یه نوع دیگه تبدیل می‌کنه. اینجا ازش استفاده می‌کنیم تا رشته رو به عدد تبدیل کنیم. باید با `let guess: u32` به راست بگیم دقیقاً کدوم نوع عددی رو می‌خوایم. دونقطهٔ (`:`) بعد از `guess` به راست می‌گه که می‌خوایم نوع متغیر رو مشخص کنیم. راست چندتا نوع عددی داخلی داره؛ `u32` که اینجا می‌بینید یه عدد صحیح ۳۲-بیتی بدون علامته. برای یه عدد مثبت کوچیک، انتخاب پیش‌فرض خوبیه. توی [فصل ۳][integers]<!-- ignore --> با نوع‌های عددی دیگه آشنا می‌شید.

در ضمن، مشخص کردن `u32` توی این برنامهٔ مثال و مقایسه‌ش با `secret_number` باعث می‌شه راست استنباط کنه که `secret_number` هم باید `u32` باشه. پس حالا مقایسه بین دو تا مقدار از یه نوع انجام می‌شه!

متد `parse` فقط روی کاراکترهایی کار می‌کنه که منطقاً بشه به عدد تبدیلشون کرد، پس راحت می‌تونه باعث خطا بشه. مثلاً اگه رشته `A👍%` باشه، هیچ راهی نیست که به عدد تبدیل بشه. چون ممکنه شکست بخوره، متد `parse` یه نوع `Result` برمی‌گردونه، درست مثل متد `read_line` (که قبلاً توی [«مدیریت شکست احتمالی با `Result`»](#handling-potential-failure-with-result)<!-- ignore --> درباره‌ش حرف زدیم). با این `Result` هم همون‌طوری برخورد می‌کنیم و دوباره از متد `expect` استفاده می‌کنیم. اگه `parse` نتونه از رشته عدد بسازه و variant `Err` از `Result` رو برگردونه، فراخوانی `expect` باعث crash بازی می‌شه و پیامی رو که بهش دادیم چاپ می‌کنه. اگه `parse` بتونه رشته رو با موفقیت به عدد تبدیل کنه، variant `Ok` از `Result` رو برمی‌گردونه و `expect` همون عددی رو که می‌خوایم از مقدار `Ok` بهمون می‌ده.

حالا بیاید برنامه رو اجرا کنیم:

<!-- manual-regeneration
cd listings/ch02-guessing-game-tutorial/no-listing-03-convert-string-to-number/
touch src/main.rs
cargo run
  76
-->

```console
$ cargo run
   Compiling guessing_game v0.1.0 (file:///projects/guessing_game)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.26s
     Running `target/debug/guessing_game`
Guess the number!
The secret number is: 58
Please input your guess.
  76
You guessed: 76
Too big!
```

عالیه! با اینکه قبل از حدس چندتا فاصله اضافه شده بود، برنامه باز هم فهمید که کاربر ۷۶ رو حدس زده. برنامه رو چند بار اجرا کنید تا رفتارش رو با ورودی‌های مختلف ببینید: عدد رو درست حدس بزنید، یه عدد خیلی بزرگ حدس بزنید و یه عدد خیلی کوچیک.

الان بیشتر بازی کار می‌کنه، ولی کاربر فقط می‌تونه یه بار حدس بزنه. بیاید با اضافه کردن یه حلقه این رو عوض کنیم!

<span id="allowing-multiple-guesses-with-looping"></span>
## امکان چند بار حدس زدن با حلقه

کلیدواژهٔ `loop` یه حلقهٔ بی‌نهایت می‌سازه. یه حلقه اضافه می‌کنیم تا کاربرها شانس بیشتری برای حدس زدن عدد داشته باشن:

<span class="filename">Filename: src/main.rs</span>

```rust,ignore
{{#rustdoc_include ../listings/ch02-guessing-game-tutorial/no-listing-04-looping/src/main.rs:here}}
```

همون‌طور که می‌بینید، از پیام درخواست حدس به بعد همه چیز رو بردیم داخل حلقه. حواستون باشه خط‌های داخل حلقه رو هر کدوم چهار فاصلهٔ دیگه جلو ببرید، و بعد برنامه رو دوباره اجرا کنید. حالا برنامه تا ابد حدس بعدی رو می‌خواد که خودش یه مشکل جدید درست می‌کنه. انگار کاربر نمی‌تونه خارج بشه!

کاربر همیشه می‌تونه با میانبر صفحه‌کلید <kbd>ctrl</kbd>-<kbd>C</kbd> برنامه رو متوقف کنه. ولی یه راه دیگه هم برای فرار از این هیولای سیری‌ناپذیر هست، همون‌طور که موقع صحبت از `parse` توی [«مقایسهٔ حدس با عدد مخفی»](#comparing-the-guess-to-the-secret-number)<!-- ignore --> گفتیم: اگه کاربر یه جواب غیرعددی وارد کنه، برنامه crash می‌کنه. می‌تونیم از همین استفاده کنیم تا کاربر بتونه خارج بشه، این‌طوری:

<!-- manual-regeneration
cd listings/ch02-guessing-game-tutorial/no-listing-04-looping/
touch src/main.rs
cargo run
(too small guess)
(too big guess)
(correct guess)
quit
-->

```console
$ cargo run
   Compiling guessing_game v0.1.0 (file:///projects/guessing_game)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.23s
     Running `target/debug/guessing_game`
Guess the number!
The secret number is: 59
Please input your guess.
45
You guessed: 45
Too small!
Please input your guess.
60
You guessed: 60
Too big!
Please input your guess.
59
You guessed: 59
You win!
Please input your guess.
quit

thread 'main' (6694925) panicked at src/main.rs:28:47:
Please type a number!: ParseIntError { kind: InvalidDigit }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
```

با تایپ کردن `quit` از بازی خارج می‌شید، ولی همون‌طور که می‌بینید هر ورودی غیرعددی دیگه‌ای هم همین کار رو می‌کنه. این، دست‌کم، حالت ایده‌آلی نیست؛ می‌خوایم بازی وقتی عدد درست حدس زده شد هم متوقف بشه.

<span id="quitting-after-a-correct-guess"></span>
### خروج بعد از حدس درست

بیاید با اضافه کردن یه دستور `break` کاری کنیم که وقتی کاربر برنده شد بازی تموم بشه:

<span class="filename">Filename: src/main.rs</span>

```rust,ignore
{{#rustdoc_include ../listings/ch02-guessing-game-tutorial/no-listing-05-quitting/src/main.rs:here}}
```

اضافه کردن خط `break` بعد از `You win!` باعث می‌شه وقتی کاربر عدد مخفی رو درست حدس زد، برنامه از حلقه خارج بشه. خروج از حلقه یعنی خروج از برنامه، چون حلقه آخرین بخش `main` هست.

<span id="handling-invalid-input"></span>
### مدیریت ورودی نامعتبر

برای اینکه رفتار بازی رو بهتر کنیم، بیاید به‌جای اینکه با ورودی غیرعددی کاربر برنامه crash کنه، کاری کنیم که بازی ورودی غیرعددی رو نادیده بگیره تا کاربر بتونه به حدس زدن ادامه بده. برای این کار می‌تونیم خطی رو که `guess` رو از `String` به `u32` تبدیل می‌کنه عوض کنیم، همون‌طور که توی لیست 2-5 می‌بینید.

<Listing number="2-5" file-name="src/main.rs" caption="نادیده گرفتن حدس غیرعددی و خواستن یه حدس دیگه، به‌جای crash کردن برنامه">

```rust,ignore
{{#rustdoc_include ../listings/ch02-guessing-game-tutorial/listing-02-05/src/main.rs:here}}
```

</Listing>

فراخوانی `expect` رو با یه عبارت `match` عوض می‌کنیم تا به‌جای crash کردن موقع خطا، خطا رو مدیریت کنیم. یادتونه که `parse` یه نوع `Result` برمی‌گردونه و `Result` یه enum با این variantهاست: `Ok` و `Err`. اینجا هم از یه عبارت `match` استفاده می‌کنیم، همون کاری که با نتیجهٔ `Ordering` متد `cmp` کردیم.

اگه `parse` بتونه رشته رو با موفقیت به عدد تبدیل کنه، یه مقدار `Ok` برمی‌گردونه که عدد حاصل توشه. اون مقدار `Ok` با pattern اولین arm جور درمیاد و عبارت `match` فقط همون مقدار `num` رو برمی‌گردونه که `parse` تولید کرده و گذاشته توی مقدار `Ok`. اون عدد دقیقاً می‌ره همون‌جایی که می‌خوایم، یعنی توی متغیر جدید `guess` که داریم می‌سازیم.

اگه `parse` _نتونه_ رشته رو به عدد تبدیل کنه، یه مقدار `Err` برمی‌گردونه که اطلاعات بیشتری دربارهٔ خطا داره. مقدار `Err` با pattern `Ok(num)` توی اولین arm `match` جور درنمیاد، ولی با pattern `Err(_)` توی arm دوم جور درمیاد. خط زیرین، `_`، یه مقدار همه‌گیره؛ توی این مثال داریم می‌گیم می‌خوایم با همهٔ مقدارهای `Err` تطبیق بدیم، فرقی هم نمی‌کنه چه اطلاعاتی توشون باشه. پس برنامه کد arm دوم، یعنی `continue`، رو اجرا می‌کنه که به برنامه می‌گه بره سراغ تکرار بعدی `loop` و یه حدس دیگه بخواد. یعنی عملاً برنامه همهٔ خطاهایی رو که ممکنه `parse` باهاشون روبه‌رو بشه نادیده می‌گیره!

حالا باید همه چیز توی برنامه همون‌طور که انتظار داریم کار کنه. بیاید امتحانش کنیم:

<!-- manual-regeneration
cd listings/ch02-guessing-game-tutorial/listing-02-05/
cargo run
(too small guess)
(too big guess)
foo
(correct guess)
-->

```console
$ cargo run
   Compiling guessing_game v0.1.0 (file:///projects/guessing_game)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s
     Running `target/debug/guessing_game`
Guess the number!
The secret number is: 61
Please input your guess.
10
You guessed: 10
Too small!
Please input your guess.
99
You guessed: 99
Too big!
Please input your guess.
foo
Please input your guess.
61
You guessed: 61
You win!
```

فوق‌العاده‌ست! با یه دستکاری کوچیک دیگه، بازی حدس عدد رو تموم می‌کنیم. یادتونه که برنامه هنوز عدد مخفی رو چاپ می‌کنه. این برای تست خوب بود، ولی بازی رو خراب می‌کنه. بیاید اون `println!` رو که عدد مخفی رو نشون می‌ده حذف کنیم. لیست 2-6 کد نهایی رو نشون می‌ده.

<Listing number="2-6" file-name="src/main.rs" caption="کد کامل بازی حدس عدد">

```rust,ignore
{{#rustdoc_include ../listings/ch02-guessing-game-tutorial/listing-02-06/src/main.rs}}
```

</Listing>

الان دیگه بازی حدس عدد رو با موفقیت ساختید. تبریک!

<span id="summary"></span>
## خلاصه

این پروژه یه راه عملی برای آشنا کردنتون با خیلی از مفاهیم جدید راست بود: `let`، `match`، تابع‌ها، استفاده از crateهای خارجی و چیزهای دیگه. توی چند فصل بعدی این مفاهیم رو با جزئیات بیشتری یاد می‌گیرید. فصل ۳ مفاهیمی رو پوشش می‌ده که بیشتر زبان‌های برنامه‌نویسی دارن، مثل متغیرها، نوع‌های داده و تابع‌ها، و نشون می‌ده چطور توی راست ازشون استفاده کنید. فصل ۴ می‌ره سراغ مالکیت، قابلیتی که راست رو از زبان‌های دیگه متفاوت می‌کنه. فصل ۵ دربارهٔ structها و سینتکس متدهاست و فصل ۶ توضیح می‌ده enumها چطور کار می‌کنن.

[prelude]: https://doc.rust-lang.org/std/prelude/index.html
[variables-and-mutability]: ch03-01-variables-and-mutability.html#variables-and-mutability
[comments]: ch03-04-comments.html
[string]: https://doc.rust-lang.org/std/string/struct.String.html
[iostdin]: https://doc.rust-lang.org/std/io/struct.Stdin.html
[read_line]: https://doc.rust-lang.org/std/io/struct.Stdin.html#method.read_line
[result]: https://doc.rust-lang.org/std/result/enum.Result.html
[enums]: ch06-00-enums.html
[expect]: https://doc.rust-lang.org/std/result/enum.Result.html#method.expect
[recover]: ch09-02-recoverable-errors-with-result.html
[randcrate]: https://crates.io/crates/rand
[semver]: http://semver.org
[cratesio]: https://crates.io/
[doccargo]: https://doc.rust-lang.org/cargo/
[doccratesio]: https://doc.rust-lang.org/cargo/reference/publishing.html
[match]: ch06-02-match.html
[shadowing]: ch03-01-variables-and-mutability.html#shadowing
[parse]: https://doc.rust-lang.org/std/primitive.str.html#method.parse
[integers]: ch03-02-data-types.html#integer-types
