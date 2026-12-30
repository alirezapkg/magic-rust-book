<span id="bringing-paths-into-scope-with-the-use-keyword"></span>
## آوردن pathها به scope با کلیدواژهٔ `use`

اینکه مجبور باشید برای فراخوانی تابع‌ها کل path رو بنویسید می‌تونه دست‌وپاگیر و تکراری باشه. توی لیست 7-7، چه path مطلق تابع `add_to_waitlist` رو انتخاب می‌کردیم چه نسبی، هر بار که می‌خواستیم `add_to_waitlist` رو فراخوانی کنیم باید `front_of_house` و `hosting` رو هم می‌نوشتیم. خوشبختانه راهی برای ساده‌تر کردن این کار هست: می‌تونیم یه بار با کلیدواژهٔ `use` یه میانبر به path بسازیم و بعد توی بقیهٔ جاهای scope از اسم کوتاه‌تر استفاده کنیم.

توی لیست 7-11، ماژول `crate::front_of_house::hosting` رو به scope تابع `eat_at_restaurant` میاریم تا برای فراخوانی تابع `add_to_waitlist` توی `eat_at_restaurant` فقط لازم باشه `hosting::add_to_waitlist` رو بنویسیم.

<Listing number="7-11" file-name="src/lib.rs" caption="آوردن یه ماژول به scope با `use`">

```rust,noplayground,test_harness
{{#rustdoc_include ../listings/ch07-managing-growing-projects/listing-07-11/src/lib.rs}}
```

</Listing>

اضافه کردن `use` و یه path توی یه scope شبیه ساختن symbolic link توی سیستم فایله. با اضافه کردن `use crate::front_of_house::hosting` توی ریشهٔ crate، حالا `hosting` یه اسم معتبر توی اون scope هست، درست مثل اینکه ماژول `hosting` توی ریشهٔ crate تعریف شده باشه. pathهایی که با `use` به scope میان هم مثل هر path دیگه‌ای از نظر حریم خصوصی بررسی می‌شن.

دقت کنید که `use` میانبر رو فقط برای همون scopeای می‌سازه که `use` توش نوشته شده. لیست 7-12 تابع `eat_at_restaurant` رو به یه ماژول فرزند جدید به اسم `customer` منتقل می‌کنه که scopeش با scope دستور `use` فرق داره، پس بدنهٔ تابع کامپایل نمی‌شه.

<Listing number="7-12" file-name="src/lib.rs" caption="دستور `use` فقط توی scopeای که توش هست اعمال می‌شه.">

```rust,noplayground,test_harness,does_not_compile,ignore
{{#rustdoc_include ../listings/ch07-managing-growing-projects/listing-07-12/src/lib.rs}}
```

</Listing>

خطای کامپایلر نشون می‌ده که میانبر دیگه داخل ماژول `customer` کار نمی‌کنه:

```console
{{#include ../listings/ch07-managing-growing-projects/listing-07-12/output.txt}}
```

دقت کنید که یه هشدار هم هست که می‌گه `use` دیگه توی scope خودش استفاده نشده! برای حل این مشکل، `use` رو هم به داخل ماژول `customer` منتقل کنید، یا داخل ماژول فرزند `customer` با `super::hosting` به میانبر ماژول والد اشاره کنید.

<span id="creating-idiomatic-use-paths"></span>
### ساختن pathهای `use` به سبک رایج راست

توی لیست 7-11 شاید براتون سؤال شده باشه که چرا نوشتیم `use crate::front_of_house::hosting` و بعد توی `eat_at_restaurant` تابع رو به شکل `hosting::add_to_waitlist` فراخوانی کردیم، به‌جای اینکه مثل لیست 7-13 path دستور `use` رو تا خود تابع `add_to_waitlist` بنویسیم و به همون نتیجه برسیم.

<Listing number="7-13" file-name="src/lib.rs" caption="آوردن تابع `add_to_waitlist` به scope با `use` که سبک رایج راست نیست">

```rust,noplayground,test_harness
{{#rustdoc_include ../listings/ch07-managing-growing-projects/listing-07-13/src/lib.rs}}
```

</Listing>

با اینکه لیست 7-11 و لیست 7-13 هر دو یه کار رو می‌کنن، لیست 7-11 سبک رایج برای آوردن یه تابع به scope با `use` هست. وقتی ماژول والد تابع رو با `use` به scope میاریم، باید موقع فراخوانی تابع اسم ماژول والد رو هم بنویسیم. این کار روشن می‌کنه که تابع همون‌جا (محلی) تعریف نشده، و در عین حال تکرار path کامل رو هم به حداقل می‌رسونه. توی کد لیست 7-13 معلوم نیست `add_to_waitlist` کجا تعریف شده.

