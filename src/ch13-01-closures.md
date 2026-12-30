<!-- Old headings. Do not remove or links may break. -->

<a id="closures-anonymous-functions-that-can-capture-their-environment"></a>
<a id="closures-anonymous-functions-that-capture-their-environment"></a>

<span id="closures"></span>
## Closureها

closureهای راست تابع‌های بی‌نامی هستن که می‌تونید توی یه متغیر ذخیره‌شون کنید یا به‌عنوان آرگومان به تابع‌های دیگه بدید. می‌تونید closure رو یه جا بسازید و بعد جای دیگه‌ای فراخوانیش کنید تا توی یه موقعیت متفاوت ارزیابی بشه. برخلاف تابع‌ها، closureها می‌تونن مقدارها رو از scopeای که توش تعریف شدن بگیرن (capture). نشون می‌دیم که این قابلیت‌های closure چطور امکان استفادهٔ دوباره از کد و سفارشی کردن رفتار رو فراهم می‌کنن.

<!-- Old headings. Do not remove or links may break. -->

<a id="creating-an-abstraction-of-behavior-with-closures"></a>
<a id="refactoring-using-functions"></a>
<a id="refactoring-with-closures-to-store-code"></a>
<a id="capturing-the-environment-with-closures"></a>

<span id="capturing-the-environment"></span>
### گرفتن (Capture) محیط

اول بررسی می‌کنیم چطور می‌تونیم با closureها مقدارها رو از محیطی که توش تعریف شدن بگیریم تا بعداً استفاده کنیم. سناریو اینه: هر چند وقت یه بار، شرکت تی‌شرتمون به‌عنوان تبلیغ یه تی‌شرت ویژه با تعداد محدود به یکی از آدم‌های لیست ایمیلمون هدیه می‌ده. آدم‌های لیست ایمیل اگه بخوان می‌تونن رنگ مورد علاقه‌شون رو به پروفایلشون اضافه کنن. اگه کسی که برای تی‌شرت رایگان انتخاب شده رنگ مورد علاقه‌ش رو مشخص کرده باشه، تی‌شرت همون رنگ رو می‌گیره. اگه رنگ مورد علاقه‌ای مشخص نکرده باشه، هر رنگی رو می‌گیره که شرکت الان از همه بیشتر داره.

راه‌های زیادی برای پیاده‌سازی این هست. برای این مثال از یه enum به اسم `ShirtColor` استفاده می‌کنیم که variantهای `Red` و `Blue` رو داره (برای سادگی تعداد رنگ‌های موجود رو محدود می‌کنیم). موجودی شرکت رو با یه struct به اسم `Inventory` نشون می‌دیم که یه field به اسم `shirts` داره؛ این field یه `Vec<ShirtColor>` داره که رنگ تی‌شرت‌های موجود توی انبار رو نشون می‌ده. متد `giveaway` که روی `Inventory` تعریف شده، ترجیح رنگ اختیاری برندهٔ تی‌شرت رایگان رو می‌گیره و رنگ تی‌شرتی رو که اون آدم می‌گیره برمی‌گردونه. این چیدمان رو توی لیست 13-1 می‌بینید.

<Listing number="13-1" file-name="src/main.rs" caption="Shirt company giveaway situation">

```rust,noplayground
{{#rustdoc_include ../listings/ch13-functional-features/listing-13-01/src/main.rs}}
```

</Listing>

`store`ای که توی `main` تعریف شده، دو تا تی‌شرت آبی و یه تی‌شرت قرمز برای پخش کردن توی این تبلیغ با تعداد محدود داره. متد `giveaway` رو یه بار برای کاربری که تی‌شرت قرمز رو ترجیح می‌ده و یه بار برای کاربری که هیچ ترجیحی نداره فراخوانی می‌کنیم.

