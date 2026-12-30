<span id="validating-references-with-lifetimes"></span>
## اعتبارسنجی referenceها با Lifetimeها

lifetimeها (طول عمرها) یه جور دیگه از generic هستن که تا الان هم داشتیم ازشون استفاده می‌کردیم. به‌جای اینکه مطمئن بشن یه نوع رفتاری رو که می‌خوایم داره، lifetimeها مطمئن می‌شن که referenceها تا هر وقت که لازمشون داریم معتبرن.

یه نکته‌ای که توی بخش [«Referenceها و قرض‌گیری»][references-and-borrowing]<!-- ignore --> فصل ۴ نگفتیم اینه که هر reference توی راست یه lifetime داره، یعنی scopeای که اون reference توش معتبره. بیشتر وقت‌ها lifetimeها ضمنی هستن و استنباط می‌شن، درست مثل نوع‌ها که بیشتر وقت‌ها استنباط می‌شن. فقط وقتی مجبوریم نوع رو مشخص کنیم که چندتا نوع ممکن باشه. به همین شکل، وقتی lifetime referenceها ممکنه به چند شکل مختلف به هم مربوط باشن، باید lifetimeها رو مشخص کنیم. راست ازمون می‌خواد این رابطه‌ها رو با پارامترهای lifetime generic مشخص کنیم تا مطمئن بشه referenceهایی که واقعاً موقع اجرا استفاده می‌شن قطعاً معتبرن.

مشخص کردن lifetimeها اصلاً مفهومی نیست که بیشتر زبان‌های برنامه‌نویسی دیگه داشته باشن، پس این موضوع براتون ناآشنا به نظر میاد. توی این فصل lifetimeها رو کامل پوشش نمی‌دیم، ولی دربارهٔ شکل‌های رایجی که ممکنه به سینتکس lifetime بربخورید حرف می‌زنیم تا با این مفهوم راحت بشید.

<!-- Old headings. Do not remove or links may break. -->

<a id="preventing-dangling-references-with-lifetimes"></a>

<span id="dangling-references"></span>
### Referenceهای آویزون (Dangling)

هدف اصلی lifetimeها جلوگیری از dangling reference هست؛ اگه اجازهٔ وجود داشتن داشتن، باعث می‌شدن برنامه به داده‌ای غیر از اونی که قرار بوده اشاره کنه. برنامهٔ لیست 10-16 رو ببینید که یه scope بیرونی و یه scope داخلی داره.

