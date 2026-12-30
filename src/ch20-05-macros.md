<span id="macros"></span>
## ماکروها

توی کل این کتاب از ماکروهایی مثل `println!` استفاده کردیم، ولی هنوز کامل بررسی نکردیم که ماکرو چیه و چطور کار می‌کنه. اصطلاح _ماکرو_ به یه خانواده از ویژگی‌های راست اشاره داره—ماکروهای declarative با `macro_rules!` و سه نوع ماکروی procedural:

- ماکروهای سفارشی `#[derive]` که مشخص می‌کنن با attribute `derive` روی structها و enumها چه کدی اضافه بشه
- ماکروهای شبه attribute که attributeهای سفارشی‌ای تعریف می‌کنن که روی هر آیتمی قابل استفاده‌ان
- ماکروهای شبه تابع که شبیه فراخوانی تابع به نظر میان ولی روی tokenهایی کار می‌کنن که به‌عنوان آرگومانشون مشخص شده

دربارهٔ هر کدوم به نوبت حرف می‌زنیم، ولی اول بیاید ببینیم وقتی تابع داریم، اصلاً چرا به ماکرو نیاز داریم.

<span id="the-difference-between-macros-and-functions"></span>
### تفاوت ماکروها و تابع‌ها

ماکروها در اصل راهی برای نوشتن کدی هستن که کد دیگه‌ای می‌نویسه، که بهش _متاپروگرمینگ (metaprogramming)_ می‌گن. توی پیوست C دربارهٔ attribute `derive` حرف می‌زنیم که پیاده‌سازی traitهای مختلف رو براتون تولید می‌کنه. توی کل کتاب هم از ماکروهای `println!` و `vec!` استفاده کردیم. همهٔ این ماکروها _باز می‌شن (expand)_ تا کدی بیشتر از اونی که خودتون دستی نوشتید تولید کنن.

متاپروگرمینگ برای کم کردن مقدار کدی که باید بنویسید و نگهداری کنید به درد می‌خوره، که یکی از نقش‌های تابع‌ها هم هست. ولی ماکروها یه سری قدرت اضافه دارن که تابع‌ها ندارن.

امضای تابع باید تعداد و نوع پارامترهای تابع رو مشخص کنه. ولی ماکروها می‌تونن تعداد متغیری پارامتر بگیرن: می‌تونیم `println!("hello")` رو با یه آرگومان یا `println!("hello {}", name)` رو با دو تا آرگومان فراخوانی کنیم. علاوه بر این، ماکروها قبل از اینکه کامپایلر معنی کد رو تفسیر کنه باز می‌شن، پس یه ماکرو مثلاً می‌تونه یه trait رو روی یه نوع مشخص پیاده‌سازی کنه. تابع نمی‌تونه، چون موقع اجرا فراخوانی می‌شه و trait باید موقع کامپایل پیاده‌سازی بشه.

عیب پیاده‌سازی یه ماکرو به‌جای تابع اینه که تعریف ماکروها از تعریف تابع‌ها پیچیده‌تره، چون دارید کد راستی می‌نویسید که کد راست می‌نویسه. به‌خاطر همین غیرمستقیم بودن، خوندن و فهمیدن و نگهداری تعریف ماکروها معمولاً سخت‌تر از تعریف تابع‌هاست.

یه تفاوت مهم دیگهٔ ماکروها و تابع‌ها اینه که باید ماکروها رو _قبل از_ فراخوانیشون توی یه فایل تعریف کنید یا به scope بیارید، برخلاف تابع‌ها که می‌تونید هر جا تعریفشون کنید و هر جا فراخوانیشون کنید.

<!-- Old headings. Do not remove or links may break. -->

<a id="declarative-macros-with-macro_rules-for-general-metaprogramming"></a>

<span id="declarative-macros-for-general-metaprogramming"></span>
### ماکروهای Declarative برای متاپروگرمینگ عمومی

