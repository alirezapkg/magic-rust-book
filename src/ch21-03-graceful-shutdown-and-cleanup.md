<span id="graceful-shutdown-and-cleanup"></span>
## خاموش شدن تمیز و پاک‌سازی

کد لیست 21-20 همون‌طور که می‌خواستیم داره با یه thread pool به درخواست‌ها
ناهمزمان جواب می‌ده. چندتا هشدار دربارهٔ fieldهای `workers`، `id` و `thread`
می‌گیریم که مستقیم ازشون استفاده نمی‌کنیم و یادمون میارن که هیچی رو پاک‌سازی
نمی‌کنیم. وقتی از روش نه‌چندان شیک
<kbd>ctrl</kbd>-<kbd>C</kbd> برای متوقف کردن نخ اصلی استفاده می‌کنیم، همهٔ
نخ‌های دیگه هم بلافاصله متوقف می‌شن، حتی اگه وسط جواب دادن به یه درخواست
باشن.

پس قدم بعدی اینه که trait `Drop` رو پیاده‌سازی کنیم تا `join` رو روی تک‌تک
نخ‌های pool فراخوانی کنه و بتونن قبل از بسته شدن، درخواست‌هایی که دارن روشون
کار می‌کنن رو تموم کنن. بعد راهی پیاده‌سازی می‌کنیم تا به نخ‌ها بگیم دیگه
درخواست جدید قبول نکنن و خاموش بشن. برای دیدن این کد در عمل، سرورمون رو
تغییر می‌دیم تا فقط دو تا درخواست قبول کنه و بعد thread poolش رو تمیز خاموش
کنه.

یه نکته که توی این مسیر باید بهش دقت کنید: هیچ‌کدوم از این‌ها روی بخش‌هایی
از کد که اجرای closureها رو مدیریت می‌کنن تأثیر نمی‌ذاره، پس اگه از یه
thread pool برای یه async runtime استفاده می‌کردیم، همه‌چیز همین‌جا همین‌طور
می‌بود.

<span id="implementing-the-drop-trait-on-threadpool"></span>
### پیاده‌سازی trait `Drop` روی `ThreadPool`

بیاید با پیاده‌سازی `Drop` روی thread poolمون شروع کنیم. وقتی pool drop
می‌شه، باید همهٔ نخ‌هامون join بشن تا مطمئن بشیم کارشون رو تموم می‌کنن. لیست
21-22 اولین تلاش برای پیاده‌سازی `Drop` رو نشون می‌ده؛ این کد هنوز کامل کار
نمی‌کنه.