<Listing number="10-16" caption="تلاش برای استفاده از referenceای که مقدارش از scope خارج شده">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/listing-10-16/src/main.rs}}
```

</Listing>

> نکته: مثال‌های لیست‌های 10-16، 10-17 و 10-23 متغیرهایی رو بدون مقدار اولیه اعلان می‌کنن، پس اسم متغیر توی scope بیرونی وجود داره. در نگاه اول ممکنه به نظر بیاد این با اینکه راست مقدار null نداره تناقض داره. ولی اگه سعی کنیم قبل از مقدار دادن به یه متغیر ازش استفاده کنیم، خطای زمان کامپایل می‌گیریم که نشون می‌ده راست واقعاً اجازهٔ مقدار null رو نمی‌ده.

scope بیرونی متغیری به اسم `r` رو بدون مقدار اولیه اعلان می‌کنه و scope داخلی متغیری به اسم `x` رو با مقدار اولیهٔ `5`. داخل scope داخلی سعی می‌کنیم مقدار `r` رو یه reference به `x` بذاریم. بعد scope داخلی تموم می‌شه و سعی می‌کنیم مقدار `r` رو چاپ کنیم. این کد کامپایل نمی‌شه، چون مقداری که `r` بهش اشاره می‌کنه قبل از اینکه ازش استفاده کنیم از scope خارج شده. این پیام خطاشه:

```console
{{#include ../listings/ch10-generic-types-traits-and-lifetimes/listing-10-16/output.txt}}
```

پیام خطا می‌گه متغیر `x` “does not live long enough.” (یعنی به اندازهٔ کافی عمر نمی‌کنه). دلیلش اینه که `x` وقتی scope داخلی توی خط ۷ تموم می‌شه، از scope خارج می‌شه. ولی `r` هنوز برای scope بیرونی معتبره؛ چون scopeش بزرگ‌تره، می‌گیم “lives longer.” (بیشتر عمر می‌کنه). اگه راست اجازه می‌داد این کد کار کنه، `r` به حافظه‌ای اشاره می‌کرد که موقع خارج شدن `x` از scope آزاد شده بود و هر کاری که سعی می‌کردیم با `r` بکنیم درست کار نمی‌کرد. پس راست از کجا می‌فهمه این کد نامعتبره؟ از یه borrow checker استفاده می‌کنه.

<span id="the-borrow-checker"></span>
### Borrow Checker

کامپایلر راست یه _borrow checker_ داره که scopeها رو با هم مقایسه می‌کنه تا ببینه همهٔ قرض‌ها معتبرن یا نه. لیست 10-17 همون کد لیست 10-16 رو با علامت‌هایی نشون می‌ده که lifetime متغیرها رو مشخص می‌کنن.

<Listing number="10-17" caption="مشخص کردن lifetime متغیرهای `r` و `x` که به ترتیب `'a` و `'b` نام‌گذاری شدن">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/listing-10-17/src/main.rs}}
```

</Listing>

اینجا lifetime `r` رو با `'a` و lifetime `x` رو با `'b` مشخص کردیم. همون‌طور که می‌بینید، بلوک داخلی `'b` خیلی کوچیک‌تر از بلوک lifetime بیرونی `'a` هست. موقع کامپایل، راست اندازهٔ این دو تا lifetime رو مقایسه می‌کنه و می‌بینه که `r` lifetime `'a` رو داره ولی به حافظه‌ای با lifetime `'b` اشاره می‌کنه. برنامه رد می‌شه چون `'b` کوتاه‌تر از `'a` هست: چیزی که reference بهش اشاره می‌کنه به اندازهٔ خود reference عمر نمی‌کنه.

لیست 10-18 کد رو درست می‌کنه تا dangling reference نداشته باشه و بدون خطا کامپایل بشه.

<Listing number="10-18" caption="یه reference معتبر، چون داده lifetime طولانی‌تری از reference داره">

```rust
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/listing-10-18/src/main.rs}}
```

</Listing>

اینجا `x` lifetime `'b` رو داره که توی این مورد بزرگ‌تر از `'a` هست. یعنی `r` می‌تونه به `x` اشاره کنه، چون راست می‌دونه که reference داخل `r` همیشه تا وقتی `x` معتبره، معتبر می‌مونه.

حالا که می‌دونید lifetime referenceها کجاست و راست چطور lifetimeها رو تحلیل می‌کنه تا مطمئن بشه referenceها همیشه معتبرن، بیاید lifetimeهای generic رو توی پارامترها و مقدارهای برگشتی تابع‌ها بررسی کنیم.

<span id="generic-lifetimes-in-functions"></span>
### Lifetimeهای Generic توی تابع‌ها

تابعی می‌نویسیم که از بین دو تا string slice، بلندتره رو برمی‌گردونه. این تابع دو تا string slice می‌گیره و یه string slice برمی‌گردونه. بعد از پیاده‌سازی تابع `longest`، کد لیست 10-19 باید `The longest string is abcd` رو چاپ کنه.

<Listing number="10-19" file-name="src/main.rs" caption="یه تابع `main` که `longest` رو فراخوانی می‌کنه تا بلندترین string slice از بین دو تا رو پیدا کنه">

```rust,ignore
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/listing-10-19/src/main.rs}}
```

</Listing>

دقت کنید که می‌خوایم تابع به‌جای string، string slice بگیره که reference هست، چون نمی‌خوایم تابع `longest` مالکیت پارامترهاش رو بگیره. برای توضیح بیشتر دربارهٔ اینکه چرا پارامترهایی که توی لیست 10-19 استفاده کردیم همون‌هایی هستن که می‌خوایم، [«String Sliceها به‌عنوان پارامتر»][string-slices-as-parameters]<!-- ignore --> فصل ۴ رو ببینید.

اگه سعی کنیم تابع `longest` رو مثل لیست 10-20 پیاده‌سازی کنیم، کامپایل نمی‌شه.

<Listing number="10-20" file-name="src/main.rs" caption="یه پیاده‌سازی از تابع `longest` که بلندترین string slice از بین دو تا رو برمی‌گردونه ولی هنوز کامپایل نمی‌شه">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/listing-10-20/src/main.rs:here}}
```

</Listing>

به‌جاش این خطا رو می‌گیریم که دربارهٔ lifetimeها حرف می‌زنه:

```console
{{#include ../listings/ch10-generic-types-traits-and-lifetimes/listing-10-20/output.txt}}
```

متن راهنما می‌گه که نوع برگشتی به یه پارامتر lifetime generic نیاز داره، چون راست نمی‌تونه بفهمه referenceای که برمی‌گرده به `x` اشاره می‌کنه یا `y`. راستش خودمون هم نمی‌دونیم، چون بلوک `if` توی بدنهٔ این تابع یه reference به `x` برمی‌گردونه و بلوک `else` یه reference به `y`!

وقتی داریم این تابع رو تعریف می‌کنیم، نمی‌دونیم چه مقدارهای مشخصی به این تابع داده می‌شه، پس نمی‌دونیم حالت `if` اجرا می‌شه یا حالت `else`. lifetime مشخص referenceهایی رو هم که داده می‌شن نمی‌دونیم، پس نمی‌تونیم مثل لیست‌های 10-17 و 10-18 به scopeها نگاه کنیم تا بفهمیم referenceای که برمی‌گردونیم همیشه معتبره یا نه. borrow checker هم نمی‌تونه این رو بفهمه، چون نمی‌دونه lifetimeهای `x` و `y` چه ربطی به lifetime مقدار برگشتی دارن. برای درست کردن این خطا، پارامترهای lifetime generic اضافه می‌کنیم که رابطهٔ بین referenceها رو مشخص می‌کنن تا borrow checker بتونه تحلیلش رو انجام بده.

<span id="lifetime-annotation-syntax"></span>
### سینتکس مشخص کردن Lifetime

مشخص کردن lifetime، طول عمر هیچ referenceای رو عوض نمی‌کنه. فقط رابطهٔ lifetimeهای چندتا reference رو با هم توصیف می‌کنه، بدون اینکه روی خود lifetimeها تأثیری بذاره. همون‌طور که وقتی امضای تابع یه پارامتر نوع generic داره، تابع می‌تونه هر نوعی رو قبول کنه، با مشخص کردن یه پارامتر lifetime generic هم تابع می‌تونه referenceهایی با هر lifetimeای رو قبول کنه.

سینتکس مشخص کردن lifetime یه کم غیرمعموله: اسم پارامترهای lifetime باید با یه آپاستروف (`'`) شروع بشه و معمولاً همه‌ش حروف کوچیک و خیلی کوتاهه، مثل نوع‌های generic. بیشتر آدم‌ها برای اولین lifetime از اسم `'a` استفاده می‌کنن. پارامتر lifetime رو بعد از `&` reference می‌ذاریم و با یه فاصله اون رو از نوع reference جدا می‌کنیم.

این‌ها چندتا مثالن: یه reference به یه `i32` بدون پارامتر lifetime، یه reference به یه `i32` که یه پارامتر lifetime به اسم `'a` داره، و یه reference mutable به یه `i32` که اون هم lifetime `'a` رو داره:

```rust,ignore
&i32        // a reference
&'a i32     // a reference with an explicit lifetime
&'a mut i32 // a mutable reference with an explicit lifetime
```

مشخص کردن یه lifetime به‌تنهایی معنی زیادی نداره، چون قراره به راست بگه پارامترهای lifetime generic چندتا reference چه رابطه‌ای با هم دارن. بیاید توی تابع `longest` ببینیم این‌ها چه رابطه‌ای با هم دارن.

<!-- Old headings. Do not remove or links may break. -->

<a id="lifetime-annotations-in-function-signatures"></a>

<span id="in-function-signatures"></span>
### توی امضای تابع‌ها

برای مشخص کردن lifetime توی امضای تابع‌ها، باید پارامترهای lifetime generic رو داخل `<>` بین اسم تابع و لیست پارامترها اعلان کنیم، درست مثل کاری که با پارامترهای نوع generic کردیم.

می‌خوایم امضا این محدودیت رو بیان کنه: referenceای که برمی‌گرده تا وقتی معتبره که هر دو پارامتر معتبر باشن. این رابطهٔ بین lifetime پارامترها و مقدار برگشتیه. اسم lifetime رو `'a` می‌ذاریم و بعد به هر reference اضافه‌ش می‌کنیم، همون‌طور که توی لیست 10-21 می‌بینید.

<Listing number="10-21" file-name="src/main.rs" caption="تعریف تابع `longest` که مشخص می‌کنه همهٔ referenceهای توی امضا باید lifetime یکسان `'a` داشته باشن">

```rust
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/listing-10-21/src/main.rs:here}}
```

</Listing>

این کد باید کامپایل بشه و وقتی با تابع `main` لیست 10-19 استفاده بشه، نتیجه‌ای رو که می‌خوایم بده.

حالا امضای تابع به راست می‌گه که برای یه lifetime `'a`، تابع دو تا پارامتر می‌گیره که هر دو string slice هستن و حداقل به اندازهٔ lifetime `'a` عمر می‌کنن. امضا این رو هم به راست می‌گه که string sliceای که از تابع برمی‌گرده حداقل به اندازهٔ lifetime `'a` عمر می‌کنه. در عمل یعنی lifetime referenceای که تابع `longest` برمی‌گردونه برابر با کوتاه‌ترین lifetime بین مقدارهاییه که آرگومان‌های تابع بهشون اشاره می‌کنن. این رابطه‌ها همون چیزیه که می‌خوایم راست موقع تحلیل این کد ازش استفاده کنه.

یادتون باشه وقتی توی امضای این تابع پارامترهای lifetime رو مشخص می‌کنیم، lifetime هیچ مقداری رو که داده می‌شه یا برمی‌گرده عوض نمی‌کنیم. فقط مشخص می‌کنیم که borrow checker باید هر مقداری رو که این محدودیت‌ها رو رعایت نمی‌کنه رد کنه. دقت کنید که تابع `longest` لازم نیست دقیقاً بدونه `x` و `y` چقدر عمر می‌کنن، فقط اینکه یه scope هست که می‌شه جای `'a` گذاشت و این امضا رو برآورده کنه.

وقتی referenceهای مشخص رو به `longest` می‌دیم، lifetime مشخصی که جای `'a` می‌شینه، بخشی از scope `x` هست که با scope `y` هم‌پوشانی داره. به عبارت دیگه، lifetime generic `'a` همون lifetime مشخصی رو می‌گیره که برابر با کوتاه‌تره از بین lifetimeهای `x` و `y` هست. چون reference برگشتی رو با همون پارامتر lifetime `'a` مشخص کردیم، reference برگشتی هم به اندازهٔ کوتاه‌تره از بین lifetimeهای `x` و `y` معتبره.

بیاید ببینیم مشخص کردن lifetime چطور تابع `longest` رو محدود می‌کنه؛ با دادن referenceهایی که lifetimeهای مشخص متفاوتی دارن. لیست 10-22 یه مثال ساده‌ست.

<Listing number="10-22" file-name="src/main.rs" caption="استفاده از تابع `longest` با referenceهایی به مقدارهای `String` که lifetimeهای مشخص متفاوتی دارن">

```rust
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/listing-10-22/src/main.rs:here}}
```

</Listing>

توی این مثال `string1` تا آخر scope بیرونی معتبره، `string2` تا آخر scope داخلی معتبره و `result` به چیزی اشاره می‌کنه که تا آخر scope داخلی معتبره. این کد رو اجرا کنید و می‌بینید که borrow checker قبولش می‌کنه؛ کامپایل می‌شه و `The longest string is long string is long` رو چاپ می‌کنه.

حالا یه مثال رو امتحان کنیم که نشون می‌ده lifetime reference داخل `result` باید کوتاه‌ترین lifetime بین دو تا آرگومان باشه. اعلان متغیر `result` رو می‌بریم بیرون scope داخلی، ولی مقدار دادن به متغیر `result` رو داخل scope کنار `string2` می‌ذاریم بمونه. بعد `println!`ای رو که از `result` استفاده می‌کنه می‌بریم بیرون scope داخلی، بعد از اینکه scope داخلی تموم شده. کد لیست 10-23 کامپایل نمی‌شه.

<Listing number="10-23" file-name="src/main.rs" caption="تلاش برای استفاده از `result` بعد از اینکه `string2` از scope خارج شده">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/listing-10-23/src/main.rs:here}}
```

</Listing>

وقتی سعی می‌کنیم این کد رو کامپایل کنیم، این خطا رو می‌گیریم:

```console
{{#include ../listings/ch10-generic-types-traits-and-lifetimes/listing-10-23/output.txt}}
```

خطا نشون می‌ده که برای اینکه `result` برای دستور `println!` معتبر باشه، `string2` باید تا آخر scope بیرونی معتبر می‌بود. راست این رو می‌دونه چون lifetime پارامترها و مقدار برگشتی تابع رو با همون پارامتر lifetime `'a` مشخص کردیم.

ما آدم‌ها می‌تونیم به این کد نگاه کنیم و ببینیم `string1` بلندتر از `string2` هست، پس `result` یه reference به `string1` داره. چون `string1` هنوز از scope خارج نشده، reference به `string1` برای دستور `println!` هنوز معتبره. ولی کامپایلر نمی‌تونه ببینه که reference توی این حالت معتبره. ما به راست گفتیم که lifetime referenceای که تابع `longest` برمی‌گردونه برابر با کوتاه‌ترین lifetime بین referenceهاییه که بهش داده می‌شه. برای همین borrow checker کد لیست 10-23 رو رد می‌کنه، چون ممکنه یه reference نامعتبر داشته باشه.

سعی کنید آزمایش‌های بیشتری طراحی کنید که مقدارها و lifetime referenceهایی که به تابع `longest` می‌دید و نحوهٔ استفاده از reference برگشتی رو تغییر می‌دن. قبل از کامپایل حدس بزنید که آزمایشتون از borrow checker رد می‌شه یا نه؛ بعد ببینید درست حدس زدید یا نه!

<!-- Old headings. Do not remove or links may break. -->

<a id="thinking-in-terms-of-lifetimes"></a>

<span id="relationships"></span>
### رابطه‌ها

اینکه چطور باید پارامترهای lifetime رو مشخص کنید بستگی داره به اینکه تابعتون چی کار می‌کنه. مثلاً اگه پیاده‌سازی تابع `longest` رو طوری تغییر می‌دادیم که به‌جای بلندترین string slice همیشه پارامتر اول رو برگردونه، لازم نبود روی پارامتر `y` lifetime مشخص کنیم. کد زیر کامپایل می‌شه:

<Listing file-name="src/main.rs">

```rust
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/no-listing-08-only-one-reference-with-lifetime/src/main.rs:here}}
```

</Listing>

پارامتر lifetime `'a` رو برای پارامتر `x` و نوع برگشتی مشخص کردیم، ولی برای پارامتر `y` نه، چون lifetime `y` هیچ رابطه‌ای با lifetime `x` یا مقدار برگشتی نداره.

وقتی از یه تابع یه reference برمی‌گردونید، پارامتر lifetime نوع برگشتی باید با پارامتر lifetime یکی از پارامترها یکی باشه. اگه reference برگشتی به هیچ‌کدوم از پارامترها اشاره _نکنه_، باید به مقداری اشاره کنه که داخل همین تابع ساخته شده. ولی این می‌شه یه dangling reference، چون اون مقدار آخر تابع از scope خارج می‌شه. این تلاش برای پیاده‌سازی تابع `longest` رو ببینید که کامپایل نمی‌شه:

<Listing file-name="src/main.rs">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/no-listing-09-unrelated-lifetime/src/main.rs:here}}
```

</Listing>

اینجا با اینکه برای نوع برگشتی پارامتر lifetime `'a` رو مشخص کردیم، این پیاده‌سازی کامپایل نمی‌شه، چون lifetime مقدار برگشتی هیچ ربطی به lifetime پارامترها نداره. این پیام خطاییه که می‌گیریم:

