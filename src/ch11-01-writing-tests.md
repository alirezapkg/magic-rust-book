<span id="how-to-write-tests"></span>
## چطور تست بنویسیم

_تست‌ها_ تابع‌های راستی هستن که بررسی می‌کنن کد غیرتست همون‌طور که انتظار داریم کار می‌کنه یا نه. بدنهٔ تابع‌های تست معمولاً این سه تا کار رو انجام می‌ده:

- آماده کردن هر داده یا وضعیتی که لازمه.
- اجرای کدی که می‌خواید تستش کنید.
- بررسی (assert) اینکه نتیجه‌ها همونی هستن که انتظار دارید.

بیاید قابلیت‌هایی رو ببینیم که راست مشخصاً برای نوشتن چنین تست‌هایی داره؛ یعنی attribute `test`، چندتا ماکرو و attribute `should_panic`.

<!-- Old headings. Do not remove or links may break. -->

<a id="the-anatomy-of-a-test-function"></a>

<span id="structuring-test-functions"></span>
### ساختار تابع‌های تست

توی ساده‌ترین حالت، تست توی راست تابعیه که با attribute `test` علامت‌گذاری شده. attributeها metadataای دربارهٔ تیکه‌های کد راست هستن؛ یه مثالش attribute `derive` هست که توی فصل ۵ با structها استفاده کردیم. برای تبدیل یه تابع به تابع تست، `#[test]` رو توی خط قبل از `fn` اضافه کنید. وقتی تست‌هاتون رو با دستور `cargo test` اجرا می‌کنید، راست یه برنامهٔ اجراکنندهٔ تست می‌سازه که تابع‌های علامت‌گذاری‌شده رو اجرا می‌کنه و گزارش می‌ده هر تابع تست پاس شده یا شکست خورده.

هر وقت با Cargo یه پروژهٔ کتابخونهٔ جدید می‌سازیم، یه ماژول تست با یه تابع تست توش خودکار برامون ساخته می‌شه. این ماژول یه الگوی آماده برای نوشتن تست‌هاتونه تا هر بار که پروژهٔ جدیدی شروع می‌کنید مجبور نباشید دنبال ساختار و سینتکس دقیقش بگردید. هر چندتا تابع تست و ماژول تست دیگه که بخواید می‌تونید اضافه کنید!

قبل از اینکه واقعاً کدی رو تست کنیم، با بازی کردن با همین تست آماده چندتا جنبه از کار تست‌ها رو بررسی می‌کنیم. بعد چندتا تست واقعی می‌نویسیم که کدی رو که خودمون نوشتیم فراخوانی می‌کنن و بررسی می‌کنن رفتارش درسته.

بیاید یه پروژهٔ کتابخونهٔ جدید به اسم `adder` بسازیم که دو تا عدد رو جمع می‌کنه:

```console
$ cargo new adder --lib
     Created library `adder` project
$ cd adder
```

محتوای فایل _src/lib.rs_ توی کتابخونهٔ `adder` شما باید شبیه لیست 11-1 باشه.

<Listing number="11-1" file-name="src/lib.rs" caption="کدی که `cargo new` خودکار تولید می‌کنه">

<!-- manual-regeneration
cd listings/ch11-writing-automated-tests
rm -rf listing-11-01
cargo new listing-11-01 --lib --name adder
cd listing-11-01
echo "$ cargo test" > output.txt
RUSTFLAGS="-A unused_variables -A dead_code" RUST_TEST_THREADS=1 cargo test >> output.txt 2>&1
git diff output.txt # commit any relevant changes; discard irrelevant ones
cd ../../..
-->

```rust,noplayground
{{#rustdoc_include ../listings/ch11-writing-automated-tests/listing-11-01/src/lib.rs}}
```

</Listing>

فایل با یه تابع نمونه به اسم `add` شروع می‌شه تا چیزی برای تست کردن داشته باشیم.

فعلاً بیاید فقط روی تابع `it_works` تمرکز کنیم. به `#[test]` دقت کنید: این attribute نشون می‌ده که این یه تابع تسته، پس اجراکنندهٔ تست می‌دونه که باید مثل یه تست باهاش رفتار کنه. ممکنه توی ماژول `tests` تابع‌های غیرتست هم داشته باشیم که کمک می‌کنن موقعیت‌های رایج رو آماده کنیم یا عملیات رایج رو انجام بدیم، پس همیشه باید مشخص کنیم کدوم تابع‌ها تست هستن.

