<span id="test-organization"></span>
## سازمان‌دهی تست‌ها

همون‌طور که اول فصل گفتیم، تست کردن رشتهٔ پیچیده‌ایه و آدم‌های مختلف از اصطلاح‌ها و سازمان‌دهی‌های متفاوتی استفاده می‌کنن. جامعهٔ راست تست‌ها رو توی دو دستهٔ اصلی می‌بینه: unit testها و integration testها. _unit testها_ کوچیک‌تر و متمرکزترن، هر بار یه ماژول رو جداگونه تست می‌کنن و می‌تونن رابط‌های خصوصی رو هم تست کنن. _integration testها_ کاملاً بیرون از کتابخونه‌تونن و مثل هر کد خارجی دیگه‌ای از کدتون استفاده می‌کنن؛ یعنی فقط از رابط عمومی استفاده می‌کنن و شاید توی هر تست چندتا ماژول رو امتحان کنن.

نوشتن هر دو جور تست مهمه تا مطمئن بشید تیکه‌های کتابخونه‌تون، هم جدا و هم کنار هم، همون کاری رو می‌کنن که انتظار دارید.

<span id="unit-tests"></span>
### Unit Testها

هدف unit testها اینه که هر واحد از کد رو جدا از بقیهٔ کد تست کنن تا زود مشخص بشه کد کجا درست کار می‌کنه و کجا نه. unit testها رو توی پوشهٔ _src_ و توی همون فایلی می‌ذارید که کدی که تست می‌کنن اونجاست. قرارداد اینه که توی هر فایل یه ماژول به اسم `tests` برای تابع‌های تست بسازید و اون ماژول رو با `cfg(test)` علامت بزنید.

<span id="the-tests-module-and-cfgtest"></span>
#### ماژول `tests` و `#[cfg(test)]`

annotation `#[cfg(test)]` روی ماژول `tests` به راست می‌گه کد تست رو فقط وقتی `cargo test` رو اجرا می‌کنید کامپایل و اجرا کنه، نه وقتی `cargo build` رو اجرا می‌کنید. این کار وقتی فقط می‌خواید کتابخونه رو build کنید توی زمان کامپایل صرفه‌جویی می‌کنه و چون تست‌ها داخل خروجی کامپایل‌شده نیستن، حجم اون رو هم کمتر می‌کنه. می‌بینید که integration testها چون توی یه پوشهٔ دیگه هستن، نیازی به `#[cfg(test)]` ندارن. ولی چون unit testها توی همون فایل‌های کد هستن، با `#[cfg(test)]` مشخص می‌کنید که نباید توی نتیجهٔ کامپایل‌شده باشن.

یادتون بیاد وقتی توی بخش اول این فصل پروژهٔ جدید `adder` رو ساختیم، Cargo این کد رو برامون تولید کرد:

<span class="filename">Filename: src/lib.rs</span>

```rust,noplayground
{{#rustdoc_include ../listings/ch11-writing-automated-tests/listing-11-01/src/lib.rs}}
```

روی ماژول `tests` که خودکار تولید شده، attribute `cfg` مخفف _configuration_ هست و به راست می‌گه آیتم بعدی فقط وقتی باید وارد بشه که یه گزینهٔ پیکربندی مشخص فعال باشه. اینجا گزینهٔ پیکربندی `test` هست که راست برای کامپایل و اجرای تست‌ها فراهمش می‌کنه. با استفاده از attribute `cfg`، Cargo کد تستمون رو فقط وقتی کامپایل می‌کنه که واقعاً تست‌ها رو با `cargo test` اجرا کنیم. این شامل تابع‌های کمکی‌ای که ممکنه داخل این ماژول باشن هم می‌شه، علاوه بر تابع‌هایی که با `#[test]` علامت خوردن.

<!-- Old headings. Do not remove or links may break. -->

<a id="testing-private-functions"></a>

<span id="private-function-tests"></span>
#### تست تابع‌های خصوصی

توی جامعهٔ تست این بحث هست که آیا تابع‌های خصوصی رو باید مستقیم تست کرد یا نه، و بعضی زبان‌ها تست تابع‌های خصوصی رو سخت یا غیرممکن می‌کنن. فرقی نداره به کدوم دیدگاه تست پایبند باشید، قاعده‌های حریم خصوصی راست بهتون اجازه می‌دن تابع‌های خصوصی رو تست کنید. کد لیست 11-12 رو با تابع خصوصی `internal_adder` در نظر بگیرید.