```console
{{#include ../listings/ch10-generic-types-traits-and-lifetimes/no-listing-09-unrelated-lifetime/output.txt}}
```

مشکل اینه که `result` آخر تابع `longest` از scope خارج و پاک می‌شه. ما هم داریم سعی می‌کنیم یه reference به `result` رو از تابع برگردونیم. هیچ جوری نمی‌تونیم پارامترهای lifetime رو طوری مشخص کنیم که این dangling reference درست بشه، و راست هم اجازه نمی‌ده dangling reference بسازیم. توی این حالت بهترین راه‌حل اینه که به‌جای reference یه نوع دادهٔ owned برگردونیم تا تابع فراخواننده مسئول پاک کردن مقدار باشه.

در نهایت، سینتکس lifetime دربارهٔ وصل کردن lifetime پارامترهای مختلف و مقدارهای برگشتی تابع‌ها به همه. وقتی به هم وصل شدن، راست اطلاعات کافی داره تا عملیات امن از نظر حافظه رو اجازه بده و جلوی عملیاتی رو بگیره که اشاره‌گر آویزون می‌سازن یا به شکل دیگه‌ای امنیت حافظه رو نقض می‌کنن.

<!-- Old headings. Do not remove or links may break. -->

<a id="lifetime-annotations-in-struct-definitions"></a>

