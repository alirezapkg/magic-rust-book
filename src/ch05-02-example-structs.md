<span id="an-example-program-using-structs"></span>
## یه برنامهٔ نمونه با استفاده از Structها

برای اینکه بفهمیم کی ممکنه بخوایم از struct استفاده کنیم، بیاید یه برنامه بنویسیم که مساحت یه مستطیل رو حساب کنه. اول با متغیرهای تکی شروع می‌کنیم و بعد برنامه رو کم‌کم بازسازی (refactor) می‌کنیم تا به‌جاشون از struct استفاده کنه.

بیاید با Cargo یه پروژهٔ باینری جدید به اسم _rectangles_ بسازیم که عرض و ارتفاع یه مستطیل رو به پیکسل می‌گیره و مساحتش رو حساب می‌کنه. لیست 5-8 یه برنامهٔ کوتاه رو نشون می‌ده که توی _src/main.rs_ پروژه‌مون به یه روش دقیقاً همین کار رو می‌کنه.

<Listing number="5-8" file-name="src/main.rs" caption="حساب کردن مساحت مستطیلی که با متغیرهای جداگانهٔ عرض و ارتفاع مشخص شده">

```rust
{{#rustdoc_include ../listings/ch05-using-structs-to-structure-related-data/listing-05-08/src/main.rs:all}}
```

</Listing>

حالا این برنامه رو با `cargo run` اجرا کنید:

```console
{{#include ../listings/ch05-using-structs-to-structure-related-data/listing-05-08/output.txt}}
```

این کد با فراخوانی تابع `area` با هر دو بُعد، مساحت مستطیل رو درست حساب می‌کنه، ولی می‌تونیم کاری کنیم که واضح‌تر و خواناتر بشه.

مشکل این کد توی signature تابع `area` معلومه:

```rust,ignore
{{#rustdoc_include ../listings/ch05-using-structs-to-structure-related-data/listing-05-08/src/main.rs:here}}
```

تابع `area` قراره مساحت یه مستطیل رو حساب کنه، ولی تابعی که نوشتیم دو تا پارامتر داره و هیچ‌جای برنامه معلوم نیست که این پارامترها به هم مربوطن. اگه عرض و ارتفاع رو کنار هم می‌ذاشتیم، خواناتر و مدیریتش راحت‌تر می‌شد. یه راه این کار رو قبلاً توی بخش [«نوع Tuple»][the-tuple-type]<!-- ignore --> توی فصل ۳ دیدیم: استفاده از tuple.

<span id="refactoring-with-tuples"></span>
### بازسازی با Tupleها

لیست 5-9 یه نسخهٔ دیگه از برنامه‌مون رو نشون می‌ده که از tuple استفاده می‌کنه.

<Listing number="5-9" file-name="src/main.rs" caption="مشخص کردن عرض و ارتفاع مستطیل با یه tuple">

```rust
{{#rustdoc_include ../listings/ch05-using-structs-to-structure-related-data/listing-05-09/src/main.rs}}
```

</Listing>

از یه نظر این برنامه بهتره. tupleها بهمون اجازه می‌دن یه کم ساختار اضافه کنیم و حالا فقط یه آرگومان پاس می‌دیم. ولی از یه نظر دیگه این نسخه کمتر واضحه: tupleها برای عنصرهاشون اسم ندارن، پس باید با index به بخش‌های tuple دسترسی پیدا کنیم و این محاسبه‌مون رو نامشخص‌تر می‌کنه.

برای حساب کردن مساحت، جابه‌جا گرفتن عرض و ارتفاع مهم نیست، ولی اگه بخوایم مستطیل رو روی صفحه بکشیم مهم می‌شه! باید یادمون بمونه که `width` توی tuple همون index `0` هست و `height` همون index `1`. اگه کس دیگه‌ای بخواد از کدمون استفاده کنه، فهمیدن و یادش موندن این موضوع از این هم سخت‌تره. چون معنی داده‌مون رو توی کد منتقل نکردیم، حالا راحت‌تر ممکنه خطا پیش بیاد.