<Listing number="11-12" file-name="src/lib.rs" caption="تست یه تابع خصوصی">

```rust,noplayground
{{#rustdoc_include ../listings/ch11-writing-automated-tests/listing-11-12/src/lib.rs}}
```

</Listing>

دقت کنید که تابع `internal_adder` با `pub` علامت‌گذاری نشده. تست‌ها فقط کد راست هستن و ماژول `tests` هم فقط یه ماژول دیگه‌ست. همون‌طور که توی [«pathها برای اشاره به یه آیتم توی درخت ماژول»][paths]<!-- ignore --> گفتیم، آیتم‌های ماژول‌های فرزند می‌تونن از آیتم‌های ماژول‌های اجدادشون استفاده کنن. توی این تست، همهٔ آیتم‌های والد ماژول `tests` رو با `use super::*` به scope میاریم و بعد تست می‌تونه `internal_adder` رو فراخوانی کنه. اگه فکر می‌کنید تابع‌های خصوصی نباید تست بشن، هیچ چیزی توی راست مجبورتون نمی‌کنه این کار رو بکنید.

<span id="integration-tests"></span>
### Integration Testها

توی راست، integration testها کاملاً بیرون از کتابخونه‌تونن. مثل هر کد دیگه‌ای از کتابخونه‌تون استفاده می‌کنن، یعنی فقط می‌تونن تابع‌هایی رو فراخوانی کنن که بخشی از API عمومی کتابخونه‌تونن. هدفشون اینه که تست کنن بخش‌های مختلف کتابخونه‌تون کنار هم درست کار می‌کنن یا نه. واحدهایی از کد که به‌تنهایی درست کار می‌کنن ممکنه وقتی کنار هم قرار می‌گیرن مشکل داشته باشن، پس پوشش تست برای کد یکپارچه‌شده هم مهمه. برای ساختن integration testها، اول به یه پوشهٔ _tests_ نیاز دارید.

<span id="the-tests-directory"></span>
#### پوشهٔ _tests_

یه پوشهٔ _tests_ توی بالاترین سطح پوشهٔ پروژه‌مون، کنار _src_، می‌سازیم. Cargo می‌دونه که باید توی این پوشه دنبال فایل‌های integration test بگرده. بعدش هر چندتا فایل تست که بخوایم می‌تونیم بسازیم و Cargo هر کدوم از فایل‌ها رو به شکل یه crate جدا کامپایل می‌کنه.

بیاید یه integration test بسازیم. در حالی که کد لیست 11-12 هنوز توی فایل _src/lib.rs_ هست، یه پوشهٔ _tests_ و یه فایل جدید به اسم _tests/integration_test.rs_ بسازید. ساختار پوشه‌تون باید این شکلی باشه:

```text
adder
├── Cargo.lock
├── Cargo.toml
├── src
│   └── lib.rs
└── tests
    └── integration_test.rs
```

کد لیست 11-13 رو توی فایل _tests/integration_test.rs_ وارد کنید.

<Listing number="11-13" file-name="tests/integration_test.rs" caption="یه integration test برای یکی از تابع‌های crate `adder`">

```rust,ignore
{{#rustdoc_include ../listings/ch11-writing-automated-tests/listing-11-13/tests/integration_test.rs}}
```

</Listing>

هر فایل توی پوشهٔ _tests_ یه crate جداست، پس باید کتابخونه‌مون رو به scope هر crate تست بیاریم. برای همین `use adder::add_two;` رو بالای کد اضافه می‌کنیم که توی unit testها لازمش نداشتیم.

لازم نیست هیچ کدی رو توی _tests/integration_test.rs_ با `#[cfg(test)]` علامت بزنیم. Cargo با پوشهٔ _tests_ رفتار ویژه‌ای داره و فایل‌های این پوشه رو فقط وقتی `cargo test` رو اجرا می‌کنیم کامپایل می‌کنه. حالا `cargo test` رو اجرا کنید:

```console
{{#include ../listings/ch11-writing-automated-tests/listing-11-13/output.txt}}
```

