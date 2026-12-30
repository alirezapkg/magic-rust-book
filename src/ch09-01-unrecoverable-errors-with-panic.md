<span id="unrecoverable-errors-with-panic"></span>
## خطاهای غیرقابل جبران با `panic!`

بعضی وقت‌ها اتفاق‌های بدی توی کدتون می‌افته و هیچ کاری هم از دستتون برنمیاد. برای این موارد، راست ماکروی `panic!` رو داره. توی عمل دو تا راه برای ایجاد panic هست: یا کاری بکنیم که باعث panic کدمون بشه (مثل دسترسی به جایی بعد از آخر یه آرایه) یا خودمون صریح ماکروی `panic!` رو فراخوانی کنیم. توی هر دو حالت باعث panic توی برنامه‌مون می‌شیم. این panicها به‌طور پیش‌فرض یه پیام شکست چاپ می‌کنن، unwind می‌کنن، stack رو پاک‌سازی می‌کنن و خارج می‌شن. با یه متغیر محیطی هم می‌تونید کاری کنید که راست موقع panic، call stack رو نشون بده تا پیدا کردن منبع panic راحت‌تر بشه.

<span id="unwinding-the-stack-or-aborting-in-response-to-a-panic"></span>
> ### Unwind کردن stack یا abort کردن در پاسخ به panic
>
> به‌طور پیش‌فرض وقتی panic پیش میاد، برنامه شروع به _unwind_ کردن می‌کنه؛ یعنی راست توی stack رو به عقب برمی‌گرده و دادهٔ هر تابعی رو که بهش می‌رسه پاک‌سازی می‌کنه. ولی این برگشتن و پاک‌سازی کار زیادیه. برای همین راست بهتون اجازه می‌ده به‌جاش _abort_ کردن فوری رو انتخاب کنید که برنامه رو بدون پاک‌سازی تموم می‌کنه.
>
> اون‌وقت حافظه‌ای رو که برنامه استفاده می‌کرد باید سیستم‌عامل پاک‌سازی کنه. اگه توی پروژه‌تون لازمه فایل binary نهایی رو تا جای ممکن کوچیک کنید، می‌تونید با اضافه کردن `panic = 'abort'` به بخش‌های `[profile]` مناسب توی فایل _Cargo.toml_، کاری کنید که موقع panic به‌جای unwind، برنامه abort بشه. مثلاً اگه می‌خواید توی حالت release موقع panic، abort بشه، این رو اضافه کنید:
>
> ```toml
> [profile.release]
> panic = 'abort'
> ```

بیاید فراخوانی `panic!` رو توی یه برنامهٔ ساده امتحان کنیم:

<Listing file-name="src/main.rs">

```rust,should_panic,panics
{{#rustdoc_include ../listings/ch09-error-handling/no-listing-01-panic/src/main.rs}}
```

</Listing>

وقتی برنامه رو اجرا کنید، یه چیزی شبیه این می‌بینید:

```console
{{#include ../listings/ch09-error-handling/no-listing-01-panic/output.txt}}
```

فراخوانی `panic!` باعث پیام خطایی می‌شه که توی دو خط آخر هست. خط اول پیام panic ما و جایی از کد منبعمون رو که panic توش پیش اومده نشون می‌ده: _src/main.rs:2:5_ یعنی خط دوم، کاراکتر پنجم فایل _src/main.rs_ خودمون.

اینجا خطی که مشخص شده بخشی از کد خودمونه و اگه به اون خط بریم، فراخوانی ماکروی `panic!` رو می‌بینیم. توی موارد دیگه، فراخوانی `panic!` ممکنه توی کدی باشه که کد ما فراخوانیش می‌کنه، و اسم فایل و شمارهٔ خطی که پیام خطا گزارش می‌ده مال کد یه نفر دیگه باشه که ماکروی `panic!` توش فراخوانی شده، نه خطی از کد ما که در نهایت به فراخوانی `panic!` رسیده.

<!-- Old headings. Do not remove or links may break. -->