از طرف دیگه، وقتی structها، enumها و آیتم‌های دیگه رو با `use` میاریم، سبک رایج اینه که path کامل رو بنویسیم. لیست 7-14 سبک رایج برای آوردن struct `HashMap` کتابخونهٔ استاندارد به scope یه binary crate رو نشون می‌ده.

<Listing number="7-14" file-name="src/main.rs" caption="آوردن `HashMap` به scope به سبک رایج">

```rust
{{#rustdoc_include ../listings/ch07-managing-growing-projects/listing-07-14/src/main.rs}}
```

</Listing>

پشت این سبک دلیل محکمی نیست: فقط قراردادیه که کم‌کم جا افتاده و مردم عادت کردن کد راست رو این‌طوری بخونن و بنویسن.

استثنای این سبک وقتیه که با دستورهای `use` دو تا آیتم هم‌اسم رو به scope میاریم، چون راست این اجازه رو نمی‌ده. لیست 7-15 نشون می‌ده چطور دو تا نوع `Result` رو که هم‌اسمن ولی ماژول والدشون فرق داره به scope بیارید و چطور بهشون اشاره کنید.

<Listing number="7-15" file-name="src/lib.rs" caption="برای آوردن دو تا نوع هم‌اسم به یه scope باید از ماژول‌های والدشون استفاده کنید.">

```rust,noplayground
{{#rustdoc_include ../listings/ch07-managing-growing-projects/listing-07-15/src/lib.rs:here}}
```

</Listing>

همون‌طور که می‌بینید، استفاده از ماژول‌های والد دو تا نوع `Result` رو از هم جدا می‌کنه. اگه به‌جاش `use std::fmt::Result` و `use std::io::Result` رو می‌نوشتیم، دو تا نوع `Result` توی یه scope داشتیم و راست نمی‌دونست وقتی از `Result` استفاده می‌کنیم منظورمون کدومه.

<span id="providing-new-names-with-the-as-keyword"></span>
### دادن اسم جدید با کلیدواژهٔ `as`

یه راه‌حل دیگه هم برای مشکل آوردن دو تا نوع هم‌اسم به یه scope با `use` هست: بعد از path می‌تونیم `as` و یه اسم محلی جدید، یعنی _alias_، برای نوع بذاریم. لیست 7-16 یه راه دیگه برای نوشتن کد لیست 7-15 نشون می‌ده که توش با `as` اسم یکی از دو تا نوع `Result` رو عوض کردیم.

<Listing number="7-16" file-name="src/lib.rs" caption="عوض کردن اسم یه نوع موقع آوردنش به scope با کلیدواژهٔ `as`">

```rust,noplayground
{{#rustdoc_include ../listings/ch07-managing-growing-projects/listing-07-16/src/lib.rs:here}}
```

</Listing>

توی دومین دستور `use`، اسم جدید `IoResult` رو برای نوع `std::io::Result` انتخاب کردیم که با `Result` مربوط به `std::fmt` که اون رو هم به scope آوردیم تداخل نداره. لیست 7-15 و لیست 7-16 هر دو سبک رایج حساب می‌شن، پس انتخاب با خودتونه!

<span id="re-exporting-names-with-pub-use"></span>
### Re-export کردن اسم‌ها با `pub use`

وقتی یه اسم رو با کلیدواژهٔ `use` به scope میاریم، اون اسم نسبت به scopeای که بهش واردش کردیم خصوصیه. برای اینکه کد خارج از اون scope هم بتونه طوری به اون اسم اشاره کنه که انگار توی همون scope تعریف شده، می‌تونیم `pub` و `use` رو ترکیب کنیم. به این تکنیک می‌گن _re-exporting_، چون یه آیتم رو به scope میاریم ولی اون رو در دسترس بقیه هم می‌ذاریم تا به scope خودشون بیارن.

لیست 7-17 همون کد لیست 7-11 هست که `use` توی ماژول ریشه‌ش به `pub use` تغییر کرده.

<Listing number="7-17" file-name="src/lib.rs" caption="در دسترس گذاشتن یه اسم با `pub use` تا هر کدی بتونه از یه scope جدید ازش استفاده کنه">

```rust,noplayground,test_harness
{{#rustdoc_include ../listings/ch07-managing-growing-projects/listing-07-17/src/lib.rs}}
```

</Listing>

قبل از این تغییر، کد خارجی باید تابع `add_to_waitlist` رو با path `restaurant::front_of_house::hosting::add_to_waitlist()` فراخوانی می‌کرد و لازم بود ماژول `front_of_house` هم `pub` باشه. حالا که این `pub use` ماژول `hosting` رو از ماژول ریشه re-export کرده، کد خارجی می‌تونه به‌جاش از path `restaurant::hosting::add_to_waitlist()` استفاده کنه.

