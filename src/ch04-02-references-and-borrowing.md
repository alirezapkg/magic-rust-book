<span id="references-and-borrowing"></span>
## Referenceها و قرض‌گیری

مشکل کد tuple توی لیست 4-5 اینه که باید `String` رو به تابع فراخوان برگردونیم تا بعد از فراخوانی `calculate_length` هنوز بتونیم از `String` استفاده کنیم، چون `String` به داخل `calculate_length` move شده بود. به‌جاش می‌تونیم یه reference به مقدار `String` بدیم. reference از این نظر شبیه pointerه که یه آدرسه و می‌تونیم دنبالش کنیم تا به دادهٔ ذخیره‌شده توی اون آدرس برسیم؛ اون داده مال یه متغیر دیگه‌ست. برخلاف pointer، یه reference تضمین‌شده‌ست که تا وقتی زنده‌ست به یه مقدار معتبر از یه نوع مشخص اشاره کنه.

این‌طوری می‌تونید تابع `calculate_length` رو تعریف و استفاده کنید که به‌جای گرفتن مالکیت مقدار، یه reference به یه شیء رو به‌عنوان پارامتر می‌گیره:

<Listing file-name="src/main.rs">

```rust
{{#rustdoc_include ../listings/ch04-understanding-ownership/no-listing-07-reference/src/main.rs:all}}
```

</Listing>

اول، دقت کنید که همهٔ کد tuple توی اعلان متغیر و مقدار برگشتی تابع حذف شده. دوم، دقت کنید که `&s1` رو به `calculate_length` پاس می‌دیم و توی تعریفش، به‌جای `String`، نوع `&String` رو می‌گیریم. این علامت‌های & نشون‌دهندهٔ reference هستن و بهتون اجازه می‌دن بدون گرفتن مالکیت یه مقدار، بهش اشاره کنید. شکل 4-6 این مفهوم رو نشون می‌ده.

<img alt="Three tables: the table for s contains only a pointer to the table for s1. The table for s1 contains the stack data for s1 and points to the string data on the heap." src="img/trpl04-06.svg" class="center" />

<span class="caption">شکل 4-6: نمودار `&String` `s` که به `String` `s1` اشاره می‌کنه</span>

> نکته: برعکسِ reference گرفتن با `&`، _dereferencing_ هست که با عملگر dereference، یعنی `*`، انجام می‌شه. چندتا از کاربردهای عملگر dereference رو توی فصل ۸ می‌بینیم و جزئیات dereferencing رو توی فصل ۱۵ بررسی می‌کنیم.

بیاید دقیق‌تر به فراخوانی تابع نگاه کنیم:

```rust
{{#rustdoc_include ../listings/ch04-understanding-ownership/no-listing-07-reference/src/main.rs:here}}
```

سینتکس `&s1` بهمون اجازه می‌ده یه reference بسازیم که به مقدار `s1` _اشاره می‌کنه_ ولی مالکش نیست. چون reference مالکش نیست، وقتی دیگه از reference استفاده نشه، مقداری که بهش اشاره می‌کنه drop نمی‌شه.

به همین شکل، signature تابع از `&` استفاده می‌کنه تا نشون بده نوع پارامتر `s` یه referenceه. بیاید چندتا توضیح بهش اضافه کنیم:

```rust
{{#rustdoc_include ../listings/ch04-understanding-ownership/no-listing-08-reference-with-annotations/src/main.rs:here}}
```

scopeای که متغیر `s` توش معتبره، مثل scope هر پارامتر دیگهٔ تابعه، ولی وقتی دیگه از `s` استفاده نشه، مقداری که reference بهش اشاره می‌کنه drop نمی‌شه، چون `s` مالکیتش رو نداره. وقتی تابع‌ها به‌جای خود مقدارها، reference رو به‌عنوان پارامتر بگیرن، لازم نیست مقدارها رو برگردونیم تا مالکیت رو پس بدیم، چون اصلاً هیچ‌وقت مالکیت نداشتیم.

به کار ساختن یه reference می‌گیم _قرض‌گیری_. درست مثل زندگی واقعی، اگه کسی مالک چیزی باشه، می‌تونید ازش قرض بگیرید. وقتی کارتون تموم شد، باید پسش بدید. مال شما نیست.

خب، اگه بخوایم چیزی رو که قرض گرفتیم تغییر بدیم چی می‌شه؟ کد لیست 4-6 رو امتحان کنید. هشدار اسپویل: کار نمی‌کنه!