سه تا بخش خروجی شامل unit testها، integration test و doc testها هستن. دقت کنید که اگه یه تست توی یه بخش شکست بخوره، بخش‌های بعدی اجرا نمی‌شن. مثلاً اگه یه unit test شکست بخوره، هیچ خروجی‌ای برای integration testها و doc testها نیست، چون اون تست‌ها فقط وقتی اجرا می‌شن که همهٔ unit testها پاس شده باشن.

بخش اول برای unit testها همونیه که تا الان دیدیم: برای هر unit test یه خط (یکی به اسم `internal` که توی لیست 11-12 اضافه کردیم) و بعدش یه خط خلاصه برای unit testها.

بخش integration testها با خط `Running tests/integration_test.rs` شروع می‌شه. بعد برای هر تابع تست توی اون integration test یه خط هست و درست قبل از شروع بخش `Doc-tests adder` یه خط خلاصه برای نتیجه‌های integration test.

هر فایل integration test بخش خودش رو داره، پس اگه فایل‌های بیشتری توی پوشهٔ _tests_ اضافه کنیم، بخش‌های integration test بیشتری داریم.

باز هم می‌تونیم با دادن اسم تابع تست به‌عنوان آرگومان به `cargo test`، یه تابع integration test مشخص رو اجرا کنیم. برای اجرای همهٔ تست‌های یه فایل integration test مشخص، از آرگومان `--test` دستور `cargo test` و بعدش اسم فایل استفاده کنید:

```console
{{#include ../listings/ch11-writing-automated-tests/output-only-05-single-integration/output.txt}}
```

این دستور فقط تست‌های فایل _tests/integration_test.rs_ رو اجرا می‌کنه.

<span id="submodules-in-integration-tests"></span>
#### زیرماژول‌ها توی Integration Testها

وقتی integration testهای بیشتری اضافه می‌کنید، شاید بخواید برای مرتب موندنشون فایل‌های بیشتری توی پوشهٔ _tests_ بسازید؛ مثلاً می‌تونید تابع‌های تست رو بر اساس قابلیتی که تست می‌کنن گروه‌بندی کنید. همون‌طور که قبلاً گفتیم، هر فایل توی پوشهٔ _tests_ به شکل یه crate جدای خودش کامپایل می‌شه؛ این برای ساختن scopeهای جدا که دقیق‌تر شبیه استفادهٔ کاربرهای نهایی از crateتونه به درد می‌خوره. ولی یعنی فایل‌های پوشهٔ _tests_ رفتارشون مثل فایل‌های _src_ نیست که توی فصل ۷ دربارهٔ جدا کردن کد به ماژول‌ها و فایل‌ها یاد گرفتید.

رفتار متفاوت فایل‌های پوشهٔ _tests_ بیشتر وقتی به چشم میاد که چندتا تابع کمکی دارید که می‌خواید توی چندتا فایل integration test استفاده کنید و سعی می‌کنید قدم‌های بخش [«جدا کردن ماژول‌ها توی فایل‌های مختلف»][separating-modules-into-files]<!-- ignore --> فصل ۷ رو برای بردنشون توی یه ماژول مشترک دنبال کنید. مثلاً اگه _tests/common.rs_ رو بسازیم و یه تابع به اسم `setup` توش بذاریم، می‌تونیم کدی به `setup` اضافه کنیم که می‌خوایم از چندتا تابع تست توی چندتا فایل تست فراخوانیش کنیم:

<span class="filename">Filename: tests/common.rs</span>

```rust,noplayground
{{#rustdoc_include ../listings/ch11-writing-automated-tests/no-listing-12-shared-test-code-problem/tests/common.rs}}
```

وقتی دوباره تست‌ها رو اجرا کنیم، یه بخش جدید توی خروجی تست برای فایل _common.rs_ می‌بینیم، با اینکه این فایل هیچ تابع تستی نداره و تابع `setup` رو هم از هیچ‌جا فراخوانی نکردیم:

```console
{{#include ../listings/ch11-writing-automated-tests/no-listing-12-shared-test-code-problem/output.txt}}
```

اینکه `common` با `running 0 tests` توی نتیجهٔ تست‌ها بیاد چیزی نیست که می‌خواستیم. ما فقط می‌خواستیم یه مقدار کد رو با بقیهٔ فایل‌های integration test به اشتراک بذاریم. برای اینکه `common` توی خروجی تست نیاد، به‌جای ساختن _tests/common.rs_، فایل _tests/common/mod.rs_ رو می‌سازیم. حالا پوشهٔ پروژه این شکلیه:

