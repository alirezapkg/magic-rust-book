<!-- Old headings. Do not remove or links may break. -->

<a id="concurrency-with-async"></a>

<span id="applying-concurrency-with-async"></span>
## به کار بردن همزمانی با Async

توی این بخش، async رو روی بعضی از همون چالش‌های همزمانی امتحان می‌کنیم که توی فصل ۱۶ با نخ‌ها سراغشون رفتیم. چون اونجا دربارهٔ خیلی از ایده‌های کلیدی حرف زدیم، اینجا روی تفاوت‌های نخ‌ها و futureها تمرکز می‌کنیم.

توی خیلی از موارد، APIهای کار با همزمانی توی async خیلی شبیه APIهای نخ‌ها هستن. توی بعضی موارد دیگه، کاملاً متفاوت از آب درمیان. حتی وقتی APIهای نخ‌ها و async _شبیه هم به نظر میان_، خیلی وقت‌ها رفتارشون فرق داره—و تقریباً همیشه از نظر کارایی ویژگی‌های متفاوتی دارن.

<!-- Old headings. Do not remove or links may break. -->

<a id="counting"></a>

<span id="creating-a-new-task-with-spawn_task"></span>
### ساختن یه task جدید با `spawn_task`

اولین کاری که توی بخش [«ساختن یه نخ جدید با `spawn`»][thread-spawn]<!-- ignore --> فصل ۱۶ سراغش رفتیم، شمردن رو به بالا روی دو تا نخ جدا بود. بیاید همون کار رو با async انجام بدیم. crate `trpl` یه تابع به اسم `spawn_task` داره که خیلی شبیه API `thread::spawn` هست، و یه تابع به اسم `sleep` که نسخهٔ async API `thread::sleep` هست. می‌تونیم این دو تا رو با هم استفاده کنیم و مثال شمردن رو پیاده‌سازی کنیم، همون‌طور که توی لیست 17-6 می‌بینید.

<Listing number="17-6" caption="ساختن یه task جدید برای چاپ یه چیز، در حالی که task اصلی چیز دیگه‌ای چاپ می‌کنه" file-name="src/main.rs">

```rust
{{#rustdoc_include ../listings/ch17-async-await/listing-17-06/src/main.rs:all}}
```

</Listing>

برای شروع، تابع `main` رو با `trpl::block_on` آماده می‌کنیم تا تابع سطح بالامون بتونه async باشه.

> نکته: از اینجا به بعد توی این فصل، همهٔ مثال‌ها دقیقاً همین کد پوششی با `trpl::block_on` رو توی `main` دارن، پس معمولاً مثل خود `main` ازش می‌گذریم. یادتون باشه توی کد خودتون بذاریدش!

بعد دو تا حلقه داخل اون بلوک می‌نویسیم که هر کدوم یه فراخوانی `trpl::sleep` دارن که قبل از فرستادن پیام بعدی، نیم ثانیه (۵۰۰ میلی‌ثانیه) صبر می‌کنه. یکی از حلقه‌ها رو توی بدنهٔ یه `trpl::spawn_task` می‌ذاریم و اون یکی رو توی یه حلقهٔ `for` سطح بالا. بعد از فراخوانی‌های `sleep` یه `await` هم اضافه می‌کنیم.

رفتار این کد شبیه پیاده‌سازی مبتنی بر نخه—از جمله اینکه ممکنه وقتی اجراش می‌کنید، پیام‌ها رو توی ترمینال خودتون با ترتیب متفاوتی ببینید:

<!-- Not extracting output because changes to this output aren't significant;
the changes are likely to be due to the threads running differently rather than
changes in the compiler -->

```text
hi number 1 from the second task!
hi number 1 from the first task!
hi number 2 from the first task!
hi number 2 from the second task!
hi number 3 from the first task!
hi number 3 from the second task!
hi number 4 from the first task!
hi number 4 from the second task!
hi number 5 from the first task!
```

