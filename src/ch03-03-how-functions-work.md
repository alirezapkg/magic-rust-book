<span id="functions"></span>
## تابع‌ها

کد راست پر از تابعه. تا الان یکی از مهم‌ترین تابع‌ها زبان رو دیدید: تابع `main` که نقطهٔ ورود خیلی از برنامه‌هاست. کلیدواژهٔ `fn` رو هم دیدید که باهاش می‌تونید تابع جدید اعلان کنید.

توی کد راست، سبک رایج برای اسم تابع‌ها و متغیرها _snake case_ هست؛ یعنی همهٔ حروف کوچیکن و کلمه‌ها با خط زیرین از هم جدا می‌شن. این برنامه یه نمونه تعریف تابع توش داره:

<span class="filename">Filename: src/main.rs</span>

```rust
{{#rustdoc_include ../listings/ch03-common-programming-concepts/no-listing-16-functions/src/main.rs}}
```

توی راست برای تعریف یه تابع، `fn` رو می‌نویسیم، بعدش اسم تابع و یه جفت پرانتز. آکولادها به کامپایلر می‌گن بدنهٔ تابع از کجا شروع می‌شه و کجا تموم می‌شه.

هر تابعی رو که تعریف کرده باشیم، می‌تونیم با نوشتن اسمش و یه جفت پرانتز فراخوانی کنیم. چون `another_function` توی برنامه تعریف شده، می‌شه از داخل تابع `main` فراخوانیش کرد. دقت کنید که `another_function` رو توی کد منبع _بعد از_ تابع `main` تعریف کردیم؛ می‌تونستیم قبلش هم تعریف کنیم. برای راست مهم نیست تابع‌هاتون رو کجا تعریف می‌کنید، فقط مهمه یه جایی توی scopeای تعریف شده باشن که فراخوان بتونه ببیندشون.

بیاید یه پروژهٔ باینری جدید به اسم _functions_ شروع کنیم تا تابع‌ها رو بیشتر بررسی کنیم. مثال `another_function` رو بذارید توی _src/main.rs_ و اجراش کنید. باید این خروجی رو ببینید:

```console
{{#include ../listings/ch03-common-programming-concepts/no-listing-16-functions/output.txt}}
```

خط‌ها به همون ترتیبی که توی تابع `main` اومدن اجرا می‌شن. اول پیام «Hello, world!» چاپ می‌شه، بعد `another_function` فراخوانی می‌شه و پیامش چاپ می‌شه.

<span id="parameters"></span>
### پارامترها

می‌تونیم تابع‌ها رو طوری تعریف کنیم که _پارامتر_ داشته باشن؛ یعنی متغیرهای خاصی که بخشی از signature تابع هستن. وقتی یه تابع پارامتر داره، می‌تونید برای اون پارامترها مقدارهای مشخصی بهش بدید. از نظر فنی به این مقدارهای مشخص می‌گن _آرگومان_، ولی توی حرف زدن معمولی، مردم کلمه‌های _پارامتر_ و _آرگومان_ رو جای هم به کار می‌برن؛ چه برای متغیرهای توی تعریف تابع و چه برای مقدارهایی که موقع فراخوانی پاس می‌دید.

توی این نسخه از `another_function` یه پارامتر اضافه می‌کنیم:

<span class="filename">Filename: src/main.rs</span>

```rust
{{#rustdoc_include ../listings/ch03-common-programming-concepts/no-listing-17-functions-with-parameters/src/main.rs}}
```

این برنامه رو اجرا کنید؛ باید این خروجی رو بگیرید:

```console
{{#include ../listings/ch03-common-programming-concepts/no-listing-17-functions-with-parameters/output.txt}}
```

اعلان `another_function` یه پارامتر به اسم `x` داره. نوع `x` هم `i32` مشخص شده. وقتی `5` رو به `another_function` پاس می‌دیم، ماکروی `println!` مقدار `5` رو همون‌جایی می‌ذاره که آکولادهای حاوی `x` توی رشتهٔ فرمت بودن.

توی signature تابع‌ها، _حتماً باید_ نوع هر پارامتر رو اعلان کنید. این یه تصمیم آگاهانه توی طراحی راسته: اجباری بودن نوع‌ها توی تعریف تابع‌ها یعنی کامپایلر تقریباً هیچ‌وقت لازم نداره جای دیگه‌ای از کد نوع رو مشخص کنید تا بفهمه منظورتون چه نوعیه. در ضمن، اگه کامپایلر بدونه تابع چه نوع‌هایی انتظار داره، می‌تونه پیام‌های خطای مفیدتری بده.

وقتی چندتا پارامتر تعریف می‌کنید، اعلان پارامترها رو با کاما از هم جدا کنید، این‌طوری:

<span class="filename">Filename: src/main.rs</span>