پرکاربردترین شکل ماکروها توی راست _ماکروی declarative_ هست. گاهی بهشون «macros by example»، «ماکروهای `macro_rules!`» یا فقط «ماکرو» هم می‌گن. ماکروهای declarative در اصل بهتون اجازه می‌دن چیزی شبیه عبارت `match` راست بنویسید. همون‌طور که توی فصل ۶ گفتیم، عبارت‌های `match` ساختارهای کنترلی‌ای هستن که یه عبارت می‌گیرن، مقدار نتیجهٔ عبارت رو با patternها مقایسه می‌کنن و بعد کد مربوط به patternای که match شده رو اجرا می‌کنن. ماکروها هم یه مقدار رو با patternهایی مقایسه می‌کنن که به کد خاصی مربوطن: توی این موقعیت، مقدار همون متن کد منبع راستیه که به ماکرو پاس داده شده؛ patternها با ساختار اون کد منبع مقایسه می‌شن؛ و کد مربوط به هر pattern، وقتی match بشه، جای کدی که به ماکرو پاس داده شده می‌شینه. همهٔ این‌ها موقع کامپایل اتفاق میفته.

برای تعریف یه ماکرو از `macro_rules!` استفاده می‌کنید. بیاید با نگاه کردن به تعریف ماکروی `vec!` ببینیم چطور از `macro_rules!` استفاده می‌شه. توی فصل ۸ دیدیم چطور می‌تونیم با ماکروی `vec!` یه vector جدید با مقدارهای مشخص بسازیم. مثلاً ماکروی زیر یه vector جدید می‌سازه که سه تا عدد صحیح توشه:

```rust
let v: Vec<u32> = vec![1, 2, 3];
```

می‌تونستیم با ماکروی `vec!` یه vector از دو تا عدد صحیح یا یه vector از پنج تا string slice هم بسازیم. نمی‌تونستیم همین کار رو با یه تابع بکنیم، چون تعداد یا نوع مقدارها رو از قبل نمی‌دونستیم.

لیست 20-35 یه تعریف کمی ساده‌شده از ماکروی `vec!` رو نشون می‌ده.

<Listing number="20-35" file-name="src/lib.rs" caption="A simplified version of the `vec!` macro definition">

```rust,noplayground
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-35/src/lib.rs}}
```

</Listing>

> نکته: تعریف واقعی ماکروی `vec!` توی کتابخونهٔ استاندارد کدی داره که مقدار درست حافظه رو از قبل تخصیص می‌ده. اون کد یه بهینه‌سازیه که اینجا نیاوردیمش تا مثال ساده‌تر بشه.

annotation `#[macro_export]` نشون می‌ده که هر وقت crateای که ماکرو توش تعریف شده به scope بیاد، این ماکرو باید در دسترس باشه. بدون این annotation نمی‌شه ماکرو رو به scope آورد.

بعد تعریف ماکرو رو با `macro_rules!` و اسم ماکرویی که داریم تعریف می‌کنیم، _بدون_ علامت تعجب، شروع می‌کنیم. بعد از اسم، که اینجا `vec` هست، آکولادهایی میاد که بدنهٔ تعریف ماکرو رو نشون می‌دن.

ساختار بدنهٔ `vec!` شبیه ساختار یه عبارت `match` هست. اینجا یه arm با pattern `( $( $x:expr ),* )` داریم و بعدش `=>` و بلوک کد مربوط به این pattern میاد. اگه pattern بخوره، بلوک کد مربوطه تولید می‌شه. چون این تنها pattern این ماکروئه، فقط یه راه معتبر برای match شدن هست؛ هر pattern دیگه‌ای به خطا می‌رسه. ماکروهای پیچیده‌تر بیشتر از یه arm دارن.

سینتکس pattern معتبر توی تعریف ماکروها با سینتکس patternای که توی فصل ۱۹ گفتیم فرق داره، چون patternهای ماکرو با ساختار کد راست مقایسه می‌شن نه با مقدارها. بیاید ببینیم هر تیکه از pattern لیست 20-35 چه معنی‌ای داره؛ برای دیدن سینتکس کامل pattern ماکروها، [Rust Reference][ref] رو ببینید.