بدنهٔ تابع نمونه از ماکروی `assert_eq!` استفاده می‌کنه تا بررسی کنه `result`، که نتیجهٔ فراخوانی `add` با ۲ و ۲ رو داره، برابر ۴ هست. این بررسی یه نمونه از ساختار یه تست معمولیه. بیاید اجراش کنیم و ببینیم این تست پاس می‌شه.

دستور `cargo test` همهٔ تست‌های پروژه‌مون رو اجرا می‌کنه، همون‌طور که توی لیست 11-2 می‌بینید.

<Listing number="11-2" caption="خروجی اجرای تستی که خودکار تولید شده">

```console
{{#include ../listings/ch11-writing-automated-tests/listing-11-01/output.txt}}
```

</Listing>

Cargo تست رو کامپایل و اجرا کرد. خط `running 1 test` رو می‌بینیم. خط بعدی اسم تابع تست تولیدشده، یعنی `tests::it_works`، رو نشون می‌ده و اینکه نتیجهٔ اجرای اون تست `ok` بوده. خلاصهٔ کلی `test result: ok.` یعنی همهٔ تست‌ها پاس شدن و بخشی که نوشته `1 passed; 0 failed` تعداد تست‌های پاس‌شده و شکست‌خورده رو نشون می‌ده.

می‌شه یه تست رو نادیده‌گرفته‌شده علامت زد تا توی اجرای معمولی اجرا نشه؛ توی بخش [«نادیده گرفتن تست‌ها مگر اینکه مشخصاً درخواست بشن»][ignoring]<!-- ignore --> جلوتر توی همین فصل می‌گیم چطور. چون اینجا این کار رو نکردیم، خلاصه `0 ignored` رو نشون می‌ده. می‌تونیم یه آرگومان هم به دستور `cargo test` بدیم تا فقط تست‌هایی اجرا بشن که اسمشون با یه رشته جور درمیاد؛ به این می‌گن _فیلتر کردن_ و توی بخش [«اجرای بخشی از تست‌ها با اسم»][subset]<!-- ignore --> درباره‌ش حرف می‌زنیم. اینجا تست‌ها رو فیلتر نکردیم، پس آخر خلاصه `0 filtered out` رو نشون می‌ده.

آمار `0 measured` برای benchmark testهاست که کارایی رو اندازه می‌گیرن. موقع نوشتن این متن، benchmark testها فقط توی نسخهٔ nightly راست هستن. برای اطلاعات بیشتر [مستندات benchmark testها][bench] رو ببینید.

بخش بعدی خروجی تست که با `Doc-tests adder` شروع می‌شه، برای نتیجهٔ documentation testهاست. هنوز documentation testای نداریم، ولی راست می‌تونه هر مثال کدی رو که توی مستندات APIمون بیاد کامپایل کنه. این قابلیت کمک می‌کنه مستندات و کدتون با هم هماهنگ بمونن! دربارهٔ نوشتن documentation testها توی بخش [«کامنت‌های مستندسازی به‌عنوان تست»][doc-comments]<!-- ignore --> فصل ۱۴ حرف می‌زنیم. فعلاً خروجی `Doc-tests` رو نادیده می‌گیریم.

بیاید تست رو کم‌کم برای نیاز خودمون تغییر بدیم. اول اسم تابع `it_works` رو به یه اسم دیگه مثل `exploration` عوض کنید، این‌طوری:

<span class="filename">Filename: src/lib.rs</span>

```rust,noplayground
{{#rustdoc_include ../listings/ch11-writing-automated-tests/no-listing-01-changing-test-name/src/lib.rs}}
```

بعد دوباره `cargo test` رو اجرا کنید. حالا خروجی به‌جای `it_works`، `exploration` رو نشون می‌ده:

```console
{{#include ../listings/ch11-writing-automated-tests/no-listing-01-changing-test-name/output.txt}}
```

حالا یه تست دیگه اضافه می‌کنیم، ولی این بار تستی که شکست می‌خوره! تست‌ها وقتی شکست می‌خورن که چیزی توی تابع تست panic کنه. هر تست توی یه نخ جدید اجرا می‌شه و وقتی نخ اصلی ببینه نخ یه تست مرده، اون تست شکست‌خورده علامت می‌خوره. توی فصل ۹ گفتیم که ساده‌ترین راه برای panic کردن، فراخوانی ماکروی `panic!` هست. تست جدید رو به شکل تابعی به اسم `another` وارد کنید تا فایل _src/lib.rs_ شما شبیه لیست 11-3 بشه.

