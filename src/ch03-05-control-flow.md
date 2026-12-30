<span id="control-flow"></span>
## کنترل جریان

اینکه بتونیم یه کد رو بسته به `true` بودن یه شرط اجرا کنیم، و اینکه بتونیم یه کد رو تا وقتی یه شرط `true` هست تکرار کنیم، از آجرهای اصلی بیشتر زبان‌های برنامه‌نویسیه. رایج‌ترین ساختارهایی که باهاشون جریان اجرای کد راست رو کنترل می‌کنید، عبارت‌های `if` و حلقه‌ها هستن.

<span id="if-expressions"></span>
### عبارت‌های `if`

یه عبارت `if` بهتون اجازه می‌ده کدتون رو بسته به شرط‌ها شاخه‌شاخه کنید. یه شرط می‌دید و بعد می‌گید: «اگه این شرط برقرار بود، این بلوک کد رو اجرا کن. اگه برقرار نبود، این بلوک کد رو اجرا نکن.»

برای بررسی عبارت `if`، یه پروژهٔ جدید به اسم _branches_ توی پوشهٔ _projects_ بسازید. توی فایل _src/main.rs_ این رو وارد کنید:

<span class="filename">Filename: src/main.rs</span>

```rust
{{#rustdoc_include ../listings/ch03-common-programming-concepts/no-listing-26-if-true/src/main.rs}}
```

همهٔ عبارت‌های `if` با کلیدواژهٔ `if` شروع می‌شن و بعدش یه شرط میاد. اینجا شرط بررسی می‌کنه که مقدار متغیر `number` کمتر از ۵ هست یا نه. بلوک کدی رو که اگه شرط `true` بود باید اجرا بشه، بلافاصله بعد از شرط و داخل آکولاد می‌ذاریم. به بلوک‌های کد مربوط به شرط‌ها توی عبارت‌های `if` گاهی _arm_ می‌گن، درست مثل armهای عبارت‌های `match` که توی بخش [«مقایسهٔ حدس با عدد مخفی»][comparing-the-guess-to-the-secret-number]<!-- ignore --> توی فصل ۲ درباره‌شون حرف زدیم.

اگه بخوایم، می‌تونیم یه عبارت `else` هم بذاریم، که اینجا گذاشتیم، تا اگه حاصل شرط `false` شد، برنامه یه بلوک کد جایگزین برای اجرا داشته باشه. اگه `else` نذارید و شرط `false` باشه، برنامه فقط از بلوک `if` رد می‌شه و می‌ره سراغ کد بعدی.

این کد رو اجرا کنید؛ باید این خروجی رو ببینید:

```console
{{#include ../listings/ch03-common-programming-concepts/no-listing-26-if-true/output.txt}}
```

بیاید مقدار `number` رو به چیزی عوض کنیم که شرط `false` بشه تا ببینیم چه اتفاقی می‌افته:

```rust,ignore
{{#rustdoc_include ../listings/ch03-common-programming-concepts/no-listing-27-if-false/src/main.rs:here}}
```

برنامه رو دوباره اجرا کنید و خروجی رو ببینید:

```console
{{#include ../listings/ch03-common-programming-concepts/no-listing-27-if-false/output.txt}}
```

این هم مهمه که شرط توی این کد _حتماً باید_ `bool` باشه. اگه شرط `bool` نباشه، خطا می‌گیریم. مثلاً این کد رو اجرا کنید:

<span class="filename">Filename: src/main.rs</span>

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch03-common-programming-concepts/no-listing-28-if-condition-must-be-bool/src/main.rs}}
```

این بار حاصل شرط `if` مقدار `3` می‌شه و راست خطا می‌ده:

```console
{{#include ../listings/ch03-common-programming-concepts/no-listing-28-if-condition-must-be-bool/output.txt}}
```

خطا نشون می‌ده که راست انتظار `bool` داشته ولی یه عدد صحیح گرفته. برخلاف زبان‌هایی مثل Ruby و JavaScript، راست خودکار سعی نمی‌کنه نوع‌های غیر Boolean رو به Boolean تبدیل کنه. باید صریح باشید و همیشه یه Boolean به‌عنوان شرط به `if` بدید. مثلاً اگه بخوایم بلوک کد `if` فقط وقتی اجرا بشه که عدد برابر `0` نیست، می‌تونیم عبارت `if` رو این‌طوری عوض کنیم:

<span class="filename">Filename: src/main.rs</span>

```rust
{{#rustdoc_include ../listings/ch03-common-programming-concepts/no-listing-29-if-not-equal-0/src/main.rs}}
```

اجرای این کد `number was something other than zero` رو چاپ می‌کنه.

<span id="handling-multiple-conditions-with-else-if"></span>
#### مدیریت چندتا شرط با `else if`

با ترکیب `if` و `else` توی یه عبارت `else if` می‌تونید از چندتا شرط استفاده کنید. مثلاً:

<span class="filename">Filename: src/main.rs</span>

```rust
{{#rustdoc_include ../listings/ch03-common-programming-concepts/no-listing-30-else-if/src/main.rs}}
```

این برنامه چهار تا مسیر ممکن داره. بعد از اجرا باید این خروجی رو ببینید:

```console
{{#include ../listings/ch03-common-programming-concepts/no-listing-30-else-if/output.txt}}
```

وقتی این برنامه اجرا می‌شه، هر عبارت `if` رو به ترتیب بررسی می‌کنه و بدنهٔ اولین موردی رو که شرطش `true` بشه اجرا می‌کنه. دقت کنید که با اینکه ۶ بر ۲ بخش‌پذیره، نه خروجی `number is divisible by 2` رو می‌بینیم و نه متن `number is not divisible by 4, 3, or 2` رو از بلوک `else`. دلیلش اینه که راست فقط بلوک اولین شرط `true` رو اجرا می‌کنه و وقتی یکی پیدا کرد، دیگه بقیه رو حتی بررسی هم نمی‌کنه.

زیاد بودن عبارت‌های `else if` می‌تونه کدتون رو شلوغ کنه، پس اگه بیشتر از یکی دارید، شاید بخواید کدتون رو بازسازی (refactor) کنید. فصل ۶ یه ساختار شاخه‌بندی قدرتمند راست به اسم `match` رو برای این مواقع توضیح می‌ده.

<span id="using-if-in-a-let-statement"></span>
#### استفاده از `if` توی دستور `let`

چون `if` یه عبارته، می‌تونیم سمت راست یه دستور `let` ازش استفاده کنیم و نتیجه‌ش رو به یه متغیر بدیم، مثل لیست 3-2.

<Listing number="3-2" file-name="src/main.rs" caption="دادن نتیجهٔ یه عبارت `if` به یه متغیر">

```rust
{{#rustdoc_include ../listings/ch03-common-programming-concepts/listing-03-02/src/main.rs}}
```

</Listing>

متغیر `number` بسته به نتیجهٔ عبارت `if` به یه مقدار متصل می‌شه. این کد رو اجرا کنید تا ببینید چی می‌شه:

```console
{{#include ../listings/ch03-common-programming-concepts/listing-03-02/output.txt}}
```

یادتون باشه که حاصل یه بلوک کد، آخرین عبارت توی اون بلوکه، و عددها هم خودشون به‌تنهایی عبارتن. اینجا مقدار کل عبارت `if` بستگی داره کدوم بلوک کد اجرا بشه. یعنی مقدارهایی که ممکنه نتیجهٔ هر arm از `if` باشن باید از یه نوع باشن؛ توی لیست 3-2، نتیجهٔ هر دو arm، هم `if` و هم `else`، عدد صحیح `i32` بودن. اگه نوع‌ها با هم جور نباشن، مثل مثال زیر، خطا می‌گیریم:

<span class="filename">Filename: src/main.rs</span>

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch03-common-programming-concepts/no-listing-31-arms-must-return-same-type/src/main.rs}}
```

وقتی بخوایم این کد رو کامپایل کنیم، خطا می‌گیریم. نوع مقدارهای armهای `if` و `else` با هم سازگار نیست و راست دقیقاً نشون می‌ده مشکل کجای برنامه‌ست:

```console
{{#include ../listings/ch03-common-programming-concepts/no-listing-31-arms-must-return-same-type/output.txt}}
```

حاصل عبارت توی بلوک `if` یه عدد صحیحه و حاصل عبارت توی بلوک `else` یه رشته. این کار نمی‌کنه، چون متغیرها باید یه نوع واحد داشته باشن و راست باید موقع کامپایل به‌طور قطعی بدونه نوع متغیر `number` چیه. دونستن نوع `number` به کامپایلر اجازه می‌ده بررسی کنه که این نوع همه‌جایی که از `number` استفاده می‌کنیم معتبره. اگه نوع `number` فقط موقع اجرا مشخص می‌شد، راست نمی‌تونست این کار رو بکنه؛ اگه کامپایلر مجبور بود برای هر متغیر حساب چند نوع فرضی رو نگه داره، پیچیده‌تر می‌شد و تضمین‌های کمتری دربارهٔ کد می‌داد.

<span id="repetition-with-loops"></span>
### تکرار با حلقه‌ها

خیلی وقت‌ها لازم می‌شه یه بلوک کد رو بیشتر از یه بار اجرا کنیم. برای این کار، راست چندتا _حلقه_ داره که کد داخل بدنهٔ حلقه رو تا آخر اجرا می‌کنن و بعد فوراً برمی‌گردن اولش. برای امتحان کردن حلقه‌ها، بیاید یه پروژهٔ جدید به اسم _loops_ بسازیم.

راست سه جور حلقه داره: `loop`، `while` و `for`. بیاید هر کدوم رو امتحان کنیم.

<span id="repeating-code-with-loop"></span>
#### تکرار کد با `loop`

کلیدواژهٔ `loop` به راست می‌گه یه بلوک کد رو پشت سر هم اجرا کنه، یا تا ابد یا تا وقتی که صریح بگید بسه.

به‌عنوان مثال، فایل _src/main.rs_ توی پوشهٔ _loops_ رو این شکلی کنید:

<span class="filename">Filename: src/main.rs</span>

```rust,ignore
{{#rustdoc_include ../listings/ch03-common-programming-concepts/no-listing-32-loop/src/main.rs}}
```

وقتی این برنامه رو اجرا کنیم، می‌بینیم که `again!` پشت سر هم چاپ می‌شه تا وقتی که برنامه رو دستی متوقف کنیم. بیشتر ترمینال‌ها از میانبر <kbd>ctrl</kbd>-<kbd>C</kbd> برای قطع کردن برنامه‌ای که توی یه حلقهٔ بی‌پایان گیر کرده پشتیبانی می‌کنن. امتحانش کنید:

<!-- manual-regeneration
cd listings/ch03-common-programming-concepts/no-listing-32-loop
cargo run
CTRL-C
-->

```console
$ cargo run
   Compiling loops v0.1.0 (file:///projects/loops)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.08s
     Running `target/debug/loops`
again!
again!
again!
again!
^Cagain!
```

نماد `^C` نشون می‌ده کجا <kbd>ctrl</kbd>-<kbd>C</kbd> رو زدید.

بسته به اینکه کد موقع گرفتن سیگنال توقف کجای حلقه بوده، ممکنه بعد از `^C` کلمهٔ `again!` رو ببینید یا نبینید.

خوشبختانه راست یه راه هم داره که با خود کد از حلقه بیرون بیاید. می‌تونید کلیدواژهٔ `break` رو توی حلقه بذارید تا به برنامه بگید کی اجرای حلقه رو متوقف کنه. یادتونه که توی بازی حدس عدد، توی بخش [«خروج بعد از حدس درست»][quitting-after-a-correct-guess]<!-- ignore --> توی فصل ۲، همین کار رو کردیم تا وقتی کاربر با حدس زدن عدد درست برنده شد، از برنامه خارج بشیم.

توی بازی حدس عدد از `continue` هم استفاده کردیم که توی حلقه به برنامه می‌گه از هر کدی که توی این تکرار باقی مونده رد بشه و بره سراغ تکرار بعدی.

<span id="returning-values-from-loops"></span>
#### برگردوندن مقدار از حلقه‌ها

یکی از کاربردهای `loop` اینه که عملیاتی رو که می‌دونید ممکنه شکست بخوره دوباره امتحان کنید؛ مثل بررسی اینکه یه نخ کارش رو تموم کرده یا نه. شاید لازم باشه نتیجهٔ اون عملیات رو هم از حلقه به بقیهٔ کدتون بدید. برای این کار، می‌تونید مقداری رو که می‌خواید برگرده بعد از عبارت `break` که برای متوقف کردن حلقه استفاده می‌کنید بنویسید؛ اون مقدار از حلقه برمی‌گرده و می‌تونید ازش استفاده کنید، این‌طوری:

```rust
{{#rustdoc_include ../listings/ch03-common-programming-concepts/no-listing-33-return-value-from-loop/src/main.rs}}
```

قبل از حلقه، یه متغیر به اسم `counter` اعلان می‌کنیم و مقدار اولیهٔ `0` بهش می‌دیم. بعد یه متغیر به اسم `result` اعلان می‌کنیم تا مقداری رو که از حلقه برمی‌گرده نگه داره. توی هر تکرار حلقه، `1` به متغیر `counter` اضافه می‌کنیم و بعد بررسی می‌کنیم که `counter` برابر `10` شده یا نه. وقتی شد، از کلیدواژهٔ `break` با مقدار `counter * 2` استفاده می‌کنیم. بعد از حلقه، یه نقطه‌ویرگول می‌ذاریم تا دستوری که مقدار رو به `result` می‌ده تموم بشه. در آخر، مقدار `result` رو چاپ می‌کنیم که اینجا `20` هست.

از داخل حلقه می‌تونید `return` هم بکنید. `break` فقط از حلقهٔ فعلی خارج می‌شه، ولی `return` همیشه از تابع فعلی خارج می‌شه.

<!-- Old headings. Do not remove or links may break. -->
<a id="loop-labels-to-disambiguate-between-multiple-loops"></a>

<span id="disambiguating-with-loop-labels"></span>
#### رفع ابهام با برچسب‌های حلقه

اگه حلقه توی حلقه داشته باشید، `break` و `continue` روی داخلی‌ترین حلقه توی اون نقطه اعمال می‌شن. اگه بخواید، می‌تونید برای یه حلقه یه _برچسب حلقه_ بذارید و بعد با `break` یا `continue` ازش استفاده کنید تا مشخص کنید این کلیدواژه‌ها به‌جای داخلی‌ترین حلقه، روی حلقهٔ برچسب‌دار اعمال بشن. برچسب‌های حلقه باید با یه علامت نقل‌قول تکی شروع بشن. این یه مثال با دو تا حلقهٔ تودرتوئه:

```rust
{{#rustdoc_include ../listings/ch03-common-programming-concepts/no-listing-32-5-loop-labels/src/main.rs}}
```

حلقهٔ بیرونی برچسب `'counting_up` رو داره و از ۰ تا ۲ می‌شمره. حلقهٔ داخلی که برچسب نداره، از ۱۰ تا ۹ برعکس می‌شمره. اولین `break` که برچسبی مشخص نکرده، فقط از حلقهٔ داخلی خارج می‌شه. دستور `break 'counting_up;` از حلقهٔ بیرونی خارج می‌شه. این کد این رو چاپ می‌کنه:

```console
{{#rustdoc_include ../listings/ch03-common-programming-concepts/no-listing-32-5-loop-labels/output.txt}}
```

<!-- Old headings. Do not remove or links may break. -->
<a id="conditional-loops-with-while"></a>

<span id="streamlining-conditional-loops-with-while"></span>
#### ساده کردن حلقه‌های شرطی با while

برنامه‌ها معمولاً لازم دارن یه شرط رو توی حلقه بررسی کنن. تا وقتی شرط `true` باشه، حلقه اجرا می‌شه. وقتی شرط دیگه `true` نباشه، برنامه `break` رو فراخوانی می‌کنه و حلقه متوقف می‌شه. می‌شه این رفتار رو با ترکیب `loop`، `if`، `else` و `break` پیاده‌سازی کرد؛ اگه دوست دارید، می‌تونید الان توی یه برنامه امتحانش کنید. ولی این الگو اون‌قدر رایجه که راست یه ساختار داخلی براش داره به اسم حلقهٔ `while`. توی لیست 3-3، با `while` سه بار حلقه می‌زنیم و هر بار یکی کم می‌کنیم، و بعد از حلقه یه پیام چاپ می‌کنیم و خارج می‌شیم.

<Listing number="3-3" file-name="src/main.rs" caption="استفاده از حلقهٔ `while` برای اجرای کد تا وقتی که حاصل شرط `true` هست">

```rust
{{#rustdoc_include ../listings/ch03-common-programming-concepts/listing-03-03/src/main.rs}}
```

</Listing>

این ساختار خیلی از تودرتویی‌هایی رو که با `loop`، `if`، `else` و `break` لازم می‌شد حذف می‌کنه و واضح‌تره. تا وقتی حاصل شرط `true` باشه، کد اجرا می‌شه؛ در غیر این صورت، از حلقه خارج می‌شه.

<span id="looping-through-a-collection-with-for"></span>
#### حلقه زدن روی یه کالکشن با `for`

می‌تونید از `while` برای حلقه زدن روی عنصرهای یه کالکشن، مثل array، استفاده کنید. مثلاً حلقهٔ لیست 3-4 هر عنصر array `a` رو چاپ می‌کنه.

<Listing number="3-4" file-name="src/main.rs" caption="حلقه زدن روی هر عنصر یه کالکشن با حلقهٔ `while`">

```rust
{{#rustdoc_include ../listings/ch03-common-programming-concepts/listing-03-04/src/main.rs}}
```

</Listing>

اینجا کد روی عنصرهای array یکی‌یکی جلو می‌ره. از index `0` شروع می‌کنه و حلقه می‌زنه تا به آخرین index توی array برسه (یعنی وقتی `index < 5` دیگه `true` نباشه). اجرای این کد همهٔ عنصرهای array رو چاپ می‌کنه:

```console
{{#include ../listings/ch03-common-programming-concepts/listing-03-04/output.txt}}
```

هر پنج تا مقدار array همون‌طور که انتظار داریم توی ترمینال ظاهر می‌شن. با اینکه `index` بالاخره به مقدار `5` می‌رسه، حلقه قبل از اینکه بخواد مقدار ششم رو از array بگیره متوقف می‌شه.

ولی این روش مستعد خطاست؛ اگه مقدار index یا شرط اشتباه باشه، ممکنه باعث panic برنامه بشیم. مثلاً اگه تعریف array `a` رو به چهار تا عنصر تغییر بدید ولی یادتون بره شرط رو به `while index < 4` عوض کنید، کد panic می‌کنه. در ضمن کنده، چون کامپایلر کدی اضافه می‌کنه که موقع اجرا و توی هر تکرار حلقه بررسی کنه index توی محدودهٔ array هست یا نه.

یه جایگزین خلاصه‌تر اینه که از حلقهٔ `for` استفاده کنید و برای هر آیتم کالکشن یه کد رو اجرا کنید. حلقهٔ `for` شبیه کد لیست 3-5 هست.

<Listing number="3-5" file-name="src/main.rs" caption="حلقه زدن روی هر عنصر یه کالکشن با حلقهٔ `for`">

```rust
{{#rustdoc_include ../listings/ch03-common-programming-concepts/listing-03-05/src/main.rs}}
```

</Listing>

وقتی این کد رو اجرا کنیم، همون خروجی لیست 3-4 رو می‌بینیم. مهم‌تر اینکه حالا کد رو امن‌تر کردیم و احتمال باگ‌هایی رو که ممکن بود از رد شدن از آخر array، یا نرسیدن به آخرش و جا افتادن بعضی آیتم‌ها پیش بیاد از بین بردیم. کد ماشینی هم که از حلقه‌های `for` تولید می‌شه می‌تونه کاراتر باشه، چون لازم نیست توی هر تکرار index با طول array مقایسه بشه.

با حلقهٔ `for`، اگه تعداد مقدارهای array رو عوض کنید، لازم نیست یادتون باشه کد دیگه‌ای رو هم عوض کنید؛ برخلاف روش لیست 3-4.

امن و خلاصه بودن حلقه‌های `for` باعث شده پرکاربردترین ساختار حلقه توی راست باشن. حتی وقتی می‌خواید یه کد رو تعداد مشخصی بار اجرا کنید، مثل مثال شمارش معکوس لیست 3-3 که از حلقهٔ `while` استفاده می‌کرد، بیشتر راستی‌ها از حلقهٔ `for` استفاده می‌کنن. راهش اینه که از یه `Range` استفاده کنید که کتابخونهٔ استاندارد فراهم کرده و همهٔ عددها رو به ترتیب تولید می‌کنه؛ از یه عدد شروع می‌کنه و قبل از رسیدن به یه عدد دیگه تموم می‌شه.

شمارش معکوس با حلقهٔ `for` و یه متد دیگه که هنوز درباره‌ش حرف نزدیم، یعنی `rev` که range رو برعکس می‌کنه، این شکلی می‌شه:

<span class="filename">Filename: src/main.rs</span>

```rust
{{#rustdoc_include ../listings/ch03-common-programming-concepts/no-listing-34-for-range/src/main.rs}}
```

این کد یه کم قشنگ‌تره، نه؟

<span id="summary"></span>
## خلاصه

موفق شدید! فصل پرحجمی بود: با متغیرها، نوع‌های دادهٔ scalar و compound، تابع‌ها، کامنت‌ها، عبارت‌های `if` و حلقه‌ها آشنا شدید! برای تمرین مفاهیم این فصل، سعی کنید برنامه‌هایی بنویسید که این کارها رو انجام بدن:

- تبدیل دما بین فارنهایت و سلسیوس.
- تولید *n*امین عدد فیبوناچی.
- چاپ متن سرود کریسمس «The Twelve Days of Christmas» با استفاده از تکرارهایی که توی آهنگ هست.

وقتی آماده بودید ادامه بدید، دربارهٔ مفهومی توی راست حرف می‌زنیم که _معمولاً_ توی زبان‌های برنامه‌نویسی دیگه وجود نداره: مالکیت.

[comparing-the-guess-to-the-secret-number]: ch02-00-guessing-game-tutorial.html#comparing-the-guess-to-the-secret-number
[quitting-after-a-correct-guess]: ch02-00-guessing-game-tutorial.html#quitting-after-a-correct-guess