اول با یه جفت پرانتز کل pattern رو در بر می‌گیریم. با علامت دلار (`$`) یه متغیر توی سیستم ماکرو تعریف می‌کنیم که کد راستی که با pattern می‌خونه رو توی خودش نگه می‌داره. علامت دلار روشن می‌کنه که این یه متغیر ماکروئه، نه یه متغیر معمولی راست. بعد یه جفت پرانتز میاد که مقدارهایی که با pattern داخل پرانتزها می‌خونن رو می‌گیره تا توی کد جایگزین استفاده بشن. داخل `$()` عبارت `$x:expr` هست که با هر عبارت راستی match می‌شه و اسم `$x` رو به اون عبارت می‌ده.

کامای بعد از `$()` نشون می‌ده که بین هر نمونه از کدی که با کد داخل `$()` می‌خونه، باید یه کاراکتر کاما بیاد. `*` مشخص می‌کنه که pattern با صفر یا چندتا از هر چیزی که قبل از `*` اومده match می‌شه.

وقتی این ماکرو رو با `vec![1, 2, 3];` فراخوانی می‌کنیم، pattern `$x` سه بار با سه تا عبارت `1`، `2` و `3` match می‌شه.

حالا بیاید به pattern توی بدنهٔ کد مربوط به این arm نگاه کنیم: `temp_vec.push()` داخل `$()*` برای هر بخشی که با `$()` توی pattern می‌خونه، صفر بار یا بیشتر تولید می‌شه، بسته به اینکه pattern چند بار match بشه. `$x` با هر عبارتی که match شده عوض می‌شه. وقتی این ماکرو رو با `vec![1, 2, 3];` فراخوانی می‌کنیم، کد تولیدشده‌ای که جای این فراخوانی ماکرو می‌شینه این شکلیه:

```rust,ignore
{
    let mut temp_vec = Vec::new();
    temp_vec.push(1);
    temp_vec.push(2);
    temp_vec.push(3);
    temp_vec
}
```

یه ماکرو تعریف کردیم که می‌تونه هر تعداد آرگومان از هر نوعی بگیره و کدی تولید کنه که یه vector با عناصر مشخص‌شده می‌سازه.

برای اینکه بیشتر دربارهٔ نوشتن ماکروها یاد بگیرید، مستندات آنلاین یا منابع دیگه‌ای مثل [«The Little Book of Rust Macros»][tlborm] رو ببینید که Daniel Keep شروعش کرده و Lukas Wirth ادامه‌ش داده.

<span id="procedural-macros-for-generating-code-from-attributes"></span>
### ماکروهای Procedural برای تولید کد از Attributeها

شکل دوم ماکروها ماکروی procedural هست که بیشتر شبیه تابع عمل می‌کنه (و یه نوع رویه یا procedureه). _ماکروهای procedural_ یه کد رو به‌عنوان ورودی می‌گیرن، روی اون کد کار می‌کنن و یه کد رو به‌عنوان خروجی تولید می‌کنن، نه اینکه مثل ماکروهای declarative با patternها مقایسه کنن و کد رو با یه کد دیگه عوض کنن. سه نوع ماکروی procedural داریم: `derive` سفارشی، شبه attribute و شبه تابع، که همه‌شون شبیه هم کار می‌کنن.

موقع ساختن ماکروهای procedural، تعریف‌ها باید توی crate خودشون باشن، با یه نوع crate خاص. این به‌خاطر دلایل فنی پیچیده‌ایه که امیدواریم در آینده از بین ببریمشون. توی لیست 20-36 نشون می‌دیم چطور یه ماکروی procedural تعریف کنید؛ `some_attribute` اینجا جای اسم یه نوع خاص از ماکروها نشسته.

<Listing number="20-36" file-name="src/lib.rs" caption="An example of defining a procedural macro">

```rust,ignore
use proc_macro::TokenStream;

#[some_attribute]
pub fn some_name(input: TokenStream) -> TokenStream {
}
```

</Listing>

تابعی که یه ماکروی procedural رو تعریف می‌کنه، یه `TokenStream` به‌عنوان ورودی می‌گیره و یه `TokenStream` به‌عنوان خروجی تولید می‌کنه. نوع `TokenStream` توی crate `proc_macro` که همراه راست میاد تعریف شده و یه دنباله از tokenها رو نشون می‌ده. هستهٔ ماکرو همینه: کد منبعی که ماکرو روش کار می‌کنه `TokenStream` ورودی رو می‌سازه و کدی که ماکرو تولید می‌کنه `TokenStream` خروجیه. تابع یه attribute هم داره که مشخص می‌کنه داریم چه نوع ماکروی proceduralای می‌سازیم. می‌تونیم توی یه crate چند نوع ماکروی procedural داشته باشیم.