<span id="in-struct-definitions"></span>
### توی تعریف Structها

تا اینجا، structهایی که تعریف کردیم همه نوع‌های owned نگه می‌داشتن. می‌تونیم structهایی تعریف کنیم که reference نگه دارن، ولی اون‌وقت باید روی هر reference توی تعریف struct یه lifetime مشخص کنیم. لیست 10-24 یه struct به اسم `ImportantExcerpt` داره که یه string slice نگه می‌داره.

<Listing number="10-24" file-name="src/main.rs" caption="یه struct که reference نگه می‌داره و باید lifetime رو مشخص کنه">

```rust
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/listing-10-24/src/main.rs}}
```

</Listing>

این struct یه field به اسم `part` داره که یه string slice نگه می‌داره، یعنی یه reference. مثل نوع‌های دادهٔ generic، اسم پارامتر lifetime generic رو بعد از اسم struct داخل `<>` اعلان می‌کنیم تا بتونیم توی بدنهٔ تعریف struct ازش استفاده کنیم. این یعنی یه نمونه از `ImportantExcerpt` نمی‌تونه بیشتر از referenceای که توی field `part`ش نگه می‌داره عمر کنه.

تابع `main` اینجا یه نمونه از struct `ImportantExcerpt` می‌سازه که یه reference به جملهٔ اول `String`ی که متغیر `novel` مالکشه نگه می‌داره. دادهٔ `novel` قبل از ساخته شدن نمونهٔ `ImportantExcerpt` وجود داره. علاوه بر این، `novel` تا بعد از خارج شدن `ImportantExcerpt` از scope، از scope خارج نمی‌شه، پس reference داخل نمونهٔ `ImportantExcerpt` معتبره.