<a id="using-a-panic-backtrace"></a>

می‌تونیم از backtrace تابع‌هایی که فراخوانی `panic!` ازشون اومده استفاده کنیم تا بفهمیم کدوم بخش از کدمون باعث مشکله. برای اینکه بفهمیم چطور از backtrace یه `panic!` استفاده کنیم، بیاید یه مثال دیگه ببینیم؛ اینکه وقتی به‌جای فراخوانی مستقیم ماکرو توی کد خودمون، فراخوانی `panic!` به خاطر یه باگ توی کد ما از یه کتابخونه میاد، چه شکلیه. لیست 9-1 کدی داره که سعی می‌کنه توی یه vector به یه index خارج از محدودهٔ indexهای معتبر دسترسی پیدا کنه.

<Listing number="9-1" file-name="src/main.rs" caption="تلاش برای دسترسی به عنصری بعد از آخر یه vector، که باعث فراخوانی `panic!` می‌شه">

```rust,should_panic,panics
{{#rustdoc_include ../listings/ch09-error-handling/listing-09-01/src/main.rs}}
```

</Listing>

اینجا داریم سعی می‌کنیم به صدمین عنصر vectorمون دسترسی پیدا کنیم (که توی index 99 هست، چون indexها از صفر شروع می‌شن)، ولی vector فقط سه تا عنصر داره. توی این وضعیت راست panic می‌کنه. قراره `[]` یه عنصر برگردونه، ولی اگه یه index نامعتبر بهش بدید، هیچ عنصری نیست که راست بتونه اینجا برگردونه و درست باشه.

توی C، تلاش برای خوندن بعد از آخر یه ساختار داده رفتار تعریف‌نشده‌ست. ممکنه هر چیزی رو که توی اون نقطه از حافظه هست بگیرید، همون جایی که متناظر با اون عنصر توی ساختار داده می‌شد، حتی اگه اون حافظه مال اون ساختار نباشه. به این می‌گن _buffer overread_ و اگه یه مهاجم بتونه index رو طوری دستکاری کنه که داده‌ای رو که نباید بهش دسترسی داشته باشه و بعد از ساختار داده ذخیره شده بخونه، می‌تونه به آسیب‌پذیری امنیتی منجر بشه.

برای اینکه برنامه‌تون از این جور آسیب‌پذیری‌ها در امان باشه، اگه سعی کنید عنصری رو توی indexای بخونید که وجود نداره، راست اجرا رو متوقف می‌کنه و ادامه نمی‌ده. بیاید امتحانش کنیم و ببینیم:

```console
{{#include ../listings/ch09-error-handling/listing-09-01/output.txt}}
```

این خطا به خط ۴ فایل _main.rs_ ما اشاره می‌کنه، جایی که سعی می‌کنیم به index 99 از vector داخل `v` دسترسی پیدا کنیم.

خط `note:` بهمون می‌گه می‌تونیم متغیر محیطی `RUST_BACKTRACE` رو تنظیم کنیم تا یه backtrace بگیریم و ببینیم دقیقاً چه اتفاقی باعث خطا شده. _backtrace_ لیستی از همهٔ تابع‌هاییه که فراخوانی شدن تا به این نقطه رسیدیم. backtraceها توی راست مثل زبان‌های دیگه کار می‌کنن: کلید خوندن backtrace اینه که از بالا شروع کنید و بخونید تا به فایل‌هایی برسید که خودتون نوشتید. همون‌جا محل شروع مشکله. خط‌های بالای اون نقطه کدی هستن که کد شما فراخوانی کرده؛ خط‌های پایینش کدی هستن که کد شما رو فراخوانی کردن. این خط‌های قبل و بعد ممکنه شامل کد هستهٔ راست، کد کتابخونهٔ استاندارد یا crateهایی باشن که استفاده می‌کنید. بیاید با تنظیم متغیر محیطی `RUST_BACKTRACE` به هر مقداری جز `0` یه backtrace بگیریم. لیست 9-2 خروجی‌ای شبیه چیزی که می‌بینید نشون می‌ده.