<Listing number="21-22" file-name="src/lib.rs" caption="join کردن هر نخ وقتی thread pool از scope خارج می‌شه">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch21-web-server/listing-21-22/src/lib.rs:here}}
```

</Listing>

اول روی تک‌تک `workers`های thread pool می‌چرخیم. از `&mut` استفاده می‌کنیم
چون `self` یه mutable referenceه و باید بتونیم `worker` رو هم تغییر بدیم.
برای هر `worker` یه پیام چاپ می‌کنیم که می‌گه این نمونهٔ `Worker` داره خاموش
می‌شه و بعد `join` رو روی نخ اون نمونهٔ `Worker` فراخوانی می‌کنیم. اگه
فراخوانی `join` شکست بخوره، با `unwrap` کاری می‌کنیم که راست panic کنه و یه
خاموش شدن غیرتمیز داشته باشیم.

اینم خطایی که موقع کامپایل این کد می‌گیریم:

```console
{{#include ../listings/ch21-web-server/listing-21-22/output.txt}}
```

خطا بهمون می‌گه نمی‌تونیم `join` رو فراخوانی کنیم، چون از هر `worker` فقط یه
قرض mutable داریم و `join` مالکیت آرگومانش رو می‌گیره. برای حل این مشکل باید
نخ رو از نمونهٔ `Worker`ای که مالک `thread` هست بیرون ببریم تا `join` بتونه
نخ رو مصرف کنه. یه راهش اینه که همون روشی رو به کار ببریم که توی لیست 18-15
استفاده کردیم. اگه `Worker` یه `Option<thread::JoinHandle<()>>` نگه می‌داشت،
می‌تونستیم متد `take` رو روی `Option` فراخوانی کنیم تا مقدار رو از variant
`Some` بیرون ببره و جاش یه variant `None` بذاره. به عبارت دیگه، یه `Worker`
در حال اجرا توی `thread` یه variant `Some` می‌داشت و وقتی می‌خواستیم یه
`Worker` رو پاک‌سازی کنیم، `Some` رو با `None` عوض می‌کردیم تا `Worker` دیگه
نخی برای اجرا نداشته باشه.

ولی _تنها_ جایی که این پیش میاد موقع drop کردن `Worker` هست. در عوض باید هر
جا که به `worker.thread` دسترسی پیدا می‌کردیم با یه
`Option<thread::JoinHandle<()>>` سر و کله می‌زدیم. توی سبک رایج راست خیلی از
`Option` استفاده می‌شه، ولی وقتی می‌بینید دارید چیزی که می‌دونید همیشه هست
رو برای دور زدن یه مشکل این‌طوری توی یه `Option` می‌ذارید، بهتره دنبال
روش‌های دیگه‌ای بگردید تا کدتون تمیزتر بشه و احتمال خطاش کمتر.

توی این مورد یه راه بهتر هست: متد `Vec::drain`. این متد یه پارامتر بازه
می‌گیره تا مشخص کنه کدوم آیتم‌ها از vector حذف بشن و یه iterator از اون
آیتم‌ها برمی‌گردونه. پاس دادن سینتکس بازهٔ `..` *همهٔ* مقدارها رو از vector
حذف می‌کنه.

پس باید پیاده‌سازی `drop` مربوط به `ThreadPool` رو این‌طوری به‌روز کنیم:

<Listing file-name="src/lib.rs">

```rust
{{#rustdoc_include ../listings/ch21-web-server/no-listing-04-update-drop-definition/src/lib.rs:here}}
```

</Listing>

این خطای کامپایلر رو برطرف می‌کنه و هیچ تغییر دیگه‌ای توی کدمون لازم نداره.
دقت کنید که چون drop ممکنه موقع panic کردن فراخوانی بشه، unwrap هم می‌تونه
panic کنه و باعث یه panic دوگانه بشه، که بلافاصله برنامه رو crash می‌کنه و
هر پاک‌سازی در حال انجامی رو نصفه می‌ذاره. برای یه برنامهٔ نمونه اشکالی
نداره، ولی برای کد پروداکشن توصیه نمی‌شه.

<span id="signaling-to-the-threads-to-stop-listening-for-jobs"></span>
### خبر دادن به نخ‌ها که دیگه به Jobها گوش ندن

با همهٔ تغییرهایی که دادیم، کدمون بدون هیچ هشداری کامپایل می‌شه. ولی خبر بد
اینه که این کد هنوز اون‌طوری که می‌خوایم کار نمی‌کنه. کلید ماجرا توی منطق
closureهاییه که نخ‌های نمونه‌های `Worker` اجرا می‌کنن: فعلاً `join` رو
فراخوانی می‌کنیم، ولی این نخ‌ها رو خاموش نمی‌کنه، چون برای همیشه توی `loop`
دنبال job می‌گردن. اگه سعی کنیم `ThreadPool`مون رو با پیاده‌سازی فعلی `drop`
drop کنیم، نخ اصلی برای همیشه مسدود می‌شه و منتظر تموم شدن نخ اول می‌مونه.

برای درست کردن این مشکل، باید یه تغییر توی پیاده‌سازی `drop` مربوط به
`ThreadPool` بدیم و بعد یه تغییر توی حلقهٔ `Worker`.

اول پیاده‌سازی `drop` مربوط به `ThreadPool` رو تغییر می‌دیم تا قبل از منتظر
موندن برای تموم شدن نخ‌ها، `sender` رو صریح drop کنه. لیست 21-23 تغییرهای
`ThreadPool` برای drop کردن صریح `sender` رو نشون می‌ده. برخلاف نخ، اینجا
_واقعاً لازمه_ از یه `Option` استفاده کنیم تا بتونیم با `Option::take`،
`sender` رو از `ThreadPool` بیرون ببریم.

<Listing number="21-23" file-name="src/lib.rs" caption="drop کردن صریح `sender` قبل از join کردن نخ‌های `Worker`">

```rust,noplayground,not_desired_behavior
{{#rustdoc_include ../listings/ch21-web-server/listing-21-23/src/lib.rs:here}}
```

</Listing>

drop کردن `sender` channel رو می‌بنده، که یعنی دیگه پیامی فرستاده نمی‌شه.
وقتی این اتفاق میفته، همهٔ فراخوانی‌های `recv` که نمونه‌های `Worker` توی
حلقهٔ بی‌پایان انجام می‌دن یه خطا برمی‌گردونن. توی لیست 21-24 حلقهٔ `Worker`
رو تغییر می‌دیم تا توی این حالت تمیز از حلقه خارج بشه، یعنی وقتی پیاده‌سازی
`drop` مربوط به `ThreadPool` روی نخ‌ها `join` رو فراخوانی می‌کنه، نخ‌ها تموم
می‌شن.

<Listing number="21-24" file-name="src/lib.rs" caption="خروج صریح از حلقه وقتی `recv` یه خطا برمی‌گردونه">

```rust,noplayground
{{#rustdoc_include ../listings/ch21-web-server/listing-21-24/src/lib.rs:here}}
```

</Listing>

برای دیدن این کد در عمل، بیاید `main` رو تغییر بدیم تا قبل از خاموش کردن
تمیز سرور فقط دو تا درخواست قبول کنه، همون‌طور که توی لیست 21-25 می‌بینید.

<Listing number="21-25" file-name="src/main.rs" caption="خاموش کردن سرور بعد از جواب دادن به دو تا درخواست با خروج از حلقه">

```rust,ignore
{{#rustdoc_include ../listings/ch21-web-server/listing-21-25/src/main.rs:here}}
```

</Listing>

نمی‌خواید یه وب‌سرور واقعی فقط بعد از جواب دادن به دو تا درخواست خاموش بشه.
این کد فقط نشون می‌ده که خاموش شدن تمیز و پاک‌سازی درست کار می‌کنه.

متد `take` توی trait `Iterator` تعریف شده و چرخیدن رو حداکثر به دو تا آیتم
اول محدود می‌کنه. `ThreadPool` آخر `main` از scope خارج می‌شه و پیاده‌سازی
`drop` اجرا می‌شه.

سرور رو با `cargo run` اجرا کنید و سه تا درخواست بفرستید. درخواست سوم باید
خطا بده و توی ترمینال باید خروجی‌ای شبیه این ببینید:

<!-- manual-regeneration
cd listings/ch21-web-server/listing-21-25
cargo run
curl http://127.0.0.1:7878
curl http://127.0.0.1:7878
curl http://127.0.0.1:7878
third request will error because server will have shut down
copy output below
Can't automate because the output depends on making requests
-->

```console
$ cargo run
   Compiling hello v0.1.0 (file:///projects/hello)
     Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.41s
      Running `target/debug/hello`
Worker 0 got a job; executing.
Shutting down.
Shutting down worker 0
Worker 3 got a job; executing.
Worker 1 disconnected; shutting down.
Worker 2 disconnected; shutting down.
Worker 3 disconnected; shutting down.
Worker 0 disconnected; shutting down.
Shutting down worker 1
Shutting down worker 2
Shutting down worker 3
```

ممکنه IDهای `Worker` و پیام‌های چاپ‌شده رو با ترتیب دیگه‌ای ببینید. از روی
پیام‌ها می‌تونیم ببینیم این کد چطور کار می‌کنه: نمونه‌های `Worker` 0 و 3 دو
تا درخواست اول رو گرفتن. سرور بعد از اتصال دوم دیگه اتصالی قبول نکرد و
پیاده‌سازی `Drop` روی `ThreadPool` قبل از اینکه `Worker 3` حتی jobش رو شروع
کنه، شروع به اجرا کرد. drop کردن `sender` ارتباط همهٔ نمونه‌های `Worker` رو
قطع می‌کنه و بهشون می‌گه خاموش بشن. هر نمونهٔ `Worker` موقع قطع شدن یه پیام
چاپ می‌کنه و بعد thread pool برای منتظر موندن تا تموم شدن هر نخ `Worker`،
`join` رو فراخوانی می‌کنه.

به یه نکتهٔ جالب توی این اجرای خاص دقت کنید: `ThreadPool` `sender` رو drop
کرد و قبل از اینکه هیچ `Worker`ای خطایی بگیره، سعی کردیم `Worker 0` رو join
کنیم. `Worker 0` هنوز از `recv` خطایی نگرفته بود، پس نخ اصلی مسدود شد و
منتظر تموم شدن `Worker 0` موند. توی این فاصله `Worker 3` یه job گرفت و بعد
همهٔ نخ‌ها خطا گرفتن. وقتی `Worker 0` تموم شد، نخ اصلی منتظر تموم شدن بقیهٔ
نمونه‌های `Worker` موند. توی اون لحظه همه‌شون از حلقه‌هاشون خارج و متوقف شده
بودن.

تبریک! پروژه‌مون رو تموم کردیم؛ یه وب‌سرور ساده داریم که با یه thread pool
ناهمزمان جواب می‌ده. می‌تونیم سرور رو تمیز خاموش کنیم، که همهٔ نخ‌های pool
رو پاک‌سازی می‌کنه.

اینم کد کامل برای مرجع:

<Listing file-name="src/main.rs">

```rust,ignore
{{#rustdoc_include ../listings/ch21-web-server/no-listing-07-final-code/src/main.rs}}
```

</Listing>

<Listing file-name="src/lib.rs">

```rust,noplayground
{{#rustdoc_include ../listings/ch21-web-server/no-listing-07-final-code/src/lib.rs}}
```

</Listing>

می‌تونستیم کارهای بیشتری هم بکنیم! اگه می‌خواید این پروژه رو بهتر کنید،
این‌ها چندتا ایده‌ان:

- مستندات بیشتری به `ThreadPool` و متدهای عمومیش اضافه کنید.
- برای قابلیت‌های کتابخونه تست بنویسید.
- فراخوانی‌های `unwrap` رو به مدیریت خطای محکم‌تری تغییر بدید.
- از `ThreadPool` برای انجام یه کاری غیر از جواب دادن به درخواست‌های وب استفاده کنید.
- یه crate مربوط به thread pool توی [crates.io](https://crates.io/) پیدا
  کنید و با اون crate یه وب‌سرور مشابه پیاده‌سازی کنید. بعد API و محکم بودنش
  رو با thread poolای که پیاده‌سازی کردیم مقایسه کنید.

<span id="summary"></span>
## خلاصه

آفرین! به آخر کتاب رسیدید! می‌خوایم ازتون تشکر کنیم که توی این گشت راست
همراهمون بودید. حالا آماده‌اید پروژه‌های راست خودتون رو پیاده‌سازی کنید و به
پروژه‌های بقیه کمک کنید. یادتون باشه که یه جامعهٔ خوش‌برخورد از Rustaceanهای
دیگه هست که خوشحال می‌شن توی هر چالشی که توی مسیر راستتون بهش می‌خورید
کمکتون کنن.