این نسخه به محض اینکه حلقهٔ `for` توی بدنهٔ بلوک async اصلی تموم بشه متوقف می‌شه، چون taskی که `spawn_task` ساخته با تموم شدن تابع `main` خاموش می‌شه. اگه می‌خواید تا کامل شدن task ادامه پیدا کنه، باید از یه join handle استفاده کنید تا منتظر تموم شدن اولین task بمونید. توی نخ‌ها، از متد `join` استفاده می‌کردیم تا نخ تموم نشده «بلاک» بشیم. توی لیست 17-7 می‌تونیم با `await` همین کار رو بکنیم، چون خود task handle یه futureه. نوع `Output` اون یه `Result` هست، پس بعد از await کردنش unwrap هم می‌کنیم.

<Listing number="17-7" caption="استفاده از `await` با یه join handle برای اجرای یه task تا آخر" file-name="src/main.rs">

```rust
{{#rustdoc_include ../listings/ch17-async-await/listing-17-07/src/main.rs:handle}}
```

</Listing>

این نسخهٔ به‌روزشده تا وقتی _هر دو_ حلقه تموم بشن اجرا می‌شه:

<!-- Not extracting output because changes to this output aren't significant;
the changes are likely to be due to the threads running differently rather than
changes in the compiler -->

```text
hi number 1 from the second task!
hi number 1 from the first task!
hi number 2 from the first task!
hi number 2 from the second task!
hi number 3 from the first task!
hi number 3 from the second task!
hi number 4 from the first task!
hi number 4 from the second task!
hi number 5 from the first task!
hi number 6 from the first task!
hi number 7 from the first task!
hi number 8 from the first task!
hi number 9 from the first task!
```

تا اینجا به نظر میاد که async و نخ‌ها نتیجه‌های مشابهی بهمون می‌دن، فقط با سینتکس متفاوت: استفاده از `await` به‌جای فراخوانی `join` روی join handle، و await کردن فراخوانی‌های `sleep`.

تفاوت بزرگ‌تر اینه که برای این کار لازم نبود یه نخ دیگهٔ سیستم‌عامل بسازیم. در واقع، اینجا حتی لازم نیست یه task بسازیم. چون بلوک‌های async به futureهای بی‌نام کامپایل می‌شن، می‌تونیم هر حلقه رو توی یه بلوک async بذاریم و با تابع `trpl::join` از runtime بخوایم هر دوشون رو تا آخر اجرا کنه.

توی بخش [«منتظر تموم شدن همهٔ نخ‌ها موندن»][join-handles]<!-- ignore --> فصل ۱۶ نشون دادیم چطور از متد `join` روی نوع `JoinHandle` استفاده کنید که وقتی `std::thread::spawn` رو فراخوانی می‌کنید برگردونده می‌شه. تابع `trpl::join` هم شبیه همونه، ولی برای futureها. وقتی دو تا future بهش می‌دید، یه future جدید تولید می‌کنه که وقتی _هر دو_ تموم بشن، خروجیش یه tuple شامل خروجی هر کدوم از futureهاییه که بهش پاس دادید. پس توی لیست 17-8 از `trpl::join` استفاده می‌کنیم تا منتظر تموم شدن `fut1` و `fut2` بمونیم. ما خود `fut1` و `fut2` رو await _نمی‌کنیم_، بلکه future جدیدی رو await می‌کنیم که `trpl::join` تولید کرده. خروجی رو هم نادیده می‌گیریم، چون فقط یه tuple شامل دو تا مقدار unitه.

<Listing number="17-8" caption="استفاده از `trpl::join` برای await کردن دو تا future بی‌نام" file-name="src/main.rs">

```rust
{{#rustdoc_include ../listings/ch17-async-await/listing-17-08/src/main.rs:join}}
```

</Listing>

وقتی این رو اجرا می‌کنیم، می‌بینیم که هر دو future تا آخر اجرا می‌شن:

