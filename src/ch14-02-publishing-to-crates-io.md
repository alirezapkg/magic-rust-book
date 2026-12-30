<span id="publishing-a-crate-to-cratesio"></span>
## انتشار یه Crate توی Crates.io

تا الان از بسته‌های [crates.io](https://crates.io/)<!-- ignore --> به‌عنوان وابستگی پروژه‌مون استفاده کردیم، ولی می‌تونید با انتشار بسته‌های خودتون هم کدتون رو با بقیه به اشتراک بذارید. رجیستری crate توی [crates.io](https://crates.io/)<!-- ignore --> کد منبع بسته‌هاتون رو توزیع می‌کنه، پس بیشتر میزبان کدهای متن‌بازه.

راست و Cargo قابلیت‌هایی دارن که پیدا کردن و استفاده از بستهٔ منتشرشدهٔ شما رو برای بقیه راحت‌تر می‌کنن. اول دربارهٔ چندتا از این قابلیت‌ها حرف می‌زنیم و بعد توضیح می‌دیم چطور یه بسته رو منتشر کنید.

<span id="making-useful-documentation-comments"></span>
### نوشتن کامنت‌های مستندسازی به‌دردبخور

مستندسازی دقیق بسته‌هاتون به بقیهٔ کاربرها کمک می‌کنه بدونن چطور و کی ازشون استفاده کنن، پس ارزش داره برای نوشتن مستندات وقت بذارید. توی فصل ۳ گفتیم چطور با دو تا اسلش، `//`، روی کد راست کامنت بذاریم. راست یه نوع کامنت مخصوص مستندسازی هم داره که خیلی مناسب بهش می‌گن _کامنت مستندسازی_ (documentation comment) و مستندات HTML تولید می‌کنه. این HTML محتوای کامنت‌های مستندسازی آیتم‌های API عمومی رو نشون می‌ده و برای برنامه‌نویس‌هاییه که می‌خوان بدونن چطور از crate شما _استفاده_ کنن، نه اینکه crateتون چطور _پیاده‌سازی_ شده.

کامنت‌های مستندسازی به‌جای دو تا اسلش از سه تا اسلش، `///`، استفاده می‌کنن و از نشانه‌گذاری Markdown برای قالب‌بندی متن پشتیبانی می‌کنن. کامنت‌های مستندسازی رو دقیقاً قبل از آیتمی بذارید که مستندش می‌کنن. لیست 14-1 کامنت‌های مستندسازی یه تابع `add_one` توی crateای به اسم `my_crate` رو نشون می‌ده.

<Listing number="14-1" file-name="src/lib.rs" caption="یه کامنت مستندسازی برای یه تابع">

```rust,ignore
{{#rustdoc_include ../listings/ch14-more-about-cargo/listing-14-01/src/lib.rs}}
```

</Listing>

اینجا توضیح می‌دیم تابع `add_one` چی کار می‌کنه، یه بخش با عنوان `Examples` شروع می‌کنیم و بعد کدی میاریم که نشون می‌ده چطور از تابع `add_one` استفاده کنید. می‌تونیم با اجرای `cargo doc` از این کامنت مستندسازی، مستندات HTML تولید کنیم. این دستور ابزار `rustdoc` رو که همراه راست میاد اجرا می‌کنه و مستندات HTML تولیدشده رو توی پوشهٔ _target/doc_ می‌ذاره.

برای راحتی، اجرای `cargo doc --open` مستندات HTML crate فعلیتون (و همین‌طور مستندات همهٔ وابستگی‌های crateتون) رو می‌سازه و نتیجه رو توی مرورگر باز می‌کنه. برید سراغ تابع `add_one` تا ببینید متن کامنت‌های مستندسازی چطور نشون داده می‌شه، همون‌طور که توی شکل 14-1 می‌بینید.

<img alt="Rendered HTML documentation for the `add_one` function of `my_crate`" src="img/trpl14-01.png" class="center" />

<span class="caption">شکل 14-1: مستندات HTML برای تابع `add_one`</span>

<span id="commonly-used-sections"></span>
#### بخش‌هایی که معمولاً استفاده می‌شن

توی لیست 14-1 از عنوان Markdown `# Examples` استفاده کردیم تا توی HTML یه بخش با عنوان “Examples” بسازیم. این‌ها چندتا بخش دیگه هستن که نویسنده‌های crateها معمولاً توی مستنداتشون استفاده می‌کنن:

- **Panics**: این‌ها سناریوهایی هستن که توشون تابع مستندشده ممکنه panic کنه. کسایی که تابع رو فراخوانی می‌کنن و نمی‌خوان برنامه‌شون panic کنه، باید مطمئن بشن که توی این موقعیت‌ها تابع رو فراخوانی نمی‌کنن.
- **Errors**: اگه تابع یه `Result` برمی‌گردونه، توضیح دادن اینکه چه جور خطاهایی ممکنه رخ بده و چه شرایطی ممکنه باعث برگشتن اون خطاها بشه به کد فراخواننده کمک می‌کنه تا بتونه انواع مختلف خطا رو به شکل‌های مختلف مدیریت کنه.
- **Safety**: اگه فراخوانی تابع `unsafe` هست (توی فصل ۲۰ دربارهٔ ناامن بودن حرف می‌زنیم)، باید یه بخش باشه که توضیح بده چرا تابع ناامنه و بگه تابع انتظار داره کد فراخواننده چه شرط‌هایی رو رعایت کنه.

بیشتر کامنت‌های مستندسازی به همهٔ این بخش‌ها نیاز ندارن، ولی این یه چک‌لیست خوبه تا جنبه‌هایی از کدتون رو که کاربرها دوست دارن بدونن یادتون بیاره.

<span id="documentation-comments-as-tests"></span>
#### کامنت‌های مستندسازی به‌عنوان تست

اضافه کردن بلوک‌های کد نمونه به کامنت‌های مستندسازی می‌تونه نشون بده چطور از کتابخونه‌تون استفاده کنن و یه مزیت اضافه هم داره: اجرای `cargo test` کدهای نمونهٔ مستنداتتون رو به‌عنوان تست اجرا می‌کنه! هیچی بهتر از مستندات همراه با مثال نیست. ولی هیچی هم بدتر از مثال‌هایی نیست که کار نمی‌کنن، چون کد بعد از نوشتن مستندات عوض شده. اگه `cargo test` رو با مستندات تابع `add_one` از لیست 14-1 اجرا کنیم، توی نتیجهٔ تست‌ها یه بخش این شکلی می‌بینیم:

<!-- manual-regeneration
cd listings/ch14-more-about-cargo/listing-14-01/
cargo test
copy just the doc-tests section below
-->

```text
   Doc-tests my_crate

running 1 test
test src/lib.rs - add_one (line 5) ... ok

test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.27s
```

حالا اگه یا تابع یا مثال رو طوری تغییر بدیم که `assert_eq!` توی مثال panic کنه و دوباره `cargo test` رو اجرا کنیم، می‌بینیم که doc testها می‌فهمن مثال و کد دیگه با هم هماهنگ نیستن!

<!-- Old headings. Do not remove or links may break. -->

<a id="commenting-contained-items"></a>

<span id="contained-item-comments"></span>
#### کامنت‌های مربوط به آیتم دربرگیرنده

سبک کامنت مستندسازی `//!` به‌جای آیتم‌هایی که *بعد از* کامنت‌ها میان، مستندات رو به آیتمی اضافه می‌کنه که کامنت‌ها *داخلش* هستن. معمولاً از این کامنت‌های مستندسازی داخل فایل ریشهٔ crate (که طبق قرارداد _src/lib.rs_ هست) یا داخل یه ماژول استفاده می‌کنیم تا کل crate یا ماژول رو مستند کنیم.

مثلاً برای اضافه کردن مستنداتی که هدف crate `my_crate` رو که تابع `add_one` رو داره توضیح می‌ده، کامنت‌های مستندسازی‌ای رو که با `//!` شروع می‌شن به اول فایل _src/lib.rs_ اضافه می‌کنیم، همون‌طور که توی لیست 14-2 می‌بینید.

<Listing number="14-2" file-name="src/lib.rs" caption="مستندات برای کل crate `my_crate`">

```rust,ignore
{{#rustdoc_include ../listings/ch14-more-about-cargo/listing-14-02/src/lib.rs:here}}
```

</Listing>

دقت کنید که بعد از آخرین خطی که با `//!` شروع می‌شه هیچ کدی نیست. چون کامنت‌ها رو به‌جای `///` با `//!` شروع کردیم، داریم آیتمی رو مستند می‌کنیم که این کامنت *داخلشه*، نه آیتمی که *بعد از* این کامنت میاد. اینجا اون آیتم فایل _src/lib.rs_ هست که ریشهٔ crateه. این کامنت‌ها کل crate رو توضیح می‌دن.

وقتی `cargo doc --open` رو اجرا کنیم، این کامنت‌ها توی صفحهٔ اول مستندات `my_crate` بالای لیست آیتم‌های عمومی crate نشون داده می‌شن، همون‌طور که توی شکل 14-2 می‌بینید.

کامنت‌های مستندسازی داخل آیتم‌ها مخصوصاً برای توضیح crateها و ماژول‌ها به درد می‌خورن. ازشون برای توضیح هدف کلی چیزی که توش هستن استفاده کنید تا به کاربرهاتون کمک کنید سازمان‌دهی crate رو بفهمن.

<img alt="Rendered HTML documentation with a comment for the crate as a whole" src="img/trpl14-02.png" class="center" />

<span class="caption">شکل 14-2: مستندات تولیدشدهٔ `my_crate`، همراه کامنتی که کل crate رو توضیح می‌ده</span>

<!-- Old headings. Do not remove or links may break. -->

<a id="exporting-a-convenient-public-api-with-pub-use"></a>

<span id="exporting-a-convenient-public-api"></span>
### Export کردن یه API عمومی راحت

ساختار API عمومیتون موقع انتشار یه crate خیلی مهمه. کسایی که از crateتون استفاده می‌کنن به اندازهٔ شما با ساختارش آشنا نیستن و اگه crateتون سلسله‌مراتب ماژول بزرگی داشته باشه، ممکنه برای پیدا کردن بخش‌هایی که می‌خوان استفاده کنن به مشکل بخورن.

توی فصل ۷ گفتیم چطور با کلیدواژهٔ `pub` آیتم‌ها رو عمومی کنیم و چطور با کلیدواژهٔ `use` آیتم‌ها رو به scope بیاریم. ولی ساختاری که موقع توسعهٔ یه crate برای شما منطقیه، ممکنه برای کاربرهاتون خیلی راحت نباشه. شاید بخواید structهاتون رو توی یه سلسله‌مراتب چندسطحی سازمان‌دهی کنید، ولی اون‌وقت کسایی که می‌خوان از نوعی استفاده کنن که توی عمق سلسله‌مراتب تعریف کردید، ممکنه حتی نفهمن همچین نوعی وجود داره. ممکنه از اینکه مجبورن به‌جای `use my_crate::UsefulType;` بنویسن `use my_crate::some_module::another_module::UsefulType;` هم کلافه بشن.

خبر خوب اینه که اگه این ساختار برای کسایی که از یه کتابخونهٔ دیگه ازش استفاده می‌کنن راحت _نیست_، لازم نیست سازمان‌دهی داخلیتون رو به هم بریزید: به‌جاش می‌تونید با `pub use` آیتم‌ها رو re-export کنید تا یه ساختار عمومی متفاوت از ساختار خصوصیتون بسازید. *Re-export کردن* یه آیتم عمومی رو از یه جا می‌گیره و توی یه جای دیگه عمومی می‌کنه، انگار که همون‌جای دیگه تعریف شده.

مثلاً فرض کنید کتابخونه‌ای به اسم `art` برای مدل کردن مفاهیم هنری ساختیم. توی این کتابخونه دو تا ماژول هست: یه ماژول `kinds` که دو تا enum به اسم‌های `PrimaryColor` و `SecondaryColor` داره، و یه ماژول `utils` که یه تابع به اسم `mix` داره، همون‌طور که توی لیست 14-3 می‌بینید.

<Listing number="14-3" file-name="src/lib.rs" caption="یه کتابخونهٔ `art` با آیتم‌هایی که توی ماژول‌های `kinds` و `utils` سازمان‌دهی شدن">

```rust,noplayground,test_harness
{{#rustdoc_include ../listings/ch14-more-about-cargo/listing-14-03/src/lib.rs:here}}
```

</Listing>

شکل 14-3 نشون می‌ده صفحهٔ اول مستنداتی که `cargo doc` برای این crate تولید می‌کنه چه شکلیه.

<img alt="Rendered documentation for the `art` crate that lists the `kinds` and `utils` modules" src="img/trpl14-03.png" class="center" />

<span class="caption">شکل 14-3: صفحهٔ اول مستندات `art` که ماژول‌های `kinds` و `utils` رو فهرست می‌کنه</span>

دقت کنید که نه نوع‌های `PrimaryColor` و `SecondaryColor` توی صفحهٔ اول فهرست شدن و نه تابع `mix`. برای دیدنشون باید روی `kinds` و `utils` کلیک کنیم.

یه crate دیگه که به این کتابخونه وابسته‌ست به دستورهای `use`ای نیاز داره که آیتم‌ها رو از `art` به scope بیارن و ساختار ماژول فعلی رو هم مشخص کنن. لیست 14-4 یه مثال از crateای رو نشون می‌ده که از آیتم‌های `PrimaryColor` و `mix` از crate `art` استفاده می‌کنه.

<Listing number="14-4" file-name="src/main.rs" caption="یه crate که از آیتم‌های crate `art` با ساختار داخلی export‌شده‌ش استفاده می‌کنه">

```rust,ignore
{{#rustdoc_include ../listings/ch14-more-about-cargo/listing-14-04/src/main.rs}}
```

</Listing>

نویسندهٔ کد لیست 14-4 که از crate `art` استفاده می‌کنه، مجبور بوده بفهمه که `PrimaryColor` توی ماژول `kinds` هست و `mix` توی ماژول `utils`. ساختار ماژول crate `art` بیشتر به درد توسعه‌دهنده‌هایی می‌خوره که روی crate `art` کار می‌کنن تا کسایی که ازش استفاده می‌کنن. ساختار داخلی هیچ اطلاعات به‌دردبخوری به کسی که می‌خواد بفهمه چطور از crate `art` استفاده کنه نمی‌ده، بلکه بیشتر گیجش می‌کنه، چون توسعه‌دهنده‌هایی که ازش استفاده می‌کنن باید بفهمن کجا رو نگاه کنن و مجبورن اسم ماژول‌ها رو توی دستورهای `use` بنویسن.

برای حذف سازمان‌دهی داخلی از API عمومی، می‌تونیم کد crate `art` توی لیست 14-3 رو تغییر بدیم و دستورهای `pub use` اضافه کنیم تا آیتم‌ها رو توی بالاترین سطح re-export کنیم، همون‌طور که توی لیست 14-5 می‌بینید.

<Listing number="14-5" file-name="src/lib.rs" caption="اضافه کردن دستورهای `pub use` برای re-export کردن آیتم‌ها">

```rust,ignore
{{#rustdoc_include ../listings/ch14-more-about-cargo/listing-14-05/src/lib.rs:here}}
```

</Listing>

مستندات APIای که `cargo doc` برای این crate تولید می‌کنه حالا re-exportها رو توی صفحهٔ اول فهرست می‌کنه و بهشون لینک می‌ده، همون‌طور که توی شکل 14-4 می‌بینید. این‌طوری پیدا کردن نوع‌های `PrimaryColor` و `SecondaryColor` و تابع `mix` راحت‌تر می‌شه.

<img alt="Rendered documentation for the `art` crate with the re-exports on the front page" src="img/trpl14-04.png" class="center" />

<span class="caption">شکل 14-4: صفحهٔ اول مستندات `art` که re-exportها رو فهرست می‌کنه</span>

کاربرهای crate `art` هنوز هم می‌تونن ساختار داخلی لیست 14-3 رو ببینن و همون‌طور که توی لیست 14-4 نشون دادیم ازش استفاده کنن، یا می‌تونن از ساختار راحت‌تر لیست 14-5 استفاده کنن، همون‌طور که توی لیست 14-6 می‌بینید.

<Listing number="14-6" file-name="src/main.rs" caption="برنامه‌ای که از آیتم‌های re-export‌شدهٔ crate `art` استفاده می‌کنه">

```rust,ignore
{{#rustdoc_include ../listings/ch14-more-about-cargo/listing-14-06/src/main.rs:here}}
```

</Listing>

وقتی ماژول‌های تودرتوی زیادی هست، re-export کردن نوع‌ها توی بالاترین سطح با `pub use` می‌تونه تأثیر زیادی روی تجربهٔ کسایی بذاره که از crate استفاده می‌کنن. یه کاربرد رایج دیگهٔ `pub use`، re-export کردن تعریف‌های یه وابستگی توی crate فعلیه تا تعریف‌های اون crate بخشی از API عمومی crate شما بشن.

ساختن یه ساختار به‌دردبخور برای API عمومی بیشتر هنره تا علم، و می‌تونید چند بار بازبینیش کنید تا APIای رو پیدا کنید که برای کاربرهاتون بهتره. انتخاب `pub use` توی اینکه crateتون رو از داخل چطور ساختار بدید بهتون انعطاف می‌ده و اون ساختار داخلی رو از چیزی که به کاربرها نشون می‌دید جدا می‌کنه. کد بعضی از crateهایی رو که نصب کردید نگاه کنید تا ببینید ساختار داخلیشون با API عمومیشون فرق داره یا نه.

<span id="setting-up-a-cratesio-account"></span>
### ساختن حساب Crates.io

قبل از اینکه بتونید crateای منتشر کنید، باید یه حساب توی [crates.io](https://crates.io/)<!-- ignore --> بسازید و یه API token بگیرید. برای این کار، برید به صفحهٔ اصلی [crates.io](https://crates.io/)<!-- ignore --> و با یه حساب GitHub وارد بشید. (حساب GitHub فعلاً اجباریه، ولی شاید سایت در آینده از راه‌های دیگه‌ای هم برای ساختن حساب پشتیبانی کنه.) وقتی وارد شدید، برید به تنظیمات حسابتون توی [https://crates.io/me/](https://crates.io/me/)<!-- ignore --> و API keyتون رو بگیرید. بعد دستور `cargo login` رو اجرا کنید و وقتی ازتون خواست، API keyتون رو paste کنید، این‌طوری:

```console
$ cargo login
abcdefghijklmnopqrstuvwxyz012345
```

این دستور API tokenتون رو به Cargo می‌ده و به‌صورت محلی توی _~/.cargo/credentials.toml_ ذخیره‌ش می‌کنه. دقت کنید که این token محرمانه‌ست: با هیچ‌کس دیگه‌ای به اشتراک نذاریدش. اگه به هر دلیلی با کسی به اشتراکش گذاشتید، باید باطلش کنید و یه token جدید توی [crates.io](https://crates.io/)<!-- ignore --> بسازید.

<span id="adding-metadata-to-a-new-crate"></span>
### اضافه کردن Metadata به یه Crate جدید

فرض کنید یه crate دارید که می‌خواید منتشرش کنید. قبل از انتشار، باید یه مقدار metadata به بخش `[package]` فایل _Cargo.toml_ crateتون اضافه کنید.

crateتون به یه اسم یکتا نیاز داره. وقتی دارید محلی روی یه crate کار می‌کنید، هر اسمی که دوست دارید می‌تونید روش بذارید. ولی اسم crateها توی [crates.io](https://crates.io/)<!-- ignore --> به هر کی زودتر برسه داده می‌شه. وقتی یه اسم گرفته شد، هیچ‌کس دیگه‌ای نمی‌تونه crateای با اون اسم منتشر کنه. قبل از اینکه بخواید یه crate رو منتشر کنید، اسمی رو که می‌خواید جستجو کنید. اگه اون اسم استفاده شده بود، باید یه اسم دیگه پیدا کنید و field `name` رو توی فایل _Cargo.toml_ زیر بخش `[package]` ویرایش کنید تا از اسم جدید برای انتشار استفاده بشه، این‌طوری:

<span class="filename">Filename: Cargo.toml</span>

```toml
[package]
name = "guessing_game"
```

حتی اگه یه اسم یکتا انتخاب کرده باشید، وقتی توی این مرحله `cargo publish` رو برای انتشار crate اجرا کنید، یه هشدار و بعدش یه خطا می‌گیرید:

<!-- manual-regeneration
Create a new package with an unregistered name, making no further modifications
  to the generated package, so it is missing the description and license fields.
cargo publish
copy just the relevant lines below
-->

```console
$ cargo publish
    Updating crates.io index
warning: manifest has no description, license, license-file, documentation, homepage or repository.
See https://doc.rust-lang.org/cargo/reference/manifest.html#package-metadata for more info.
--snip--
error: failed to publish to registry at https://crates.io

Caused by:
  the remote server responded with an error (status 400 Bad Request): missing or empty metadata fields: description, license. Please see https://doc.rust-lang.org/cargo/reference/manifest.html for more information on configuring these fields
```

خطا می‌گیرید چون یه مقدار اطلاعات مهم کمه: توضیحات و مجوز لازمه تا بقیه بدونن crateتون چی کار می‌کنه و با چه شرایطی می‌تونن ازش استفاده کنن. توی _Cargo.toml_ یه توضیح (description) یکی دو جمله‌ای اضافه کنید، چون همراه crateتون توی نتایج جستجو میاد. برای field `license` باید یه _مقدار شناسهٔ مجوز_ (license identifier value) بدید. [Linux Foundation’s Software Package Data Exchange (SPDX)][spdx] شناسه‌هایی رو که می‌تونید برای این مقدار استفاده کنید فهرست کرده. مثلاً برای اینکه مشخص کنید crateتون رو تحت مجوز MIT منتشر کردید، شناسهٔ `MIT` رو اضافه کنید:

<span class="filename">Filename: Cargo.toml</span>

```toml
[package]
name = "guessing_game"
license = "MIT"
```

اگه می‌خواید از مجوزی استفاده کنید که توی SPDX نیست، باید متن اون مجوز رو توی یه فایل بذارید، فایل رو توی پروژه‌تون بیارید و بعد به‌جای کلید `license` از `license-file` استفاده کنید تا اسم اون فایل رو مشخص کنید.

راهنمایی دربارهٔ اینکه کدوم مجوز برای پروژه‌تون مناسبه از موضوع این کتاب خارجه. خیلی‌ها توی جامعهٔ راست پروژه‌هاشون رو مثل خود راست، با مجوز دوگانهٔ `MIT OR Apache-2.0` منتشر می‌کنن. این کار نشون می‌ده که می‌تونید چندتا شناسهٔ مجوز رو هم که با `OR` جدا شدن مشخص کنید تا پروژه‌تون چندتا مجوز داشته باشه.

با اضافه شدن یه اسم یکتا، نسخه، توضیحات و مجوز، فایل _Cargo.toml_ پروژه‌ای که آمادهٔ انتشاره ممکنه این شکلی باشه:

<span class="filename">Filename: Cargo.toml</span>

```toml
[package]
name = "guessing_game"
version = "0.1.0"
edition = "2024"
description = "A fun game where you guess what number the computer has chosen."
license = "MIT OR Apache-2.0"

[dependencies]
```

[مستندات Cargo](https://doc.rust-lang.org/cargo/) metadataهای دیگه‌ای رو که می‌تونید مشخص کنید توضیح می‌ده تا بقیه بتونن راحت‌تر crateتون رو پیدا کنن و ازش استفاده کنن.

<span id="publishing-to-cratesio"></span>
### انتشار توی Crates.io

حالا که حساب ساختید، API tokenتون رو ذخیره کردید، برای crateتون یه اسم انتخاب کردید و metadata لازم رو مشخص کردید، آمادهٔ انتشارید! انتشار یه crate، یه نسخهٔ مشخص رو توی [crates.io](https://crates.io/)<!-- ignore --> آپلود می‌کنه تا بقیه ازش استفاده کنن.

حواستون باشه، چون انتشار _دائمیه_. اون نسخه هیچ‌وقت نمی‌تونه بازنویسی بشه و کد رو هم جز توی شرایط خاصی نمی‌شه حذف کرد. یکی از هدف‌های اصلی Crates.io اینه که یه آرشیو دائمی از کد باشه تا build همهٔ پروژه‌هایی که به crateهای crates.io وابسته هستن همیشه کار کنه. اجازهٔ حذف نسخه‌ها رسیدن به این هدف رو غیرممکن می‌کنه. ولی هیچ محدودیتی توی تعداد نسخه‌هایی که می‌تونید از crateتون منتشر کنید نیست.

دستور `cargo publish` رو دوباره اجرا کنید. این بار باید موفق بشه:

<!-- manual-regeneration
go to some valid crate, publish a new version
cargo publish
copy just the relevant lines below
-->

```console
$ cargo publish
    Updating crates.io index
   Packaging guessing_game v0.1.0 (file:///projects/guessing_game)
     Packaged 6 files, 1.2KiB (895.0B compressed)
    Verifying guessing_game v0.1.0 (file:///projects/guessing_game)
    Compiling guessing_game v0.1.0
(file:///projects/guessing_game/target/package/guessing_game-0.1.0)
     Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.19s
    Uploading guessing_game v0.1.0 (file:///projects/guessing_game)
     Uploaded guessing_game v0.1.0 to registry `crates-io`
note: waiting for `guessing_game v0.1.0` to be available at registry
`crates-io`.
You may press ctrl-c to skip waiting; the crate should be available shortly.
    Published guessing_game v0.1.0 at registry `crates-io`
```

تبریک! حالا کدتون رو با جامعهٔ راست به اشتراک گذاشتید و هر کسی می‌تونه راحت crateتون رو به‌عنوان وابستگی به پروژه‌ش اضافه کنه.

<span id="publishing-a-new-version-of-an-existing-crate"></span>
### انتشار یه نسخهٔ جدید از یه Crate موجود

وقتی توی crateتون تغییراتی دادید و آماده‌اید یه نسخهٔ جدید منتشر کنید، مقدار `version` رو توی فایل *Cargo.toml*تون عوض کنید و دوباره منتشر کنید. از [قاعده‌های Semantic Versioning][semver] استفاده کنید تا بر اساس نوع تغییرهایی که دادید تصمیم بگیرید شمارهٔ نسخهٔ مناسب بعدی چیه. بعد `cargo publish` رو اجرا کنید تا نسخهٔ جدید آپلود بشه.

<!-- Old headings. Do not remove or links may break. -->

<a id="removing-versions-from-cratesio-with-cargo-yank"></a>
<a id="deprecating-versions-from-cratesio-with-cargo-yank"></a>

<span id="deprecating-versions-from-cratesio"></span>
### کنار گذاشتن نسخه‌ها از Crates.io

با اینکه نمی‌تونید نسخه‌های قبلی یه crate رو حذف کنید، می‌تونید نذارید پروژه‌های بعدی اون‌ها رو به‌عنوان وابستگی جدید اضافه کنن. این وقتی به درد می‌خوره که یه نسخه از crate به هر دلیلی خراب باشه. توی این موقعیت‌ها، Cargo از yank کردن یه نسخهٔ crate پشتیبانی می‌کنه.

_Yank کردن_ یه نسخه نمی‌ذاره پروژه‌های جدید به اون نسخه وابسته بشن، ولی به همهٔ پروژه‌های موجودی که بهش وابسته هستن اجازه می‌ده ادامه بدن. در اصل، yank یعنی همهٔ پروژه‌هایی که _Cargo.lock_ دارن خراب نمی‌شن و هر فایل _Cargo.lock_ که در آینده تولید بشه از نسخهٔ yank‌شده استفاده نمی‌کنه.

برای yank کردن یه نسخه از یه crate، توی پوشهٔ crateای که قبلاً منتشر کردید `cargo yank` رو اجرا کنید و مشخص کنید کدوم نسخه رو می‌خواید yank کنید. مثلاً اگه یه crate به اسم `guessing_game` با نسخهٔ 1.0.1 منتشر کرده باشیم و بخوایم yankش کنیم، توی پوشهٔ پروژهٔ `guessing_game` این رو اجرا می‌کنیم:

<!-- manual-regeneration:
cargo yank carol-test --version 2.1.0
cargo yank carol-test --version 2.1.0 --undo
-->

```console
$ cargo yank --vers 1.0.1
    Updating crates.io index
        Yank guessing_game@1.0.1
```

با اضافه کردن `--undo` به دستور، می‌تونید یه yank رو برگردونید و دوباره اجازه بدید پروژه‌ها به یه نسخه وابسته بشن:

```console
$ cargo yank --vers 1.0.1 --undo
    Updating crates.io index
      Unyank guessing_game@1.0.1
```

yank هیچ کدی رو _حذف نمی‌کنه_. مثلاً نمی‌تونه اطلاعات محرمانه‌ای رو که اتفاقی آپلود شده حذف کنه. اگه همچین اتفاقی افتاد، باید فوراً اون اطلاعات محرمانه رو عوض کنید.

[spdx]: https://spdx.org/licenses/
[semver]: https://semver.org/