<!-- Old headings. Do not remove or links may break. -->

<a id="refactoring-with-structs-adding-more-meaning"></a>

<span id="refactoring-with-structs"></span>
### بازسازی با Structها

با structها به داده برچسب می‌زنیم و این‌طوری بهش معنی می‌دیم. می‌تونیم tupleای رو که استفاده می‌کنیم به یه struct تبدیل کنیم که هم کلش اسم داره و هم بخش‌هاش، همون‌طور که توی لیست 5-10 می‌بینید.

<Listing number="5-10" file-name="src/main.rs" caption="تعریف struct `Rectangle`">

```rust
{{#rustdoc_include ../listings/ch05-using-structs-to-structure-related-data/listing-05-10/src/main.rs}}
```

</Listing>

اینجا یه struct تعریف کردیم و اسمش رو `Rectangle` گذاشتیم. داخل آکولادها، fieldهای `width` و `height` رو تعریف کردیم که نوع هر دو `u32` هست. بعد توی `main` یه نمونهٔ مشخص از `Rectangle` با عرض `30` و ارتفاع `50` ساختیم.

حالا تابع `area` با یه پارامتر تعریف شده که اسمش رو `rectangle` گذاشتیم و نوعش یه قرض immutable از یه نمونهٔ struct `Rectangle` هست. همون‌طور که توی فصل ۴ گفتیم، می‌خوایم struct رو قرض بگیریم، نه اینکه مالکیتش رو بگیریم. این‌طوری `main` مالکیتش رو نگه می‌داره و می‌تونه همچنان از `rect1` استفاده کنه؛ برای همین هم توی signature تابع و هم جایی که تابع رو فراخوانی می‌کنیم از `&` استفاده کردیم.

تابع `area` به fieldهای `width` و `height` نمونهٔ `Rectangle` دسترسی پیدا می‌کنه (دقت کنید که دسترسی به fieldهای یه نمونهٔ قرض‌گرفته‌شده مقدار fieldها رو move نمی‌کنه، برای همین زیاد می‌بینید که structها قرض گرفته می‌شن). حالا signature تابع `area` دقیقاً همون چیزی رو می‌گه که منظورمونه: مساحت `Rectangle` رو با fieldهای `width` و `height` حساب کن. این نشون می‌ده که width و height به هم مربوطن و به‌جای indexهای `0` و `1` توی tuple، برای مقدارها اسم‌های گویا می‌ذاره. این از نظر وضوح یه برد حسابیه.

<!-- Old headings. Do not remove or links may break. -->

<a id="adding-useful-functionality-with-derived-traits"></a>

<span id="adding-functionality-with-derived-traits"></span>
### اضافه کردن قابلیت با Derived Traitها

خوب می‌شد اگه موقع دیباگ برنامه می‌تونستیم یه نمونهٔ `Rectangle` رو چاپ کنیم و مقدار همهٔ fieldهاش رو ببینیم. لیست 5-11 سعی می‌کنه مثل فصل‌های قبل از ماکروی [`println!`][println]<!-- ignore --> استفاده کنه. ولی این کار نمی‌کنه.