بیاید انواع مختلف ماکروهای procedural رو ببینیم. با یه ماکروی `derive` سفارشی شروع می‌کنیم و بعد تفاوت‌های کوچیکی که شکل‌های دیگه رو متمایز می‌کنه توضیح می‌دیم.

<!-- Old headings. Do not remove or links may break. -->

<a id="how-to-write-a-custom-derive-macro"></a>

<span id="custom-derive-macros"></span>
### ماکروهای `derive` سفارشی

بیاید یه crate به اسم `hello_macro` بسازیم که یه trait به اسم `HelloMacro` با یه تابع associated به اسم `hello_macro` تعریف می‌کنه. به‌جای اینکه کاربرهامون رو مجبور کنیم trait `HelloMacro` رو برای تک‌تک نوع‌هاشون پیاده‌سازی کنن، یه ماکروی procedural می‌دیم تا کاربرها بتونن روی نوعشون `#[derive(HelloMacro)]` بذارن و یه پیاده‌سازی پیش‌فرض از تابع `hello_macro` بگیرن. پیاده‌سازی پیش‌فرض `Hello, Macro! My name is TypeName!` رو چاپ می‌کنه که `TypeName` توش اسم نوعیه که این trait روش تعریف شده. به عبارت دیگه، crateای می‌نویسیم که به یه برنامه‌نویس دیگه اجازه می‌ده با crate ما کدی مثل لیست 20-37 بنویسه.

