<span id="appendix-d-useful-development-tools"></span>
## پیوست D: ابزارهای به‌دردبخور توسعه

توی این پیوست دربارهٔ چندتا ابزار توسعهٔ به‌دردبخور حرف می‌زنیم که پروژهٔ راست فراهم می‌کنه. قالب‌بندی خودکار، راه‌های سریع برای درست کردن هشدارها، یه linter و یکپارچه شدن با IDEها رو می‌بینیم.

<span id="automatic-formatting-with-rustfmt"></span>
### قالب‌بندی خودکار با `rustfmt`

ابزار `rustfmt` کدتون رو بر اساس سبک کدنویسی جامعهٔ راست مرتب می‌کنه. خیلی از پروژه‌های گروهی از `rustfmt` استفاده می‌کنن تا سر اینکه موقع نوشتن راست از کدوم سبک استفاده کنن بحث نشه: همه کدشون رو با این ابزار مرتب می‌کنن.

نصب راست به‌طور پیش‌فرض `rustfmt` رو هم داره، پس باید برنامه‌های `rustfmt` و `cargo-fmt` از قبل روی سیستمتون باشن. این دو تا دستور شبیه `rustc` و `cargo` هستن، یعنی `rustfmt` کنترل دقیق‌تری می‌ده و `cargo-fmt` قراردادهای پروژه‌ای که از Cargo استفاده می‌کنه رو می‌فهمه. برای مرتب کردن هر پروژهٔ Cargo این رو بزنید:

```console
$ cargo fmt
```

با اجرای این دستور همهٔ کد راست توی crate فعلی دوباره مرتب می‌شه. این کار فقط باید سبک کد رو عوض کنه، نه معنای کد رو. برای اطلاعات بیشتر دربارهٔ `rustfmt`، [مستنداتش][rustfmt] رو ببینید.

<span id="fix-your-code-with-rustfix"></span>
### درست کردن کد با `rustfix`

ابزار `rustfix` همراه نصب راست میاد و می‌تونه خودکار هشدارهای کامپایلری که راه روشنی برای درست کردن مشکل دارن رو درست کنه، راهی که احتمالاً همون چیزیه که می‌خواید. احتمالاً قبلاً هشدارهای کامپایلر رو دیدید. مثلاً این کد رو در نظر بگیرید:

<span class="filename">Filename: src/main.rs</span>

```rust
fn main() {
    let mut x = 42;
    println!("{x}");
}
```

اینجا متغیر `x` رو mutable تعریف کردیم، ولی هیچ‌وقت واقعاً تغییرش نمی‌دیم. راست درباره‌ش بهمون هشدار می‌ده:

```console
$ cargo build
   Compiling myprogram v0.1.0 (file:///projects/myprogram)
warning: variable does not need to be mutable
 --> src/main.rs:2:9
  |
2 |     let mut x = 0;
  |         ----^
  |         |
  |         help: remove this `mut`
  |
  = note: `#[warn(unused_mut)]` on by default
```

هشدار پیشنهاد می‌کنه که کلیدواژهٔ `mut` رو حذف کنیم. می‌تونیم با ابزار `rustfix` و اجرای دستور `cargo fix` اون پیشنهاد رو خودکار اعمال کنیم:

```console
$ cargo fix
    Checking myprogram v0.1.0 (file:///projects/myprogram)
      Fixing src/main.rs (1 fix)
    Finished dev [unoptimized + debuginfo] target(s) in 0.59s
```

وقتی دوباره به _src/main.rs_ نگاه کنیم، می‌بینیم که `cargo fix` کد رو تغییر داده:

<span class="filename">Filename: src/main.rs</span>

```rust
fn main() {
    let x = 42;
    println!("{x}");
}
```

متغیر `x` حالا immutable هست و هشدار دیگه نشون داده نمی‌شه.

می‌تونید با دستور `cargo fix` کدتون رو بین ویرایش‌های (editions) مختلف راست
هم منتقل کنید. دربارهٔ ویرایش‌ها توی [پیوست E][editions]<!-- ignore --> حرف
زدیم.

<span id="more-lints-with-clippy"></span>
### Lintهای بیشتر با Clippy

ابزار Clippy یه مجموعه از lintهاست که کدتون رو تحلیل می‌کنه تا بتونید اشتباه‌های رایج رو پیدا کنید و کد راستتون رو بهتر کنید. Clippy همراه نصب استاندارد راست میاد.

برای اجرای lintهای Clippy روی هر پروژهٔ Cargo این رو بزنید:

```console
$ cargo clippy
```

مثلاً فرض کنید برنامه‌ای می‌نویسید که از یه مقدار تقریبی برای یه ثابت ریاضی مثل pi استفاده می‌کنه، مثل این برنامه:

<Listing file-name="src/main.rs">

```rust
fn main() {
    let x = 3.1415;
    let r = 8.0;
    println!("the area of the circle is {}", x * r * r);
}
```

</Listing>

اجرای `cargo clippy` روی این پروژه این خطا رو می‌ده:

```text
error: approximate value of `f{32, 64}::consts::PI` found
 --> src/main.rs:2:13
  |
2 |     let x = 3.1415;
  |             ^^^^^^
  |
  = note: `#[deny(clippy::approx_constant)]` on by default
  = help: consider using the constant directly
  = help: for further information visit https://rust-lang.github.io/rust-clippy/master/index.html#approx_constant
```

این خطا بهتون می‌گه که راست از قبل یه ثابت `PI` دقیق‌تر تعریف کرده و اگه از اون ثابت استفاده کنید، برنامه‌تون درست‌تر می‌شه. بعدش کدتون رو تغییر می‌دید تا از ثابت `PI` استفاده کنه.

کد زیر هیچ خطا یا هشداری از Clippy نمی‌گیره:

<Listing file-name="src/main.rs">

```rust
fn main() {
    let x = std::f64::consts::PI;
    let r = 8.0;
    println!("the area of the circle is {}", x * r * r);
}
```

</Listing>

برای اطلاعات بیشتر دربارهٔ Clippy، [مستنداتش][clippy] رو ببینید.

<span id="ide-integration-using-rust-analyzer"></span>
### یکپارچه شدن با IDE با `rust-analyzer`

برای کمک به یکپارچه شدن با IDE، جامعهٔ راست استفاده از
[`rust-analyzer`][rust-analyzer]<!-- ignore --> رو توصیه می‌کنه. این ابزار
یه مجموعه از ابزارهای کامپایلرمحوره که به [Language Server
Protocol][lsp]<!-- ignore --> حرف می‌زنن، که مشخصاتی برای ارتباط IDEها و
زبان‌های برنامه‌نویسی با همدیگه‌ست. کلاینت‌های مختلفی می‌تونن از
`rust-analyzer` استفاده کنن، مثل [پلاگین Rust analyzer برای Visual Studio
Code][vscode].

برای راهنمای نصب، [صفحهٔ اصلی][rust-analyzer]<!-- ignore --> پروژهٔ `rust-analyzer` رو ببینید و بعد پشتیبانی از language server رو توی IDE خودتون نصب کنید. IDEتون قابلیت‌هایی مثل تکمیل خودکار، پریدن به تعریف و نشون دادن خطاها داخل خود کد رو پیدا می‌کنه.

[rustfmt]: https://github.com/rust-lang/rustfmt
[editions]: appendix-05-editions.md
[clippy]: https://github.com/rust-lang/rust-clippy
[rust-analyzer]: https://rust-analyzer.github.io
[lsp]: http://langserver.org/
[vscode]: https://marketplace.visualstudio.com/items?itemName=rust-lang.rust-analyzer
