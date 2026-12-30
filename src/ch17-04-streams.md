<!-- Old headings. Do not remove or links may break. -->

<a id="streams"></a>

<span id="streams-futures-in-sequence"></span>
## Streamها: Futureهای پشت سر هم

یادتون هست که قبلاً توی همین فصل، توی بخش [«ارسال پیام»][17-02-messages]<!--
ignore -->، چطور از گیرندهٔ channel async‌مون استفاده کردیم. متد async
`recv` در طول زمان یه دنباله از آیتم‌ها تولید می‌کنه. این یه نمونه از یه
الگوی خیلی کلی‌تره که بهش می‌گن _stream_. خیلی از مفهوم‌ها رو می‌شه خیلی
طبیعی به‌شکل stream نشون داد: آیتم‌هایی که توی یه صف در دسترس قرار می‌گیرن،
تیکه‌های داده‌ای که وقتی کل مجموعه داده برای حافظهٔ کامپیوتر خیلی بزرگه
کم‌کم از سیستم فایل خونده می‌شن، یا داده‌ای که در طول زمان از شبکه می‌رسه.
چون streamها future هستن، می‌تونیم با هر نوع future دیگه‌ای استفاده‌شون کنیم
و به روش‌های جالبی ترکیبشون کنیم. مثلاً می‌تونیم رویدادها رو دسته‌ای کنیم تا
فراخوانی‌های شبکه خیلی زیاد نشن، روی دنباله‌ای از عملیات‌های طولانی مهلت
زمانی بذاریم، یا رویدادهای رابط کاربری رو محدود کنیم تا کار بیخودی انجام
نشه.

یه دنباله از آیتم‌ها رو توی فصل ۱۳ هم دیدیم، وقتی که trait `Iterator` رو توی
بخش [«trait `Iterator` و متد `next`»][iterator-trait]<!-- ignore --> بررسی
کردیم، ولی iteratorها و گیرندهٔ channel async دو تا تفاوت دارن. تفاوت اول
زمانه: iteratorها همگام هستن، ولی گیرندهٔ channel ناهمزمانه. تفاوت دوم APIه.
وقتی مستقیم با `Iterator` کار می‌کنیم، متد همگام `next` اون رو فراخوانی
می‌کنیم. ولی با stream `trpl::Receiver` به‌جاش متد ناهمزمان `recv` رو
فراخوانی کردیم. از این‌ها که بگذریم، این دو تا API خیلی شبیه به هم به نظر
میان و این شباهت اتفاقی نیست. stream مثل یه شکل ناهمزمان از iteration
می‌مونه. ولی برخلاف `trpl::Receiver` که مشخصاً منتظر دریافت پیام می‌مونه،
API عمومی stream خیلی گسترده‌تره: آیتم بعدی رو مثل `Iterator` بهمون می‌ده،
ولی به‌صورت ناهمزمان.

شباهت iteratorها و streamها توی راست یعنی می‌تونیم از هر iteratorی یه stream
بسازیم. مثل iterator، با stream هم می‌تونیم با فراخوانی متد `next` و بعد
await کردن خروجیش کار کنیم، مثل لیست 17-21 که هنوز کامپایل نمی‌شه.

<Listing number="17-21" caption="ساختن یه stream از یه iterator و چاپ مقدارهاش" file-name="src/main.rs">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch17-async-await/listing-17-21/src/main.rs:stream}}
```

</Listing>

با یه آرایه از عددها شروع می‌کنیم، به یه iterator تبدیلش می‌کنیم و بعد `map`
رو روش فراخوانی می‌کنیم تا همهٔ مقدارها رو دو برابر کنیم. بعد با تابع
`trpl::stream_from_iter`، iterator رو به یه stream تبدیل می‌کنیم. آخرش هم با
حلقهٔ `while let` روی آیتم‌های stream، همون‌طور که می‌رسن، حلقه می‌زنیم.

متأسفانه وقتی سعی می‌کنیم کد رو اجرا کنیم کامپایل نمی‌شه و به‌جاش می‌گه هیچ
متد `next`ای در دسترس نیست:

<!-- manual-regeneration
cd listings/ch17-async-await/listing-17-21
cargo build
copy only the error output
-->

```text
error[E0599]: no method named `next` found for struct `tokio_stream::iter::Iter` in the current scope
  --> src/main.rs:10:40
   |
10 |         while let Some(value) = stream.next().await {
   |                                        ^^^^
   |
   = help: items from traits can only be used if the trait is in scope
help: the following traits which provide `next` are implemented but not in scope; perhaps you want to import one of them
   |
1  + use crate::trpl::StreamExt;
   |
1  + use futures_util::stream::stream::StreamExt;
   |
1  + use std::iter::Iterator;
   |
1  + use std::str::pattern::Searcher;
   |
help: there is a method `try_next` with a similar name
   |
10 |         while let Some(value) = stream.try_next().await {
   |                                        ~~~~~~~~
```

همون‌طور که این خروجی توضیح می‌ده، دلیل خطای کامپایلر اینه که برای استفاده
از متد `next` باید trait درست رو توی scope داشته باشیم. با توجه به حرف‌هایی
که تا اینجا زدیم، شاید منطقی باشه که انتظار داشته باشید اون trait همون
`Stream` باشه، ولی در واقع `StreamExt` هست. `Ext` کوتاه‌شدهٔ _extension_
(یعنی افزونه) هست و یه الگوی رایج توی جامعهٔ راست برای گسترش دادن یه trait
با یه trait دیگه‌ست.

trait `Stream` یه رابط سطح پایین تعریف می‌کنه که عملاً traitهای `Iterator` و
`Future` رو با هم ترکیب می‌کنه. `StreamExt` یه مجموعه API سطح بالاتر روی
`Stream` فراهم می‌کنه، از جمله متد `next` و متدهای کمکی دیگه‌ای شبیه
اون‌هایی که trait `Iterator` داره. `Stream` و `StreamExt` هنوز بخشی از
کتابخونهٔ استاندارد راست نیستن، ولی بیشتر crateهای اکوسیستم از تعریف‌های
مشابهی استفاده می‌کنن.

راه‌حل خطای کامپایلر اینه که یه دستور `use` برای `trpl::StreamExt` اضافه
کنیم، مثل لیست 17-22.

<Listing number="17-22" caption="استفادهٔ موفق از یه iterator به‌عنوان پایهٔ یه stream" file-name="src/main.rs">

```rust
{{#rustdoc_include ../listings/ch17-async-await/listing-17-22/src/main.rs:all}}
```

</Listing>

با کنار هم گذاشتن همهٔ این تیکه‌ها، این کد همون‌طور که می‌خوایم کار می‌کنه!
تازه، حالا که `StreamExt` رو توی scope داریم، می‌تونیم از همهٔ متدهای کمکیش
استفاده کنیم، درست مثل iteratorها.

[17-02-messages]: ch17-02-concurrency-with-async.html#message-passing
[iterator-trait]: ch13-02-iterators.html#the-iterator-trait-and-the-next-method