باز هم می‌گیم که این کد رو می‌شد به شکل‌های زیادی پیاده‌سازی کرد. اینجا برای اینکه روی closureها تمرکز کنیم، به مفهوم‌هایی که قبلاً یاد گرفتید چسبیدیم، جز بدنهٔ متد `giveaway` که از یه closure استفاده می‌کنه. توی متد `giveaway`، ترجیح کاربر رو به‌عنوان پارامتری از نوع `Option<ShirtColor>` می‌گیریم و متد `unwrap_or_else` رو روی `user_preference` فراخوانی می‌کنیم. متد [`unwrap_or_else` روی `Option<T>`][unwrap-or-else]<!-- ignore --> رو کتابخونهٔ استاندارد تعریف کرده. یه آرگومان می‌گیره: یه closure بدون هیچ آرگومان که یه مقدار `T` برمی‌گردونه (همون نوعی که توی variant `Some` از `Option<T>` ذخیره شده، که اینجا `ShirtColor` هست). اگه `Option<T>` variant `Some` باشه، `unwrap_or_else` مقدار داخل `Some` رو برمی‌گردونه. اگه `Option<T>` variant `None` باشه، `unwrap_or_else` closure رو فراخوانی می‌کنه و مقداری رو که closure برگردونده برمی‌گردونه.

عبارت closure `|| self.most_stocked()` رو به‌عنوان آرگومان به `unwrap_or_else` می‌دیم. این یه closure هست که خودش هیچ پارامتری نمی‌گیره (اگه closure پارامتر داشت، بین دو تا خط عمودی می‌اومدن). بدنهٔ closure، `self.most_stocked()` رو فراخوانی می‌کنه. closure رو اینجا تعریف می‌کنیم و پیاده‌سازی `unwrap_or_else` بعداً، اگه نتیجه‌ش لازم بشه، ارزیابیش می‌کنه.

اجرای این کد این رو چاپ می‌کنه:

```console
{{#include ../listings/ch13-functional-features/listing-13-01/output.txt}}
```

یه نکتهٔ جالب اینجا اینه که closureای دادیم که `self.most_stocked()` رو روی نمونهٔ فعلی `Inventory` فراخوانی می‌کنه. لازم نبود کتابخونهٔ استاندارد چیزی دربارهٔ نوع‌های `Inventory` یا `ShirtColor` که ما تعریف کردیم، یا منطقی که می‌خوایم توی این سناریو استفاده کنیم بدونه. closure یه reference immutable به نمونهٔ `self` از نوع `Inventory` می‌گیره و اون رو همراه کدی که مشخص کردیم به متد `unwrap_or_else` می‌ده. در مقابل، تابع‌ها نمی‌تونن محیطشون رو این‌طوری بگیرن.

<!-- Old headings. Do not remove or links may break. -->

<a id="closure-type-inference-and-annotation"></a>

<span id="inferring-and-annotating-closure-types"></span>
### حدس زدن و مشخص کردن نوع‌های Closure

تابع‌ها و closureها فرق‌های دیگه‌ای هم دارن. closureها معمولاً لازم ندارن مثل تابع‌های `fn` نوع پارامترها یا مقدار برگشتی رو مشخص کنید. مشخص کردن نوع روی تابع‌ها اجباریه، چون نوع‌ها بخشی از یه رابط صریح هستن که در اختیار کاربرهاتون قرار می‌گیره. تعریف دقیق این رابط مهمه تا همه سر اینکه یه تابع از چه نوع مقدارهایی استفاده می‌کنه و چی برمی‌گردونه توافق داشته باشن. ولی closureها توی همچین رابط در دسترسی استفاده نمی‌شن: توی متغیرها ذخیره می‌شن و بدون اینکه اسم داشته باشن یا در اختیار کاربرهای کتابخونه‌مون قرار بگیرن استفاده می‌شن.

closureها معمولاً کوتاهن و فقط توی یه موقعیت محدود معنی دارن، نه توی هر سناریوی دلخواهی. توی این موقعیت‌های محدود، کامپایلر می‌تونه نوع پارامترها و نوع برگشتی رو حدس بزنه، شبیه همون‌طور که می‌تونه نوع بیشتر متغیرها رو حدس بزنه (موارد نادری هم هست که کامپایلر برای closureها هم به مشخص کردن نوع نیاز داره).