### Lifetime Elision

یاد گرفتید که هر reference یه lifetime داره و برای تابع‌ها یا structهایی که از reference استفاده می‌کنن باید پارامتر lifetime مشخص کنید. ولی توی لیست 4-9 تابعی داشتیم که توی لیست 10-25 دوباره می‌بینید و بدون مشخص کردن lifetime کامپایل شد.

<Listing number="10-25" file-name="src/lib.rs" caption="تابعی که توی لیست 4-9 تعریف کردیم و با اینکه پارامتر و نوع برگشتیش reference هستن، بدون مشخص کردن lifetime کامپایل شد">

```rust
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/listing-10-25/src/main.rs:here}}
```

</Listing>

دلیل اینکه این تابع بدون مشخص کردن lifetime کامپایل می‌شه تاریخیه: توی نسخه‌های اولیهٔ راست (قبل از 1.0)، این کد کامپایل نمی‌شد، چون هر reference به یه lifetime صریح نیاز داشت. اون موقع امضای تابع این‌طوری نوشته می‌شد:

```rust,ignore
fn first_word<'a>(s: &'a str) -> &'a str {
```

بعد از نوشتن کلی کد راست، تیم راست دید که برنامه‌نویس‌های راست توی موقعیت‌های خاصی بارها و بارها همون lifetimeها رو می‌نویسن. این موقعیت‌ها قابل پیش‌بینی بودن و از چندتا الگوی قطعی پیروی می‌کردن. توسعه‌دهنده‌ها این الگوها رو توی کد کامپایلر گذاشتن تا borrow checker بتونه توی این موقعیت‌ها lifetimeها رو استنباط کنه و نیازی به نوشتن صریحشون نباشه.

