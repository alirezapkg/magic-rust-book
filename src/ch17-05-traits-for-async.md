<!-- Old headings. Do not remove or links may break. -->

<a id="digging-into-the-traits-for-async"></a>

<span id="a-closer-look-at-the-traits-for-async"></span>
## نگاهی دقیق‌تر به Traitهای Async

در طول این فصل، از traitهای `Future`، `Stream` و `StreamExt` به شکل‌های
مختلفی استفاده کردیم. ولی تا اینجا زیاد وارد جزئیات این نشدیم که چطور کار
می‌کنن یا چطور به هم ربط پیدا می‌کنن، که برای کار روزمره با راست بیشتر
وقت‌ها مشکلی نداره. ولی گاهی به موقعیت‌هایی برمی‌خورید که لازمه یه کم بیشتر
از جزئیات این traitها، به همراه نوع `Pin` و trait `Unpin`، سر دربیارید. توی
این بخش همون‌قدر عمیق می‌شیم که توی اون موقعیت‌ها کمکتون کنه، و کندوکاو
_خیلی_ عمیق رو می‌ذاریم برای مستندات دیگه.

<!-- Old headings. Do not remove or links may break. -->

<a id="future"></a>

<span id="the-future-trait"></span>
### trait `Future`

بیاید با یه نگاه دقیق‌تر به نحوهٔ کار trait `Future` شروع کنیم. راست
این‌طوری تعریفش می‌کنه:

```rust
use std::pin::Pin;
use std::task::{Context, Poll};

pub trait Future {
    type Output;

    fn poll(self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Self::Output>;
}
```

این تعریف trait چندتا نوع جدید و یه مقدار سینتکس داره که قبلاً ندیدیم، پس
بیاید تیکه‌تیکه بررسیش کنیم.

اول، نوع associated `Output` توی `Future` می‌گه که future آخرش چه مقداری
می‌ده. این معادل نوع associated `Item` توی trait `Iterator` هست. دوم،
`Future` متد `poll` رو داره که برای پارامتر `self` یه reference ویژه از نوع
`Pin` و یه reference از نوع mutable به یه نوع `Context` می‌گیره و یه
`Poll<Self::Output>` برمی‌گردونه. یه کم جلوتر بیشتر دربارهٔ `Pin` و
`Context` حرف می‌زنیم. فعلاً بیاید روی چیزی تمرکز کنیم که متد برمی‌گردونه،
یعنی نوع `Poll`:

```rust
pub enum Poll<T> {
    Ready(T),
    Pending,
}
```

این نوع `Poll` شبیه `Option` هست. یه variant داره که مقدار داره، یعنی
`Ready(T)`، و یکی که نداره، یعنی `Pending`. ولی معنی `Poll` با `Option` خیلی
فرق داره! variant `Pending` نشون می‌ده که future هنوز کار داره، پس
فراخواننده باید بعداً دوباره سر بزنه. variant `Ready` نشون می‌ده که `Future`
کارش رو تموم کرده و مقدار `T` در دسترسه.

> نکته: کم پیش میاد لازم بشه `poll` رو مستقیم فراخوانی کنید، ولی اگه لازم
> شد، یادتون باشه که توی بیشتر futureها، فراخواننده نباید بعد از اینکه
> future مقدار `Ready` رو برگردوند دوباره `poll` رو فراخوانی کنه. خیلی از
> futureها اگه بعد از آماده شدن دوباره poll بشن، panic می‌کنن. futureهایی که
> دوباره poll کردنشون امنه، این رو صریح توی مستنداتشون می‌گن. این شبیه رفتار
> `Iterator::next` هست.

وقتی کدی می‌بینید که از `await` استفاده می‌کنه، راست پشت صحنه اون رو به کدی
کامپایل می‌کنه که `poll` رو فراخوانی می‌کنه. اگه برگردید به لیست 17-4، جایی
که عنوان صفحهٔ یه URL رو بعد از آماده شدنش چاپ کردیم، راست اون رو به چیزی
شبیه این (هرچند نه دقیقاً این) کامپایل می‌کنه:

```rust,ignore
match page_title(url).poll() {
    Ready(page_title) => match page_title {
        Some(title) => println!("The title for {url} was {title}"),
        None => println!("{url} had no title"),
    }
    Pending => {
        // But what goes here?
    }
}
```

وقتی future هنوز `Pending` هست باید چی کار کنیم؟ یه راهی لازم داریم که
دوباره و دوباره و دوباره امتحان کنیم، تا وقتی که future بالاخره آماده بشه.
یعنی یه حلقه لازم داریم:

```rust,ignore
let mut page_title_fut = page_title(url);
loop {
    match page_title_fut.poll() {
        Ready(value) => match page_title {
            Some(title) => println!("The title for {url} was {title}"),
            None => println!("{url} had no title"),
        }
        Pending => {
            // continue
        }
    }
}
```

