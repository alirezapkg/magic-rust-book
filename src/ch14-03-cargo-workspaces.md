<span id="cargo-workspaces"></span>
## فضاهای کاری Cargo

توی فصل ۱۲ بسته‌ای ساختیم که یه binary crate و یه library crate داشت. با رشد پروژه‌تون، ممکنه ببینید library crate همین‌طور داره بزرگ‌تر می‌شه و بخواید بسته‌تون رو به چندتا library crate دیگه تقسیم کنید. Cargo یه قابلیت به اسم _workspace_ (فضای کاری) داره که می‌تونه توی مدیریت چندتا بستهٔ مرتبط که کنار هم توسعه داده می‌شن کمک کنه.

<span id="creating-a-workspace"></span>
### ساختن یه فضای کاری

یه _workspace_ (فضای کاری) مجموعه‌ای از بسته‌هاست که یه _Cargo.lock_ و یه پوشهٔ خروجی مشترک دارن. بیاید با یه فضای کاری یه پروژه بسازیم؛ از کد خیلی ساده استفاده می‌کنیم تا بتونیم روی ساختار فضای کاری تمرکز کنیم. راه‌های مختلفی برای ساختار دادن به یه فضای کاری هست، پس فقط یه راه رایج رو نشون می‌دیم. یه فضای کاری می‌سازیم که یه binary و دو تا کتابخونه داره. binary که قابلیت اصلی رو فراهم می‌کنه، به دو تا کتابخونه وابسته‌ست. یه کتابخونه تابع `add_one` رو فراهم می‌کنه و اون یکی تابع `add_two` رو. این سه تا crate بخشی از یه فضای کاری هستن. از ساختن یه پوشهٔ جدید برای فضای کاری شروع می‌کنیم:

```console
$ mkdir add
$ cd add
```

بعد توی پوشهٔ _add_، فایل _Cargo.toml_ رو می‌سازیم که کل فضای کاری رو پیکربندی می‌کنه. این فایل بخش `[package]` نداره. به‌جاش با یه بخش `[workspace]` شروع می‌شه که بهمون اجازه می‌ده به فضای کاری عضو اضافه کنیم. با گذاشتن مقدار `resolver` روی `"3"` هم مشخصاً می‌گیم که توی فضای کاریمون از جدیدترین و بهترین نسخهٔ الگوریتم resolver Cargo استفاده بشه:

<span class="filename">Filename: Cargo.toml</span>

```toml
{{#include ../listings/ch14-more-about-cargo/no-listing-01-workspace/add/Cargo.toml}}
```

بعد با اجرای `cargo new` داخل پوشهٔ _add_، binary crate `adder` رو می‌سازیم:

<!-- manual-regeneration
cd listings/ch14-more-about-cargo/output-only-01-adder-crate/add
remove `members = ["adder"]` from Cargo.toml
rm -rf adder
cargo new adder
copy output below
-->

```console
$ cargo new adder
     Created binary (application) `adder` package
      Adding `adder` as member of workspace at `file:///projects/add`
