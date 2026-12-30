<!-- Old headings. Do not remove or links may break. -->

<a id="traits-defining-shared-behavior"></a>

<span id="defining-shared-behavior-with-traits"></span>
## تعریف رفتار مشترک با Traitها

یه _trait_ (صفت) قابلیتی رو تعریف می‌کنه که یه نوع مشخص داره و می‌تونه با نوع‌های دیگه مشترک باشه. می‌تونیم از traitها برای تعریف رفتار مشترک به شکل انتزاعی استفاده کنیم. با _trait boundها_ هم می‌تونیم مشخص کنیم که یه نوع generic می‌تونه هر نوعی باشه که رفتار خاصی داره.

> نکته: traitها شبیه قابلیتی هستن که توی زبان‌های دیگه معمولاً بهش _interface_ می‌گن، البته با چندتا فرق.

<span id="defining-a-trait"></span>
### تعریف یه Trait

رفتار یه نوع از متدهایی تشکیل می‌شه که می‌تونیم روی اون نوع فراخوانی کنیم. نوع‌های مختلف وقتی رفتار مشترک دارن که بتونیم همون متدها رو روی همه‌شون فراخوانی کنیم. تعریف trait راهیه برای اینکه امضای متدها رو کنار هم بذاریم و مجموعه‌ای از رفتارهای لازم برای رسیدن به یه هدف رو تعریف کنیم.

مثلاً فرض کنید چندتا struct داریم که نوع و مقدار متفاوتی از متن رو نگه می‌دارن: یه struct `NewsArticle` که یه خبر ثبت‌شده توی یه مکان مشخص رو نگه می‌داره، و یه `SocialPost` که می‌تونه حداکثر ۲۸۰ کاراکتر داشته باشه، به‌علاوهٔ metadataای که نشون می‌ده یه پست جدید بوده، بازنشر بوده یا جواب یه پست دیگه.

می‌خوایم یه library crate گردآورندهٔ رسانه به اسم `aggregator` بسازیم که بتونه خلاصهٔ داده‌هایی رو که ممکنه توی یه نمونهٔ `NewsArticle` یا `SocialPost` ذخیره شده باشن نشون بده. برای این کار به خلاصهٔ هر نوع نیاز داریم و این خلاصه رو با فراخوانی متد `summarize` روی یه نمونه می‌گیریم. لیست 10-12 تعریف یه trait عمومی `Summary` رو نشون می‌ده که این رفتار رو بیان می‌کنه.

<Listing number="10-12" file-name="src/lib.rs" caption="یه trait `Summary` که از رفتار متد `summarize` تشکیل شده">

```rust,noplayground
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/listing-10-12/src/lib.rs}}
```

</Listing>

اینجا با کلیدواژهٔ `trait` و بعدش اسم trait، که اینجا `Summary` هست، یه trait اعلان می‌کنیم. trait رو به شکل `pub` هم اعلان می‌کنیم تا crateهایی که به این crate وابسته‌ان هم بتونن ازش استفاده کنن، همون‌طور که توی چندتا مثال می‌بینیم. داخل آکولاد، امضای متدهایی رو اعلان می‌کنیم که رفتار نوع‌های پیاده‌سازی‌کنندهٔ این trait رو توصیف می‌کنن؛ اینجا می‌شه `fn summarize(&self) -> String`.

بعد از امضای متد، به‌جای نوشتن پیاده‌سازی داخل آکولاد، نقطه‌ویرگول می‌ذاریم. هر نوعی که این trait رو پیاده‌سازی می‌کنه باید رفتار مخصوص خودش رو برای بدنهٔ متد بنویسه. کامپایلر مجبور می‌کنه هر نوعی که trait `Summary` رو داره، متد `summarize` رو دقیقاً با همین امضا تعریف کرده باشه.

یه trait می‌تونه توی بدنه‌ش چندتا متد داشته باشه: امضای متدها هر کدوم توی یه خط میان و آخر هر خط نقطه‌ویرگوله.

<span id="implementing-a-trait-on-a-type"></span>
### پیاده‌سازی یه Trait روی یه نوع