<Listing number="11-3" file-name="src/lib.rs" caption="اضافه کردن یه تست دوم که شکست می‌خوره چون ماکروی `panic!` رو فراخوانی می‌کنیم">

```rust,panics,noplayground
{{#rustdoc_include ../listings/ch11-writing-automated-tests/listing-11-03/src/lib.rs}}
```

</Listing>

دوباره تست‌ها رو با `cargo test` اجرا کنید. خروجی باید شبیه لیست 11-4 باشه که نشون می‌ده تست `exploration` پاس شده و `another` شکست خورده.

<Listing number="11-4" caption="نتیجهٔ تست‌ها وقتی یه تست پاس می‌شه و یه تست شکست می‌خوره">

```console
{{#include ../listings/ch11-writing-automated-tests/listing-11-03/output.txt}}
```

</Listing>

<!-- manual-regeneration
rg panicked listings/ch11-writing-automated-tests/listing-11-03/output.txt
check the line number of the panic matches the line number in the following paragraph
 -->

خط `test tests::another` به‌جای `ok`، `FAILED` رو نشون می‌ده. بین نتیجه‌های تکی و خلاصه، دو تا بخش جدید هست: اولی دلیل دقیق شکست هر تست رو نشون می‌ده. اینجا می‌بینیم که `tests::another` شکست خورده چون توی خط ۱۷ فایل _src/lib.rs_ با پیام `Make this test fail` panic کرده. بخش بعدی فقط اسم همهٔ تست‌های شکست‌خورده رو فهرست می‌کنه که وقتی کلی تست و کلی خروجی مفصل از تست‌های شکست‌خورده هست به درد می‌خوره. می‌تونیم با اسم یه تست شکست‌خورده فقط همون تست رو اجرا کنیم تا راحت‌تر دیباگش کنیم؛ توی بخش [«کنترل نحوهٔ اجرای تست‌ها»][controlling-how-tests-are-run]<!-- ignore --> بیشتر دربارهٔ راه‌های اجرای تست‌ها حرف می‌زنیم.

خط خلاصه آخر میاد: در کل نتیجهٔ تستمون `FAILED` هست. یه تست پاس شد و یه تست شکست خورد.

حالا که دیدید نتیجهٔ تست‌ها توی حالت‌های مختلف چه شکلیه، بیاید چندتا ماکرو غیر از `panic!` رو ببینیم که توی تست‌ها به درد می‌خورن.

<!-- Old headings. Do not remove or links may break. -->

<a id="checking-results-with-the-assert-macro"></a>

<span id="checking-results-with-assert"></span>
### بررسی نتیجه‌ها با `assert!`

ماکروی `assert!` که کتابخونهٔ استاندارد فراهمش کرده، وقتی به درد می‌خوره که بخواید مطمئن بشید یه شرط توی تست `true` می‌شه. به ماکروی `assert!` یه آرگومان می‌دیم که نتیجه‌ش یه مقدار Boolean هست. اگه مقدار `true` باشه، هیچ اتفاقی نمی‌افته و تست پاس می‌شه. اگه مقدار `false` باشه، ماکروی `assert!`، `panic!` رو فراخوانی می‌کنه تا تست شکست بخوره. ماکروی `assert!` کمک می‌کنه بررسی کنیم کدمون همون‌طور که می‌خوایم کار می‌کنه.

توی فصل ۵، لیست 5-15، از یه struct `Rectangle` و یه متد `can_hold` استفاده کردیم که اینجا توی لیست 11-5 تکرار شدن. بیاید این کد رو توی فایل _src/lib.rs_ بذاریم و بعد با ماکروی `assert!` چندتا تست براش بنویسیم.

<Listing number="11-5" file-name="src/lib.rs" caption="struct `Rectangle` و متد `can_hold`ش از فصل ۵">

```rust,noplayground
{{#rustdoc_include ../listings/ch11-writing-automated-tests/listing-11-05/src/lib.rs}}
```

</Listing>

متد `can_hold` یه Boolean برمی‌گردونه، پس یه مورد عالی برای ماکروی `assert!` هست. توی لیست 11-6 تستی می‌نویسیم که متد `can_hold` رو امتحان می‌کنه: یه نمونهٔ `Rectangle` با عرض ۸ و ارتفاع ۷ می‌سازیم و بررسی می‌کنیم که می‌تونه یه نمونهٔ `Rectangle` دیگه با عرض ۵ و ارتفاع ۱ رو توی خودش جا بده.