re-export وقتی به درد می‌خوره که ساختار داخلی کدتون با تصوری که برنامه‌نویس‌های استفاده‌کننده از کدتون از اون حوزه دارن فرق داشته باشه. مثلاً توی همین استعارهٔ رستوران، کسایی که رستوران رو اداره می‌کنن به «جلوی خانه» و «پشت خانه» فکر می‌کنن. ولی مشتری‌هایی که میان رستوران احتمالاً بخش‌های رستوران رو این‌طوری نمی‌بینن. با `pub use` می‌تونیم کدمون رو با یه ساختار بنویسیم ولی ساختار دیگه‌ای رو در دسترس بذاریم. این‌طوری کتابخونه‌مون هم برای برنامه‌نویس‌هایی که روش کار می‌کنن و هم برای اون‌هایی که ازش استفاده می‌کنن مرتبه. یه مثال دیگه از `pub use` و اثرش روی مستندات crateتون رو توی [«Export کردن یه API عمومی راحت»][ch14-pub-use]<!-- ignore --> فصل ۱۴ می‌بینیم.

<span id="using-external-packages"></span>
### استفاده از بسته‌های خارجی

توی فصل ۲، یه پروژهٔ بازی حدس عدد نوشتیم که برای گرفتن عددهای تصادفی از یه بستهٔ خارجی به اسم `rand` استفاده می‌کرد. برای استفاده از `rand` توی پروژه‌مون، این خط رو به _Cargo.toml_ اضافه کردیم:

<!-- When updating the version of `rand` used, also update the version of `rand` used in these files so they all match:

* ch01-01-installation.md
* ch02-00-guessing-game-tutorial.md
* ch14-03-cargo-workspaces.md
-->

<Listing file-name="Cargo.toml">

```toml
{{#include ../listings/ch02-guessing-game-tutorial/listing-02-02/Cargo.toml:9:}}
```

</Listing>

