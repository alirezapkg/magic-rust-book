<span id="using-threads-to-run-code-simultaneously"></span>
## استفاده از نخ‌ها برای اجرای همزمان کد

توی بیشتر سیستم‌عامل‌های امروزی، کد یه برنامهٔ در حال اجرا توی یه _فرایند_
(process) اجرا می‌شه و سیستم‌عامل همزمان چندتا فرایند رو مدیریت می‌کنه. داخل
یه برنامه هم می‌تونید بخش‌های مستقلی داشته باشید که همزمان اجرا می‌شن. به
قابلیتی که این بخش‌های مستقل رو اجرا می‌کنه می‌گن _نخ_ (thread). مثلاً یه
وب‌سرور می‌تونه چندتا نخ داشته باشه تا بتونه همزمان به بیشتر از یه درخواست
جواب بده.

تقسیم کردن محاسبات برنامه‌تون بین چندتا نخ برای اجرای همزمان چندتا کار
می‌تونه کارایی رو بهتر کنه، ولی پیچیدگی هم اضافه می‌کنه. چون نخ‌ها می‌تونن
همزمان اجرا بشن، ذاتاً هیچ تضمینی نیست که بخش‌های کدتون روی نخ‌های مختلف به
چه ترتیبی اجرا بشن. این می‌تونه باعث مشکل‌هایی بشه، مثل:

- شرایط رقابتی (race condition) که توش نخ‌ها با ترتیب ناهماهنگی به داده یا
  منابع دسترسی پیدا می‌کنن
- بن‌بست (deadlock) که توش دو تا نخ منتظر همدیگه هستن و هیچ‌کدوم نمی‌تونن
  ادامه بدن
- باگ‌هایی که فقط توی شرایط خاصی رخ می‌دن و سخت می‌شه مطمئن دوباره ساختشون و
  درستشون کرد

راست سعی می‌کنه اثرهای منفی استفاده از نخ‌ها رو کم کنه، ولی برنامه‌نویسی توی
یه موقعیت چندنخی هنوز به فکر دقیق نیاز داره و ساختار کدی می‌خواد که با
ساختار برنامه‌های تک‌نخی فرق داره.

زبان‌های برنامه‌نویسی نخ‌ها رو به چند شکل مختلف پیاده‌سازی می‌کنن و خیلی از
سیستم‌عامل‌ها یه API دارن که زبان برنامه‌نویسی می‌تونه برای ساختن نخ جدید
فراخوانیش کنه. کتابخونهٔ استاندارد راست از مدل _1:1_ برای پیاده‌سازی نخ
استفاده می‌کنه که توش یه برنامه برای هر نخ زبان، یه نخ سیستم‌عامل استفاده
می‌کنه. crateهایی هم هستن که مدل‌های دیگه‌ای از نخ‌ها رو پیاده‌سازی می‌کنن
که مزایا و معایبشون با مدل 1:1 فرق داره. (سیستم async راست که توی فصل بعد
می‌بینیم هم یه رویکرد دیگه برای همزمانیه.)

<span id="creating-a-new-thread-with-spawn"></span>
### ساختن یه نخ جدید با `spawn`

برای ساختن یه نخ جدید، تابع `thread::spawn` رو فراخوانی می‌کنیم و یه closure
(توی فصل ۱۳ دربارهٔ closureها حرف زدیم) بهش می‌دیم که کدی رو که می‌خوایم توی
نخ جدید اجرا بشه داره. مثال لیست 16-1 یه متن رو از نخ اصلی و یه متن دیگه رو
از یه نخ جدید چاپ می‌کنه.

<Listing number="16-1" file-name="src/main.rs" caption="Creating a new thread to print one thing while the main thread prints something else">

```rust
{{#rustdoc_include ../listings/ch16-fearless-concurrency/listing-16-01/src/main.rs}}
```

</Listing>

دقت کنید که وقتی نخ اصلی یه برنامهٔ راست تموم می‌شه، همهٔ نخ‌های ساخته‌شده
خاموش می‌شن، چه اجراشون تموم شده باشه چه نه. خروجی این برنامه ممکنه هر بار
یه کم فرق کنه، ولی شبیه این می‌شه:

<!-- Not extracting output because changes to this output aren't significant;
the changes are likely to be due to the threads running differently rather than
changes in the compiler -->