<Listing number="11-6" file-name="src/lib.rs" caption="تستی برای `can_hold` که بررسی می‌کنه یه مستطیل بزرگ‌تر واقعاً می‌تونه یه مستطیل کوچیک‌تر رو توی خودش جا بده">

```rust,noplayground
{{#rustdoc_include ../listings/ch11-writing-automated-tests/listing-11-06/src/lib.rs:here}}
```

</Listing>

به خط `use super::*;` داخل ماژول `tests` دقت کنید. ماژول `tests` یه ماژول معمولیه که از همون قاعده‌های دسترسی‌ای پیروی می‌کنه که توی فصل ۷، بخش [«pathها برای اشاره به یه آیتم توی درخت ماژول»][paths-for-referring-to-an-item-in-the-module-tree]<!-- ignore --> گفتیم. چون ماژول `tests` یه ماژول داخلیه، باید کدی رو که توی ماژول بیرونی داریم تستش می‌کنیم به scope ماژول داخلی بیاریم. اینجا از glob استفاده می‌کنیم، پس هر چیزی که توی ماژول بیرونی تعریف کنیم در دسترس این ماژول `tests` هست.

اسم تستمون رو `larger_can_hold_smaller` گذاشتیم و دو تا نمونهٔ `Rectangle` که لازم داشتیم ساختیم. بعد ماکروی `assert!` رو فراخوانی کردیم و نتیجهٔ فراخوانی `larger.can_hold(&smaller)` رو بهش دادیم. این عبارت قراره `true` برگردونه، پس تستمون باید پاس بشه. بیاید ببینیم!

```console
{{#include ../listings/ch11-writing-automated-tests/listing-11-06/output.txt}}
```

واقعاً پاس می‌شه! بیاید یه تست دیگه اضافه کنیم که این بار بررسی می‌کنه یه مستطیل کوچیک‌تر نمی‌تونه یه مستطیل بزرگ‌تر رو توی خودش جا بده:

<span class="filename">Filename: src/lib.rs</span>

```rust,noplayground
{{#rustdoc_include ../listings/ch11-writing-automated-tests/no-listing-02-adding-another-rectangle-test/src/lib.rs:here}}
```

چون نتیجهٔ درست تابع `can_hold` اینجا `false` هست، باید قبل از اینکه به ماکروی `assert!` بدیمش، برعکسش کنیم. در نتیجه تستمون وقتی پاس می‌شه که `can_hold` مقدار `false` برگردونه:

```console
{{#include ../listings/ch11-writing-automated-tests/no-listing-02-adding-another-rectangle-test/output.txt}}
```

دو تا تست که پاس می‌شن! حالا ببینیم وقتی یه باگ توی کدمون بذاریم چه بلایی سر نتیجهٔ تست‌ها میاد. پیاده‌سازی متد `can_hold` رو طوری تغییر می‌دیم که موقع مقایسهٔ عرض‌ها، به‌جای علامت بزرگ‌تر (`>`) از علامت کوچیک‌تر (`<`) استفاده کنه:

```rust,not_desired_behavior,noplayground
{{#rustdoc_include ../listings/ch11-writing-automated-tests/no-listing-03-introducing-a-bug/src/lib.rs:here}}
```

حالا اجرای تست‌ها این رو نشون می‌ده:

```console
{{#include ../listings/ch11-writing-automated-tests/no-listing-03-introducing-a-bug/output.txt}}
```

تست‌هامون باگ رو گرفتن! چون `larger.width` مقدار `8` و `smaller.width` مقدار `5` رو داره، مقایسهٔ عرض‌ها توی `can_hold` حالا `false` برمی‌گردونه: 8 کوچیک‌تر از 5 نیست.

<!-- Old headings. Do not remove or links may break. -->

<a id="testing-equality-with-the-assert_eq-and-assert_ne-macros"></a>

<span id="testing-equality-with-assert_eq-and-assert_ne"></span>
### تست برابری با `assert_eq!` و `assert_ne!`