<!-- Not extracting output because changes to this output aren't significant;
the changes are likely to be due to the threads running differently rather than
changes in the compiler -->

```text
hi number 1 from the first task!
hi number 1 from the second task!
hi number 2 from the first task!
hi number 2 from the second task!
hi number 3 from the first task!
hi number 3 from the second task!
hi number 4 from the first task!
hi number 4 from the second task!
hi number 5 from the first task!
hi number 6 from the first task!
hi number 7 from the first task!
hi number 8 from the first task!
hi number 9 from the first task!
```

حالا هر بار دقیقاً همون ترتیب رو می‌بینید که خیلی با چیزی که توی نخ‌ها و با `trpl::spawn_task` توی لیست 17-7 دیدیم فرق داره. دلیلش اینه که تابع `trpl::join` _منصفانه (fair)_ هست، یعنی به همهٔ futureها به یه اندازه سر می‌زنه و نوبتی بینشون جابه‌جا می‌شه و هیچ‌وقت نمی‌ذاره یکی جلو بیفته وقتی اون یکی آماده‌ست. توی نخ‌ها، سیستم‌عامل تصمیم می‌گیره به کدوم نخ سر بزنه و بذاره چقدر اجرا بشه. توی async راست، runtime تصمیم می‌گیره به کدوم task سر بزنه. (توی عمل جزئیات پیچیده می‌شن، چون یه async runtime ممکنه پشت صحنه برای مدیریت همزمانی از نخ‌های سیستم‌عامل هم استفاده کنه، پس تضمین منصفانه بودن می‌تونه برای runtime کار بیشتری داشته باشه—ولی بازم ممکنه!) runtimeها مجبور نیستن برای هر عملیاتی منصفانه بودن رو تضمین کنن و خیلی وقت‌ها APIهای مختلفی در اختیارتون می‌ذارن تا خودتون انتخاب کنید که منصفانه بودن رو می‌خواید یا نه.

چندتا از این تغییرها رو روی await کردن futureها امتحان کنید و ببینید چی می‌شه:

- بلوک async رو از دور یکی یا هر دوی حلقه‌ها بردارید.
- هر بلوک async رو بلافاصله بعد از تعریفش await کنید.
- فقط حلقهٔ اول رو توی یه بلوک async بذارید و future حاصل رو بعد از بدنهٔ حلقهٔ دوم await کنید.

برای یه چالش اضافه، ببینید می‌تونید _قبل از_ اجرای کد حدس بزنید خروجی هر کدوم چی می‌شه یا نه!

<!-- Old headings. Do not remove or links may break. -->

<a id="message-passing"></a>
<a id="counting-up-on-two-tasks-using-message-passing"></a>

<span id="sending-data-between-two-tasks-using-message-passing"></span>
### فرستادن داده بین دو تا task با ارسال پیام

اشتراک داده بین futureها هم براتون آشناست: دوباره از ارسال پیام استفاده می‌کنیم، ولی این بار با نسخه‌های async نوع‌ها و تابع‌ها. یه مسیر کمی متفاوت از چیزی که توی بخش [«انتقال داده بین نخ‌ها با ارسال پیام»][message-passing-threads]<!-- ignore --> فصل ۱۶ رفتیم رو طی می‌کنیم تا بعضی از تفاوت‌های کلیدی همزمانی مبتنی بر نخ و مبتنی بر future رو نشون بدیم. توی لیست 17-9 فقط با یه بلوک async شروع می‌کنیم—یعنی برخلاف دفعهٔ قبل که یه نخ جدا ساختیم، یه task جدا _نمی‌سازیم_.

<Listing number="17-9" caption="ساختن یه channel از نوع async و گذاشتن دو نیمه‌ش توی `tx` و `rx`" file-name="src/main.rs">

```rust
{{#rustdoc_include ../listings/ch17-async-await/listing-17-09/src/main.rs:channel}}
```

</Listing>