این بخش از تاریخ راست مهمه، چون ممکنه الگوهای قطعی بیشتری پیدا بشن و به کامپایلر اضافه بشن. شاید در آینده لازم باشه حتی lifetimeهای کمتری رو بنویسیم.

به الگوهایی که توی تحلیل راست از referenceها گذاشته شدن می‌گن _lifetime elision rules_ (قاعده‌های حذف lifetime). این‌ها قاعده‌هایی نیستن که برنامه‌نویس‌ها باید رعایت کنن؛ مجموعه‌ای از موارد خاصن که کامپایلر در نظر می‌گیره و اگه کدتون با این موارد جور باشه، لازم نیست lifetimeها رو صریح بنویسید.

قاعده‌های elision استنباط کامل انجام نمی‌دن. اگه بعد از اینکه راست این قاعده‌ها رو اعمال کرد، هنوز معلوم نباشه referenceها چه lifetimeای دارن، کامپایلر حدس نمی‌زنه lifetime بقیهٔ referenceها چی باید باشه. به‌جای حدس زدن، یه خطا می‌ده که می‌تونید با مشخص کردن lifetimeها رفعش کنید.

به lifetimeهای روی پارامترهای تابع یا متد می‌گن _input lifetime_ (lifetime ورودی) و به lifetimeهای روی مقدارهای برگشتی می‌گن _output lifetime_ (lifetime خروجی).

وقتی lifetimeها صریح مشخص نشده باشن، کامپایلر با سه تا قاعده lifetime referenceها رو پیدا می‌کنه. قاعدهٔ اول برای lifetimeهای ورودیه و قاعدهٔ دوم و سوم برای lifetimeهای خروجی. اگه کامپایلر به آخر این سه تا قاعده برسه و هنوز referenceهایی باشن که نتونه lifetimeشون رو پیدا کنه، با یه خطا متوقف می‌شه. این قاعده‌ها هم برای تعریف‌های `fn` و هم برای بلوک‌های `impl` اعمال می‌شن.

قاعدهٔ اول اینه که کامپایلر به هر پارامتری که reference هست یه پارامتر lifetime می‌ده. به عبارت دیگه، تابعی با یه پارامتر، یه پارامتر lifetime می‌گیره: `fn foo<'a>(x: &'a i32)`؛ تابعی با دو تا پارامتر، دو تا پارامتر lifetime جدا می‌گیره: `fn foo<'a, 'b>(x: &'a i32, y: &'b i32)`؛ و همین‌طور تا آخر.

قاعدهٔ دوم اینه که اگه دقیقاً یه پارامتر lifetime ورودی باشه، همون lifetime به همهٔ پارامترهای lifetime خروجی داده می‌شه: `fn foo<'a>(x: &'a i32) -> &'a i32`.

قاعدهٔ سوم اینه که اگه چندتا پارامتر lifetime ورودی باشه، ولی یکیشون `&self` یا `&mut self` باشه (چون این یه متده)، lifetime `self` به همهٔ پارامترهای lifetime خروجی داده می‌شه. این قاعدهٔ سوم خوندن و نوشتن متدها رو خیلی راحت‌تر می‌کنه، چون نمادهای کمتری لازمه.