حالا که امضای متدهای trait `Summary` رو همون‌طور که می‌خواستیم تعریف کردیم، می‌تونیم اون رو روی نوع‌های گردآورندهٔ رسانه‌مون پیاده‌سازی کنیم. لیست 10-13 یه پیاده‌سازی از trait `Summary` روی struct `NewsArticle` رو نشون می‌ده که از تیتر، نویسنده و مکان برای ساختن مقدار برگشتی `summarize` استفاده می‌کنه. برای struct `SocialPost`، متد `summarize` رو نام کاربری و بعدش کل متن پست تعریف می‌کنیم، با این فرض که محتوای پست از قبل به ۲۸۰ کاراکتر محدود شده.

<Listing number="10-13" file-name="src/lib.rs" caption="پیاده‌سازی trait `Summary` روی نوع‌های `NewsArticle` و `SocialPost`">

```rust,noplayground
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/listing-10-13/src/lib.rs:here}}
```

</Listing>

پیاده‌سازی یه trait روی یه نوع شبیه پیاده‌سازی متدهای معمولیه. فرقش اینه که بعد از `impl` اسم traitای رو که می‌خوایم پیاده‌سازی کنیم می‌ذاریم، بعد کلیدواژهٔ `for` و بعد اسم نوعی که می‌خوایم trait رو براش پیاده‌سازی کنیم. داخل بلوک `impl`، امضای متدهایی رو که تعریف trait مشخص کرده می‌نویسیم. به‌جای گذاشتن نقطه‌ویرگول بعد از هر امضا، آکولاد می‌ذاریم و بدنهٔ متد رو با رفتار مشخصی پر می‌کنیم که می‌خوایم متدهای trait برای اون نوع خاص داشته باشن.

حالا که کتابخونه trait `Summary` رو روی `NewsArticle` و `SocialPost` پیاده‌سازی کرده، کاربرهای crate می‌تونن متدهای trait رو روی نمونه‌های `NewsArticle` و `SocialPost` درست مثل متدهای معمولی فراخوانی کنن. تنها فرقش اینه که کاربر باید علاوه بر نوع‌ها، خود trait رو هم به scope بیاره. این یه مثاله از اینکه یه binary crate چطور می‌تونه از library crate `aggregator` ما استفاده کنه:

```rust,ignore
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/no-listing-01-calling-trait-method/src/main.rs}}
```

این کد `1 new post: horse_ebooks: of course, as you probably already know, people` رو چاپ می‌کنه.

crateهای دیگه‌ای که به crate `aggregator` وابسته‌ان هم می‌تونن trait `Summary` رو به scope بیارن تا `Summary` رو روی نوع‌های خودشون پیاده‌سازی کنن. یه محدودیت که باید بهش دقت کنید اینه که فقط وقتی می‌تونیم یه trait رو روی یه نوع پیاده‌سازی کنیم که trait یا نوع، یا هر دو، مال crate خودمون (محلی) باشن. مثلاً می‌تونیم به‌عنوان بخشی از قابلیت‌های crate `aggregator`، traitهای کتابخونهٔ استاندارد مثل `Display` رو روی یه نوع سفارشی مثل `SocialPost` پیاده‌سازی کنیم، چون نوع `SocialPost` مال crate `aggregator` خودمونه. می‌تونیم توی crate `aggregator`، trait `Summary` رو روی `Vec<T>` هم پیاده‌سازی کنیم، چون trait `Summary` مال crate `aggregator` خودمونه.

ولی نمی‌تونیم traitهای خارجی رو روی نوع‌های خارجی پیاده‌سازی کنیم. مثلاً نمی‌تونیم توی crate `aggregator`، trait `Display` رو روی `Vec<T>` پیاده‌سازی کنیم، چون هم `Display` و هم `Vec<T>` توی کتابخونهٔ استاندارد تعریف شدن و مال crate `aggregator` ما نیستن. این محدودیت بخشی از ویژگی‌ایه به اسم _coherence_ و مشخص‌تر، _orphan rule_ (قاعدهٔ یتیم)، که اسمش از اینجا میاد که نوع والد حضور نداره. این قاعده مطمئن می‌کنه که کد بقیه نمی‌تونه کد شما رو خراب کنه و برعکس. بدون این قاعده، دو تا crate می‌تونستن یه trait رو برای یه نوع پیاده‌سازی کنن و راست نمی‌دونست از کدوم پیاده‌سازی استفاده کنه.

<!-- Old headings. Do not remove or links may break. -->

<a id="default-implementations"></a>

<span id="using-default-implementations"></span>
### استفاده از پیاده‌سازی‌های پیش‌فرض