<!-- manual-regeneration
cd listings/ch09-error-handling/listing-09-01
RUST_BACKTRACE=1 cargo run
copy the backtrace output below
check the backtrace number mentioned in the text below the listing
-->

<Listing number="9-2" caption="backtraceای که یه فراخوانی `panic!` تولید می‌کنه و وقتی متغیر محیطی `RUST_BACKTRACE` تنظیم شده باشه نمایش داده می‌شه">

```console
$ RUST_BACKTRACE=1 cargo run
thread 'main' panicked at src/main.rs:4:6:
index out of bounds: the len is 3 but the index is 99
stack backtrace:
   0: rust_begin_unwind
             at /rustc/4d91de4e48198da2e33413efdcd9cd2cc0c46688/library/std/src/panicking.rs:692:5
   1: core::panicking::panic_fmt
             at /rustc/4d91de4e48198da2e33413efdcd9cd2cc0c46688/library/core/src/panicking.rs:75:14
   2: core::panicking::panic_bounds_check
             at /rustc/4d91de4e48198da2e33413efdcd9cd2cc0c46688/library/core/src/panicking.rs:273:5
   3: <usize as core::slice::index::SliceIndex<[T]>>::index
             at file:///home/.rustup/toolchains/1.85/lib/rustlib/src/rust/library/core/src/slice/index.rs:274:10
   4: core::slice::index::<impl core::ops::index::Index<I> for [T]>::index
             at file:///home/.rustup/toolchains/1.85/lib/rustlib/src/rust/library/core/src/slice/index.rs:16:9
   5: <alloc::vec::Vec<T,A> as core::ops::index::Index<I>>::index
             at file:///home/.rustup/toolchains/1.85/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs:3361:9
   6: panic::main
             at ./src/main.rs:4:6
   7: core::ops::function::FnOnce::call_once
             at file:///home/.rustup/toolchains/1.85/lib/rustlib/src/rust/library/core/src/ops/function.rs:250:5
note: Some details are omitted, run with `RUST_BACKTRACE=full` for a verbose backtrace.
```

</Listing>

چقدر خروجی! خروجی دقیقی که می‌بینید ممکنه بسته به سیستم‌عامل و نسخهٔ راستتون فرق داشته باشه. برای گرفتن backtrace با این اطلاعات، باید debug symbolها فعال باشن. debug symbolها وقتی از `cargo build` یا `cargo run` بدون فلگ `--release` استفاده کنید، به‌طور پیش‌فرض فعالن، مثل همین‌جا.

توی خروجی لیست 9-2، خط ۶ از backtrace به خطی از پروژه‌مون اشاره می‌کنه که باعث مشکله: خط ۴ از _src/main.rs_. اگه نمی‌خوایم برنامه‌مون panic کنه، باید بررسی رو از جایی شروع کنیم که اولین خطی که از یه فایل نوشتهٔ خودمون اسم برده بهش اشاره می‌کنه. توی لیست 9-1 که عمداً کدی نوشتیم که panic کنه، راه درست کردن panic اینه که عنصری خارج از محدودهٔ indexهای vector درخواست نکنیم. وقتی در آینده کدتون panic کرد، باید بفهمید کد داره چه کاری رو با چه مقدارهایی انجام می‌ده که باعث panic می‌شه، و به‌جاش باید چی کار کنه.

توی بخش [«`panic!` کنیم یا `panic!` نکنیم»][to-panic-or-not-to-panic]<!-- ignore --> توی همین فصل دوباره به `panic!` برمی‌گردیم و می‌گیم کی باید و کی نباید برای مدیریت شرایط خطا از `panic!` استفاده کنیم. حالا ببینیم چطور با `Result` یه خطا رو جبران کنیم.

[to-panic-or-not-to-panic]: ch09-03-to-panic-or-not-to-panic.html#to-panic-or-not-to-panic