```text
hi number 1 from the main thread!
hi number 1 from the spawned thread!
hi number 2 from the main thread!
hi number 2 from the spawned thread!
hi number 3 from the main thread!
hi number 3 from the spawned thread!
hi number 4 from the main thread!
hi number 4 from the spawned thread!
hi number 5 from the spawned thread!
```

فراخوانی‌های `thread::sleep` یه نخ رو مجبور می‌کنن مدت کوتاهی اجراش رو متوقف
کنه تا یه نخ دیگه بتونه اجرا بشه. نخ‌ها احتمالاً نوبتی اجرا می‌شن، ولی این
تضمینی نیست: بستگی داره سیستم‌عاملتون نخ‌ها رو چطور زمان‌بندی کنه. توی این
اجرا، نخ اصلی اول چاپ کرد، با اینکه دستور چاپ نخ ساخته‌شده توی کد زودتر
اومده. و با اینکه به نخ ساخته‌شده گفتیم تا وقتی `i` برابر `9` بشه چاپ کنه،
قبل از خاموش شدن نخ اصلی فقط تا `5` رسید.

اگه این کد رو اجرا کردید و فقط خروجی نخ اصلی رو دیدید یا هیچ هم‌پوشانی‌ای
ندیدید، عددهای بازه‌ها رو زیاد کنید تا سیستم‌عامل فرصت بیشتری برای جابه‌جا
شدن بین نخ‌ها داشته باشه.

<!-- Old headings. Do not remove or links may break. -->

<a id="waiting-for-all-threads-to-finish-using-join-handles"></a>

<span id="waiting-for-all-threads-to-finish"></span>
### منتظر تموم شدن همهٔ نخ‌ها موندن

کد لیست 16-1 نه‌تنها بیشتر وقت‌ها به‌خاطر تموم شدن نخ اصلی، نخ ساخته‌شده رو
زودتر از موعد متوقف می‌کنه، بلکه چون هیچ تضمینی دربارهٔ ترتیب اجرای نخ‌ها
نیست، نمی‌تونیم تضمین کنیم که نخ ساخته‌شده اصلاً اجرا بشه!

می‌تونیم مشکل اجرا نشدن یا زود تموم شدن نخ ساخته‌شده رو با ذخیره کردن مقدار
برگشتی `thread::spawn` توی یه متغیر درست کنیم. نوع برگشتی `thread::spawn`،
`JoinHandle<T>` هست. `JoinHandle<T>` یه مقدار تحت مالکیته که وقتی متد `join`
رو روش فراخوانی کنیم، منتظر می‌مونه تا نخش تموم بشه. لیست 16-2 نشون می‌ده
چطور از `JoinHandle<T>` نخی که توی لیست 16-1 ساختیم استفاده کنیم و چطور
`join` رو فراخوانی کنیم تا مطمئن بشیم نخ ساخته‌شده قبل از خارج شدن `main`
تموم می‌شه.

<Listing number="16-2" file-name="src/main.rs" caption="Saving a `JoinHandle<T>` from `thread::spawn` to guarantee the thread is run to completion">

```rust
{{#rustdoc_include ../listings/ch16-fearless-concurrency/listing-16-02/src/main.rs}}
```

</Listing>

فراخوانی `join` روی handle، نخی رو که الان داره اجرا می‌شه بلاک می‌کنه تا
نخی که handle نماینده‌شه تموم بشه. _بلاک کردن_ یه نخ یعنی نمی‌ذاریم اون نخ
کاری انجام بده یا خارج بشه. چون فراخوانی `join` رو بعد از حلقهٔ `for` نخ
اصلی گذاشتیم، اجرای لیست 16-2 باید خروجی‌ای شبیه این بده:

<!-- Not extracting output because changes to this output aren't significant;
the changes are likely to be due to the threads running differently rather than
changes in the compiler -->

```text
hi number 1 from the main thread!
hi number 2 from the main thread!
hi number 1 from the spawned thread!
hi number 3 from the main thread!
hi number 2 from the spawned thread!
hi number 4 from the main thread!
hi number 3 from the spawned thread!
hi number 4 from the spawned thread!
hi number 5 from the spawned thread!
hi number 6 from the spawned thread!
hi number 7 from the spawned thread!
hi number 8 from the spawned thread!
hi number 9 from the spawned thread!
```