<Listing number="20-37" file-name="src/main.rs" caption="The code a user of our crate will be able to write when using our procedural macro">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-37/src/main.rs}}
```

</Listing>

وقتی کارمون تموم بشه، این کد `Hello, Macro! My name is Pancakes!` رو چاپ می‌کنه. قدم اول ساختن یه library crate جدیده، این‌طوری:

```console
$ cargo new hello_macro --lib
```

بعد، توی لیست 20-38، trait `HelloMacro` و تابع associated اون رو تعریف می‌کنیم.

<Listing file-name="src/lib.rs" number="20-38" caption="A simple trait that we will use with the `derive` macro">

```rust,noplayground
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-38/hello_macro/src/lib.rs}}
```

</Listing>

یه trait و تابعش رو داریم. توی این مرحله کاربر crate ما می‌تونه trait رو پیاده‌سازی کنه و به قابلیتی که می‌خواد برسه، مثل لیست 20-39.

<Listing number="20-39" file-name="src/main.rs" caption="How it would look if users wrote a manual implementation of the `HelloMacro` trait">

```rust,ignore
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-39/pancakes/src/main.rs}}
```

</Listing>

ولی باید بلوک پیاده‌سازی رو برای هر نوعی که می‌خواستن با `hello_macro` استفاده کنن می‌نوشتن؛ ما می‌خوایم از این کار راحتشون کنیم.

علاوه بر این، هنوز نمی‌تونیم برای تابع `hello_macro` یه پیاده‌سازی پیش‌فرض بدیم که اسم نوعی که trait روش پیاده‌سازی شده رو چاپ کنه: راست قابلیت بازتاب (reflection) نداره، پس نمی‌تونه موقع اجرا اسم نوع رو پیدا کنه. به یه ماکرو نیاز داریم که موقع کامپایل کد تولید کنه.

قدم بعدی تعریف ماکروی proceduralه. موقع نوشتن این متن، ماکروهای procedural باید توی crate خودشون باشن. شاید این محدودیت یه روزی برداشته بشه. قرارداد ساختاردهی crateها و macro crateها اینه: برای یه crate به اسم `foo`، به crate ماکروی procedural از نوع `derive` سفارشی می‌گن `foo_derive`. بیاید داخل پروژهٔ `hello_macro` یه crate جدید به اسم `hello_macro_derive` بسازیم:

```console
$ cargo new hello_macro_derive --lib
```

دو تا crate ما خیلی به هم مربوطن، پس crate ماکروی procedural رو داخل پوشهٔ crate `hello_macro` می‌سازیم. اگه تعریف trait توی `hello_macro` رو عوض کنیم، باید پیاده‌سازی ماکروی procedural توی `hello_macro_derive` رو هم عوض کنیم. این دو تا crate باید جداگانه منتشر بشن و برنامه‌نویس‌هایی که ازشون استفاده می‌کنن باید هر دو رو به‌عنوان وابستگی اضافه کنن و هر دو رو به scope بیارن. می‌تونستیم به‌جاش کاری کنیم که crate `hello_macro` از `hello_macro_derive` به‌عنوان وابستگی استفاده کنه و کد ماکروی procedural رو re-export کنه. ولی با شکلی که پروژه رو ساختیم، برنامه‌نویس‌ها حتی اگه قابلیت `derive` رو نخوان هم می‌تونن از `hello_macro` استفاده کنن.

باید crate `hello_macro_derive` رو به‌عنوان یه crate ماکروی procedural معرفی کنیم. همون‌طور که یه کم دیگه می‌بینید، به قابلیت‌های crateهای `syn` و `quote` هم نیاز داریم، پس باید به‌عنوان وابستگی اضافه‌شون کنیم. این‌ها رو به فایل _Cargo.toml_ مربوط به `hello_macro_derive` اضافه کنید:

<Listing file-name="hello_macro_derive/Cargo.toml">

```toml
{{#include ../listings/ch20-advanced-features/listing-20-40/hello_macro/hello_macro_derive/Cargo.toml:6:12}}
```

</Listing>

برای شروع تعریف ماکروی procedural، کد لیست 20-40 رو توی فایل _src/lib.rs_ مربوط به crate `hello_macro_derive` بذارید. دقت کنید که این کد تا وقتی یه تعریف برای تابع `impl_hello_macro` اضافه نکنیم کامپایل نمی‌شه.

<Listing number="20-40" file-name="hello_macro_derive/src/lib.rs" caption="Code that most procedural macro crates will require in order to process Rust code">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-40/hello_macro/hello_macro_derive/src/lib.rs}}
```

</Listing>

دقت کنید که کد رو به تابع `hello_macro_derive` که مسئول parse کردن `TokenStream` هست و تابع `impl_hello_macro` که مسئول تبدیل درخت سینتکسه تقسیم کردیم: این کار نوشتن یه ماکروی procedural رو راحت‌تر می‌کنه. کد تابع بیرونی (اینجا `hello_macro_derive`) تقریباً برای هر crate ماکروی proceduralای که ببینید یا بسازید یکسانه. کدی که توی بدنهٔ تابع داخلی (اینجا `impl_hello_macro`) می‌نویسید، بسته به هدف ماکروی proceduralتون فرق می‌کنه.

سه تا crate جدید معرفی کردیم: `proc_macro`، [`syn`][syn]<!-- ignore --> و [`quote`][quote]<!-- ignore -->. crate `proc_macro` همراه راست میاد، پس لازم نبود اون رو به وابستگی‌های _Cargo.toml_ اضافه کنیم. crate `proc_macro` همون API کامپایلره که بهمون اجازه می‌ده کد راست رو از توی کدمون بخونیم و دستکاری کنیم.

crate `syn` کد راست رو از یه رشته به یه ساختمان داده parse می‌کنه که می‌تونیم روش عملیات انجام بدیم. crate `quote` ساختمان داده‌های `syn` رو دوباره به کد راست تبدیل می‌کنه. این crateها parse کردن هر نوع کد راستی که ممکنه بخوایم باهاش کار کنیم رو خیلی ساده‌تر می‌کنن: نوشتن یه parser کامل برای کد راست کار ساده‌ای نیست.

تابع `hello_macro_derive` وقتی فراخوانی می‌شه که یکی از کاربرهای کتابخونه‌مون روی یه نوع `#[derive(HelloMacro)]` بذاره. این ممکنه چون روی تابع `hello_macro_derive` اینجا `proc_macro_derive` گذاشتیم و اسم `HelloMacro` رو مشخص کردیم که با اسم trait ما یکیه؛ این قراردادیه که بیشتر ماکروهای procedural رعایتش می‌کنن.

تابع `hello_macro_derive` اول `input` رو از یه `TokenStream` به یه ساختمان داده تبدیل می‌کنه که بعد می‌تونیم تفسیرش کنیم و روش عملیات انجام بدیم. اینجاست که `syn` به کار میاد. تابع `parse` توی `syn` یه `TokenStream` می‌گیره و یه struct `DeriveInput` برمی‌گردونه که کد راست parse‌شده رو نشون می‌ده. لیست 20-41 بخش‌های مرتبط struct `DeriveInput`ای رو نشون می‌ده که از parse کردن رشتهٔ `struct Pancakes;` می‌گیریم.

<Listing number="20-41" caption="The `DeriveInput` instance we get when parsing the code that has the macro’s attribute in Listing 20-37">

```rust,ignore
DeriveInput {
    // --snip--

    ident: Ident {
        ident: "Pancakes",
        span: #0 bytes(95..103)
    },
    data: Struct(
        DataStruct {
            struct_token: Struct,
            fields: Unit,
            semi_token: Some(
                Semi
            )
        }
    )
}
```

</Listing>

fieldهای این struct نشون می‌دن کد راستی که parse کردیم یه unit struct با `ident` (_identifier_، یعنی اسم) `Pancakes` هست. این struct برای توصیف انواع کد راست fieldهای بیشتری هم داره؛ برای اطلاعات بیشتر [مستندات `syn` برای `DeriveInput`][syn-docs] رو ببینید.

به‌زودی تابع `impl_hello_macro` رو تعریف می‌کنیم، جایی که کد راست جدیدی که می‌خوایم اضافه بشه رو می‌سازیم. ولی قبلش دقت کنید که خروجی ماکروی `derive` ما هم یه `TokenStream` هست. `TokenStream` برگشتی به کدی که کاربرهای crate ما می‌نویسن اضافه می‌شه، پس وقتی crateشون رو کامپایل می‌کنن، قابلیت اضافه‌ای که توی `TokenStream` تغییریافته می‌دیم رو می‌گیرن.

شاید متوجه شده باشید که داریم `unwrap` رو فراخوانی می‌کنیم تا اگه فراخوانی تابع `syn::parse` اینجا شکست بخوره، تابع `hello_macro_derive` panic کنه. لازمه که ماکروی procedural ما موقع خطا panic کنه، چون تابع‌های `proc_macro_derive` باید به‌جای `Result` یه `TokenStream` برگردونن تا با API ماکروهای procedural جور باشن. این مثال رو با استفاده از `unwrap` ساده کردیم؛ توی کد پروداکشن باید با `panic!` یا `expect` پیام‌های خطای دقیق‌تری دربارهٔ مشکلی که پیش اومده بدید.

حالا که کدی داریم که کد راست علامت‌گذاری‌شده رو از یه `TokenStream` به یه نمونهٔ `DeriveInput` تبدیل می‌کنه، بیاید کدی رو تولید کنیم که trait `HelloMacro` رو روی نوع علامت‌گذاری‌شده پیاده‌سازی می‌کنه، همون‌طور که توی لیست 20-42 می‌بینید.

<Listing number="20-42" file-name="hello_macro_derive/src/lib.rs" caption="Implementing the `HelloMacro` trait using the parsed Rust code">

```rust,ignore
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-42/hello_macro/hello_macro_derive/src/lib.rs:here}}
```

</Listing>

با `ast.ident` یه نمونه از struct `Ident` می‌گیریم که اسم (identifier) نوع علامت‌گذاری‌شده توشه. struct لیست 20-41 نشون می‌ده که وقتی تابع `impl_hello_macro` رو روی کد لیست 20-37 اجرا کنیم، `ident`ای که می‌گیریم field `ident` با مقدار `"Pancakes"` رو داره. پس متغیر `name` توی لیست 20-42 یه نمونه از struct `Ident` داره که وقتی چاپ بشه رشتهٔ `"Pancakes"` می‌شه، یعنی اسم struct لیست 20-37.

ماکروی `quote!` بهمون اجازه می‌ده کد راستی که می‌خوایم برگردونیم رو تعریف کنیم. کامپایلر چیزی متفاوت از نتیجهٔ مستقیم اجرای ماکروی `quote!` می‌خواد، پس باید اون رو به `TokenStream` تبدیل کنیم. این کار رو با فراخوانی متد `into` انجام می‌دیم که این شکل میانی رو مصرف می‌کنه و مقداری از نوع `TokenStream` که لازمه رو برمی‌گردونه.

ماکروی `quote!` یه سری امکانات قالب‌سازی خیلی باحال هم داره: می‌تونیم `#name` رو بنویسیم و `quote!` اون رو با مقدار متغیر `name` عوض می‌کنه. حتی می‌تونید شبیه ماکروهای معمولی تکرار هم انجام بدید. برای یه معرفی کامل [مستندات crate `quote`][quote-docs] رو ببینید.

می‌خوایم ماکروی procedural ما برای نوعی که کاربر علامت‌گذاری کرده یه پیاده‌سازی از trait `HelloMacro` تولید کنه، و اون نوع رو می‌تونیم با `#name` بگیریم. پیاده‌سازی trait یه تابع `hello_macro` داره که بدنه‌ش همون قابلیتیه که می‌خوایم بدیم: چاپ `Hello, Macro! My name is` و بعد اسم نوع علامت‌گذاری‌شده.

ماکروی `stringify!` که اینجا استفاده شده جزو خود راسته. یه عبارت راست مثل `1 + 2` رو می‌گیره و موقع کامپایل اون عبارت رو به یه string literal مثل `"1 + 2"` تبدیل می‌کنه. این با `format!` یا `println!` فرق داره که ماکروهایی هستن که عبارت رو ارزیابی می‌کنن و بعد نتیجه رو به `String` تبدیل می‌کنن. ممکنه ورودی `#name` عبارتی باشه که باید عیناً چاپ بشه، برای همین از `stringify!` استفاده می‌کنیم. استفاده از `stringify!` با تبدیل `#name` به یه string literal موقع کامپایل، یه تخصیص حافظه رو هم صرفه‌جویی می‌کنه.

توی این مرحله `cargo build` باید هم توی `hello_macro` و هم توی `hello_macro_derive` با موفقیت تموم بشه. بیاید این crateها رو به کد لیست 20-37 وصل کنیم تا ماکروی procedural رو در عمل ببینیم! با `cargo new pancakes` یه پروژهٔ باینری جدید توی پوشهٔ _projects_ بسازید. باید `hello_macro` و `hello_macro_derive` رو به‌عنوان وابستگی توی _Cargo.toml_ مربوط به crate `pancakes` اضافه کنیم. اگه نسخه‌های خودتون از `hello_macro` و `hello_macro_derive` رو توی [crates.io](https://crates.io/)<!-- ignore --> منتشر می‌کنید، وابستگی‌های معمولی می‌شن؛ اگه نه، می‌تونید این‌طوری به‌عنوان وابستگی `path` مشخصشون کنید:

```toml
{{#include ../listings/ch20-advanced-features/no-listing-21-pancakes/pancakes/Cargo.toml:6:8}}
```

کد لیست 20-37 رو توی _src/main.rs_ بذارید و `cargo run` رو اجرا کنید: باید `Hello, Macro! My name is Pancakes!` رو چاپ کنه. پیاده‌سازی trait `HelloMacro` از ماکروی procedural اضافه شد، بدون اینکه لازم باشه crate `pancakes` خودش پیاده‌سازیش کنه؛ `#[derive(HelloMacro)]` پیاده‌سازی trait رو اضافه کرد.

حالا بیاید ببینیم بقیهٔ انواع ماکروهای procedural چه فرقی با ماکروهای `derive` سفارشی دارن.

<span id="attribute-like-macros"></span>
### ماکروهای شبه Attribute

ماکروهای شبه attribute شبیه ماکروهای `derive` سفارشی هستن، ولی به‌جای تولید کد برای attribute `derive`، بهتون اجازه می‌دن attributeهای جدید بسازید. انعطاف‌پذیرتر هم هستن: `derive` فقط برای structها و enumها کار می‌کنه؛ attributeها رو می‌شه روی آیتم‌های دیگه مثل تابع‌ها هم گذاشت. اینم یه مثال از استفاده از یه ماکروی شبه attribute. فرض کنید یه attribute به اسم `route` دارید که وقتی از یه فریم‌ورک وب‌اپلیکیشن استفاده می‌کنید، روی تابع‌ها گذاشته می‌شه:

```rust,ignore
#[route(GET, "/")]
fn index() {
```

این attribute `#[route]` رو فریم‌ورک به‌عنوان یه ماکروی procedural تعریف می‌کنه. امضای تابع تعریف ماکرو این شکلیه:

```rust,ignore
#[proc_macro_attribute]
pub fn route(attr: TokenStream, item: TokenStream) -> TokenStream {
```

اینجا دو تا پارامتر از نوع `TokenStream` داریم. اولی برای محتوای attributeه: بخش `GET, "/"`. دومی بدنهٔ آیتمیه که attribute روش گذاشته شده: اینجا `fn index() {}` و بقیهٔ بدنهٔ تابع.

جز این، ماکروهای شبه attribute درست مثل ماکروهای `derive` سفارشی کار می‌کنن: یه crate با نوع crate `proc-macro` می‌سازید و تابعی پیاده‌سازی می‌کنید که کدی که می‌خواید رو تولید می‌کنه!

<span id="function-like-macros"></span>
### ماکروهای شبه تابع

ماکروهای شبه تابع، ماکروهایی تعریف می‌کنن که شبیه فراخوانی تابع به نظر میان. مثل ماکروهای `macro_rules!` از تابع‌ها انعطاف‌پذیرترن؛ مثلاً می‌تونن تعداد نامعلومی آرگومان بگیرن. ولی ماکروهای `macro_rules!` رو فقط می‌شه با سینتکس شبیه match که قبلاً توی بخش [«ماکروهای Declarative برای متاپروگرمینگ عمومی»][decl]<!-- ignore --> گفتیم تعریف کرد. ماکروهای شبه تابع یه پارامتر `TokenStream` می‌گیرن و تعریفشون مثل دو نوع دیگهٔ ماکروهای procedural با کد راست اون `TokenStream` رو دستکاری می‌کنه. یه مثال از ماکروی شبه تابع، ماکروی `sql!` هست که ممکنه این‌طوری فراخوانی بشه:

```rust,ignore
let sql = sql!(SELECT * FROM posts WHERE id=1);
```

این ماکرو دستور SQL داخلش رو parse می‌کنه و بررسی می‌کنه که از نظر سینتکس درست باشه، که پردازش خیلی پیچیده‌تری از کاریه که یه ماکروی `macro_rules!` می‌تونه انجام بده. ماکروی `sql!` این‌طوری تعریف می‌شه:

```rust,ignore
#[proc_macro]
pub fn sql(input: TokenStream) -> TokenStream {
```

این تعریف شبیه امضای ماکروی `derive` سفارشیه: tokenهای داخل پرانتزها رو می‌گیریم و کدی که می‌خواستیم تولید کنیم رو برمی‌گردونیم.

<span id="summary"></span>
## خلاصه

اوف! حالا یه سری ویژگی راست توی جعبه‌ابزارتون دارید که احتمالاً زیاد ازشون استفاده نمی‌کنید، ولی می‌دونید که توی شرایط خیلی خاص در دسترستون هستن. چندتا موضوع پیچیده رو معرفی کردیم تا وقتی توی پیشنهادهای پیام‌های خطا یا توی کد بقیه باهاشون روبه‌رو شدید، بتونید این مفاهیم و سینتکس رو بشناسید. از این فصل به‌عنوان مرجعی استفاده کنید که شما رو به سمت راه‌حل‌ها هدایت می‌کنه.

حالا همهٔ چیزهایی که توی کل کتاب درباره‌شون حرف زدیم رو عملی می‌کنیم و یه پروژهٔ دیگه انجام می‌دیم!

[ref]: https://doc.rust-lang.org/reference/macros-by-example.html
[tlborm]: https://veykril.github.io/tlborm/
[syn]: https://crates.io/crates/syn
[quote]: https://crates.io/crates/quote
[syn-docs]: https://docs.rs/syn/2.0/syn/struct.DeriveInput.html
[quote-docs]: https://docs.rs/quote
[decl]: #declarative-macros-with-macro_rules-for-general-metaprogramming