<Listing number="4-6" file-name="src/main.rs" caption="تلاش برای تغییر یه مقدار قرض‌گرفته‌شده">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch04-understanding-ownership/listing-04-06/src/main.rs}}
```

</Listing>

این هم خطاش:

```console
{{#include ../listings/ch04-understanding-ownership/listing-04-06/output.txt}}
```

همون‌طور که متغیرها به‌طور پیش‌فرض تغییرناپذیرن، referenceها هم همین‌طورن. اجازه نداریم چیزی رو که بهش reference داریم تغییر بدیم.

<span id="mutable-references"></span>
### Referenceهای Mutable

با چندتا تغییر کوچیک و استفاده از یه _mutable reference_، می‌تونیم کد لیست 4-6 رو درست کنیم تا اجازه داشته باشیم مقدار قرض‌گرفته‌شده رو تغییر بدیم:

<Listing file-name="src/main.rs">

```rust
{{#rustdoc_include ../listings/ch04-understanding-ownership/no-listing-09-fixes-listing-04-06/src/main.rs}}
```

</Listing>

اول `s` رو `mut` می‌کنیم. بعد، جایی که تابع `change` رو فراخوانی می‌کنیم با `&mut s` یه mutable reference می‌سازیم و signature تابع رو هم عوض می‌کنیم تا با `some_string: &mut String` یه mutable reference بگیره. این‌طوری کاملاً معلومه که تابع `change` مقداری رو که قرض می‌گیره تغییر می‌ده.

mutable referenceها یه محدودیت بزرگ دارن: اگه یه mutable reference به یه مقدار داشته باشید، نمی‌تونید هیچ reference دیگه‌ای به اون مقدار داشته باشید. این کد که سعی می‌کنه دو تا mutable reference به `s` بسازه، شکست می‌خوره:

<Listing file-name="src/main.rs">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch04-understanding-ownership/no-listing-10-multiple-mut-not-allowed/src/main.rs:here}}
```

</Listing>

این هم خطاش:

```console
{{#include ../listings/ch04-understanding-ownership/no-listing-10-multiple-mut-not-allowed/output.txt}}
```

این خطا می‌گه این کد نامعتبره چون نمی‌تونیم `s` رو همزمان بیشتر از یه بار به‌صورت mutable قرض بگیریم. اولین قرض mutable توی `r1` هست و باید تا وقتی توی `println!` استفاده بشه باقی بمونه، ولی بین ساختن اون mutable reference و استفاده ازش، سعی کردیم توی `r2` یه mutable reference دیگه بسازیم که همون دادهٔ `r1` رو قرض می‌گیره.

این محدودیت که نمی‌ذاره همزمان چندتا mutable reference به یه داده داشته باشیم، تغییر دادن داده رو ممکن می‌کنه ولی به شکل خیلی کنترل‌شده. راستی‌های تازه‌کار معمولاً با این موضوع کلنجار می‌رن، چون بیشتر زبان‌ها می‌ذارن هر وقت خواستید داده رو تغییر بدید. خوبی این محدودیت اینه که راست می‌تونه موقع کامپایل جلوی data raceها رو بگیره. _data race_ شبیه race conditionه و وقتی پیش میاد که این سه رفتار با هم اتفاق بیفتن:

- دو یا چندتا pointer همزمان به یه داده دسترسی پیدا کنن.
- حداقل یکی از pointerها برای نوشتن توی داده استفاده بشه.
- هیچ سازوکاری برای هماهنگ کردن دسترسی به داده استفاده نشه.

data raceها باعث رفتار تعریف‌نشده می‌شن و وقتی بخواید موقع اجرا ردشون رو بگیرید، تشخیص و درست کردنشون سخته؛ راست با کامپایل نکردن کدی که data race داره جلوی این مشکل رو می‌گیره!

مثل همیشه می‌تونیم با آکولاد یه scope جدید بسازیم تا بتونیم چندتا mutable reference داشته باشیم، فقط نه _همزمان_:

```rust
{{#rustdoc_include ../listings/ch04-understanding-ownership/no-listing-11-muts-in-separate-scopes/src/main.rs:here}}
```

راست یه قانون مشابه هم برای ترکیب mutable و immutable reference داره. این کد خطا می‌ده:

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch04-understanding-ownership/no-listing-12-immutable-and-mutable-not-allowed/src/main.rs:here}}
```

این هم خطاش:

```console
{{#include ../listings/ch04-understanding-ownership/no-listing-12-immutable-and-mutable-not-allowed/output.txt}}
```

آخ! وقتی یه immutable reference به یه مقدار داریم، نمی‌تونیم به همون مقدار یه mutable reference _هم_ داشته باشیم.

کسایی که از یه immutable reference استفاده می‌کنن انتظار ندارن مقدار یهو زیر دستشون عوض بشه! ولی داشتن چندتا immutable reference مجازه، چون کسی که فقط داره داده رو می‌خونه نمی‌تونه روی خوندن بقیه تأثیری بذاره.

دقت کنید که scope یه reference از جایی که معرفی می‌شه شروع می‌شه و تا آخرین باری که ازش استفاده می‌شه ادامه داره. مثلاً این کد کامپایل می‌شه، چون آخرین استفاده از immutable referenceها توی `println!` هست، قبل از اینکه mutable reference معرفی بشه:

```rust
{{#rustdoc_include ../listings/ch04-understanding-ownership/no-listing-13-reference-scope-ends/src/main.rs:here}}
```

scope دو تا immutable reference `r1` و `r2` بعد از `println!`ای که آخرین بار توش استفاده شدن تموم می‌شه، یعنی قبل از ساخته شدن mutable reference `r3`. این scopeها با هم هم‌پوشانی ندارن، پس این کد مجازه: کامپایلر می‌تونه تشخیص بده که reference از یه جایی قبل از آخر scope دیگه استفاده نمی‌شه.

با اینکه خطاهای قرض‌گیری ممکنه گاهی کلافه‌کننده باشن، یادتون باشه که این کامپایلر راسته که داره یه باگ احتمالی رو زود (موقع کامپایل، نه موقع اجرا) بهتون نشون می‌ده و دقیقاً می‌گه مشکل کجاست. این‌طوری دیگه لازم نیست دنبال این بگردید که چرا داده‌تون اون چیزی نیست که فکر می‌کردید.

<span id="dangling-references"></span>
### Referenceهای Dangling

توی زبان‌هایی که pointer دارن، راحت می‌شه اشتباهی یه _dangling pointer_ ساخت—یعنی pointerای که به جایی از حافظه اشاره می‌کنه که شاید به کس دیگه‌ای داده شده باشه—اون هم با آزاد کردن یه حافظه در حالی که هنوز pointer بهش رو نگه داشتید. ولی توی راست، کامپایلر تضمین می‌کنه که referenceها هیچ‌وقت dangling نمی‌شن: اگه به یه داده reference داشته باشید، کامپایلر مطمئن می‌شه که داده زودتر از reference از scope خارج نشه.

بیاید سعی کنیم یه dangling reference بسازیم تا ببینیم راست چطور با خطای زمان کامپایل جلوش رو می‌گیره:

<Listing file-name="src/main.rs">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch04-understanding-ownership/no-listing-14-dangling-reference/src/main.rs}}
```

</Listing>

این هم خطاش:

```console
{{#include ../listings/ch04-understanding-ownership/no-listing-14-dangling-reference/output.txt}}
```

این پیام خطا به ویژگی‌ای اشاره می‌کنه که هنوز بهش نرسیدیم: lifetimeها. lifetimeها رو توی فصل ۱۰ مفصل بررسی می‌کنیم. ولی اگه بخش‌های مربوط به lifetime رو نادیده بگیرید، کلید فهمیدن مشکل این کد توی همین پیام هست:

```text
this function's return type contains a borrowed value, but there is no value
for it to be borrowed from
```

بیاید دقیق‌تر ببینیم توی هر مرحله از کد `dangle` چه اتفاقی می‌افته:

<Listing file-name="src/main.rs">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch04-understanding-ownership/no-listing-15-dangling-reference-annotated/src/main.rs:here}}
```

</Listing>

چون `s` داخل `dangle` ساخته شده، وقتی کد `dangle` تموم بشه، حافظهٔ `s` آزاد می‌شه. ولی ما سعی کردیم یه reference بهش برگردونیم. یعنی این reference به یه `String` نامعتبر اشاره می‌کرد. این اصلاً خوب نیست! راست نمی‌ذاره این کار رو بکنیم.

راه‌حلش اینه که خود `String` رو مستقیم برگردونیم:

```rust
{{#rustdoc_include ../listings/ch04-understanding-ownership/no-listing-16-no-dangle/src/main.rs:here}}
```

این بدون هیچ مشکلی کار می‌کنه. مالکیت به بیرون منتقل می‌شه و چیزی آزاد نمی‌شه.

<span id="the-rules-of-references"></span>
### قوانین referenceها

بیاید چیزهایی رو که دربارهٔ referenceها گفتیم مرور کنیم:

- در هر لحظه می‌تونید _یا_ یه mutable reference داشته باشید _یا_ هر تعداد immutable reference.
- referenceها همیشه باید معتبر باشن.

توی بخش بعد سراغ یه نوع دیگه از reference می‌ریم: sliceها.

[comparing-the-guess-to-the-secret-number]: ch02-00-guessing-game-tutorial.html#comparing-the-guess-to-the-secret-number
[quitting-after-a-correct-guess]: ch02-00-guessing-game-tutorial.html#quitting-after-a-correct-guess