یه راه رایج برای بررسی درستی کار کد اینه که برابری نتیجهٔ کد تحت تست رو با مقداری که انتظار دارید برگردونه تست کنید. می‌تونید این کار رو با ماکروی `assert!` و دادن یه عبارت با عملگر `==` بهش انجام بدید. ولی این تست اون‌قدر رایجه که کتابخونهٔ استاندارد یه جفت ماکرو، یعنی `assert_eq!` و `assert_ne!`، برای راحت‌تر انجام دادنش داره. این ماکروها دو تا آرگومان رو به ترتیب برای برابری یا نابرابری مقایسه می‌کنن. اگه بررسی شکست بخوره، هر دو مقدار رو هم چاپ می‌کنن که دیدن _دلیل_ شکست تست رو راحت‌تر می‌کنه؛ برعکس، ماکروی `assert!` فقط نشون می‌ده که برای عبارت `==` یه مقدار `false` گرفته، بدون اینکه مقدارهایی رو که به `false` رسیدن چاپ کنه.

توی لیست 11-7، تابعی به اسم `add_two` می‌نویسیم که `2` رو به پارامترش اضافه می‌کنه و بعد این تابع رو با ماکروی `assert_eq!` تست می‌کنیم.

<Listing number="11-7" file-name="src/lib.rs" caption="تست تابع `add_two` با ماکروی `assert_eq!`">

```rust,noplayground
{{#rustdoc_include ../listings/ch11-writing-automated-tests/listing-11-07/src/lib.rs}}
```

</Listing>

بیاید بررسی کنیم که پاس می‌شه!

```console
{{#include ../listings/ch11-writing-automated-tests/listing-11-07/output.txt}}
```

یه متغیر به اسم `result` می‌سازیم که نتیجهٔ فراخوانی `add_two(2)` رو نگه می‌داره. بعد `result` و `4` رو به‌عنوان آرگومان به ماکروی `assert_eq!` می‌دیم. خط خروجی این تست `test tests::it_adds_two ... ok` هست و متن `ok` نشون می‌ده که تستمون پاس شده!

بیاید یه باگ توی کدمون بذاریم تا ببینیم `assert_eq!` وقتی شکست می‌خوره چه شکلیه. پیاده‌سازی تابع `add_two` رو طوری تغییر بدید که به‌جاش `3` اضافه کنه:

```rust,not_desired_behavior,noplayground
{{#rustdoc_include ../listings/ch11-writing-automated-tests/no-listing-04-bug-in-add-two/src/lib.rs:here}}
```

دوباره تست‌ها رو اجرا کنید:

```console
{{#include ../listings/ch11-writing-automated-tests/no-listing-04-bug-in-add-two/output.txt}}
```

تستمون باگ رو گرفت! تست `tests::it_adds_two` شکست خورد و پیام بهمون می‌گه بررسی‌ای که شکست خورده `left == right` بوده و مقدارهای `left` و `right` چی بودن. این پیام کمک می‌کنه دیباگ رو شروع کنیم: آرگومان `left` که نتیجهٔ فراخوانی `add_two(2)` رو توش داشتیم `5` بوده، ولی آرگومان `right`، `4` بوده. می‌تونید تصور کنید وقتی کلی تست داریم چقدر این به کارمون میاد.

دقت کنید که توی بعضی زبان‌ها و فریم‌ورک‌های تست، به پارامترهای تابع‌های بررسی برابری می‌گن `expected` و `actual` و ترتیب نوشتن آرگومان‌ها مهمه. ولی توی راست بهشون می‌گن `left` و `right` و ترتیب نوشتن مقداری که انتظار داریم و مقداری که کد تولید می‌کنه مهم نیست. می‌تونستیم بررسی این تست رو به شکل `assert_eq!(4, result)` بنویسیم و همون پیام شکستی رو بگیریم که `` assertion `left == right` failed `` رو نشون می‌ده.

ماکروی `assert_ne!` وقتی پاس می‌شه که دو تا مقداری که بهش می‌دیم برابر نباشن، و وقتی برابر باشن شکست می‌خوره. این ماکرو بیشتر برای وقتی به درد می‌خوره که مطمئن نیستیم یه مقدار _چی می‌شه_، ولی می‌دونیم قطعاً چی _نباید_ بشه. مثلاً اگه داریم تابعی رو تست می‌کنیم که تضمین می‌کنه ورودیش رو یه جوری تغییر می‌ده، ولی شکل تغییرش بستگی داره به اینکه کدوم روز هفته تست‌هامون رو اجرا کنیم، شاید بهترین چیزی که می‌شه بررسی کرد این باشه که خروجی تابع با ورودیش برابر نیست.