اینجا از `trpl::channel` استفاده می‌کنیم که نسخهٔ async همون API channel چندتولیدکننده و تک‌مصرف‌کننده‌ایه که توی فصل ۱۶ با نخ‌ها استفاده کردیم. نسخهٔ async این API فقط یه کم با نسخهٔ مبتنی بر نخ فرق داره: به‌جای یه گیرندهٔ `rx` از نوع immutable از یه نسخهٔ mutable استفاده می‌کنه و متد `recv` اون به‌جای اینکه مستقیم مقدار رو تولید کنه، یه future تولید می‌کنه که باید await کنیم. حالا می‌تونیم از فرستنده به گیرنده پیام بفرستیم. دقت کنید که لازم نیست یه نخ جدا یا حتی یه task بسازیم؛ فقط باید فراخوانی `rx.recv` رو await کنیم.

متد همگام `Receiver::recv` توی `std::mpsc::channel` تا وقتی پیامی دریافت کنه بلاک می‌کنه. متد `trpl::Receiver::recv` این کار رو نمی‌کنه، چون asyncه. به‌جای بلاک کردن، کنترل رو به runtime برمی‌گردونه تا وقتی که یا پیامی دریافت بشه یا سمت فرستندهٔ channel بسته بشه. در مقابل، فراخوانی `send` رو await نمی‌کنیم، چون بلاک نمی‌کنه. لازم هم نیست بلاک کنه، چون channelای که داریم توش می‌فرستیم نامحدود (unbounded) هست.

> نکته: چون همهٔ این کد async توی یه بلوک async داخل فراخوانی `trpl::block_on` اجرا می‌شه، هر چیزی که داخلشه می‌تونه از بلاک شدن دور بمونه. ولی کد _بیرون_ از اون، تا برگشتن تابع `block_on` بلاک می‌مونه. اصلاً هدف تابع `trpl::block_on` همینه: بهتون اجازه می‌ده _انتخاب_ کنید کجا منتظر یه مجموعه کد async بلاک بشید و در نتیجه کجا بین کد همگام و async جابه‌جا بشید.

به دو تا نکته توی این مثال دقت کنید. اول اینکه پیام بلافاصله می‌رسه. دوم اینکه هرچند اینجا از یه future استفاده می‌کنیم، هنوز هیچ همزمانی‌ای در کار نیست. همه‌چیز توی این لیست به ترتیب اتفاق میفته، درست مثل وقتی که هیچ futureای در کار نبود.

بیاید برای قسمت اول، یه سری پیام بفرستیم و بینشون sleep کنیم، همون‌طور که توی لیست 17-10 می‌بینید.

<!-- We cannot test this one because it never stops! -->

<Listing number="17-10" caption="فرستادن و دریافت چندتا پیام از طریق channel از نوع async و sleep کردن با یه `await` بین هر پیام" file-name="src/main.rs">

```rust,ignore
{{#rustdoc_include ../listings/ch17-async-await/listing-17-10/src/main.rs:many-messages}}
```

</Listing>

علاوه بر فرستادن پیام‌ها، باید دریافتشون هم بکنیم. اینجا چون می‌دونیم چندتا پیام میاد، می‌تونستیم با چهار بار فراخوانی `rx.recv().await` این کار رو دستی انجام بدیم. ولی توی دنیای واقعی، معمولاً منتظر یه تعداد _نامعلوم_ پیام هستیم، پس باید اون‌قدر منتظر بمونیم تا مشخص بشه دیگه پیامی نیست.

توی لیست 16-10 از یه حلقهٔ `for` استفاده کردیم تا همهٔ آیتم‌هایی که از یه channel همگام دریافت می‌شن رو پردازش کنیم. ولی راست هنوز راهی برای استفاده از حلقهٔ `for` با یه سری آیتم که _به‌صورت ناهمزمان تولید می‌شن_ نداره، پس باید از حلقه‌ای استفاده کنیم که تا حالا ندیدیم: حلقهٔ شرطی `while let`. این نسخهٔ حلقه‌ای همون ساختار `if let` هست که توی بخش [«کنترل جریان خلاصه با `if let` و `let...else`»][if-let]<!-- ignore --> فصل ۶ دیدیم. این حلقه تا وقتی pattern مشخص‌شده‌ش با مقدار match بشه، به اجرا ادامه می‌ده.