بعضی وقت‌ها خوبه که به‌جای اینکه برای هر نوع پیاده‌سازی همهٔ متدها رو اجباری کنیم، بعضی یا همهٔ متدهای یه trait رفتار پیش‌فرض داشته باشن. اون‌وقت وقتی trait رو روی یه نوع مشخص پیاده‌سازی می‌کنیم، می‌تونیم رفتار پیش‌فرض هر متد رو نگه داریم یا عوضش (override) کنیم.

توی لیست 10-14، به‌جای اینکه مثل لیست 10-12 فقط امضای متد رو تعریف کنیم، یه string پیش‌فرض برای متد `summarize` از trait `Summary` مشخص می‌کنیم.

<Listing number="10-14" file-name="src/lib.rs" caption="تعریف یه trait `Summary` با پیاده‌سازی پیش‌فرض متد `summarize`">

```rust,noplayground
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/listing-10-14/src/lib.rs:here}}
```

</Listing>

برای اینکه از پیاده‌سازی پیش‌فرض برای خلاصه کردن نمونه‌های `NewsArticle` استفاده کنیم، با `impl Summary for NewsArticle {}` یه بلوک `impl` خالی می‌نویسیم.

با اینکه دیگه متد `summarize` رو مستقیم روی `NewsArticle` تعریف نمی‌کنیم، یه پیاده‌سازی پیش‌فرض گذاشتیم و مشخص کردیم که `NewsArticle` trait `Summary` رو پیاده‌سازی می‌کنه. در نتیجه باز هم می‌تونیم متد `summarize` رو روی یه نمونه از `NewsArticle` فراخوانی کنیم، این‌طوری:

```rust,ignore
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/no-listing-02-calling-default-impl/src/main.rs:here}}
```

این کد `New article available! (Read more...)` رو چاپ می‌کنه.

برای ساختن یه پیاده‌سازی پیش‌فرض لازم نیست چیزی رو توی پیاده‌سازی `Summary` روی `SocialPost` توی لیست 10-13 عوض کنیم. دلیلش اینه که سینتکس عوض کردن یه پیاده‌سازی پیش‌فرض با سینتکس پیاده‌سازی متدی از trait که پیاده‌سازی پیش‌فرض نداره یکیه.

پیاده‌سازی‌های پیش‌فرض می‌تونن متدهای دیگهٔ همون trait رو فراخوانی کنن، حتی اگه اون متدها پیاده‌سازی پیش‌فرض نداشته باشن. این‌طوری یه trait می‌تونه کلی قابلیت مفید فراهم کنه و از پیاده‌سازی‌کننده‌ها فقط بخواد بخش کوچیکی ازش رو مشخص کنن. مثلاً می‌تونیم trait `Summary` رو طوری تعریف کنیم که یه متد `summarize_author` داشته باشه که پیاده‌سازیش اجباریه، و بعد یه متد `summarize` با یه پیاده‌سازی پیش‌فرض تعریف کنیم که متد `summarize_author` رو فراخوانی می‌کنه:

```rust,noplayground
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/no-listing-03-default-impl-calls-other-methods/src/lib.rs:here}}
```

برای استفاده از این نسخهٔ `Summary`، وقتی trait رو روی یه نوع پیاده‌سازی می‌کنیم فقط لازمه `summarize_author` رو تعریف کنیم:

```rust,ignore
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/no-listing-03-default-impl-calls-other-methods/src/lib.rs:impl}}
```

بعد از تعریف `summarize_author`، می‌تونیم `summarize` رو روی نمونه‌های struct `SocialPost` فراخوانی کنیم و پیاده‌سازی پیش‌فرض `summarize` همون تعریفی از `summarize_author` رو که نوشتیم فراخوانی می‌کنه. چون `summarize_author` رو پیاده‌سازی کردیم، trait `Summary` رفتار متد `summarize` رو بهمون داده، بدون اینکه لازم باشه کد بیشتری بنویسیم. این شکلی می‌شه:

```rust,ignore
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/no-listing-03-default-impl-calls-other-methods/src/main.rs:here}}
```

این کد `1 new post: (Read more from @horse_ebooks...)` رو چاپ می‌کنه.

دقت کنید که نمی‌شه از داخل یه پیاده‌سازی که متدی رو override کرده، پیاده‌سازی پیش‌فرض همون متد رو فراخوانی کرد.