```text
├── Cargo.lock
├── Cargo.toml
├── src
│   └── lib.rs
└── tests
    ├── common
    │   └── mod.rs
    └── integration_test.rs
```

این همون قرارداد اسم‌گذاری قدیمی‌تریه که راست هم می‌شناسدش و توی [«مسیرهای جایگزین فایل»][alt-paths]<!-- ignore --> فصل ۷ ازش گفتیم. اسم‌گذاری فایل به این شکل به راست می‌گه ماژول `common` رو یه فایل integration test حساب نکنه. وقتی کد تابع `setup` رو به _tests/common/mod.rs_ منتقل کنیم و فایل _tests/common.rs_ رو حذف کنیم، اون بخش دیگه توی خروجی تست نمیاد. فایل‌های زیرپوشه‌های پوشهٔ _tests_ به شکل crate جدا کامپایل نمی‌شن و توی خروجی تست هم بخشی ندارن.

بعد از ساختن _tests/common/mod.rs_، می‌تونیم به شکل یه ماژول از هر کدوم از فایل‌های integration test ازش استفاده کنیم. این یه مثال از فراخوانی تابع `setup` از تست `it_adds_two` توی _tests/integration_test.rs_ هست:

<span class="filename">Filename: tests/integration_test.rs</span>

```rust,ignore
{{#rustdoc_include ../listings/ch11-writing-automated-tests/no-listing-13-fix-shared-test-code-problem/tests/integration_test.rs}}
```

دقت کنید که اعلان `mod common;` همون اعلان ماژولیه که توی لیست 7-21 نشون دادیم. بعد توی تابع تست می‌تونیم تابع `common::setup()` رو فراخوانی کنیم.

<span id="integration-tests-for-binary-crates"></span>
#### Integration Testها برای Binary Crateها

اگه پروژه‌مون یه binary crate باشه که فقط فایل _src/main.rs_ داره و فایل _src/lib.rs_ نداره، نمی‌تونیم توی پوشهٔ _tests_ براش integration test بسازیم و با دستور `use` تابع‌های تعریف‌شده توی فایل _src/main.rs_ رو به scope بیاریم. فقط library crateها تابع‌هایی رو در دسترس می‌ذارن که crateهای دیگه بتونن ازشون استفاده کنن؛ binary crateها برای این هستن که خودشون اجرا بشن.

این یکی از دلیل‌هاییه که پروژه‌های راستی که یه binary دارن، یه فایل _src/main.rs_ ساده دارن که منطق داخل فایل _src/lib.rs_ رو فراخوانی می‌کنه. با این ساختار، integration testها _می‌تونن_ library crate رو با `use` تست کنن و قابلیت‌های مهم در دسترسشون باشه. اگه قابلیت‌های مهم کار کنن، اون یه ذره کد توی فایل _src/main.rs_ هم کار می‌کنه و نیازی به تست نداره.

<span id="summary"></span>
## خلاصه

امکانات تست راست راهی بهتون می‌ده که مشخص کنید کد باید چطور کار کنه تا مطمئن بشید حتی وقتی تغییرش می‌دید، باز هم همون‌طور که انتظار دارید کار می‌کنه. unit testها بخش‌های مختلف یه کتابخونه رو جداگونه امتحان می‌کنن و می‌تونن جزئیات پیاده‌سازی خصوصی رو تست کنن. integration testها بررسی می‌کنن که بخش‌های مختلف کتابخونه کنار هم درست کار کنن و کد رو با API عمومی کتابخونه، درست همون‌طور که کد خارجی ازش استفاده می‌کنه، تست می‌کنن. با اینکه سیستم نوع و قاعده‌های مالکیت راست جلوی بعضی از باگ‌ها رو می‌گیرن، تست‌ها هنوز هم برای کم کردن باگ‌های منطقی مربوط به رفتار مورد انتظار کدتون مهمن.

بیاید چیزهایی رو که توی این فصل و فصل‌های قبلی یاد گرفتید کنار هم بذاریم و روی یه پروژه کار کنیم!

[paths]: ch07-03-paths-for-referring-to-an-item-in-the-module-tree.html
[separating-modules-into-files]: ch07-05-separating-modules-into-different-files.html
[alt-paths]: ch07-05-separating-modules-into-different-files.html#alternate-file-paths