اضافه کردن `rand` به‌عنوان وابستگی توی _Cargo.toml_ به Cargo می‌گه بستهٔ `rand` و همهٔ وابستگی‌هاش رو از [crates.io](https://crates.io/) دانلود کنه و `rand` رو در دسترس پروژه‌مون بذاره.

بعد برای آوردن تعریف‌های `rand` به scope بستهٔ خودمون، یه خط `use` اضافه کردیم که با اسم crate یعنی `rand` شروع می‌شد و آیتم‌هایی رو که می‌خواستیم به scope بیاریم فهرست می‌کرد. یادتون بیاد که توی [«تولید یه عدد تصادفی»][rand]<!-- ignore --> فصل ۲، آیتم‌های ماژول `rand::prelude` رو به scope آوردیم و تابع `rand::rng` رو فراخوانی کردیم:

```rust,ignore
{{#rustdoc_include ../listings/ch02-guessing-game-tutorial/listing-02-03/src/main.rs:ch07-04}}
```

اعضای جامعهٔ راست بسته‌های زیادی رو توی [crates.io](https://crates.io/) در دسترس گذاشتن و آوردن هر کدومشون به بستهٔ خودتون همین قدم‌ها رو داره: توی فایل _Cargo.toml_ بسته‌تون فهرستشون کنید و با `use` آیتم‌های crateشون رو به scope بیارید.

دقت کنید که کتابخونهٔ استاندارد `std` هم یه crate هست که نسبت به بستهٔ ما خارجیه. چون کتابخونهٔ استاندارد همراه زبان راست میاد، لازم نیست _Cargo.toml_ رو برای اضافه کردن `std` تغییر بدیم. ولی برای آوردن آیتم‌هاش به scope بسته‌مون باید با `use` بهش اشاره کنیم. مثلاً برای `HashMap` از این خط استفاده می‌کنیم:

```rust
use std::collections::HashMap;
```

این یه path مطلقه که با `std`، یعنی اسم crate کتابخونهٔ استاندارد، شروع می‌شه.

<!-- Old headings. Do not remove or links may break. -->

<a id="using-nested-paths-to-clean-up-large-use-lists"></a>

<span id="using-nested-paths-to-clean-up-use-lists"></span>
### استفاده از pathهای تودرتو برای مرتب کردن لیست‌های `use`

اگه از چندتا آیتم که توی یه crate یا یه ماژول تعریف شدن استفاده می‌کنیم، نوشتن هر کدوم توی یه خط جدا می‌تونه فضای عمودی زیادی از فایل‌هامون بگیره. مثلاً این دو تا دستور `use` که توی بازی حدس عدد در لیست 2-4 داشتیم، آیتم‌هایی رو از `std` به scope میارن:

<Listing file-name="src/main.rs">

```rust,ignore
{{#rustdoc_include ../listings/ch07-managing-growing-projects/no-listing-01-use-std-unnested/src/main.rs:here}}
```

</Listing>

به‌جاش می‌تونیم با pathهای تودرتو همون آیتم‌ها رو توی یه خط به scope بیاریم. برای این کار بخش مشترک path رو می‌نویسیم، بعدش دو تا دونقطه و بعد داخل آکولاد، لیست بخش‌هایی از pathها که با هم فرق دارن، همون‌طور که توی لیست 7-18 می‌بینید.

<Listing number="7-18" file-name="src/main.rs" caption="نوشتن یه path تودرتو برای آوردن چند آیتم با پیشوند یکسان به scope">

```rust,ignore
{{#rustdoc_include ../listings/ch07-managing-growing-projects/listing-07-18/src/main.rs:here}}
```

</Listing>

توی برنامه‌های بزرگ‌تر، آوردن کلی آیتم از یه crate یا ماژول به scope با pathهای تودرتو می‌تونه تعداد دستورهای `use` جدا رو خیلی کم کنه!

می‌تونیم توی هر سطحی از یه path، از path تودرتو استفاده کنیم. این وقتی به درد می‌خوره که دو تا دستور `use` رو که یه زیرpath مشترک دارن ترکیب می‌کنیم. مثلاً لیست 7-19 دو تا دستور `use` نشون می‌ده: یکی که `std::io` رو به scope میاره و یکی که `std::io::Write` رو به scope میاره.

<Listing number="7-19" file-name="src/lib.rs" caption="دو تا دستور `use` که یکیشون زیرpath اون یکیه">

```rust,noplayground
{{#rustdoc_include ../listings/ch07-managing-growing-projects/listing-07-19/src/lib.rs}}
```

</Listing>

بخش مشترک این دو تا path می‌شه `std::io` که خودش کل path اوله. برای ادغام این دو تا path توی یه دستور `use`، می‌تونیم از `self` توی path تودرتو استفاده کنیم، همون‌طور که توی لیست 7-20 می‌بینید.

<Listing number="7-20" file-name="src/lib.rs" caption="ترکیب pathهای لیست 7-19 توی یه دستور `use`">

```rust,noplayground
{{#rustdoc_include ../listings/ch07-managing-growing-projects/listing-07-20/src/lib.rs}}
```

</Listing>

این خط `std::io` و `std::io::Write` رو به scope میاره.

<!-- Old headings. Do not remove or links may break. -->

<a id="the-glob-operator"></a>

<span id="importing-items-with-the-glob-operator"></span>
### وارد کردن آیتم‌ها با عملگر glob

اگه بخوایم _همهٔ_ آیتم‌های عمومی‌ای رو که توی یه path تعریف شدن به scope بیاریم، می‌تونیم اون path رو بنویسیم و بعدش عملگر glob یعنی `*` رو بذاریم:

```rust
use std::collections::*;
```

این دستور `use` همهٔ آیتم‌های عمومی تعریف‌شده توی `std::collections` رو به scope فعلی میاره. موقع استفاده از عملگر glob مراقب باشید! glob می‌تونه تشخیص اینکه چه اسم‌هایی توی scope هستن و اسمی که توی برنامه‌تون استفاده شده کجا تعریف شده رو سخت‌تر کنه. علاوه بر این، اگه اون وابستگی تعریف‌هاش رو تغییر بده، چیزی که وارد کردید هم عوض می‌شه؛ مثلاً اگه موقع به‌روزرسانی وابستگی، تعریفی هم‌اسم با یکی از تعریف‌های خودتون توی همون scope اضافه شده باشه، ممکنه خطای کامپایلر بگیرید.

عملگر glob رو خیلی وقت‌ها موقع تست کردن استفاده می‌کنن تا همهٔ چیزهای تحت تست رو به ماژول `tests` بیارن؛ توی [«چطور تست بنویسیم»][writing-tests]<!-- ignore --> فصل ۱۱ درباره‌ش حرف می‌زنیم. عملگر glob گاهی هم به‌عنوان بخشی از الگوی prelude استفاده می‌شه: برای اطلاعات بیشتر دربارهٔ این الگو، [مستندات کتابخونهٔ استاندارد](https://doc.rust-lang.org/std/prelude/index.html#other-preludes)<!-- ignore --> رو ببینید.

[ch14-pub-use]: ch14-02-publishing-to-crates-io.html#exporting-a-convenient-public-api
[rand]: ch02-00-guessing-game-tutorial.html#generating-a-random-number
[writing-tests]: ch11-01-writing-tests.html#how-to-write-tests