ولی اگه راست اون رو دقیقاً به همین کد کامپایل می‌کرد، هر `await` مسدودکننده
می‌شد—دقیقاً برعکس چیزی که دنبالش بودیم! به‌جاش راست کاری می‌کنه که حلقه
بتونه کنترل رو به چیزی بسپاره که می‌تونه کار روی این future رو متوقف کنه،
روی futureهای دیگه کار کنه و بعداً دوباره بیاد سراغ این یکی. همون‌طور که
دیدیم، اون چیز یه async runtimeه و این کار زمان‌بندی و هماهنگی یکی از
وظیفه‌های اصلیشه.

توی بخش [«فرستادن داده بین دو تا task با ارسال پیام»][message-passing]<!--
ignore -->، دربارهٔ منتظر موندن برای `rx.recv` حرف زدیم. فراخوانی `recv` یه
future برمی‌گردونه و await کردن اون future، pollش می‌کنه. گفتیم که runtime،
future رو متوقف نگه می‌داره تا وقتی که یا با `Some(message)` آماده بشه یا
وقتی channel بسته شد، با `None`. حالا که trait `Future` و مخصوصاً
`Future::poll` رو عمیق‌تر می‌شناسیم، می‌تونیم ببینیم این چطور کار می‌کنه.
runtime وقتی `Poll::Pending` برگرده می‌فهمه که future آماده نیست. برعکس،
وقتی `poll` مقدار `Poll::Ready(Some(message))` یا `Poll::Ready(None)` رو
برگردونه، runtime می‌فهمه که future آماده _هست_ و پیش می‌بردش.

جزئیات دقیق اینکه یه runtime چطور این کار رو می‌کنه خارج از محدودهٔ این
کتابه، ولی نکتهٔ کلیدی اینه که سازوکار پایه‌ای futureها رو ببینید: runtime
هر futureای که مسئولشه رو _poll_ می‌کنه و وقتی هنوز آماده نیست، دوباره
می‌خوابوندش.

<!-- Old headings. Do not remove or links may break. -->

<a id="pinning-and-the-pin-and-unpin-traits"></a>
<a id="the-pin-and-unpin-traits"></a>

<span id="the-pin-type-and-the-unpin-trait"></span>
### نوع `Pin` و trait `Unpin`

توی لیست 17-13 از ماکروی `trpl::join!` استفاده کردیم تا سه تا future رو
await کنیم. ولی خیلی پیش میاد که یه کالکشن مثل vector داشته باشیم که شامل
تعدادی futureه و تعدادشون تا موقع اجرا معلوم نیست. بیاید لیست 17-13 رو به کد
لیست 17-23 تغییر بدیم که سه تا future رو توی یه vector می‌ذاره و به‌جاش تابع
`trpl::join_all` رو فراخوانی می‌کنه. این کد هنوز کامپایل نمی‌شه.

<Listing number="17-23" caption="await کردن futureها توی یه کالکشن"  file-name="src/main.rs">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch17-async-await/listing-17-23/src/main.rs:here}}
```

</Listing>

هر future رو توی یه `Box` می‌ذاریم تا به _trait object_ تبدیل بشن، درست مثل
کاری که توی بخش «برگردوندن خطاها از `run`» فصل ۱۲ کردیم. (trait objectها رو
توی فصل ۱۸ مفصل توضیح می‌دیم.) استفاده از trait objectها بهمون اجازه می‌ده
با همهٔ futureهای بی‌نامی که این بلوک‌ها تولید می‌کنن مثل یه نوع برخورد
کنیم، چون همه‌شون trait `Future` رو پیاده‌سازی می‌کنن.

شاید تعجب کنید. بالاخره هیچ‌کدوم از بلوک‌های async چیزی برنمی‌گردونن، پس هر
کدوم یه `Future<Output = ()>` تولید می‌کنه. ولی یادتون باشه که `Future` یه
traitه و کامپایلر برای هر بلوک async یه enum یکتا می‌سازه، حتی وقتی نوع
خروجیشون یکیه. همون‌طور که نمی‌تونید دو تا struct مختلف که خودتون نوشتید رو
توی یه `Vec` بذارید، enumهایی که کامپایلر می‌سازه رو هم نمی‌تونید با هم قاطی
کنید.

بعد کالکشن futureها رو به تابع `trpl::join_all` پاس می‌دیم و نتیجه رو await
می‌کنیم. ولی این کامپایل نمی‌شه؛ اینم بخش مرتبط پیام‌های خطا.

<!-- manual-regeneration
cd listings/ch17-async-await/listing-17-23
cargo build
copy *only* the final `error` block from the errors
-->

```text
error[E0277]: `dyn Future<Output = ()>` cannot be unpinned
  --> src/main.rs:48:33
   |