دو تا نخ همچنان نوبتی اجرا می‌شن، ولی نخ اصلی به‌خاطر فراخوانی
`handle.join()` منتظر می‌مونه و تا وقتی نخ ساخته‌شده تموم نشه، تموم نمی‌شه.

ولی بیاید ببینیم اگه به‌جاش `handle.join()` رو ببریم قبل از حلقهٔ `for` توی
`main` چی می‌شه، این‌طوری:

<Listing file-name="src/main.rs">

```rust
{{#rustdoc_include ../listings/ch16-fearless-concurrency/no-listing-01-join-too-early/src/main.rs}}
```

</Listing>

نخ اصلی منتظر می‌مونه تا نخ ساخته‌شده تموم بشه و بعد حلقهٔ `for` خودش رو
اجرا می‌کنه، پس دیگه خروجی‌ها قاطی هم نمی‌شن، همون‌طور که اینجا می‌بینید:

<!-- Not extracting output because changes to this output aren't significant;
the changes are likely to be due to the threads running differently rather than
changes in the compiler -->

```text
hi number 1 from the spawned thread!
hi number 2 from the spawned thread!
hi number 3 from the spawned thread!
hi number 4 from the spawned thread!
hi number 5 from the spawned thread!
hi number 6 from the spawned thread!
hi number 7 from the spawned thread!
hi number 8 from the spawned thread!
hi number 9 from the spawned thread!
hi number 1 from the main thread!
hi number 2 from the main thread!
hi number 3 from the main thread!
hi number 4 from the main thread!
```

جزئیات کوچیک، مثل اینکه `join` کجا فراخوانی می‌شه، می‌تونن روی اینکه
نخ‌هاتون همزمان اجرا بشن یا نه اثر بذارن.

<span id="using-move-closures-with-threads"></span>
### استفاده از Closureهای `move` با نخ‌ها

خیلی وقت‌ها از کلیدواژهٔ `move` با closureهایی که به `thread::spawn` می‌دیم
استفاده می‌کنیم، چون اون‌وقت closure مالکیت مقدارهایی رو که از محیط استفاده
می‌کنه می‌گیره و این‌طوری مالکیت اون مقدارها از یه نخ به یه نخ دیگه منتقل
می‌شه. توی [«گرفتن Referenceها یا Move کردن مالکیت»][capture]<!-- ignore -->
در فصل ۱۳، `move` رو توی بحث closureها توضیح دادیم. حالا بیشتر روی رابطهٔ
بین `move` و `thread::spawn` تمرکز می‌کنیم.

توی لیست 16-1 دقت کنید که closureای که به `thread::spawn` می‌دیم هیچ
آرگومانی نمی‌گیره: توی کد نخ ساخته‌شده از هیچ داده‌ای از نخ اصلی استفاده
نمی‌کنیم. برای اینکه توی نخ ساخته‌شده از دادهٔ نخ اصلی استفاده کنیم، closure
نخ ساخته‌شده باید مقدارهایی رو که لازم داره بگیره (capture). لیست 16-3 یه
تلاش برای ساختن یه vector توی نخ اصلی و استفاده ازش توی نخ ساخته‌شده رو نشون
می‌ده. ولی همون‌طور که الان می‌بینید، این هنوز کار نمی‌کنه.