```rust
{{#rustdoc_include ../listings/ch03-common-programming-concepts/no-listing-18-functions-with-multiple-parameters/src/main.rs}}
```

این مثال یه تابع به اسم `print_labeled_measurement` با دو تا پارامتر می‌سازه. اسم پارامتر اول `value` هست و نوعش `i32`. اسم دومی `unit_label` هست و نوعش `char`. بعد تابع متنی رو چاپ می‌کنه که هم `value` توشه و هم `unit_label`.

بیاید این کد رو اجرا کنیم. برنامهٔ فعلی توی فایل _src/main.rs_ پروژهٔ _functions_ رو با مثال بالا عوض کنید و با `cargo run` اجراش کنید:

```console
{{#include ../listings/ch03-common-programming-concepts/no-listing-18-functions-with-multiple-parameters/output.txt}}
```

چون تابع رو با مقدار `5` برای `value` و مقدار `'h'` برای `unit_label` فراخوانی کردیم، خروجی برنامه هم همین مقدارها رو داره.

<span id="statements-and-expressions"></span>
### دستورها و عبارت‌ها

بدنهٔ تابع‌ها از یه سری دستور تشکیل شده که می‌تونه آخرش یه عبارت هم داشته باشه. تابع‌های که تا الان دیدیم عبارت پایانی نداشتن، ولی عبارت رو به‌عنوان بخشی از یه دستور دیدید. چون راست یه زبان مبتنی بر عبارته، فهمیدن این تفاوت مهمه. زبان‌های دیگه همین تفاوت‌ها رو ندارن، پس بیاید ببینیم دستورها و عبارت‌ها چی هستن و تفاوتشون چه تأثیری روی بدنهٔ تابع‌ها می‌ذاره.

- _دستورها_ دستورالعمل‌هایی هستن که یه کاری انجام می‌دن و مقداری برنمی‌گردونن.
- _عبارت‌ها_ ارزیابی می‌شن و حاصلشون یه مقداره.

بیاید چندتا مثال ببینیم.

راستش قبلاً هم از دستورها و هم از عبارت‌ها استفاده کردیم. ساختن یه متغیر و مقدار دادن بهش با کلیدواژهٔ `let` یه دستوره. توی لیست 3-1، `let y = 6;` یه دستوره.

<Listing number="3-1" file-name="src/main.rs" caption="اعلان تابع `main` با یه دستور">

```rust
{{#rustdoc_include ../listings/ch03-common-programming-concepts/listing-03-01/src/main.rs}}
```

</Listing>

تعریف تابع هم یه دستوره؛ کل مثال بالا خودش یه دستوره. (البته همون‌طور که به‌زودی می‌بینیم، فراخوانی تابع دستور نیست.)

دستورها مقداری برنمی‌گردونن. پس نمی‌تونید یه دستور `let` رو به یه متغیر دیگه بدید، کاری که کد زیر سعی می‌کنه انجام بده؛ خطا می‌گیرید:

<span class="filename">Filename: src/main.rs</span>

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch03-common-programming-concepts/no-listing-19-statements-vs-expressions/src/main.rs}}
```

وقتی این برنامه رو اجرا کنید، خطایی که می‌گیرید این شکلیه:

```console
{{#include ../listings/ch03-common-programming-concepts/no-listing-19-statements-vs-expressions/output.txt}}
```

دستور `let y = 6` مقداری برنمی‌گردونه، پس چیزی نیست که `x` بهش متصل بشه. این با زبان‌های دیگه مثل C و Ruby فرق داره که توشون عمل انتساب، مقدار انتساب رو برمی‌گردونه. توی اون زبان‌ها می‌تونید بنویسید `x = y = 6` و هم `x` و هم `y` مقدار `6` داشته باشن؛ توی راست این‌طور نیست.

عبارت‌ها ارزیابی می‌شن و یه مقدار می‌دن، و بیشتر بقیهٔ کدی که توی راست می‌نویسید از همین‌ها تشکیل شده. یه عملیات ریاضی مثل `5 + 6` رو در نظر بگیرید که یه عبارته و حاصلش `11` می‌شه. عبارت‌ها می‌تونن بخشی از دستورها باشن: توی لیست 3-1، `6` توی دستور `let y = 6;` یه عبارته که حاصلش مقدار `6` هست. فراخوانی تابع یه عبارته. فراخوانی ماکرو یه عبارته. یه بلوک scope جدید که با آکولاد ساخته می‌شه هم یه عبارته، مثلاً:

<span class="filename">Filename: src/main.rs</span>

```rust
{{#rustdoc_include ../listings/ch03-common-programming-concepts/no-listing-20-blocks-are-expressions/src/main.rs}}
```

این عبارت:

```rust,ignore
{
    let x = 3;
    x + 1
}
```

یه بلوکه که اینجا حاصلش `4` می‌شه. اون مقدار به‌عنوان بخشی از دستور `let` به `y` متصل می‌شه. دقت کنید که خط `x + 1` آخرش نقطه‌ویرگول نداره، برخلاف بیشتر خط‌هایی که تا الان دیدید. عبارت‌ها نقطه‌ویرگول پایانی ندارن. اگه آخر یه عبارت نقطه‌ویرگول بذارید، تبدیلش می‌کنید به یه دستور و دیگه مقداری برنمی‌گردونه. این رو یادتون باشه، چون توی ادامه می‌ریم سراغ مقدارهای برگشتی تابع‌ها و عبارت‌ها.

<span id="functions-with-return-values"></span>
### تابع‌ها با مقدار برگشتی

تابع‌ها می‌تونن به کدی که فراخوانیشون کرده مقدار برگردونن. برای مقدار برگشتی اسم نمی‌ذاریم، ولی باید نوعش رو بعد از یه پیکان (`->`) اعلان کنیم. توی راست، مقدار برگشتی تابع همون مقدار آخرین عبارت توی بلوک بدنهٔ تابعه. می‌تونید با کلیدواژهٔ `return` و مشخص کردن یه مقدار، زودتر از تابع برگردید، ولی بیشتر تابع‌ها آخرین عبارت رو به‌طور ضمنی برمی‌گردونن. این هم یه مثال از تابعی که مقدار برمی‌گردونه:

<span class="filename">Filename: src/main.rs</span>

```rust
{{#rustdoc_include ../listings/ch03-common-programming-concepts/no-listing-21-function-return-values/src/main.rs}}
```

توی تابع `five` نه فراخوانی تابع هست، نه ماکرو و نه حتی یه دستور `let`—فقط خود عدد `5`. این توی راست یه تابع کاملاً معتبره. دقت کنید که نوع برگشتی تابع هم به شکل `-> i32` مشخص شده. این کد رو اجرا کنید؛ خروجی باید این شکلی باشه:

```console
{{#include ../listings/ch03-common-programming-concepts/no-listing-21-function-return-values/output.txt}}
```

`5` توی `five` مقدار برگشتی تابعه، برای همین نوع برگشتیش `i32` هست. بیاید دقیق‌تر نگاه کنیم. دو تا نکتهٔ مهم داریم: اول، خط `let x = five();` نشون می‌ده که داریم از مقدار برگشتی یه تابع برای مقداردهی اولیهٔ یه متغیر استفاده می‌کنیم. چون تابع `five` مقدار `5` رو برمی‌گردونه، اون خط مثل اینه:

```rust
let x = 5;
```

دوم، تابع `five` پارامتری نداره و نوع مقدار برگشتی رو تعریف می‌کنه، ولی بدنهٔ تابع فقط یه `5` تنها و بدون نقطه‌ویرگوله، چون یه عبارته که می‌خوایم مقدارش رو برگردونیم.

بیاید یه مثال دیگه ببینیم:

<span class="filename">Filename: src/main.rs</span>

```rust
{{#rustdoc_include ../listings/ch03-common-programming-concepts/no-listing-22-function-parameter-and-return/src/main.rs}}
```

اجرای این کد `The value of x is: 6` رو چاپ می‌کنه. ولی اگه آخر خط `x + 1` نقطه‌ویرگول بذاریم و از عبارت به دستور تبدیلش کنیم چی می‌شه؟

<span class="filename">Filename: src/main.rs</span>

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch03-common-programming-concepts/no-listing-23-statements-dont-return-values/src/main.rs}}
```

کامپایل این کد این خطا رو می‌ده:

```console
{{#include ../listings/ch03-common-programming-concepts/no-listing-23-statements-dont-return-values/output.txt}}
```

پیام اصلی خطا، `mismatched types`، مشکل اصلی این کد رو نشون می‌ده. تعریف تابع `plus_one` می‌گه یه `i32` برمی‌گردونه، ولی دستورها مقداری نمی‌دن و این با `()`، یعنی نوع unit، نشون داده می‌شه. پس چیزی برگردونده نمی‌شه که با تعریف تابع تناقض داره و باعث خطا می‌شه. توی این خروجی، راست پیامی می‌ده که شاید به حل این مشکل کمک کنه: پیشنهاد می‌کنه نقطه‌ویرگول رو حذف کنید که خطا رو برطرف می‌کنه.

[comparing-the-guess-to-the-secret-number]: ch02-00-guessing-game-tutorial.html#comparing-the-guess-to-the-secret-number
[data-types]: ch03-02-data-types.html#data-types
[storing-values-with-variables]: ch02-00-guessing-game-tutorial.html#storing-values-with-variables
[const-eval]: https://doc.rust-lang.org/reference/const_eval.html