<!-- Old headings. Do not remove or links may break. -->

<a id="traits-as-parameters"></a>

<span id="using-traits-as-parameters"></span>
### استفاده از Traitها به‌عنوان پارامتر

حالا که می‌دونید چطور trait تعریف و پیاده‌سازی کنید، می‌تونیم ببینیم چطور با traitها تابع‌هایی تعریف کنیم که نوع‌های مختلفی رو قبول می‌کنن. از trait `Summary` که توی لیست 10-13 روی نوع‌های `NewsArticle` و `SocialPost` پیاده‌سازی کردیم استفاده می‌کنیم تا یه تابع `notify` تعریف کنیم که متد `summarize` رو روی پارامتر `item`ش فراخوانی می‌کنه؛ نوع این پارامتر نوعیه که trait `Summary` رو پیاده‌سازی کرده. برای این کار از سینتکس `impl Trait` استفاده می‌کنیم، این‌طوری:

```rust,ignore
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/no-listing-04-traits-as-parameters/src/lib.rs:here}}
```

برای پارامتر `item` به‌جای یه نوع مشخص، کلیدواژهٔ `impl` و اسم trait رو می‌نویسیم. این پارامتر هر نوعی رو که trait مشخص‌شده رو پیاده‌سازی کرده باشه قبول می‌کنه. توی بدنهٔ `notify` می‌تونیم هر متدی از trait `Summary` رو، مثل `summarize`، روی `item` فراخوانی کنیم. می‌تونیم `notify` رو فراخوانی کنیم و هر نمونه‌ای از `NewsArticle` یا `SocialPost` رو بهش بدیم. کدی که تابع رو با هر نوع دیگه‌ای مثل `String` یا `i32` فراخوانی کنه کامپایل نمی‌شه، چون اون نوع‌ها `Summary` رو پیاده‌سازی نمی‌کنن.

<!-- Old headings. Do not remove or links may break. -->

<a id="fixing-the-largest-function-with-trait-bounds"></a>

<span id="trait-bound-syntax"></span>
#### سینتکس Trait Bound

سینتکس `impl Trait` برای موارد ساده کار می‌کنه، ولی در واقع سینتکس شیرین (syntax sugar) برای یه شکل طولانی‌تره که بهش _trait bound_ می‌گن؛ این شکلیه:

```rust,ignore
pub fn notify<T: Summary>(item: &T) {
    println!("Breaking news! {}", item.summarize());
}
```

این شکل طولانی‌تر معادل مثال بخش قبله ولی پرحرف‌تره. trait boundها رو کنار اعلان پارامتر نوع generic، بعد از دونقطه و داخل `<>` می‌ذاریم.

سینتکس `impl Trait` راحته و توی موارد ساده کد رو خلاصه‌تر می‌کنه، ولی سینتکس کامل‌تر trait bound می‌تونه پیچیدگی بیشتری رو توی موارد دیگه بیان کنه. مثلاً می‌تونیم دو تا پارامتر داشته باشیم که `Summary` رو پیاده‌سازی می‌کنن. این کار با سینتکس `impl Trait` این شکلیه:

```rust,ignore
pub fn notify(item1: &impl Summary, item2: &impl Summary) {
```

اگه بخوایم این تابع اجازه بده `item1` و `item2` نوع‌های متفاوتی داشته باشن (تا وقتی که هر دو نوع `Summary` رو پیاده‌سازی کنن)، `impl Trait` مناسبه. ولی اگه بخوایم هر دو پارامتر رو مجبور کنیم یه نوع داشته باشن، باید از trait bound استفاده کنیم، این‌طوری:

```rust,ignore
pub fn notify<T: Summary>(item1: &T, item2: &T) {
```

نوع generic `T` که به‌عنوان نوع پارامترهای `item1` و `item2` مشخص شده، تابع رو طوری محدود می‌کنه که نوع مشخص مقداری که به‌عنوان آرگومان برای `item1` و `item2` داده می‌شه باید یکی باشه.

<!-- Old headings. Do not remove or links may break. -->

<a id="specifying-multiple-trait-bounds-with-the--syntax"></a>

<span id="multiple-trait-bounds-with-the--syntax"></span>
#### چندتا Trait Bound با سینتکس `+`