فراخوانی `rx.recv` یه future تولید می‌کنه که awaitش می‌کنیم. runtime این future رو تا وقتی آماده بشه متوقف نگه می‌داره. وقتی یه پیام برسه، future به `Some(message)` می‌رسه و این به تعداد پیام‌هایی که برسن تکرار می‌شه. وقتی channel بسته بشه، فرقی نمی‌کنه که _اصلاً_ پیامی رسیده باشه یا نه، future به‌جاش به `None` می‌رسه تا نشون بده دیگه مقداری نیست و باید دست از polling برداریم—یعنی دیگه await نکنیم.

حلقهٔ `while let` همهٔ این‌ها رو کنار هم می‌ذاره. اگه نتیجهٔ فراخوانی `rx.recv().await` برابر `Some(message)` باشه، به پیام دسترسی پیدا می‌کنیم و می‌تونیم توی بدنهٔ حلقه ازش استفاده کنیم، درست مثل `if let`. اگه نتیجه `None` باشه، حلقه تموم می‌شه. هر بار که حلقه یه دور کامل می‌زنه، دوباره به نقطهٔ await می‌رسه، پس runtime دوباره متوقفش می‌کنه تا یه پیام دیگه برسه.

حالا کد همهٔ پیام‌ها رو با موفقیت می‌فرسته و دریافت می‌کنه. متأسفانه هنوز چندتا مشکل هست. یکی اینکه پیام‌ها با فاصلهٔ نیم‌ثانیه نمی‌رسن. همه‌شون یکجا، ۲ ثانیه (۲۰۰۰ میلی‌ثانیه) بعد از شروع برنامه می‌رسن. یکی دیگه اینکه این برنامه هیچ‌وقت هم تموم نمی‌شه! به‌جاش تا ابد منتظر پیام‌های جدید می‌مونه. باید با <kbd>ctrl</kbd>-<kbd>C</kbd> خاموشش کنید.

<span id="code-within-one-async-block-executes-linearly"></span>
#### کد داخل یه بلوک async به‌صورت خطی اجرا می‌شه

بیاید اول بررسی کنیم چرا پیام‌ها به‌جای اینکه با فاصله از هم برسن، بعد از کل تأخیر یکجا می‌رسن. داخل یه بلوک async مشخص، کلیدواژه‌های `await` به هر ترتیبی که توی کد بیان، موقع اجرای برنامه هم به همون ترتیب اجرا می‌شن.

توی لیست 17-10 فقط یه بلوک async هست، پس همه‌چیز توش به‌صورت خطی اجرا می‌شه. هنوز هیچ همزمانی‌ای در کار نیست. همهٔ فراخوانی‌های `tx.send` اتفاق میفتن و لابه‌لاشون هم همهٔ فراخوانی‌های `trpl::sleep` و نقطه‌های await مربوط بهشون. تازه بعد از اونه که حلقهٔ `while let` می‌تونه از نقطه‌های await مربوط به فراخوانی‌های `recv` رد بشه.

برای رسیدن به رفتاری که می‌خوایم، یعنی اینکه تأخیر sleep بین هر پیام اتفاق بیفته، باید عملیات‌های `tx` و `rx` رو هر کدوم توی بلوک async خودشون بذاریم، همون‌طور که توی لیست 17-11 می‌بینید. اون‌وقت runtime می‌تونه با `trpl::join` هر کدوم رو جدا اجرا کنه، درست مثل لیست 17-8. اینجا هم نتیجهٔ فراخوانی `trpl::join` رو await می‌کنیم، نه تک‌تک futureها رو. اگه futureها رو پشت سر هم await می‌کردیم، دوباره برمی‌گشتیم به یه جریان ترتیبی—دقیقاً همون چیزی که سعی داریم انجامش _ندیم_.