مثل متغیرها، اگه بخوایم کد صریح‌تر و واضح‌تر باشه، می‌تونیم نوع‌ها رو مشخص کنیم، به قیمت اینکه کد از چیزی که واقعاً لازمه پرحرف‌تر بشه. مشخص کردن نوع‌ها برای یه closure شبیه تعریفیه که توی لیست 13-2 می‌بینید. توی این مثال یه closure تعریف می‌کنیم و توی یه متغیر ذخیره‌ش می‌کنیم، به‌جای اینکه مثل لیست 13-1 همون‌جایی که به‌عنوان آرگومان می‌دیمش تعریفش کنیم.

<Listing number="13-2" file-name="src/main.rs" caption="Adding optional type annotations of the parameter and return value types in the closure">

```rust
{{#rustdoc_include ../listings/ch13-functional-features/listing-13-02/src/main.rs:here}}
```

</Listing>

با اضافه شدن مشخصات نوع، سینتکس closureها بیشتر شبیه سینتکس تابع‌ها می‌شه. اینجا برای مقایسه، یه تابع تعریف می‌کنیم که ۱ رو به پارامترش اضافه می‌کنه و یه closure که همون رفتار رو داره. چندتا فاصله اضافه کردیم تا بخش‌های مربوط به هم زیر هم قرار بگیرن. این نشون می‌ده که سینتکس closure چقدر شبیه سینتکس تابعه، جز استفاده از خط‌های عمودی و مقدار سینتکسی که اختیاریه:

```rust,ignore
fn  add_one_v1   (x: u32) -> u32 { x + 1 }
let add_one_v2 = |x: u32| -> u32 { x + 1 };
let add_one_v3 = |x|             { x + 1 };
let add_one_v4 = |x|               x + 1  ;
```

خط اول یه تعریف تابع رو نشون می‌ده و خط دوم یه تعریف closure با همهٔ نوع‌های مشخص‌شده. توی خط سوم، مشخصات نوع رو از تعریف closure حذف می‌کنیم. توی خط چهارم آکولادها رو حذف می‌کنیم که اختیارین، چون بدنهٔ closure فقط یه عبارت داره. همهٔ این‌ها تعریف‌های معتبری هستن که موقع فراخوانی همون رفتار رو دارن. خط‌های `add_one_v3` و `add_one_v4` لازم دارن closureها ارزیابی بشن تا بتونن کامپایل بشن، چون نوع‌ها از روی استفاده‌شون حدس زده می‌شن. این شبیه `let v = Vec::new();` هست که یا به مشخص کردن نوع نیاز داره یا به اینکه مقدارهایی از یه نوع توی `Vec` گذاشته بشه تا راست بتونه نوعش رو حدس بزنه.

برای تعریف closureها، کامپایلر برای هر کدوم از پارامترهاشون و برای مقدار برگشتیشون یه نوع مشخص حدس می‌زنه. مثلاً لیست 13-3 تعریف یه closure کوتاه رو نشون می‌ده که فقط مقداری رو که به‌عنوان پارامتر می‌گیره برمی‌گردونه. این closure جز برای همین مثال خیلی به درد نمی‌خوره. دقت کنید که هیچ مشخصات نوعی به تعریف اضافه نکردیم. چون نوعی مشخص نشده، می‌تونیم closure رو با هر نوعی فراخوانی کنیم، که اینجا بار اول با `String` انجام دادیم. بعد اگه بخوایم `example_closure` رو با یه عدد صحیح فراخوانی کنیم، خطا می‌گیریم.