پشت صحنه، ماکروهای `assert_eq!` و `assert_ne!` به ترتیب از عملگرهای `==` و `!=` استفاده می‌کنن. وقتی بررسی شکست می‌خوره، این ماکروها آرگومان‌هاشون رو با قالب‌بندی debug چاپ می‌کنن؛ یعنی مقدارهایی که مقایسه می‌شن باید traitهای `PartialEq` و `Debug` رو پیاده‌سازی کرده باشن. همهٔ نوع‌های اولیه و بیشتر نوع‌های کتابخونهٔ استاندارد این traitها رو پیاده‌سازی می‌کنن. برای structها و enumهایی که خودتون تعریف می‌کنید، باید `PartialEq` رو پیاده‌سازی کنید تا بشه برابری اون نوع‌ها رو بررسی کرد. باید `Debug` رو هم پیاده‌سازی کنید تا وقتی بررسی شکست می‌خوره مقدارها چاپ بشن. چون همون‌طور که توی لیست 5-12 فصل ۵ گفتیم هر دو trait قابل derive هستن، معمولاً کافیه annotation `#[derive(PartialEq, Debug)]` رو به تعریف struct یا enumتون اضافه کنید. برای جزئیات بیشتر دربارهٔ این‌ها و بقیهٔ traitهای قابل derive، پیوست C، [«Traitهای قابل Derive»][derivable-traits]<!-- ignore -->، رو ببینید.

<span id="adding-custom-failure-messages"></span>
### اضافه کردن پیام‌های شکست سفارشی

می‌تونید یه پیام سفارشی هم به‌عنوان آرگومان اختیاری به ماکروهای `assert!`، `assert_eq!` و `assert_ne!` بدید تا همراه پیام شکست چاپ بشه. هر آرگومانی که بعد از آرگومان‌های اجباری بیاد به ماکروی `format!` داده می‌شه (که توی [«چسبوندن با `+` یا `format!`»][concatenating]<!-- ignore --> فصل ۸ ازش حرف زدیم)، پس می‌تونید یه رشتهٔ قالب با placeholderهای `{}` و مقدارهایی که باید توی اون‌ها قرار بگیرن بدید. پیام‌های سفارشی برای توضیح معنی یه بررسی به درد می‌خورن؛ وقتی یه تست شکست بخوره، بهتر می‌فهمید مشکل کد چیه.

مثلاً فرض کنید یه تابع داریم که با اسم به آدم‌ها سلام می‌کنه و می‌خوایم تست کنیم اسمی که به تابع می‌دیم توی خروجی میاد:

<span class="filename">Filename: src/lib.rs</span>

```rust,noplayground
{{#rustdoc_include ../listings/ch11-writing-automated-tests/no-listing-05-greeter/src/lib.rs}}
```

هنوز دربارهٔ نیازمندی‌های این برنامه توافق نشده و تقریباً مطمئنیم که متن `Hello` اول سلام عوض می‌شه. تصمیم گرفتیم نمی‌خوایم هر بار که نیازمندی‌ها عوض می‌شن مجبور باشیم تست رو به‌روزرسانی کنیم، پس به‌جای بررسی برابری دقیق با مقداری که تابع `greeting` برمی‌گردونه، فقط بررسی می‌کنیم که خروجی، متن پارامتر ورودی رو داشته باشه.

حالا بیاید با حذف کردن `name` از `greeting` یه باگ توی این کد بذاریم تا ببینیم شکست پیش‌فرض تست چه شکلیه:

```rust,not_desired_behavior,noplayground
{{#rustdoc_include ../listings/ch11-writing-automated-tests/no-listing-06-greeter-with-bug/src/lib.rs:here}}
```

اجرای این تست این رو نشون می‌ده:

```console
{{#include ../listings/ch11-writing-automated-tests/no-listing-06-greeter-with-bug/output.txt}}
```

این نتیجه فقط نشون می‌ده که بررسی شکست خورده و توی کدوم خطه. یه پیام شکست مفیدتر، مقدار برگشتی تابع `greeting` رو هم چاپ می‌کرد. بیاید یه پیام شکست سفارشی اضافه کنیم که از یه رشتهٔ قالب با یه placeholder تشکیل شده و با مقدار واقعی‌ای که از تابع `greeting` گرفتیم پر می‌شه:

```rust,ignore
{{#rustdoc_include ../listings/ch11-writing-automated-tests/no-listing-07-custom-failure-message/src/lib.rs:here}}
```