<!-- We cannot test this one because it never stops! -->

<Listing number="17-11" caption="جدا کردن `send` و `recv` توی بلوک‌های async خودشون و await کردن futureهای اون بلوک‌ها" file-name="src/main.rs">

```rust,ignore
{{#rustdoc_include ../listings/ch17-async-await/listing-17-11/src/main.rs:futures}}
```

</Listing>

با کد به‌روزشدهٔ لیست 17-11، پیام‌ها به‌جای اینکه بعد از ۲ ثانیه یکجا چاپ بشن، با فاصلهٔ ۵۰۰ میلی‌ثانیه چاپ می‌شن.

<span id="moving-ownership-into-an-async-block"></span>
#### انتقال مالکیت به یه بلوک async

ولی برنامه هنوز هم هیچ‌وقت تموم نمی‌شه، به خاطر نحوهٔ تعامل حلقهٔ `while let` با `trpl::join`:

- futureای که `trpl::join` برمی‌گردونه فقط وقتی کامل می‌شه که _هر دو_ futureای که بهش پاس دادیم کامل شده باشن.
- future `tx_fut` وقتی کامل می‌شه که بعد از فرستادن آخرین پیام توی `vals`، sleep کردنش هم تموم بشه.
- future `rx_fut` تا وقتی حلقهٔ `while let` تموم نشه کامل نمی‌شه.
- حلقهٔ `while let` تا وقتی await کردن `rx.recv` یه `None` تولید نکنه تموم نمی‌شه.
- await کردن `rx.recv` فقط وقتی `None` برمی‌گردونه که سمت دیگهٔ channel بسته شده باشه.
- channel فقط وقتی بسته می‌شه که `rx.close` رو فراخوانی کنیم یا سمت فرستنده، یعنی `tx`، drop بشه.
- ما `rx.close` رو هیچ‌جا فراخوانی نمی‌کنیم و `tx` هم تا وقتی بیرونی‌ترین بلوک async که به `trpl::block_on` پاس دادیم تموم نشه drop نمی‌شه.
- اون بلوک هم نمی‌تونه تموم بشه، چون منتظر کامل شدن `trpl::join` بلاک شده، که ما رو برمی‌گردونه به اول همین فهرست.

الان بلوک asyncی که پیام‌ها رو توش می‌فرستیم، `tx` رو فقط _قرض می‌گیره_، چون فرستادن پیام به مالکیت نیازی نداره. ولی اگه بتونیم `tx` رو به داخل اون بلوک async _move_ کنیم، وقتی اون بلوک تموم بشه drop می‌شه. توی بخش [«گرفتن Referenceها یا Move کردن مالکیت»][capture-or-move]<!-- ignore --> فصل ۱۳ یاد گرفتید چطور از کلیدواژهٔ `move` با closureها استفاده کنید، و همون‌طور که توی بخش [«استفاده از Closureهای `move` با نخ‌ها»][move-threads]<!-- ignore --> فصل ۱۶ گفتیم، موقع کار با نخ‌ها خیلی وقت‌ها لازمه داده رو به داخل closureها move کنیم. همین سازوکار پایه‌ای دربارهٔ بلوک‌های async هم برقراره، پس کلیدواژهٔ `move` با بلوک‌های async درست همون‌طوری کار می‌کنه که با closureها.

توی لیست 17-12، بلوکی که برای فرستادن پیام‌ها استفاده می‌شه رو از `async` به `async move` تغییر می‌دیم.

<Listing number="17-12" caption="یه نسخهٔ اصلاح‌شده از کد لیست 17-11 که وقتی کارش تموم بشه درست خاموش می‌شه" file-name="src/main.rs">

```rust
{{#rustdoc_include ../listings/ch17-async-await/listing-17-12/src/main.rs:with-move}}
```