بیاید فرض کنیم کامپایلر خودمونیم. این قاعده‌ها رو اعمال می‌کنیم تا lifetime referenceهای توی امضای تابع `first_word` لیست 10-25 رو پیدا کنیم. امضا اولش هیچ lifetimeای برای referenceها نداره:

```rust,ignore
fn first_word(s: &str) -> &str {
```

بعد کامپایلر قاعدهٔ اول رو اعمال می‌کنه که می‌گه هر پارامتر lifetime خودش رو می‌گیره. مثل همیشه اسمش رو `'a` می‌ذاریم، پس حالا امضا این شکلیه:

```rust,ignore
fn first_word<'a>(s: &'a str) -> &str {
```

قاعدهٔ دوم اعمال می‌شه، چون دقیقاً یه lifetime ورودی هست. قاعدهٔ دوم می‌گه lifetime همون یه پارامتر ورودی به lifetime خروجی داده می‌شه، پس حالا امضا این شکلیه:

```rust,ignore
fn first_word<'a>(s: &'a str) -> &'a str {
```

حالا همهٔ referenceهای امضای این تابع lifetime دارن و کامپایلر می‌تونه تحلیلش رو ادامه بده، بدون اینکه برنامه‌نویس لازم باشه lifetimeهای توی امضای این تابع رو مشخص کنه.

بیاید یه مثال دیگه ببینیم، این بار با تابع `longest` که وقتی توی لیست 10-20 کار باهاش رو شروع کردیم هیچ پارامتر lifetimeای نداشت:

```rust,ignore
fn longest(x: &str, y: &str) -> &str {
```

بیاید قاعدهٔ اول رو اعمال کنیم: هر پارامتر lifetime خودش رو می‌گیره. این بار به‌جای یه پارامتر دو تا داریم، پس دو تا lifetime داریم:

```rust,ignore
fn longest<'a, 'b>(x: &'a str, y: &'b str) -> &str {
```

می‌بینید که قاعدهٔ دوم اعمال نمی‌شه، چون بیشتر از یه lifetime ورودی هست. قاعدهٔ سوم هم اعمال نمی‌شه، چون `longest` تابعه نه متد، پس هیچ‌کدوم از پارامترها `self` نیستن. بعد از رد شدن از هر سه تا قاعده، هنوز نفهمیدیم lifetime نوع برگشتی چیه. برای همین موقع کامپایل کد لیست 10-20 خطا گرفتیم: کامپایلر قاعده‌های elision رو رد کرد، ولی باز هم نتونست lifetime همهٔ referenceهای توی امضا رو پیدا کنه.

چون قاعدهٔ سوم در واقع فقط توی امضای متدها اعمال می‌شه، بعدش lifetimeها رو توی همون زمینه بررسی می‌کنیم تا ببینیم چرا قاعدهٔ سوم باعث می‌شه خیلی وقت‌ها لازم نباشه توی امضای متدها lifetime مشخص کنیم.

<!-- Old headings. Do not remove or links may break. -->

<a id="lifetime-annotations-in-method-definitions"></a>

<span id="in-method-definitions"></span>
### توی تعریف متدها

وقتی روی یه struct که lifetime داره متد پیاده‌سازی می‌کنیم، از همون سینتکس پارامترهای نوع generic استفاده می‌کنیم که توی لیست 10-11 دیدید. اینکه پارامترهای lifetime رو کجا اعلان و استفاده کنیم بستگی داره به اینکه به fieldهای struct مربوطن یا به پارامترها و مقدارهای برگشتی متد.

اسم lifetimeهای fieldهای struct همیشه باید بعد از کلیدواژهٔ `impl` اعلان بشه و بعد از اسم struct استفاده بشه، چون اون lifetimeها بخشی از نوع struct هستن.

توی امضای متدهای داخل بلوک `impl`، referenceها ممکنه به lifetime referenceهای fieldهای struct وابسته باشن یا مستقل باشن. علاوه بر این، قاعده‌های elision خیلی وقت‌ها باعث می‌شن مشخص کردن lifetime توی امضای متدها لازم نباشه. بیاید با struct `ImportantExcerpt` که توی لیست 10-24 تعریف کردیم چندتا مثال ببینیم.

اول از یه متد به اسم `level` استفاده می‌کنیم که تنها پارامترش یه reference به `self` هست و مقدار برگشتیش یه `i32` هست که reference به چیزی نیست:

```rust
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/no-listing-10-lifetimes-on-methods/src/main.rs:1st}}
```

اعلان پارامتر lifetime بعد از `impl` و استفاده ازش بعد از اسم نوع اجباریه، ولی به خاطر قاعدهٔ اول elision لازم نیست lifetime reference به `self` رو مشخص کنیم.

این یه مثاله که قاعدهٔ سوم elision توش اعمال می‌شه:

```rust
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/no-listing-10-lifetimes-on-methods/src/main.rs:3rd}}
```