می‌تونیم بیشتر از یه trait bound هم مشخص کنیم. فرض کنید می‌خوایم `notify` علاوه بر `summarize`، از قالب‌بندی نمایشی هم روی `item` استفاده کنه: توی تعریف `notify` مشخص می‌کنیم که `item` باید هم `Display` و هم `Summary` رو پیاده‌سازی کنه. این کار رو با سینتکس `+` انجام می‌دیم:

```rust,ignore
pub fn notify(item: &(impl Summary + Display)) {
```

سینتکس `+` با trait boundهای روی نوع‌های generic هم معتبره:

```rust,ignore
pub fn notify<T: Summary + Display>(item: &T) {
```

با این دو تا trait bound، بدنهٔ `notify` می‌تونه `summarize` رو فراخوانی کنه و از `{}` برای قالب‌بندی `item` استفاده کنه.

<span id="clearer-trait-bounds-with-where-clauses"></span>
#### Trait Boundهای واضح‌تر با `where`

استفاده از تعداد زیادی trait bound ایرادهای خودش رو داره. هر generic، trait boundهای خودش رو داره، پس تابع‌هایی که چندتا پارامتر نوع generic دارن می‌تونن کلی اطلاعات trait bound بین اسم تابع و لیست پارامترهاش داشته باشن و خوندن امضای تابع سخت بشه. برای همین، راست یه سینتکس جایگزین داره که trait boundها رو توی یه بخش `where` بعد از امضای تابع می‌نویسه. پس به‌جای نوشتن این:

```rust,ignore
fn some_function<T: Display + Clone, U: Clone + Debug>(t: &T, u: &U) -> i32 {
```

می‌تونیم از یه بخش `where` استفاده کنیم، این‌طوری:

```rust,ignore
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/no-listing-07-where-clause/src/lib.rs:here}}
```

امضای این تابع خلوت‌تره: اسم تابع، لیست پارامترها و نوع برگشتی کنار هم هستن، شبیه تابعی که کلی trait bound نداره.

<span id="returning-types-that-implement-traits"></span>
### برگردوندن نوع‌هایی که Traitها رو پیاده‌سازی می‌کنن

می‌تونیم از سینتکس `impl Trait` توی جای نوع برگشتی هم استفاده کنیم تا مقداری از نوعی برگردونیم که یه trait رو پیاده‌سازی می‌کنه، این‌طوری:

```rust,ignore
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/no-listing-05-returning-impl-trait/src/lib.rs:here}}
```

با استفاده از `impl Summary` برای نوع برگشتی، مشخص می‌کنیم که تابع `returns_summarizable` نوعی رو برمی‌گردونه که trait `Summary` رو پیاده‌سازی می‌کنه، بدون اینکه اسم نوع مشخصش رو ببریم. اینجا `returns_summarizable` یه `SocialPost` برمی‌گردونه، ولی کدی که این تابع رو فراخوانی می‌کنه لازم نیست این رو بدونه.

اینکه بشه نوع برگشتی رو فقط با traitای که پیاده‌سازی می‌کنه مشخص کرد، مخصوصاً توی بحث closureها و iteratorها به درد می‌خوره که توی فصل ۱۳ می‌گیم. closureها و iteratorها نوع‌هایی می‌سازن که فقط کامپایلر می‌شناسدشون یا نوشتنشون خیلی طولانیه. سینتکس `impl Trait` بهتون اجازه می‌ده خلاصه بگید که یه تابع نوعی رو برمی‌گردونه که trait `Iterator` رو پیاده‌سازی می‌کنه، بدون اینکه لازم باشه یه نوع خیلی طولانی بنویسید.