حالا وقتی تست رو اجرا می‌کنیم، پیام خطای گویاتری می‌گیریم:

```console
{{#include ../listings/ch11-writing-automated-tests/no-listing-07-custom-failure-message/output.txt}}
```

توی خروجی تست می‌بینیم که واقعاً چه مقداری گرفتیم؛ این کمک می‌کنه بفهمیم به‌جای چیزی که انتظار داشتیم چه اتفاقی افتاده.

<span id="checking-for-panics-with-should_panic"></span>
### بررسی Panicها با `should_panic`

علاوه بر بررسی مقدارهای برگشتی، مهمه بررسی کنیم کدمون شرایط خطا رو هم همون‌طور که انتظار داریم مدیریت می‌کنه. مثلاً نوع `Guess` رو که توی فصل ۹، لیست 9-13 ساختیم در نظر بگیرید. کدهای دیگه‌ای که از `Guess` استفاده می‌کنن روی این تضمین حساب می‌کنن که نمونه‌های `Guess` فقط مقدارهای بین ۱ و ۱۰۰ دارن. می‌تونیم تستی بنویسیم که مطمئن بشه تلاش برای ساختن یه نمونهٔ `Guess` با مقداری خارج از این محدوده panic می‌کنه.

این کار رو با اضافه کردن attribute `should_panic` به تابع تستمون انجام می‌دیم. اگه کد داخل تابع panic کنه تست پاس می‌شه؛ اگه کد داخل تابع panic نکنه تست شکست می‌خوره.

لیست 11-8 تستی رو نشون می‌ده که بررسی می‌کنه شرایط خطای `Guess::new` همون موقعی که انتظار داریم پیش میان.

<Listing number="11-8" file-name="src/lib.rs" caption="تست اینکه یه شرط باعث `panic!` می‌شه">

```rust,noplayground
{{#rustdoc_include ../listings/ch11-writing-automated-tests/listing-11-08/src/lib.rs}}
```

</Listing>

attribute `#[should_panic]` رو بعد از attribute `#[test]` و قبل از تابع تستی که بهش اعمال می‌شه می‌ذاریم. بیاید نتیجه رو وقتی این تست پاس می‌شه ببینیم:

```console
{{#include ../listings/ch11-writing-automated-tests/listing-11-08/output.txt}}
```

خوب به نظر میاد! حالا بیاید یه باگ توی کدمون بذاریم: شرطی رو حذف می‌کنیم که باعث می‌شد تابع `new` وقتی مقدار بیشتر از ۱۰۰ باشه panic کنه:

```rust,not_desired_behavior,noplayground
{{#rustdoc_include ../listings/ch11-writing-automated-tests/no-listing-08-guess-with-bug/src/lib.rs:here}}
```

وقتی تست لیست 11-8 رو اجرا کنیم، شکست می‌خوره:

```console
{{#include ../listings/ch11-writing-automated-tests/no-listing-08-guess-with-bug/output.txt}}
```

اینجا پیام خیلی کمک‌کننده‌ای نمی‌گیریم، ولی وقتی تابع تست رو نگاه می‌کنیم می‌بینیم که با `#[should_panic]` علامت‌گذاری شده. این شکست یعنی کد توی تابع تست باعث panic نشده.

تست‌هایی که از `should_panic` استفاده می‌کنن می‌تونن نادقیق باشن. یه تست `should_panic` حتی اگه به دلیلی غیر از اونی که انتظار داشتیم panic کنه هم پاس می‌شه. برای دقیق‌تر کردن تست‌های `should_panic` می‌تونیم یه پارامتر اختیاری `expected` به attribute `should_panic` اضافه کنیم. ابزار تست مطمئن می‌شه که پیام شکست، متنی رو که نوشتیم داشته باشه. مثلاً کد تغییرکردهٔ `Guess` توی لیست 11-9 رو ببینید که تابع `new` بسته به اینکه مقدار زیادی کوچیکه یا زیادی بزرگه، با پیام‌های متفاوتی panic می‌کنه.

<Listing number="11-9" file-name="src/lib.rs" caption="تست یه `panic!` با پیامی که یه زیررشتهٔ مشخص رو داره">

```rust,noplayground
{{#rustdoc_include ../listings/ch11-writing-automated-tests/listing-11-09/src/lib.rs:here}}
```

</Listing>

