<!-- Old headings. Do not remove or links may break. -->

<a id="installing-binaries-from-cratesio-with-cargo-install"></a>

<span id="installing-binaries-with-cargo-install"></span>
## نصب Binaryها با `cargo install`

دستور `cargo install` بهتون اجازه می‌ده binary crateها رو محلی نصب کنید و ازشون استفاده کنید. این قرار نیست جای بسته‌های سیستم رو بگیره؛ قراره یه راه راحت برای توسعه‌دهنده‌های راست باشه تا ابزارهایی رو که بقیه توی [crates.io](https://crates.io/)<!-- ignore --> به اشتراک گذاشتن نصب کنن. دقت کنید که فقط می‌تونید بسته‌هایی رو نصب کنید که _binary target_ دارن. _binary target_ همون برنامهٔ قابل اجراییه که وقتی crate یه فایل _src/main.rs_ یا یه فایل دیگه داشته باشه که به‌عنوان binary مشخص شده ساخته می‌شه؛ برعکس _library target_ که خودش تنهایی قابل اجرا نیست ولی برای استفاده داخل برنامه‌های دیگه مناسبه. معمولاً crateها توی فایل README خودشون نوشتن که crate یه کتابخونه‌ست، _binary target_ داره یا هر دو.

همهٔ binaryهایی که با `cargo install` نصب می‌شن توی پوشهٔ _bin_ ریشهٔ نصب ذخیره می‌شن. اگه راست رو با _rustup.rs_ نصب کردید و هیچ پیکربندی سفارشی‌ای ندارید، این پوشه *$HOME/.cargo/bin* هست. مطمئن بشید این پوشه توی `$PATH`تون هست تا بتونید برنامه‌هایی رو که با `cargo install` نصب کردید اجرا کنید.

مثلاً توی فصل ۱۲ گفتیم که یه پیاده‌سازی راستی از ابزار `grep` به اسم `ripgrep` برای جستجوی فایل‌ها هست. برای نصب `ripgrep` می‌تونیم این رو اجرا کنیم:

<!-- manual-regeneration
cargo install something you don't have, copy relevant output below
-->

```console
$ cargo install ripgrep
    Updating crates.io index
  Downloaded ripgrep v14.1.1
  Downloaded 1 crate (213.6 KB) in 0.40s
  Installing ripgrep v14.1.1
--snip--
   Compiling grep v0.3.2
    Finished `release` profile [optimized + debuginfo] target(s) in 6.73s
  Installing ~/.cargo/bin/rg
   Installed package `ripgrep v14.1.1` (executable `rg`)
```

خط یکی مونده به آخر خروجی، محل و اسم binary نصب‌شده رو نشون می‌ده که برای `ripgrep`، `rg` هست. همون‌طور که گفتیم، تا وقتی پوشهٔ نصب توی `$PATH`تون باشه، می‌تونید `rg --help` رو اجرا کنید و از یه ابزار سریع‌تر و راستی‌تر برای جستجوی فایل‌ها استفاده کنید!