ولی فقط وقتی می‌تونید از `impl Trait` استفاده کنید که یه نوع واحد برمی‌گردونید. مثلاً این کد که یا `NewsArticle` یا `SocialPost` برمی‌گردونه و نوع برگشتیش `impl Summary` هست، کار نمی‌کنه:

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/no-listing-06-impl-trait-returns-one-type/src/lib.rs:here}}
```

به خاطر محدودیت‌های پیاده‌سازی سینتکس `impl Trait` توی کامپایلر، نمی‌شه یا `NewsArticle` یا `SocialPost` برگردوند. توی [«استفاده از Trait Objectها برای انتزاع رفتار مشترک»][trait-objects]<!-- ignore --> فصل ۱۸ می‌گیم چطور تابعی با این رفتار بنویسید.

<span id="using-trait-bounds-to-conditionally-implement-methods"></span>
### استفاده از Trait Boundها برای پیاده‌سازی شرطی متدها

با گذاشتن یه trait bound روی یه بلوک `impl` که از پارامترهای نوع generic استفاده می‌کنه، می‌تونیم متدها رو به شکل شرطی فقط برای نوع‌هایی پیاده‌سازی کنیم که traitهای مشخص‌شده رو پیاده‌سازی می‌کنن. مثلاً نوع `Pair<T>` توی لیست 10-15 همیشه تابع `new` رو پیاده‌سازی می‌کنه تا یه نمونهٔ جدید از `Pair<T>` برگردونه (از بخش [«سینتکس متد»][methods]<!-- ignore --> فصل ۵ یادتون بیاد که `Self` یه اسم مستعار برای نوع بلوک `impl` هست که اینجا `Pair<T>` هست). ولی توی بلوک `impl` بعدی، `Pair<T>` فقط وقتی متد `cmp_display` رو پیاده‌سازی می‌کنه که نوع داخلیش `T`، هم trait `PartialOrd` رو که مقایسه رو ممکن می‌کنه _و_ هم trait `Display` رو که چاپ رو ممکن می‌کنه پیاده‌سازی کرده باشه.

<Listing number="10-15" file-name="src/lib.rs" caption="پیاده‌سازی شرطی متدها روی یه نوع generic بسته به trait boundها">

```rust,noplayground
{{#rustdoc_include ../listings/ch10-generic-types-traits-and-lifetimes/listing-10-15/src/lib.rs}}
```

</Listing>

می‌تونیم یه trait رو هم به شکل شرطی برای هر نوعی که یه trait دیگه رو پیاده‌سازی می‌کنه پیاده‌سازی کنیم. به پیاده‌سازی یه trait روی هر نوعی که trait boundها رو داشته باشه می‌گن _blanket implementation_ (پیاده‌سازی فراگیر) و توی کتابخونهٔ استاندارد راست خیلی استفاده می‌شه. مثلاً کتابخونهٔ استاندارد trait `ToString` رو روی هر نوعی که trait `Display` رو پیاده‌سازی کرده پیاده‌سازی می‌کنه. بلوک `impl` توی کتابخونهٔ استاندارد شبیه این کده:

```rust,ignore
impl<T: Display> ToString for T {
    // --snip--
}
```

چون کتابخونهٔ استاندارد این پیاده‌سازی فراگیر رو داره، می‌تونیم متد `to_string` رو که trait `ToString` تعریف کرده روی هر نوعی که trait `Display` رو پیاده‌سازی می‌کنه فراخوانی کنیم. مثلاً می‌تونیم عددهای صحیح رو این‌طوری به مقدارهای `String` متناظرشون تبدیل کنیم، چون عددهای صحیح `Display` رو پیاده‌سازی می‌کنن:

```rust
let s = 3.to_string();
```

پیاده‌سازی‌های فراگیر توی مستندات trait، توی بخش “Implementors” میان.

traitها و trait boundها بهمون اجازه می‌دن کدی بنویسیم که با پارامترهای نوع generic تکرار رو کم کنه، ولی به کامپایلر هم بگه که می‌خوایم اون نوع generic رفتار خاصی داشته باشه. اون‌وقت کامپایلر می‌تونه با اطلاعات trait bound بررسی کنه که همهٔ نوع‌های مشخصی که با کدمون استفاده شدن رفتار درست رو داشته باشن. توی زبان‌هایی که نوع‌ها رو پویا (dynamic) بررسی می‌کنن، اگه متدی رو روی نوعی فراخوانی کنیم که اون متد رو تعریف نکرده، موقع اجرا خطا می‌گیریم. ولی راست این خطاها رو میاره به زمان کامپایل، پس مجبوریم مشکل‌ها رو قبل از اینکه کدمون اصلاً بتونه اجرا بشه درست کنیم. علاوه بر این، لازم نیست کدی بنویسیم که موقع اجرا رفتار رو بررسی کنه، چون از قبل موقع کامپایل بررسیش کردیم. این کار کارایی رو بهتر می‌کنه، بدون اینکه مجبور باشیم از انعطاف genericها بگذریم.

[trait-objects]: ch18-02-trait-objects.html#using-trait-objects-to-abstract-over-shared-behavior
[methods]: ch05-03-method-syntax.html#method-syntax