```

اجرای `cargo new` داخل یه فضای کاری، بستهٔ تازه‌ساخته‌شده رو هم خودکار به کلید `members` توی تعریف `[workspace]` فایل _Cargo.toml_ فضای کاری اضافه می‌کنه، این‌طوری:

```toml
{{#include ../listings/ch14-more-about-cargo/output-only-01-adder-crate/add/Cargo.toml}}
```

توی این مرحله می‌تونیم با اجرای `cargo build` فضای کاری رو build کنیم. فایل‌های پوشهٔ _add_ شما باید این شکلی باشه:

```text
├── Cargo.lock
├── Cargo.toml
├── adder
│   ├── Cargo.toml
│   └── src
│       └── main.rs
└── target
```

فضای کاری یه پوشهٔ _target_ توی بالاترین سطح داره که خروجی‌های کامپایل‌شده توش قرار می‌گیرن؛ بستهٔ `adder` پوشهٔ _target_ خودش رو نداره. حتی اگه `cargo build` رو از داخل پوشهٔ _adder_ اجرا می‌کردیم، باز هم خروجی‌های کامپایل‌شده به‌جای _add/adder/target_ سر از _add/target_ درمی‌آوردن. Cargo پوشهٔ _target_ رو توی یه فضای کاری این‌طوری ساختار می‌ده، چون قراره crateهای یه فضای کاری به هم وابسته باشن. اگه هر crate پوشهٔ _target_ خودش رو داشت، هر crate مجبور بود همهٔ crateهای دیگهٔ فضای کاری رو دوباره کامپایل کنه تا خروجی‌ها رو توی پوشهٔ _target_ خودش بذاره. با داشتن یه پوشهٔ _target_ مشترک، crateها می‌تونن از buildهای دوبارهٔ غیرضروری جلوگیری کنن.

<span id="creating-the-second-package-in-the-workspace"></span>
### ساختن بستهٔ دوم توی فضای کاری

بعد بیاید یه بستهٔ عضو دیگه توی فضای کاری بسازیم و اسمش رو `add_one` بذاریم. یه library crate جدید به اسم `add_one` تولید کنید:

<!-- manual-regeneration
cd listings/ch14-more-about-cargo/output-only-02-add-one/add
remove `"add_one"` from `members` list in Cargo.toml
rm -rf add_one
cargo new add_one --lib
copy output below
-->

```console
$ cargo new add_one --lib
     Created library `add_one` package
      Adding `add_one` as member of workspace at `file:///projects/add`
```

حالا فایل _Cargo.toml_ بالاترین سطح، مسیر _add_one_ رو توی لیست `members` داره:

<span class="filename">Filename: Cargo.toml</span>

```toml
{{#include ../listings/ch14-more-about-cargo/no-listing-02-workspace-with-two-crates/add/Cargo.toml}}
```

پوشهٔ _add_ شما حالا باید این پوشه‌ها و فایل‌ها رو داشته باشه:

```text
├── Cargo.lock
├── Cargo.toml
├── add_one
│   ├── Cargo.toml
│   └── src
│       └── lib.rs
├── adder
│   ├── Cargo.toml
│   └── src
│       └── main.rs
└── target
```

توی فایل _add_one/src/lib.rs_ بیاید یه تابع `add_one` اضافه کنیم:

<span class="filename">Filename: add_one/src/lib.rs</span>

```rust,noplayground
{{#rustdoc_include ../listings/ch14-more-about-cargo/no-listing-02-workspace-with-two-crates/add/add_one/src/lib.rs}}
```

حالا می‌تونیم بستهٔ `adder` رو که binaryمون توشه، به بستهٔ `add_one` که کتابخونه‌مون توشه وابسته کنیم. اول باید یه وابستگی مسیری (path dependency) به `add_one` توی _adder/Cargo.toml_ اضافه کنیم.

<span class="filename">Filename: adder/Cargo.toml</span>

```toml
{{#include ../listings/ch14-more-about-cargo/no-listing-02-workspace-with-two-crates/add/adder/Cargo.toml:6:7}}
```

Cargo فرض نمی‌کنه که crateهای یه فضای کاری به هم وابسته هستن، پس باید رابطه‌های وابستگی رو صریح مشخص کنیم.

بعد بیاید از تابع `add_one` (از crate `add_one`) توی crate `adder` استفاده کنیم. فایل _adder/src/main.rs_ رو باز کنید و تابع `main` رو تغییر بدید تا تابع `add_one` رو فراخوانی کنه، مثل لیست 14-7.

<Listing number="14-7" file-name="adder/src/main.rs" caption="استفاده از library crate `add_one` توی crate `adder`">

```rust,ignore
{{#rustdoc_include ../listings/ch14-more-about-cargo/listing-14-07/add/adder/src/main.rs}}
```

</Listing>

بیاید با اجرای `cargo build` توی بالاترین سطح پوشهٔ _add_، فضای کاری رو build کنیم!

<!-- manual-regeneration
cd listings/ch14-more-about-cargo/listing-14-07/add
cargo build
copy output below; the output updating script doesn't handle subdirectories in paths properly
-->

```console
$ cargo build
   Compiling add_one v0.1.0 (file:///projects/add/add_one)
   Compiling adder v0.1.0 (file:///projects/add/adder)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.22s
```

برای اجرای binary crate از پوشهٔ _add_، می‌تونیم با آرگومان `-p` و اسم بسته همراه `cargo run` مشخص کنیم کدوم بستهٔ فضای کاری رو می‌خوایم اجرا کنیم:

<!-- manual-regeneration
cd listings/ch14-more-about-cargo/listing-14-07/add
cargo run -p adder
copy output below; the output updating script doesn't handle subdirectories in paths properly
-->

```console
$ cargo run -p adder
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s
     Running `target/debug/adder`
Hello, world! 10 plus one is 11!
```

این کد داخل _adder/src/main.rs_ رو اجرا می‌کنه که به crate `add_one` وابسته‌ست.

<!-- Old headings. Do not remove or links may break. -->

<a id="depending-on-an-external-package-in-a-workspace"></a>

<span id="depending-on-an-external-package"></span>
### وابسته شدن به یه بستهٔ خارجی

دقت کنید که فضای کاری به‌جای یه _Cargo.lock_ توی پوشهٔ هر crate، فقط یه فایل _Cargo.lock_ توی بالاترین سطح داره. این تضمین می‌کنه که همهٔ crateها از یه نسخهٔ یکسان از همهٔ وابستگی‌ها استفاده کنن. اگه بستهٔ `rand` رو به فایل‌های _adder/Cargo.toml_ و _add_one/Cargo.toml_ اضافه کنیم، Cargo هر دو رو به یه نسخهٔ `rand` می‌رسونه و توی همون یه _Cargo.lock_ ثبتش می‌کنه. اینکه همهٔ crateهای فضای کاری از وابستگی‌های یکسان استفاده کنن یعنی crateها همیشه با هم سازگارن. بیاید crate `rand` رو به بخش `[dependencies]` فایل _add_one/Cargo.toml_ اضافه کنیم تا بتونیم توی crate `add_one` از `rand` استفاده کنیم:

<!-- When updating the version of `rand` used, also update the version of
`rand` used in these files so they all match:

* ch01-01-installation.md
* ch02-00-guessing-game-tutorial.md
* ch07-04-bringing-paths-into-scope-with-the-use-keyword.md
-->

<span class="filename">Filename: add_one/Cargo.toml</span>

```toml
{{#include ../listings/ch14-more-about-cargo/no-listing-03-workspace-with-external-dependency/add/add_one/Cargo.toml:6:7}}
```

حالا می‌تونیم `use rand;` رو به فایل _add_one/src/lib.rs_ اضافه کنیم، و build کردن کل فضای کاری با اجرای `cargo build` توی پوشهٔ _add_، crate `rand` رو میاره و کامپایلش می‌کنه. یه هشدار می‌گیریم چون از `rand`ای که به scope آوردیم استفاده نمی‌کنیم:

<!-- manual-regeneration
cd listings/ch14-more-about-cargo/no-listing-03-workspace-with-external-dependency/add
cargo build
copy output below; the output updating script doesn't handle subdirectories in paths properly
-->

```console
$ cargo build
    Updating crates.io index
  Downloaded rand v0.10.1
   --snip--
   Compiling rand v0.10.1
   Compiling add_one v0.1.0 (file:///projects/add/add_one)
warning: unused import: `rand`
 --> add_one/src/lib.rs:1:5
  |
1 | use rand;
  |     ^^^^
  |
  = note: `#[warn(unused_imports)]` (part of `#[warn(unused)]`) on by default

warning: `add_one` (lib) generated 1 warning (run `cargo fix --lib -p add_one` to apply 1 suggestion)
   Compiling adder v0.1.0 (file:///projects/add/adder)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.95s
```

فایل _Cargo.lock_ بالاترین سطح حالا اطلاعات وابستگی `add_one` به `rand` رو داره. ولی با اینکه `rand` یه جایی توی فضای کاری استفاده شده، نمی‌تونیم توی بقیهٔ crateهای فضای کاری ازش استفاده کنیم، مگر اینکه `rand` رو به فایل‌های _Cargo.toml_ اون‌ها هم اضافه کنیم. مثلاً اگه `use rand;` رو به فایل _adder/src/main.rs_ بستهٔ `adder` اضافه کنیم، خطا می‌گیریم:

<!-- manual-regeneration
cd listings/ch14-more-about-cargo/output-only-03-use-rand/add
cargo build
copy output below; the output updating script doesn't handle subdirectories in paths properly
-->

```console
$ cargo build
  --snip--
   Compiling adder v0.1.0 (file:///projects/add/adder)
error[E0432]: unresolved import `rand`
 --> adder/src/main.rs:2:5
  |
2 | use rand;
  |     ^^^^ no external crate `rand`
```

برای درست کردن این، فایل _Cargo.toml_ بستهٔ `adder` رو ویرایش کنید و مشخص کنید که `rand` وابستگی اون هم هست. build کردن بستهٔ `adder`، `rand` رو به لیست وابستگی‌های `adder` توی _Cargo.lock_ اضافه می‌کنه، ولی هیچ نسخهٔ اضافه‌ای از `rand` دانلود نمی‌شه. Cargo مطمئن می‌شه هر crate توی هر بستهٔ فضای کاری که از بستهٔ `rand` استفاده می‌کنه، تا وقتی نسخه‌های سازگاری از `rand` رو مشخص کرده باشن، از همون نسخه استفاده کنه؛ این هم برامون جا صرفه‌جویی می‌کنه و هم مطمئن می‌شه crateهای فضای کاری با هم سازگارن.

اگه crateهای فضای کاری نسخه‌های ناسازگاری از یه وابستگی رو مشخص کنن، Cargo هر کدوم رو جدا انتخاب می‌کنه، ولی همچنان سعی می‌کنه تا جایی که می‌شه تعداد نسخه‌ها کمتر باشه.

<span id="adding-a-test-to-a-workspace"></span>
### اضافه کردن تست به یه فضای کاری

برای یه بهبود دیگه، بیاید یه تست برای تابع `add_one::add_one` داخل crate `add_one` اضافه کنیم:

<span class="filename">Filename: add_one/src/lib.rs</span>

```rust,noplayground
{{#rustdoc_include ../listings/ch14-more-about-cargo/no-listing-04-workspace-with-tests/add/add_one/src/lib.rs}}
```

حالا `cargo test` رو توی بالاترین سطح پوشهٔ _add_ اجرا کنید. اجرای `cargo test` توی یه فضای کاری با این ساختار، تست‌های همهٔ crateهای فضای کاری رو اجرا می‌کنه:

<!-- manual-regeneration
cd listings/ch14-more-about-cargo/no-listing-04-workspace-with-tests/add
cargo test
copy output below; the output updating script doesn't handle subdirectories in
paths properly
-->

```console
$ cargo test
   Compiling add_one v0.1.0 (file:///projects/add/add_one)
   Compiling adder v0.1.0 (file:///projects/add/adder)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.20s
     Running unittests src/lib.rs (target/debug/deps/add_one-93c49ee75dc46543)

running 1 test
test tests::it_works ... ok

test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

     Running unittests src/main.rs (target/debug/deps/adder-3a47283c568d2b6a)

running 0 tests

test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

   Doc-tests add_one

running 0 tests

test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

بخش اول خروجی نشون می‌ده که تست `it_works` توی crate `add_one` پاس شده. بخش بعدی نشون می‌ده که صفر تا تست توی crate `adder` پیدا شده و بعد بخش آخر نشون می‌ده که صفر تا تست مستندسازی توی crate `add_one` پیدا شده.

می‌تونیم از بالاترین سطح پوشه، تست‌های یه crate مشخص توی یه فضای کاری رو هم با فلگ `-p` و اسم crateای که می‌خوایم تستش کنیم اجرا کنیم:

<!-- manual-regeneration
cd listings/ch14-more-about-cargo/no-listing-04-workspace-with-tests/add
cargo test -p add_one
copy output below; the output updating script doesn't handle subdirectories in paths properly
-->

```console
$ cargo test -p add_one
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.00s
     Running unittests src/lib.rs (target/debug/deps/add_one-93c49ee75dc46543)

running 1 test
test tests::it_works ... ok

test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

   Doc-tests add_one

running 0 tests

test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

این خروجی نشون می‌ده که `cargo test` فقط تست‌های crate `add_one` رو اجرا کرده و تست‌های crate `adder` رو اجرا نکرده.

اگه crateهای فضای کاری رو توی [crates.io](https://crates.io/)<!-- ignore --> منتشر می‌کنید، هر crate فضای کاری باید جداگونه منتشر بشه. مثل `cargo test`، می‌تونیم با فلگ `-p` و اسم crateای که می‌خوایم منتشرش کنیم، یه crate مشخص از فضای کاریمون رو منتشر کنیم.

برای تمرین بیشتر، یه crate `add_two` هم مثل crate `add_one` به این فضای کاری اضافه کنید!

وقتی پروژه‌تون بزرگ می‌شه، به استفاده از یه فضای کاری فکر کنید: بهتون اجازه می‌ده به‌جای یه تودهٔ بزرگ کد، با تیکه‌های کوچیک‌تر و قابل‌فهم‌تر کار کنید. تازه، نگه داشتن crateها توی یه فضای کاری می‌تونه هماهنگی بین crateها رو راحت‌تر کنه، اگه اغلب همزمان تغییر می‌کنن.