48 |         trpl::join_all(futures).await;
   |                                 ^^^^^ the trait `Unpin` is not implemented for `dyn Future<Output = ()>`
   |
   = note: consider using the `pin!` macro
           consider using `Box::pin` if you need to access the pinned value outside of the current scope
   = note: required for `Box<dyn Future<Output = ()>>` to implement `Future`
note: required by a bound in `futures_util::future::join_all::JoinAll`
  --> file:///home/.cargo/registry/src/index.crates.io-1949cf8c6b5b557f/futures-util-0.3.30/src/future/join_all.rs:29:8
   |
27 | pub struct JoinAll<F>
   |            ------- required by a bound in this struct
28 | where
29 |     F: Future,
   |        ^^^^^^ required by this bound in `JoinAll`
```

یادداشت توی این پیام خطا بهمون می‌گه باید از ماکروی `pin!` استفاده کنیم تا
مقدارها رو _pin_ کنیم، یعنی بذاریمشون داخل نوع `Pin` که تضمین می‌کنه مقدارها
توی حافظه جابه‌جا نمی‌شن. پیام خطا می‌گه pin کردن لازمه چون
`dyn Future<Output = ()>` باید trait `Unpin` رو پیاده‌سازی کنه و الان این
کار رو نمی‌کنه.

تابع `trpl::join_all` یه struct به اسم `JoinAll` برمی‌گردونه. اون struct روی
یه نوع `F` از نوع genericه که محدود شده trait `Future` رو پیاده‌سازی کنه.
وقتی یه future رو مستقیم با `await` منتظرش می‌مونید، خودش ضمنی pin می‌شه.
برای همینه که لازم نیست هر جا می‌خوایم futureها رو await کنیم از `pin!`
استفاده کنیم.

ولی اینجا مستقیم یه future رو await نمی‌کنیم. به‌جاش با پاس دادن یه کالکشن
از futureها به تابع `join_all`، یه future جدید به اسم JoinAll می‌سازیم.
امضای `join_all` می‌خواد که نوع آیتم‌های توی کالکشن همه‌شون trait `Future`
رو پیاده‌سازی کنن، و `Box<T>` فقط در صورتی `Future` رو پیاده‌سازی می‌کنه که
`T`ای که توش گذاشته futureای باشه که trait `Unpin` رو پیاده‌سازی می‌کنه.

هضم کردن این همه چیز سخته! برای اینکه واقعاً بفهمیمش، بیاید یه کم بیشتر بریم
سراغ اینکه trait `Future` واقعاً چطور کار می‌کنه، مخصوصاً در مورد pin کردن.
دوباره به تعریف trait `Future` نگاه کنید:

```rust
use std::pin::Pin;
use std::task::{Context, Poll};

pub trait Future {
    type Output;