<Listing number="13-3" file-name="src/main.rs" caption="Attempting to call a closure whose types are inferred with two different types">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch13-functional-features/listing-13-03/src/main.rs:here}}
```

</Listing>

کامپایلر این خطا رو بهمون می‌ده:

```console
{{#include ../listings/ch13-functional-features/listing-13-03/output.txt}}
```

بار اول که `example_closure` رو با مقدار `String` فراخوانی می‌کنیم، کامپایلر حدس می‌زنه که نوع `x` و نوع برگشتی closure، `String` هست. بعد این نوع‌ها توی closure `example_closure` قفل می‌شن و دفعهٔ بعد که بخوایم از یه نوع دیگه با همون closure استفاده کنیم، خطای نوع می‌گیریم.

<span id="capturing-references-or-moving-ownership"></span>
### گرفتن Referenceها یا Move کردن مالکیت

closureها می‌تونن مقدارها رو به سه شکل از محیطشون بگیرن که مستقیم با سه شکلی که یه تابع می‌تونه پارامتر بگیره متناظره: قرض گرفتن immutable، قرض گرفتن mutable و گرفتن مالکیت. closure بر اساس کاری که بدنهٔ تابع با مقدارهای گرفته‌شده می‌کنه تصمیم می‌گیره از کدومشون استفاده کنه.

توی لیست 13-4 یه closure تعریف می‌کنیم که یه reference immutable به vectorای به اسم `list` می‌گیره، چون برای چاپ کردن مقدار فقط به یه reference immutable نیاز داره.

<Listing number="13-4" file-name="src/main.rs" caption="Defining and calling a closure that captures an immutable reference">

```rust
{{#rustdoc_include ../listings/ch13-functional-features/listing-13-04/src/main.rs}}
```

</Listing>

این مثال این رو هم نشون می‌ده که یه متغیر می‌تونه به تعریف یه closure وصل بشه و بعداً می‌تونیم با اسم متغیر و پرانتزها closure رو فراخوانی کنیم، انگار که اسم متغیر اسم یه تابعه.

چون می‌تونیم همزمان چندتا reference immutable به `list` داشته باشیم، `list` هنوز از کد قبل از تعریف closure، بعد از تعریف closure ولی قبل از فراخوانیش، و بعد از فراخوانی closure قابل دسترسیه. این کد کامپایل می‌شه، اجرا می‌شه و این رو چاپ می‌کنه:

```console
{{#include ../listings/ch13-functional-features/listing-13-04/output.txt}}
```

بعد توی لیست 13-5 بدنهٔ closure رو طوری تغییر می‌دیم که یه عنصر به vector `list` اضافه کنه. حالا closure یه reference mutable می‌گیره.

<Listing number="13-5" file-name="src/main.rs" caption="Defining and calling a closure that captures a mutable reference">

```rust
{{#rustdoc_include ../listings/ch13-functional-features/listing-13-05/src/main.rs}}
```

</Listing>

این کد کامپایل می‌شه، اجرا می‌شه و این رو چاپ می‌کنه:

```console
{{#include ../listings/ch13-functional-features/listing-13-05/output.txt}}
```

دقت کنید که دیگه بین تعریف و فراخوانی closure `borrows_mutably` هیچ `println!`ای نیست: وقتی `borrows_mutably` تعریف می‌شه، یه reference mutable به `list` می‌گیره. بعد از فراخوانی closure دیگه ازش استفاده نمی‌کنیم، پس قرض mutable تموم می‌شه. بین تعریف closure و فراخوانیش، یه قرض immutable برای چاپ مجاز نیست، چون وقتی یه قرض mutable هست هیچ قرض دیگه‌ای مجاز نیست. یه `println!` اونجا اضافه کنید تا ببینید چه پیام خطایی می‌گیرید!

اگه می‌خواید closure رو مجبور کنید مالکیت مقدارهایی رو که توی محیط استفاده می‌کنه بگیره، حتی وقتی بدنهٔ closure واقعاً به مالکیت نیاز نداره، می‌تونید قبل از لیست پارامترها از کلیدواژهٔ `move` استفاده کنید.

این تکنیک بیشتر وقتی به درد می‌خوره که یه closure رو به یه نخ جدید می‌دید تا داده move بشه و مال نخ جدید باشه. توی فصل ۱۶ که دربارهٔ همزمانی حرف می‌زنیم، مفصل می‌گیم نخ‌ها چی هستن و چرا ممکنه بخواید ازشون استفاده کنید، ولی فعلاً بیاید کوتاه ببینیم چطور می‌شه با closureای که به کلیدواژهٔ `move` نیاز داره یه نخ جدید ساخت. لیست 13-6 همون لیست 13-4 هست که تغییر کرده تا vector رو به‌جای نخ اصلی توی یه نخ جدید چاپ کنه.

<Listing number="13-6" file-name="src/main.rs" caption="Using `move` to force the closure for the thread to take ownership of `list`">

```rust
{{#rustdoc_include ../listings/ch13-functional-features/listing-13-06/src/main.rs}}
```

</Listing>

یه نخ جدید می‌سازیم و یه closure به‌عنوان آرگومان بهش می‌دیم تا اجراش کنه. بدنهٔ closure لیست رو چاپ می‌کنه. توی لیست 13-4، closure فقط با یه reference immutable، `list` رو گرفت، چون این کمترین دسترسی به `list` بود که برای چاپ کردنش لازم داشت. توی این مثال، با اینکه بدنهٔ closure هنوز فقط به یه reference immutable نیاز داره، باید با گذاشتن کلیدواژهٔ `move` اول تعریف closure مشخص کنیم که `list` باید به داخل closure move بشه. اگه نخ اصلی قبل از فراخوانی `join` روی نخ جدید کارهای بیشتری انجام می‌داد، ممکن بود نخ جدید زودتر از بقیهٔ نخ اصلی تموم بشه یا نخ اصلی زودتر تموم بشه. اگه نخ اصلی مالکیت `list` رو نگه می‌داشت ولی قبل از نخ جدید تموم می‌شد و `list` رو drop می‌کرد، reference immutable توی نخ نامعتبر می‌شد. برای همین، کامپایلر لازم داره که `list` به closureای که به نخ جدید داده شده move بشه تا reference معتبر باشه. کلیدواژهٔ `move` رو حذف کنید یا بعد از تعریف closure از `list` توی نخ اصلی استفاده کنید تا ببینید چه خطاهای کامپایلری می‌گیرید!

<!-- Old headings. Do not remove or links may break. -->

<a id="storing-closures-using-generic-parameters-and-the-fn-traits"></a>
<a id="limitations-of-the-cacher-implementation"></a>
<a id="moving-captured-values-out-of-the-closure-and-the-fn-traits"></a>
<a id="moving-captured-values-out-of-closures-and-the-fn-traits"></a>

<span id="moving-captured-values-out-of-closures"></span>
### بیرون بردن مقدارهای گرفته‌شده از Closureها

وقتی یه closure از محیطی که توش تعریف شده یه reference گرفت یا مالکیت یه مقدار رو گرفت (که تعیین می‌کنه چه چیزی، اگه چیزی باشه، _به داخل_ closure move می‌شه)، کد بدنهٔ closure مشخص می‌کنه که وقتی closure بعداً ارزیابی می‌شه چه اتفاقی برای referenceها یا مقدارها می‌افته (که تعیین می‌کنه چه چیزی، اگه چیزی باشه، _به بیرون از_ closure move می‌شه).

بدنهٔ closure می‌تونه هر کدوم از این کارها رو بکنه: یه مقدار گرفته‌شده رو به بیرون از closure move کنه، مقدار گرفته‌شده رو تغییر بده، مقدار رو نه move کنه و نه تغییر بده، یا از اول هیچی از محیط نگیره.

اینکه یه closure چطور مقدارها رو از محیط می‌گیره و باهاشون چی کار می‌کنه، روی این اثر می‌ذاره که closure کدوم traitها رو پیاده‌سازی کنه؛ و تابع‌ها و structها با همین traitها می‌تونن مشخص کنن از چه جور closureهایی می‌تونن استفاده کنن. closureها بسته به اینکه بدنه‌شون با مقدارها چی کار می‌کنه، خودکار یکی، دو تا یا هر سه تا از این traitهای `Fn` رو به شکل افزایشی پیاده‌سازی می‌کنن:

* `FnOnce` برای closureهاییه که می‌شه یه بار فراخوانیشون کرد. همهٔ closureها حداقل این trait رو پیاده‌سازی می‌کنن، چون همهٔ closureها رو می‌شه فراخوانی کرد. closureای که مقدارهای گرفته‌شده رو به بیرون از بدنه‌ش move می‌کنه فقط `FnOnce` رو پیاده‌سازی می‌کنه و هیچ‌کدوم از بقیهٔ traitهای `Fn` رو نه، چون فقط یه بار می‌شه فراخوانیش کرد.
* `FnMut` برای closureهاییه که مقدارهای گرفته‌شده رو به بیرون از بدنه‌شون move نمی‌کنن ولی ممکنه مقدارهای گرفته‌شده رو تغییر بدن. این closureها رو می‌شه بیشتر از یه بار فراخوانی کرد.
* `Fn` برای closureهاییه که مقدارهای گرفته‌شده رو نه به بیرون از بدنه‌شون move می‌کنن و نه تغییر می‌دن، و همین‌طور closureهایی که هیچی از محیطشون نمی‌گیرن. این closureها رو می‌شه بیشتر از یه بار و بدون تغییر محیطشون فراخوانی کرد که توی مواردی مثل چند بار فراخوانی همزمان یه closure مهمه.

بیاید تعریف متد `unwrap_or_else` روی `Option<T>` رو که توی لیست 13-1 استفاده کردیم ببینیم:

```rust,ignore
impl<T> Option<T> {
    pub fn unwrap_or_else<F>(self, f: F) -> T
    where
        F: FnOnce() -> T
    {
        match self {
            Some(x) => x,
            None => f(),
        }
    }
}
```

یادتون بیاد که `T` نوع generic هست که نوع مقدار داخل variant `Some` از یه `Option` رو نشون می‌ده. همون نوع `T` نوع برگشتی تابع `unwrap_or_else` هم هست: مثلاً کدی که `unwrap_or_else` رو روی یه `Option<String>` فراخوانی کنه، یه `String` می‌گیره.

بعد دقت کنید که تابع `unwrap_or_else` یه پارامتر نوع generic اضافه به اسم `F` داره. نوع `F` نوع پارامتری به اسم `f` هست که همون closureایه که موقع فراخوانی `unwrap_or_else` می‌دیم.

trait boundای که روی نوع generic `F` مشخص شده `FnOnce() -> T` هست، یعنی `F` باید بشه یه بار فراخوانیش کرد، هیچ آرگومانی نگیره و یه `T` برگردونه. استفاده از `FnOnce` توی trait bound این محدودیت رو بیان می‌کنه که `unwrap_or_else`، `f` رو بیشتر از یه بار فراخوانی نمی‌کنه. توی بدنهٔ `unwrap_or_else` می‌بینیم که اگه `Option`، `Some` باشه، `f` فراخوانی نمی‌شه. اگه `Option`، `None` باشه، `f` یه بار فراخوانی می‌شه. چون همهٔ closureها `FnOnce` رو پیاده‌سازی می‌کنن، `unwrap_or_else` هر سه جور closure رو قبول می‌کنه و تا جایی که می‌شه انعطاف‌پذیره.

> نکته: اگه کاری که می‌خوایم بکنیم نیازی به گرفتن یه مقدار از محیط نداره، می‌تونیم جایی که چیزی لازم داریم که یکی از traitهای `Fn` رو پیاده‌سازی کنه، به‌جای closure از اسم یه تابع استفاده کنیم. مثلاً روی یه مقدار `Option<Vec<T>>` می‌تونیم `unwrap_or_else(Vec::new)` رو فراخوانی کنیم تا اگه مقدار `None` بود یه vector جدید و خالی بگیریم. کامپایلر خودکار هر کدوم از traitهای `Fn` رو که برای تعریف یه تابع مناسب باشه پیاده‌سازی می‌کنه.

حالا بیاید متد `sort_by_key` از کتابخونهٔ استاندارد رو که روی sliceها تعریف شده نگاه کنیم تا ببینیم چه فرقی با `unwrap_or_else` داره و چرا `sort_by_key` برای trait bound به‌جای `FnOnce` از `FnMut` استفاده می‌کنه. closure یه آرگومان به شکل یه reference به آیتم فعلی‌ای که توی slice داره بررسی می‌شه می‌گیره و یه مقدار از نوع `K` برمی‌گردونه که می‌شه مرتبش کرد. این تابع وقتی به درد می‌خوره که بخواید یه slice رو بر اساس یه ویژگی مشخص از هر آیتم مرتب کنید. توی لیست 13-7 یه لیست از نمونه‌های `Rectangle` داریم و با `sort_by_key` اون‌ها رو بر اساس ویژگی `width`شون از کم به زیاد مرتب می‌کنیم.

<Listing number="13-7" file-name="src/main.rs" caption="Using `sort_by_key` to order rectangles by width">

```rust
{{#rustdoc_include ../listings/ch13-functional-features/listing-13-07/src/main.rs}}
```

</Listing>

این کد این رو چاپ می‌کنه:

```console
{{#include ../listings/ch13-functional-features/listing-13-07/output.txt}}
```

دلیل اینکه `sort_by_key` طوری تعریف شده که یه closure `FnMut` بگیره اینه که closure رو چند بار فراخوانی می‌کنه: یه بار برای هر آیتم توی slice. closure `|r| r.width` چیزی رو از محیطش نمی‌گیره، تغییر نمی‌ده و به بیرون move نمی‌کنه، پس شرایط trait bound رو داره.

در مقابل، لیست 13-8 یه مثال از closureای رو نشون می‌ده که فقط trait `FnOnce` رو پیاده‌سازی می‌کنه، چون یه مقدار رو از محیط به بیرون move می‌کنه. کامپایلر نمی‌ذاره از این closure با `sort_by_key` استفاده کنیم.

<Listing number="13-8" file-name="src/main.rs" caption="Attempting to use an `FnOnce` closure with `sort_by_key`">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch13-functional-features/listing-13-08/src/main.rs}}
```

</Listing>

این یه راه ساختگی و پیچ‌درپیچه (که کار هم نمی‌کنه) برای شمردن اینکه `sort_by_key` موقع مرتب کردن `list` چند بار closure رو فراخوانی می‌کنه. این کد سعی می‌کنه این شمارش رو با push کردن `value`، که یه `String` از محیط closure هست، توی vector `sort_operations` انجام بده. closure مقدار `value` رو می‌گیره و بعد با انتقال مالکیت `value` به vector `sort_operations`، اون رو به بیرون از closure move می‌کنه. این closure رو می‌شه یه بار فراخوانی کرد؛ اگه بخوایم بار دوم فراخوانیش کنیم کار نمی‌کنه، چون `value` دیگه توی محیط نیست که دوباره توی `sort_operations` push بشه! پس این closure فقط `FnOnce` رو پیاده‌سازی می‌کنه. وقتی بخوایم این کد رو کامپایل کنیم، این خطا رو می‌گیریم که `value` نمی‌تونه به بیرون از closure move بشه، چون closure باید `FnMut` رو پیاده‌سازی کنه:

```console
{{#include ../listings/ch13-functional-features/listing-13-08/output.txt}}
```

خطا به خطی توی بدنهٔ closure اشاره می‌کنه که `value` رو از محیط به بیرون move می‌کنه. برای درست کردنش، باید بدنهٔ closure رو طوری تغییر بدیم که مقدارها رو از محیط به بیرون move نکنه. نگه داشتن یه شمارنده توی محیط و زیاد کردن مقدارش توی بدنهٔ closure، راه سرراست‌تری برای شمردن تعداد فراخوانی‌های closure هست. closure لیست 13-9 با `sort_by_key` کار می‌کنه، چون فقط یه reference mutable به شمارندهٔ `num_sort_operations` می‌گیره و برای همین می‌شه بیشتر از یه بار فراخوانیش کرد.

<Listing number="13-9" file-name="src/main.rs" caption="Using an `FnMut` closure with `sort_by_key` is allowed.">

```rust
{{#rustdoc_include ../listings/ch13-functional-features/listing-13-09/src/main.rs}}
```

</Listing>

traitهای `Fn` موقع تعریف یا استفاده از تابع‌ها یا نوع‌هایی که از closureها استفاده می‌کنن مهمن. توی بخش بعدی دربارهٔ iteratorها حرف می‌زنیم. خیلی از متدهای iterator آرگومان closure می‌گیرن، پس وقتی جلو می‌ریم این جزئیات closureها رو یادتون باشه!

[unwrap-or-else]: https://doc.rust-lang.org/std/option/enum.Option.html#method.unwrap_or_else