<Listing number="16-3" file-name="src/main.rs" caption="Attempting to use a vector created by the main thread in another thread">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch16-fearless-concurrency/listing-16-03/src/main.rs}}
```

</Listing>

closure از `v` استفاده می‌کنه، پس `v` رو می‌گیره و بخشی از محیط closure
می‌کنه. چون `thread::spawn` این closure رو توی یه نخ جدید اجرا می‌کنه، باید
بتونیم توی اون نخ جدید به `v` دسترسی داشته باشیم. ولی وقتی این مثال رو
کامپایل کنیم، این خطا رو می‌گیریم:

```console
{{#include ../listings/ch16-fearless-concurrency/listing-16-03/output.txt}}
```

راست _حدس می‌زنه_ که `v` رو چطور بگیره و چون `println!` فقط به یه reference
به `v` نیاز داره، closure سعی می‌کنه `v` رو قرض بگیره. ولی یه مشکلی هست:
راست نمی‌تونه بفهمه نخ ساخته‌شده چقدر اجرا می‌شه، پس نمی‌دونه reference به
`v` همیشه معتبره یا نه.

لیست 16-4 سناریویی رو نشون می‌ده که احتمال بیشتری داره توش reference به `v`
معتبر نباشه.

<Listing number="16-4" file-name="src/main.rs" caption="A thread with a closure that attempts to capture a reference to `v` from a main thread that drops `v`">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch16-fearless-concurrency/listing-16-04/src/main.rs}}
```

</Listing>

اگه راست می‌ذاشت این کد رو اجرا کنیم، ممکن بود نخ ساخته‌شده فوراً بره توی
پس‌زمینه، بدون اینکه اصلاً اجرا بشه. نخ ساخته‌شده داخلش یه reference به `v`
داره، ولی نخ اصلی فوراً `v` رو با تابع `drop` که توی فصل ۱۵ ازش حرف زدیم
drop می‌کنه. بعد وقتی نخ ساخته‌شده شروع به اجرا کنه، `v` دیگه معتبر نیست، پس
reference بهش هم نامعتبره. ای وای!

برای درست کردن خطای کامپایلر لیست 16-3، می‌تونیم از پیشنهاد پیام خطا استفاده
کنیم:

<!-- manual-regeneration
after automatic regeneration, look at listings/ch16-fearless-concurrency/listing-16-03/output.txt and copy the relevant part
-->

```text
help: to force the closure to take ownership of `v` (and any other referenced variables), use the `move` keyword
  |
6 |     let handle = thread::spawn(move || {
  |                                ++++
```

با اضافه کردن کلیدواژهٔ `move` قبل از closure، closure رو مجبور می‌کنیم
مالکیت مقدارهایی رو که استفاده می‌کنه بگیره، به‌جای اینکه بذاریم راست حدس
بزنه که باید مقدارها رو قرض بگیره. تغییر لیست 16-3 که توی لیست 16-5 می‌بینید
کامپایل می‌شه و همون‌طور که می‌خوایم اجرا می‌شه.

<Listing number="16-5" file-name="src/main.rs" caption="Using the `move` keyword to force a closure to take ownership of the values it uses">

```rust
{{#rustdoc_include ../listings/ch16-fearless-concurrency/listing-16-05/src/main.rs}}
```

</Listing>

ممکنه وسوسه بشیم همین کار رو برای درست کردن کد لیست 16-4 هم بکنیم که توش نخ
اصلی `drop` رو فراخوانی کرد، یعنی از یه closure با `move` استفاده کنیم. ولی
این راه‌حل کار نمی‌کنه، چون کاری که لیست 16-4 می‌خواد بکنه به یه دلیل دیگه
مجاز نیست. اگه `move` رو به closure اضافه کنیم، `v` رو به داخل محیط closure
move می‌کنیم و دیگه نمی‌تونیم توی نخ اصلی `drop` رو روش فراخوانی کنیم.
به‌جاش این خطای کامپایلر رو می‌گیریم:

```console
{{#include ../listings/ch16-fearless-concurrency/output-only-01-move-drop/output.txt}}
```

قوانین مالکیت راست دوباره نجاتمون دادن! از کد لیست 16-3 خطا گرفتیم، چون راست
محافظه‌کار بود و `v` رو فقط برای نخ قرض می‌گرفت، یعنی نخ اصلی از نظر تئوری
می‌تونست reference نخ ساخته‌شده رو نامعتبر کنه. وقتی به راست می‌گیم مالکیت
`v` رو به نخ ساخته‌شده منتقل کنه، داریم به راست تضمین می‌دیم که نخ اصلی دیگه
از `v` استفاده نمی‌کنه. اگه لیست 16-4 رو هم به همین شکل تغییر بدیم، وقتی
بخوایم توی نخ اصلی از `v` استفاده کنیم داریم قوانین مالکیت رو می‌شکنیم.
کلیدواژهٔ `move` پیش‌فرض محافظه‌کارانهٔ راست یعنی قرض گرفتن رو کنار می‌زنه؛
ولی نمی‌ذاره قوانین مالکیت رو بشکنیم.

حالا که گفتیم نخ‌ها چی هستن و API نخ چه متدهایی داره، بیاید چندتا موقعیت رو
ببینیم که می‌تونیم توشون از نخ‌ها استفاده کنیم.

[capture]: ch13-01-closures.html#capturing-references-or-moving-ownership