<Listing number="5-11" file-name="src/main.rs" caption="تلاش برای چاپ کردن یه نمونهٔ `Rectangle`">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch05-using-structs-to-structure-related-data/listing-05-11/src/main.rs}}
```

</Listing>

وقتی این کد رو کامپایل می‌کنیم، خطایی می‌گیریم که پیام اصلیش اینه:

```text
{{#include ../listings/ch05-using-structs-to-structure-related-data/listing-05-11/output.txt:3}}
```

ماکروی `println!` می‌تونه انواع مختلفی از فرمت‌دهی رو انجام بده و به‌طور پیش‌فرض، آکولادها به `println!` می‌گن از فرمت‌دهی‌ای به اسم `Display` استفاده کنه: خروجی‌ای که مستقیم برای کاربر نهاییه. نوع‌های primitive که تا الان دیدیم به‌طور پیش‌فرض `Display` رو پیاده‌سازی کردن، چون فقط یه راه هست که بخواید `1` یا هر نوع primitive دیگه‌ای رو به کاربر نشون بدید. ولی توی structها اینکه `println!` باید خروجی رو چطور فرمت کنه کمتر واضحه، چون حالت‌های نمایش بیشتری هست: کاما می‌خواید یا نه؟ می‌خواید آکولادها چاپ بشن؟ همهٔ fieldها نشون داده بشن؟ به خاطر این ابهام، راست سعی نمی‌کنه حدس بزنه چی می‌خوایم، و structها پیاده‌سازی آماده‌ای از `Display` ندارن که با `println!` و placeholder `{}` استفاده بشه.

اگه خوندن خطاها رو ادامه بدیم، به این یادداشت مفید می‌رسیم:

```text
{{#include ../listings/ch05-using-structs-to-structure-related-data/listing-05-11/output.txt:9:10}}
```

بیاید امتحانش کنیم! فراخوانی ماکروی `println!` حالا این شکلی می‌شه: `println!("rect1 is {rect1:?}");`. گذاشتن `:?` داخل آکولادها به `println!` می‌گه که می‌خوایم از فرمت خروجی‌ای به اسم `Debug` استفاده کنیم. trait `Debug` بهمون اجازه می‌ده structمون رو به شکلی چاپ کنیم که به درد توسعه‌دهنده‌ها بخوره و موقع دیباگ کد مقدارش رو ببینیم.

کد رو با این تغییر کامپایل کنید. ای بابا! باز هم خطا می‌گیریم:

```text
{{#include ../listings/ch05-using-structs-to-structure-related-data/output-only-01-debug/output.txt:3}}
```

ولی باز کامپایلر یه یادداشت مفید بهمون می‌ده:

```text
{{#include ../listings/ch05-using-structs-to-structure-related-data/output-only-01-debug/output.txt:9:10}}
```

راست _واقعاً_ قابلیت چاپ اطلاعات دیباگ رو داره، ولی باید خودمون صریح فعالش کنیم تا برای structمون در دسترس باشه. برای این کار، درست قبل از تعریف struct، attribute بیرونی `#[derive(Debug)]` رو اضافه می‌کنیم، همون‌طور که توی لیست 5-12 می‌بینید.

<Listing number="5-12" file-name="src/main.rs" caption="اضافه کردن attribute برای derive کردن trait `Debug` و چاپ نمونهٔ `Rectangle` با فرمت دیباگ">

```rust
{{#rustdoc_include ../listings/ch05-using-structs-to-structure-related-data/listing-05-12/src/main.rs}}
```

</Listing>

حالا وقتی برنامه رو اجرا کنیم، خطایی نمی‌گیریم و این خروجی رو می‌بینیم:

```console
{{#include ../listings/ch05-using-structs-to-structure-related-data/listing-05-12/output.txt}}
```

عالیه! خوشگل‌ترین خروجی دنیا نیست، ولی مقدار همهٔ fieldهای این نمونه رو نشون می‌ده که موقع دیباگ حتماً کمک می‌کنه. وقتی structهای بزرگ‌تری داریم، بهتره خروجی خوندنش یه کم راحت‌تر باشه؛ این‌جور وقت‌ها می‌تونیم توی رشتهٔ `println!` به‌جای `{:?}` از `{:#?}` استفاده کنیم. توی این مثال، استفاده از سبک `{:#?}` این خروجی رو می‌ده:

```console
{{#include ../listings/ch05-using-structs-to-structure-related-data/output-only-02-pretty-debug/output.txt}}
```

یه راه دیگه برای چاپ یه مقدار با فرمت `Debug`، استفاده از ماکروی [`dbg!`][dbg]<!-- ignore --> هست که مالکیت یه عبارت رو می‌گیره (برخلاف `println!` که یه reference می‌گیره)، فایل و شمارهٔ خطی رو که اون فراخوانی ماکروی `dbg!` توی کدتون هست همراه با مقدار حاصل اون عبارت چاپ می‌کنه و مالکیت مقدار رو برمی‌گردونه.

> نکته: فراخوانی ماکروی `dbg!` توی جریان خطای استاندارد کنسول (`stderr`) چاپ می‌کنه، برخلاف `println!` که توی جریان خروجی استاندارد کنسول (`stdout`) چاپ می‌کنه. دربارهٔ `stderr` و `stdout` توی بخش [«هدایت خطاها به خطای استاندارد» توی فصل ۱۲][err]<!-- ignore --> بیشتر حرف می‌زنیم.

این یه مثاله که توش هم می‌خوایم مقداری رو که به field `width` داده می‌شه ببینیم و هم مقدار کل struct توی `rect1` رو:

```rust
{{#rustdoc_include ../listings/ch05-using-structs-to-structure-related-data/no-listing-05-dbg-macro/src/main.rs}}
```

می‌تونیم `dbg!` رو دور عبارت `30 * scale` بذاریم و چون `dbg!` مالکیت مقدار عبارت رو برمی‌گردونه، field `width` همون مقداری رو می‌گیره که اگه `dbg!` اونجا نبود می‌گرفت. نمی‌خوایم `dbg!` مالکیت `rect1` رو بگیره، پس توی فراخوانی بعدی از یه reference به `rect1` استفاده می‌کنیم. خروجی این مثال این شکلیه:

```console
{{#include ../listings/ch05-using-structs-to-structure-related-data/no-listing-05-dbg-macro/output.txt}}
```

می‌بینیم که بخش اول خروجی از خط ۱۰ فایل _src/main.rs_ اومده، همون‌جایی که داریم عبارت `30 * scale` رو دیباگ می‌کنیم، و مقدار حاصلش `60` هست (فرمت‌دهی `Debug` برای عددهای صحیح فقط مقدارشون رو چاپ می‌کنه). فراخوانی `dbg!` توی خط ۱۴ فایل _src/main.rs_ مقدار `&rect1` رو چاپ می‌کنه که همون struct `Rectangle` هست. این خروجی از فرمت‌دهی مرتب `Debug` برای نوع `Rectangle` استفاده می‌کنه. ماکروی `dbg!` وقتی می‌خواید بفهمید کدتون داره چی‌کار می‌کنه خیلی به درد می‌خوره!

جدا از trait `Debug`، راست چندتا trait دیگه هم داره که می‌تونیم با attribute `derive` ازشون استفاده کنیم و رفتارهای مفیدی به نوع‌های سفارشیمون اضافه کنیم. این traitها و رفتارهاشون توی [پیوست C][app-c]<!-- ignore --> فهرست شدن. توی فصل ۱۰ می‌گیم چطور این traitها رو با رفتار سفارشی پیاده‌سازی کنید و چطور trait خودتون رو بسازید. به‌جز `derive`، کلی attribute دیگه هم هست؛ برای اطلاعات بیشتر، [بخش «Attributeها» توی Rust Reference][attributes] رو ببینید.

تابع `area` ما خیلی خاصه: فقط مساحت مستطیل رو حساب می‌کنه. خوب می‌شه اگه این رفتار رو بیشتر به struct `Rectangle` گره بزنیم، چون با هیچ نوع دیگه‌ای کار نمی‌کنه. بیاید ببینیم چطور می‌تونیم بازسازی این کد رو ادامه بدیم و تابع `area` رو به متد `area` تبدیل کنیم که روی نوع `Rectangle` تعریف شده.

[the-tuple-type]: ch03-02-data-types.html#the-tuple-type
[app-c]: appendix-03-derivable-traits.md
[println]: https://doc.rust-lang.org/std/macro.println.html
[dbg]: https://doc.rust-lang.org/std/macro.dbg.html
[err]: ch12-06-writing-to-stderr-instead-of-stdout.html
[attributes]: https://doc.rust-lang.org/reference/attributes.html