</Listing>

وقتی _این_ نسخه از کد رو اجرا می‌کنیم، بعد از فرستاده و دریافت شدن آخرین پیام، برنامه بی‌دردسر خاموش می‌شه. حالا بیاید ببینیم برای فرستادن داده از بیشتر از یه future چی باید عوض بشه.

<span id="joining-a-number-of-futures-with-the-join-macro"></span>
#### join کردن چندتا future با ماکروی `join!`

این channel از نوع async هم چندتولیدکننده‌ست، پس اگه بخوایم از چندتا future پیام بفرستیم، می‌تونیم `clone` رو روی `tx` فراخوانی کنیم، همون‌طور که توی لیست 17-13 می‌بینید.

<Listing number="17-13" caption="استفاده از چندتا تولیدکننده با بلوک‌های async" file-name="src/main.rs">

```rust
{{#rustdoc_include ../listings/ch17-async-await/listing-17-13/src/main.rs:here}}
```

</Listing>

اول `tx` رو clone می‌کنیم و `tx1` رو بیرون از بلوک async اول می‌سازیم. `tx1` رو به داخل اون بلوک move می‌کنیم، درست مثل کاری که قبلاً با `tx` کردیم. بعد، جلوتر، `tx` اصلی رو به داخل یه بلوک async _جدید_ move می‌کنیم که توش پیام‌های بیشتری رو با تأخیری یه کم طولانی‌تر می‌فرستیم. ما این بلوک async جدید رو بعد از بلوک async مربوط به دریافت پیام‌ها گذاشتیم، ولی می‌تونست قبلش هم باشه. چیزی که مهمه ترتیب await شدن futureهاست، نه ترتیب ساخته شدنشون.

هر دو بلوک async مربوط به فرستادن پیام‌ها باید بلوک `async move` باشن تا وقتی اون بلوک‌ها تموم می‌شن، هم `tx` و هم `tx1` drop بشن. وگرنه دوباره برمی‌گردیم به همون حلقهٔ بی‌نهایتی که ازش شروع کردیم.

آخر سر هم برای future اضافه، از `trpl::join` می‌ریم سراغ `trpl::join!`: ماکروی `join!` هر تعداد دلخواهی future رو await می‌کنه، به شرطی که تعدادشون رو موقع کامپایل بدونیم. جلوتر توی همین فصل دربارهٔ await کردن یه مجموعه future با تعداد نامعلوم حرف می‌زنیم.

حالا همهٔ پیام‌ها رو از هر دو future فرستنده می‌بینیم و چون futureهای فرستنده بعد از فرستادن از تأخیرهای کمی متفاوت استفاده می‌کنن، پیام‌ها هم با همون فاصله‌های متفاوت دریافت می‌شن:

<!-- Not extracting output because changes to this output aren't significant;
the changes are likely to be due to the threads running differently rather than
changes in the compiler -->

```text
received 'hi'
received 'more'
received 'from'
received 'the'
received 'messages'
received 'future'
received 'for'
received 'you'
```

دیدیم که چطور از ارسال پیام برای فرستادن داده بین futureها استفاده کنیم، کد داخل یه بلوک async چطور به ترتیب اجرا می‌شه، چطور مالکیت رو به داخل یه بلوک async منتقل کنیم و چطور چندتا future رو join کنیم. حالا بیاید ببینیم چطور و چرا به runtime بگیم که می‌تونه بره سراغ یه task دیگه.

[thread-spawn]: ch16-01-threads.html#creating-a-new-thread-with-spawn
[join-handles]: ch16-01-threads.html#waiting-for-all-threads-to-finish
[message-passing-threads]: ch16-02-message-passing.html
[if-let]: ch06-03-if-let.html
[capture-or-move]: ch13-01-closures.html#capturing-references-or-moving-ownership
[move-threads]: ch16-01-threads.html#using-move-closures-with-threads