این تست پاس می‌شه، چون مقداری که توی پارامتر `expected` از attribute `should_panic` گذاشتیم، زیررشته‌ای از پیامیه که تابع `Guess::new` باهاش panic می‌کنه. می‌تونستیم کل پیام panicای رو که انتظار داریم بنویسیم که اینجا می‌شد `Guess value must be less than or equal to 100, got 200`. اینکه چی رو مشخص کنید بستگی داره به اینکه چقدر از پیام panic یکتا یا متغیره و می‌خواید تستتون چقدر دقیق باشه. اینجا یه زیررشته از پیام panic کافیه تا مطمئن بشیم کد توی تابع تست حالت `else if value > 100` رو اجرا می‌کنه.

برای اینکه ببینیم وقتی یه تست `should_panic` با پیام `expected` شکست می‌خوره چی می‌شه، بیاید باز یه باگ توی کدمون بذاریم و بدنهٔ بلوک‌های `if value < 1` و `else if value > 100` رو با هم عوض کنیم:

```rust,ignore,not_desired_behavior
{{#rustdoc_include ../listings/ch11-writing-automated-tests/no-listing-09-guess-with-panic-msg-bug/src/lib.rs:here}}
```

این بار وقتی تست `should_panic` رو اجرا کنیم، شکست می‌خوره:

```console
{{#include ../listings/ch11-writing-automated-tests/no-listing-09-guess-with-panic-msg-bug/output.txt}}
```

پیام شکست نشون می‌ده که این تست واقعاً همون‌طور که انتظار داشتیم panic کرده، ولی پیام panic رشتهٔ مورد انتظار `less than or equal to 100` رو نداشته. پیام panicای که اینجا گرفتیم `Guess value must be greater than or equal to 1, got 200` بوده. حالا می‌تونیم بگردیم ببینیم باگمون کجاست!

<span id="using-resultt-e-in-tests"></span>
### استفاده از `Result<T, E>` توی تست‌ها

همهٔ تست‌هامون تا الان موقع شکست panic می‌کنن. می‌تونیم تست‌هایی هم بنویسیم که از `Result<T, E>` استفاده می‌کنن! این همون تست لیست 11-1 هست که طوری بازنویسی شده که از `Result<T, E>` استفاده کنه و به‌جای panic کردن یه `Err` برگردونه:

```rust,noplayground
{{#rustdoc_include ../listings/ch11-writing-automated-tests/no-listing-10-result-in-tests/src/lib.rs:here}}
```

حالا نوع برگشتی تابع `it_works` شده `Result<(), String>`. توی بدنهٔ تابع، به‌جای فراخوانی ماکروی `assert_eq!`، وقتی تست پاس می‌شه `Ok(())` و وقتی شکست می‌خوره یه `Err` با یه `String` داخلش برمی‌گردونیم.

نوشتن تست‌ها به شکلی که `Result<T, E>` برگردونن بهتون اجازه می‌ده توی بدنهٔ تست‌ها از عملگر علامت سؤال استفاده کنید؛ این می‌تونه راه راحتی باشه برای نوشتن تست‌هایی که اگه هر عملیاتی داخلشون variant `Err` برگردونه باید شکست بخورن.

روی تست‌هایی که از `Result<T, E>` استفاده می‌کنن نمی‌تونید `#[should_panic]` بذارید. برای بررسی اینکه یه عملیات variant `Err` برمی‌گردونه، از عملگر علامت سؤال روی مقدار `Result<T, E>` استفاده _نکنید_. به‌جاش از `assert!(value.is_err())` استفاده کنید.

حالا که چندتا راه برای نوشتن تست بلدید، بیاید ببینیم وقتی تست‌هامون رو اجرا می‌کنیم چه اتفاقی می‌افته و گزینه‌های مختلفی رو که می‌تونیم با `cargo test` استفاده کنیم بررسی کنیم.

[concatenating]: ch08-02-strings.html#concatenating-with--or-format
[bench]: https://doc.rust-lang.org/unstable-book/library-features/test.html
[ignoring]: ch11-02-running-tests.html#ignoring-tests-unless-specifically-requested
[subset]: ch11-02-running-tests.html#running-a-subset-of-tests-by-name
[controlling-how-tests-are-run]: ch11-02-running-tests.html#controlling-how-tests-are-run
[derivable-traits]: appendix-03-derivable-traits.html
[doc-comments]: ch14-02-publishing-to-crates-io.html#documentation-comments-as-tests
[paths-for-referring-to-an-item-in-the-module-tree]: ch07-03-paths-for-referring-to-an-item-in-the-module-tree.html