دو تا lifetime ورودی هست، پس راست قاعدهٔ اول elision رو اعمال می‌کنه و به `&self` و `announcement` هر کدوم lifetime خودشون رو می‌ده. بعد چون یکی از پارامترها `&self` هست، نوع برگشتی lifetime `&self` رو می‌گیره و تکلیف همهٔ lifetimeها مشخص می‌شه.

<span id="the-static-lifetime"></span>
### Static Lifetime

یه lifetime خاص که باید درباره‌ش حرف بزنیم `'static` هست که یعنی reference مربوطه _می‌تونه_ تا آخر برنامه عمر کنه. همهٔ string literalها lifetime `'static` رو دارن که می‌تونیم این‌طوری مشخصش کنیم:

```rust
let s: &'static str = "I have a static lifetime.";
```

متن این string مستقیم توی فایل binary برنامه ذخیره می‌شه که همیشه در دسترسه. برای همین lifetime همهٔ string literalها `'static` هست.

ممکنه توی پیام‌های خطا پیشنهادهایی ببینید که می‌گن از lifetime `'static` استفاده کنید. ولی قبل از اینکه `'static` رو به‌عنوان lifetime یه reference مشخص کنید، فکر کنید که referenceای که دارید واقعاً تا آخر برنامه‌تون عمر می‌کنه یا نه، و اصلاً می‌خواید این‌طور باشه یا نه. بیشتر وقت‌ها، پیام خطایی که lifetime `'static` رو پیشنهاد می‌ده به خاطر تلاش برای ساختن یه dangling reference یا جور نبودن lifetimeهای موجوده. توی این موارد راه‌حل درست کردن همون مشکل‌هاست، نه مشخص کردن lifetime `'static`.

<!-- Old headings. Do not remove or links may break. -->

<a id="generic-type-parameters-trait-bounds-and-lifetimes-together"></a>

<span id="generic-type-parameters-trait-bounds-and-lifetimes"></span>
## پارامترهای نوع Generic، Trait Boundها و Lifetimeها کنار هم

بیاید یه نگاه کوتاه بندازیم به سینتکس مشخص کردن پارامترهای نوع generic، trait boundها و lifetimeها، همه توی یه تابع!

```rust
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/no-listing-11-generics-traits-and-lifetimes/src/main.rs:here}}
```

این همون تابع `longest` لیست 10-21 هست که بلندترین string slice از بین دو تا رو برمی‌گردونه. ولی حالا یه پارامتر اضافه به اسم `ann` از نوع generic `T` داره که همون‌طور که بخش `where` مشخص کرده، می‌تونه با هر نوعی که trait `Display` رو پیاده‌سازی کرده پر بشه. این پارامتر اضافه با `{}` چاپ می‌شه و برای همین trait bound `Display` لازمه. چون lifetimeها هم یه جور generic هستن، اعلان پارامتر lifetime `'a` و پارامتر نوع generic `T` توی یه لیست داخل `<>` بعد از اسم تابع میان.

<span id="summary"></span>
## خلاصه

توی این فصل کلی چیز یاد گرفتیم! حالا که با پارامترهای نوع generic، traitها و trait boundها و پارامترهای lifetime generic آشنا شدید، آماده‌اید کدی بنویسید که تکرار نداشته باشه و توی موقعیت‌های مختلفی کار کنه. پارامترهای نوع generic بهتون اجازه می‌دن کد رو روی نوع‌های مختلف به کار ببرید. traitها و trait boundها مطمئن می‌کنن که با اینکه نوع‌ها generic هستن، رفتاری رو که کد لازم داره دارن. یاد گرفتید چطور با مشخص کردن lifetimeها مطمئن بشید که این کد انعطاف‌پذیر هیچ dangling referenceای نداره. و همهٔ این تحلیل‌ها موقع کامپایل انجام می‌شه و روی کارایی زمان اجرا تأثیری نداره!

باورتون بشه یا نه، هنوز کلی چیز دیگه دربارهٔ موضوع‌های این فصل برای یاد گرفتن هست: فصل ۱۸ دربارهٔ trait objectها حرف می‌زنه که یه راه دیگه برای استفاده از traitها هستن. حالت‌های پیچیده‌تری هم برای مشخص کردن lifetime هست که فقط توی موارد خیلی پیشرفته لازمتون می‌شه؛ برای اون‌ها باید [Rust Reference][reference] رو بخونید. ولی بعدش یاد می‌گیرید چطور توی راست تست بنویسید تا مطمئن بشید کدتون همون‌طور که باید کار می‌کنه.

[references-and-borrowing]: ch04-02-references-and-borrowing.html#references-and-borrowing
[string-slices-as-parameters]: ch04-03-slices.html#string-slices-as-parameters
[reference]: https://doc.rust-lang.org/reference/trait-bounds.html