    // Required method
    fn poll(self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Self::Output>;
}
```

پارامتر `cx` و نوع `Context` اون، کلید اینن که runtime چطور می‌فهمه کی باید
به یه future مشخص سر بزنه و در عین حال تنبل بمونه. بازم می‌گیم، جزئیات اینکه
این چطور کار می‌کنه خارج از محدودهٔ این فصله و معمولاً فقط وقتی باید بهش فکر
کنید که دارید یه پیاده‌سازی سفارشی از `Future` می‌نویسید. به‌جاش روی نوع
`self` تمرکز می‌کنیم، چون این اولین باره که متدی می‌بینیم که توش نوع `self`
مشخص شده. مشخص کردن نوع `self` مثل مشخص کردن نوع بقیهٔ پارامترهای تابعه، ولی
با دو تا تفاوت کلیدی:

- به راست می‌گه `self` باید چه نوعی داشته باشه تا بشه متد رو فراخوانی کرد.
- نمی‌تونه هر نوعی باشه. محدوده به نوعی که متد روش پیاده‌سازی شده، یه
  reference یا اشاره‌گر هوشمند به اون نوع، یا یه `Pin` که یه reference به
  اون نوع رو توی خودش گذاشته.

توی [فصل ۱۸][ch-18]<!-- ignore --> بیشتر با این سینتکس آشنا می‌شیم. فعلاً
همین کافیه که بدونیم اگه بخوایم یه future رو poll کنیم تا ببینیم `Pending`
هست یا `Ready(Output)`، یه reference از نوع mutable به اون نوع لازم داریم که
توی `Pin` گذاشته شده باشه.

`Pin` یه پوشش برای نوع‌های شبه‌اشاره‌گر مثل `&`، `&mut`، `Box` و `Rc` هست.
(از نظر فنی، `Pin` با نوع‌هایی کار می‌کنه که traitهای `Deref` یا `DerefMut`
رو پیاده‌سازی کرده باشن، ولی این عملاً معادل اینه که فقط با referenceها و
اشاره‌گرهای هوشمند کار کنه.) `Pin` خودش اشاره‌گر نیست و مثل `Rc` و `Arc` که
شمارش reference دارن هم رفتار خاصی از خودش نداره؛ صرفاً ابزاریه که کامپایلر
می‌تونه باهاش روی استفاده از اشاره‌گرها محدودیت بذاره.

وقتی یادمون بیاد که `await` با فراخوانی‌های `poll` پیاده‌سازی شده، پیام
خطایی که قبلاً دیدیم کم‌کم معنی پیدا می‌کنه، ولی اون پیام دربارهٔ `Unpin`
بود، نه `Pin`. پس `Pin` دقیقاً چه ربطی به `Unpin` داره و چرا `Future` لازم
داره `self` برای فراخوانی `poll` توی یه نوع `Pin` باشه؟

از قبل توی همین فصل یادتونه که یه سری نقطهٔ await توی یه future به یه ماشین
حالت کامپایل می‌شن و کامپایلر حواسش هست که اون ماشین حالت از همهٔ قاعده‌های
معمول راست دربارهٔ ایمنی، از جمله قرض‌گیری و مالکیت، پیروی کنه. برای اینکه
این عملی بشه، راست نگاه می‌کنه بین یه نقطهٔ await و نقطهٔ await بعدی یا آخر
بلوک async چه داده‌ای لازمه. بعد توی ماشین حالت کامپایل‌شده یه variant
متناظر باهاش می‌سازه. هر variant دسترسی‌ای که به دادهٔ استفاده‌شده توی اون
بخش از کد لازم داره رو می‌گیره، چه با گرفتن مالکیت اون داده و چه با گرفتن یه
reference از نوع mutable یا immutable بهش.

تا اینجا همه‌چی خوبه: اگه توی یه بلوک async چیزی از مالکیت یا referenceها رو
اشتباه کنیم، borrow checker بهمون می‌گه. ولی وقتی بخوایم futureای که متناظر
با اون بلوکه رو جابه‌جا کنیم—مثلاً به داخل یه `Vec` move کنیم تا به
`join_all` پاس بدیم—قضیه پیچیده‌تر می‌شه.

وقتی یه future رو move می‌کنیم—چه با push کردنش توی یه ساختمان داده تا
به‌عنوان iterator با `join_all` استفاده بشه، چه با برگردوندنش از یه تابع—در
واقع یعنی داریم ماشین حالتی که راست برامون ساخته رو move می‌کنیم. و برخلاف
بیشتر نوع‌های دیگهٔ راست، futureهایی که راست برای بلوک‌های async می‌سازه
ممکنه توی fieldهای یه variant به خودشون reference داشته باشن، همون‌طور که
توی تصویر ساده‌شدهٔ شکل 17-4 می‌بینید.

<figure>

<img alt="A single-column, three-row table representing a future, fut1, which has data values 0 and 1 in the first two rows and an arrow pointing from the third row back to the second row, representing an internal reference within the future." src="img/trpl17-04.svg" class="center" />

<figcaption>شکل 17-4: یه نوع دادهٔ خودارجاع (self-referential)</figcaption>

</figure>

ولی به‌طور پیش‌فرض، move کردن هر شیئی که به خودش reference داره ناامنه، چون
referenceها همیشه به آدرس واقعی حافظهٔ چیزی که بهش اشاره می‌کنن وصلن (شکل
17-5 رو ببینید). اگه خود ساختمان داده رو move کنید، اون referenceهای داخلی
همچنان به جای قبلی اشاره می‌کنن. ولی اون جای حافظه دیگه نامعتبره. از یه طرف،
وقتی ساختمان داده رو تغییر بدید مقدارش به‌روز نمی‌شه. از طرف دیگه، که
مهم‌تره، کامپیوتر حالا آزاده که از اون حافظه برای کارهای دیگه استفاده کنه!
ممکنه بعداً دادهٔ کاملاً بی‌ربطی رو بخونید.

<figure>

<img alt="Two tables, depicting two futures, fut1 and fut2, each of which has one column and three rows, representing the result of having moved a future out of fut1 into fut2. The first, fut1, is grayed out, with a question mark in each index, representing unknown memory. The second, fut2, has 0 and 1 in the first and second rows and an arrow pointing from its third row back to the second row of fut1, representing a pointer that is referencing the old location in memory of the future before it was moved." src="img/trpl17-05.svg" class="center" />

<figcaption>شکل 17-5: نتیجهٔ ناامن move کردن یه نوع دادهٔ خودارجاع</figcaption>

</figure>

از نظر تئوری، کامپایلر راست می‌تونست سعی کنه هر بار که یه شیء move می‌شه
همهٔ referenceهای بهش رو به‌روز کنه، ولی این می‌تونست سربار کارایی زیادی
اضافه کنه، مخصوصاً اگه لازم باشه یه شبکهٔ کامل از referenceها به‌روز بشن.
اگه به‌جاش بتونیم مطمئن بشیم ساختمان دادهٔ مورد نظر _توی حافظه جابه‌جا
نمی‌شه_، دیگه لازم نیست هیچ referenceی رو به‌روز کنیم. borrow checker راست
دقیقاً برای همینه: توی کد امن، نمی‌ذاره آیتمی که یه reference فعال بهش هست
رو move کنید.

`Pin` روی همین ساخته شده تا دقیقاً همون تضمینی که لازم داریم رو بهمون بده.
وقتی یه مقدار رو _pin_ می‌کنیم، یعنی یه اشاره‌گر به اون مقدار رو توی `Pin`
می‌ذاریم، اون مقدار دیگه نمی‌تونه جابه‌جا بشه. پس اگه `Pin<Box<SomeType>>`
داشته باشید، در واقع دارید مقدار `SomeType` رو pin می‌کنید، _نه_ اشاره‌گر
`Box` رو. شکل 17-6 این فرایند رو نشون می‌ده.

<figure>

<img alt="Three boxes laid out side by side. The first is labeled “Pin”, the second “b1”, and the third “pinned”. Within “pinned” is a table labeled “fut”, with a single column; it represents a future with cells for each part of the data structure. Its first cell has the value “0”, its second cell has an arrow coming out of it and pointing to the fourth and final cell, which has the value “1” in it, and the third cell has dashed lines and an ellipsis to indicate there may be other parts to the data structure. All together, the “fut” table represents a future which is self-referential. An arrow leaves the box labeled “Pin”, goes through the box labeled “b1” and terminates inside the “pinned” box at the “fut” table." src="img/trpl17-06.svg" class="center" />

<figcaption>شکل 17-6: pin کردن یه `Box` که به یه نوع future خودارجاع اشاره می‌کنه</figcaption>

</figure>

در واقع، خود اشاره‌گر `Box` هنوز می‌تونه آزادانه جابه‌جا بشه. یادتون باشه:
چیزی که برامون مهمه اینه که داده‌ای که آخرش بهش reference داده می‌شه سر جاش
بمونه. اگه یه اشاره‌گر جابه‌جا بشه، _ولی داده‌ای که بهش اشاره می‌کنه_
همون‌جا بمونه، مثل شکل 17-7، هیچ مشکلی پیش نمیاد. (به‌عنوان یه تمرین مستقل،
مستندات این نوع‌ها و ماژول `std::pin` رو نگاه کنید و سعی کنید بفهمید با یه
`Pin` که یه `Box` رو توی خودش داره چطور این کار رو می‌کنید.) نکتهٔ کلیدی
اینه که خود نوع خودارجاع نمی‌تونه جابه‌جا بشه، چون هنوز pin شده.

<figure>

<img alt="Four boxes laid out in three rough columns, identical to the previous diagram with a change to the second column. Now there are two boxes in the second column, labeled “b1” and “b2”, “b1” is grayed out, and the arrow from “Pin” goes through “b2” instead of “b1”, indicating that the pointer has moved from “b1” to “b2”, but the data in “pinned” has not moved." src="img/trpl17-07.svg" class="center" />

<figcaption>شکل 17-7: move کردن یه `Box` که به یه نوع future خودارجاع اشاره می‌کنه</figcaption>

</figure>

ولی بیشتر نوع‌ها رو می‌شه کاملاً امن جابه‌جا کرد، حتی اگه پشت یه اشاره‌گر
`Pin` باشن. فقط وقتی باید به pin کردن فکر کنیم که آیتم‌ها reference داخلی
داشته باشن. مقدارهای پایه‌ای مثل عددها و Booleanها امنن، چون معلومه که هیچ
reference داخلی‌ای ندارن. بیشتر نوع‌هایی که معمولاً توی راست باهاشون کار
می‌کنید هم همین‌طورن. مثلاً می‌تونید یه `Vec` رو بدون نگرانی جابه‌جا کنید.
با توجه به چیزهایی که تا اینجا دیدیم، اگه یه `Pin<Vec<String>>` داشته باشید،
باید همهٔ کارها رو از طریق APIهای امن ولی محدودی که `Pin` می‌ده انجام بدید،
با اینکه جابه‌جا کردن `Vec<String>` اگه reference دیگه‌ای بهش نباشه همیشه
امنه. یه راهی لازم داریم که به کامپایلر بگیم توی این جور موارد جابه‌جا کردن
آیتم‌ها مشکلی نداره—و اینجاست که `Unpin` وارد می‌شه.

`Unpin` یه trait نشانگره، شبیه traitهای `Send` و `Sync` که توی فصل ۱۶ دیدیم،
پس خودش هیچ قابلیتی نداره. traitهای نشانگر فقط برای این هستن که به کامپایلر
بگن استفاده از نوعی که یه trait مشخص رو پیاده‌سازی می‌کنه، توی یه موقعیت خاص
امنه. `Unpin` به کامپایلر خبر می‌ده که یه نوع مشخص _لازم نیست_ هیچ تضمینی
دربارهٔ اینکه مقدارش رو می‌شه امن جابه‌جا کرد یا نه بده.

<!--
  The inline `<code>` in the next block is to allow the inline `<em>` inside it,
  matching what NoStarch does style-wise, and emphasizing within the text here
  that it is something distinct from a normal type.
-->

درست مثل `Send` و `Sync`، کامپایلر `Unpin` رو برای همهٔ نوع‌هایی که بتونه
ثابت کنه امنن خودکار پیاده‌سازی می‌کنه. یه حالت خاص، بازم شبیه `Send` و
`Sync`، وقتیه که `Unpin` برای یه نوع پیاده‌سازی _نشده_ باشه. نشانه‌گذاری این
حالت <code>impl !Unpin for <em>SomeType</em></code> هست، که توش
<code><em>SomeType</em></code> اسم نوعیه که هر وقت یه اشاره‌گر بهش توی یه
`Pin` استفاده بشه، برای امن بودن _باید_ اون تضمین‌ها رو رعایت کنه.

یعنی دربارهٔ رابطهٔ `Pin` و `Unpin` باید دو تا چیز یادتون باشه. اول اینکه
`Unpin` حالت «عادی» هست و `!Unpin` حالت خاص. دوم اینکه پیاده‌سازی کردن
`Unpin` یا `!Unpin` توسط یه نوع، _فقط_ وقتی مهمه که دارید از یه اشاره‌گر
pinشده به اون نوع استفاده می‌کنید، مثل <code>Pin<&mut
<em>SomeType</em>></code>.

برای اینکه ملموس‌تر بشه، به یه `String` فکر کنید: یه طول داره و کاراکترهای
Unicodeی که تشکیلش می‌دن. می‌تونیم یه `String` رو توی `Pin` بذاریم، همون‌طور
که توی شکل 17-8 می‌بینید. ولی `String` خودکار `Unpin` رو پیاده‌سازی می‌کنه،
درست مثل بیشتر نوع‌های دیگهٔ راست.

<figure>

<img alt="A box labeled “Pin” on the left with an arrow going from it to a box labeled “String” on the right. The “String” box contains the data 5usize, representing the length of the string, and the letters “h”, “e”, “l”, “l”, and “o” representing the characters of the string “hello” stored in this String instance. A dotted rectangle surrounds the “String” box and its label, but not the “Pin” box." src="img/trpl17-08.svg" class="center" />

<figcaption>شکل 17-8: pin کردن یه `String`؛ خط‌چین نشون می‌ده که `String`، trait `Unpin` رو پیاده‌سازی می‌کنه و برای همین pin نشده</figcaption>

</figure>

در نتیجه می‌تونیم کارهایی بکنیم که اگه `String` به‌جاش `!Unpin` رو
پیاده‌سازی می‌کرد غیرمجاز بودن، مثل جایگزین کردن یه رشته با یه رشتهٔ دیگه
دقیقاً توی همون جای حافظه، مثل شکل 17-9. این قرارداد `Pin` رو نقض نمی‌کنه،
چون `String` هیچ reference داخلی‌ای نداره که جابه‌جا کردنش رو ناامن کنه.
دقیقاً برای همینه که `Unpin` رو پیاده‌سازی می‌کنه نه `!Unpin` رو.

<figure>

<img alt="The same “hello” string data from the previous example, now labeled “s1” and grayed out. The “Pin” box from the previous example now points to a different String instance, one that is labeled “s2”, is valid, has a length of 7usize, and contains the characters of the string “goodbye”. s2 is surrounded by a dotted rectangle because it, too, implements the Unpin trait." src="img/trpl17-09.svg" class="center" />

<figcaption>شکل 17-9: جایگزین کردن `String` با یه `String` کاملاً متفاوت توی حافظه</figcaption>

</figure>

حالا اون‌قدر می‌دونیم که خطاهای اون فراخوانی `join_all` توی لیست 17-23 رو
بفهمیم. اولش سعی کردیم futureهایی که بلوک‌های async تولید کرده بودن رو به
داخل یه `Vec<Box<dyn Future<Output = ()>>>` move کنیم، ولی همون‌طور که
دیدیم، اون futureها ممکنه reference داخلی داشته باشن، پس خودکار `Unpin` رو
پیاده‌سازی نمی‌کنن. وقتی pinشون کنیم، می‌تونیم نوع `Pin` حاصل رو به داخل
`Vec` پاس بدیم و مطمئن باشیم که دادهٔ زیرین توی futureها جابه‌جا _نمی‌شه_.
لیست 17-24 نشون می‌ده چطور کد رو با فراخوانی ماکروی `pin!` همون‌جایی که هر
کدوم از سه تا future تعریف می‌شن و تنظیم نوع trait object درست کنیم.

<Listing number="17-24" caption="pin کردن futureها تا بشه به داخل vector منتقلشون کرد">

```rust
{{#rustdoc_include ../listings/ch17-async-await/listing-17-24/src/main.rs:here}}
```

</Listing>

این مثال حالا کامپایل و اجرا می‌شه و می‌تونیم موقع اجرا به vector، future
اضافه کنیم یا ازش کم کنیم و همه‌شون رو join کنیم.

`Pin` و `Unpin` بیشتر برای ساختن کتابخونه‌های سطح پایین‌تر یا وقتی دارید خود
یه runtime رو می‌سازید مهمن، نه برای کد روزمرهٔ راست. ولی حالا اگه این
traitها رو توی پیام‌های خطا ببینید، ایدهٔ بهتری دارید که چطور کدتون رو درست
کنید!

> نکته: این ترکیب `Pin` و `Unpin` باعث می‌شه بشه یه دستهٔ کامل از نوع‌های
> پیچیده رو توی راست به‌شکل امن پیاده‌سازی کرد که در غیر این صورت، به خاطر
> خودارجاع بودنشون، کار سختی می‌شد. نوع‌هایی که `Pin` لازم دارن امروز بیشتر
> توی async راست دیده می‌شن، ولی هر از گاهی ممکنه جاهای دیگه هم ببینیدشون.
>
> جزئیات اینکه `Pin` و `Unpin` چطور کار می‌کنن و باید چه قاعده‌هایی رو رعایت
> کنن، توی مستندات API ماژول `std::pin` مفصل توضیح داده شده؛ پس اگه دوست
> دارید بیشتر یاد بگیرید، برای شروع جای خیلی خوبیه.
>
> اگه می‌خواید با جزئیات بیشتری بفهمید پشت صحنه چه خبره، فصل‌های
> [2][under-the-hood]<!-- ignore --> و [4][pinning]<!-- ignore --> از
> [_Asynchronous Programming in Rust_][async-book] رو ببینید.

<span id="the-stream-trait"></span>
### trait `Stream`

حالا که traitهای `Future`، `Pin` و `Unpin` رو عمیق‌تر می‌شناسید، می‌تونیم
بریم سراغ trait `Stream`. همون‌طور که قبلاً توی این فصل یاد گرفتید، streamها
شبیه iteratorهای ناهمزمانن. ولی برخلاف `Iterator` و `Future`، `Stream` تا
زمان نوشتن این متن هیچ تعریفی توی کتابخونهٔ استاندارد نداره، ولی یه تعریف
خیلی رایج از crate `futures` _هست_ که توی کل اکوسیستم استفاده می‌شه.

بیاید قبل از اینکه ببینیم trait `Stream` چطور ممکنه این دو تا رو با هم یکی
کنه، تعریف traitهای `Iterator` و `Future` رو مرور کنیم. از `Iterator` ایدهٔ
دنباله رو داریم: متد `next` اون یه `Option<Self::Item>` می‌ده. از `Future`
ایدهٔ آماده شدن در طول زمان رو داریم: متد `poll` اون یه `Poll<Self::Output>`
می‌ده. برای نشون دادن یه دنباله از آیتم‌هایی که در طول زمان آماده می‌شن، یه
trait `Stream` تعریف می‌کنیم که این ویژگی‌ها رو کنار هم می‌ذاره:

```rust
use std::pin::Pin;
use std::task::{Context, Poll};

trait Stream {
    type Item;

    fn poll_next(
        self: Pin<&mut Self>,
        cx: &mut Context<'_>
    ) -> Poll<Option<Self::Item>>;
}
```

trait `Stream` یه نوع associated به اسم `Item` برای نوع آیتم‌هایی که stream
تولید می‌کنه تعریف می‌کنه. این شبیه `Iterator` هست که ممکنه از صفر تا کلی
آیتم داشته باشه، و برخلاف `Future` که همیشه فقط یه `Output` داره، حتی اگه
اون نوع unit یعنی `()` باشه.

`Stream` یه متد هم برای گرفتن اون آیتم‌ها تعریف می‌کنه. اسمش رو می‌ذاریم
`poll_next` تا معلوم باشه که مثل `Future::poll`، poll می‌کنه و مثل
`Iterator::next` یه دنباله از آیتم‌ها تولید می‌کنه. نوع برگشتیش `Poll` رو با
`Option` ترکیب می‌کنه. نوع بیرونی `Poll` هست، چون درست مثل یه future، باید
بررسی بشه که آماده‌ست یا نه. نوع داخلی `Option` هست، چون درست مثل یه
iterator، باید بگه که بازم پیامی هست یا نه.

به احتمال زیاد، آخرش چیزی خیلی شبیه این تعریف جزو کتابخونهٔ استاندارد راست
می‌شه. تا اون موقع، جزو جعبه‌ابزار بیشتر runtimeهاست، پس می‌تونید روش حساب
کنید و هر چیزی که در ادامه می‌گیم معمولاً برقراره!

ولی توی مثال‌هایی که توی بخش [«Streamها: Futureهای پشت سر هم»][streams]<!--
ignore --> دیدیم، از `poll_next` _یا_ `Stream` استفاده نکردیم، بلکه از
`next` و `StreamExt` استفاده کردیم. البته _می‌تونستیم_ با نوشتن دستی
ماشین‌های حالت `Stream` خودمون مستقیم با API `poll_next` کار کنیم، همون‌طور
که _می‌تونستیم_ مستقیم از طریق متد `poll` با futureها کار کنیم. ولی استفاده
از `await` خیلی دلپذیرتره و trait `StreamExt` متد `next` رو در اختیارمون
می‌ذاره تا بتونیم دقیقاً همین کار رو بکنیم:

```rust
{{#rustdoc_include ../listings/ch17-async-await/no-listing-stream-ext/src/lib.rs:here}}
```

<!--
TODO: update this if/when tokio/etc. update their MSRV and switch to using async functions
in traits, since the lack thereof is the reason they do not yet have this.
-->

> نکته: تعریف واقعی‌ای که قبلاً توی این فصل استفاده کردیم یه کم با این فرق
> داره، چون از نسخه‌هایی از راست پشتیبانی می‌کنه که هنوز از تابع‌های async
> توی traitها پشتیبانی نمی‌کردن. در نتیجه این شکلیه:
>
> ```rust,ignore
> fn next(&mut self) -> Next<'_, Self> where Self: Unpin;
> ```
>
> اون نوع `Next` یه `struct` هست که `Future` رو پیاده‌سازی می‌کنه و بهمون
> اجازه می‌ده lifetime اون reference به `self` رو با `Next<'_, Self>`
> اسم‌گذاری کنیم تا `await` بتونه با این متد کار کنه.

trait `StreamExt` خونهٔ همهٔ متدهای جالبیه که برای کار با streamها در
دسترسن. `StreamExt` برای هر نوعی که `Stream` رو پیاده‌سازی کنه خودکار
پیاده‌سازی می‌شه، ولی این traitها جدا از هم تعریف شدن تا جامعهٔ راست بتونه
APIهای راحتی رو بهتر کنه بدون اینکه روی trait پایه‌ای تأثیر بذاره.

توی نسخه‌ای از `StreamExt` که crate `trpl` استفاده می‌کنه، این trait نه‌تنها
متد `next` رو تعریف می‌کنه، بلکه یه پیاده‌سازی پیش‌فرض از `next` هم داره که
جزئیات فراخوانی `Stream::poll_next` رو درست مدیریت می‌کنه. یعنی حتی وقتی
لازم باشه نوع دادهٔ stream خودتون رو بنویسید، _فقط_ باید `Stream` رو
پیاده‌سازی کنید و بعد هر کسی که از نوع دادهٔ شما استفاده می‌کنه، می‌تونه
خودکار از `StreamExt` و متدهاش هم باهاش استفاده کنه.

دربارهٔ جزئیات سطح پایین‌تر این traitها همین‌قدر کافیه. برای جمع‌بندی، بیاید
ببینیم futureها (از جمله streamها)، taskها و نخ‌ها چطور همه با هم جور
درمیان!

[message-passing]: ch17-02-concurrency-with-async.md#sending-data-between-two-tasks-using-message-passing
[ch-18]: ch18-00-oop.html
[async-book]: https://rust-lang.github.io/async-book/
[under-the-hood]: https://rust-lang.github.io/async-book/02_execution/01_chapter.html
[pinning]: https://rust-lang.github.io/async-book/04_pinning/01_chapter.html
[first-async]: ch17-01-futures-and-syntax.html#our-first-async-program
[any-number-futures]: ch17-03-more-futures.html#working-with-any-number-of-futures
[streams]: ch17-04-streams.html
