<span id="the-slice-type"></span>
## نوع Slice

_sliceها_ بهتون اجازه می‌دن به یه دنبالهٔ پشت سر هم از عنصرهای یه [کالکشن](ch08-00-common-collections.md)<!-- ignore --> reference بدید. slice یه جور referenceه، پس مالکیت نداره.

این یه مسئلهٔ کوچیک برنامه‌نویسیه: تابعی بنویسید که یه رشته از کلمه‌های جداشده با فاصله بگیره و اولین کلمه‌ای رو که توی اون رشته پیدا می‌کنه برگردونه. اگه تابع فاصله‌ای توی رشته پیدا نکنه، یعنی کل رشته یه کلمه‌ست، پس باید کل رشته رو برگردونه.

> نکته: برای معرفی sliceها، توی این بخش فرض می‌کنیم فقط با ASCII سروکار داریم؛ بحث کامل‌تر دربارهٔ کار با UTF-8 توی بخش [«ذخیره کردن متن UTF-8 با Stringها»][strings]<!-- ignore --> توی فصل ۸ اومده.

بیاید ببینیم بدون استفاده از slice چطور signature این تابع رو می‌نوشتیم، تا مشکلی رو که sliceها حل می‌کنن بفهمیم:

```rust,ignore
fn first_word(s: &String) -> ?
```

تابع `first_word` یه پارامتر از نوع `&String` داره. به مالکیت نیازی نداریم، پس این خوبه. (توی راست رسم اینه که تابع‌ها مالکیت آرگومان‌هاشون رو نگیرن مگه اینکه لازم داشته باشن، و دلیلش هر چی جلوتر بریم روشن‌تر می‌شه.) ولی چی باید برگردونیم؟ واقعاً راهی نداریم که دربارهٔ *بخشی* از یه رشته حرف بزنیم. ولی می‌تونیم index آخر کلمه رو برگردونیم که با یه فاصله مشخص می‌شه. بیاید همین رو امتحان کنیم، همون‌طور که توی لیست 4-7 می‌بینید.

<Listing number="4-7" file-name="src/main.rs" caption="تابع `first_word` که یه index بایت توی پارامتر `String` برمی‌گردونه">

```rust
{{#rustdoc_include ../listings/ch04-understanding-ownership/listing-04-07/src/main.rs:here}}
```

</Listing>

چون باید `String` رو عنصر به عنصر بررسی کنیم و ببینیم هر مقدار فاصله هست یا نه، با متد `as_bytes`، `String` رو به یه array از بایت‌ها تبدیل می‌کنیم.

```rust,ignore
{{#rustdoc_include ../listings/ch04-understanding-ownership/listing-04-07/src/main.rs:as_bytes}}
```

بعد با متد `iter` یه iterator روی array بایت‌ها می‌سازیم:

```rust,ignore
{{#rustdoc_include ../listings/ch04-understanding-ownership/listing-04-07/src/main.rs:iter}}
```

iteratorها رو توی [فصل ۱۳][ch13]<!-- ignore --> با جزئیات بیشتری بررسی می‌کنیم. فعلاً بدونید که `iter` متدیه که هر عنصر یه کالکشن رو برمی‌گردونه و `enumerate` نتیجهٔ `iter` رو می‌پیچه و به‌جاش هر عنصر رو به‌عنوان بخشی از یه tuple برمی‌گردونه. عنصر اول tupleای که `enumerate` برمی‌گردونه indexه و عنصر دوم یه reference به خود عنصره. این یه کم راحت‌تر از اینه که خودمون index رو حساب کنیم.

چون متد `enumerate` یه tuple برمی‌گردونه، می‌تونیم با patternها اون tuple رو destructure کنیم. patternها رو توی [فصل ۶][ch6]<!-- ignore --> بیشتر بررسی می‌کنیم. توی حلقهٔ `for` یه pattern مشخص می‌کنیم که `i` رو برای index توی tuple و `&item` رو برای اون یه بایت توی tuple داره. چون از `.iter().enumerate()` یه reference به عنصر می‌گیریم، توی pattern از `&` استفاده می‌کنیم.

توی حلقهٔ `for`، با سینتکس byte literal دنبال بایتی می‌گردیم که نشون‌دهندهٔ فاصله‌ست. اگه فاصله پیدا کنیم، موقعیتش رو برمی‌گردونیم. در غیر این صورت، با `s.len()` طول رشته رو برمی‌گردونیم.

```rust,ignore
{{#rustdoc_include ../listings/ch04-understanding-ownership/listing-04-07/src/main.rs:inside_for}}
```

حالا راهی داریم که index آخر اولین کلمهٔ رشته رو پیدا کنیم، ولی یه مشکلی هست. داریم یه `usize` تنها برمی‌گردونیم، ولی این عدد فقط در کنار اون `&String` معنی داره. به عبارت دیگه، چون یه مقدار جدا از `String` هست، تضمینی نیست که در آینده هم معتبر بمونه. برنامهٔ لیست 4-8 رو در نظر بگیرید که از تابع `first_word` لیست 4-7 استفاده می‌کنه.

<Listing number="4-8" file-name="src/main.rs" caption="ذخیره کردن نتیجهٔ فراخوانی تابع `first_word` و بعد تغییر دادن محتوای `String`">

```rust
{{#rustdoc_include ../listings/ch04-understanding-ownership/listing-04-08/src/main.rs:here}}
```

</Listing>

این برنامه بدون هیچ خطایی کامپایل می‌شه و اگه بعد از فراخوانی `s.clear()` از `word` استفاده کنیم هم همین‌طور. چون `word` اصلاً به وضعیت `s` وصل نیست، `word` هنوز مقدار `5` رو داره. می‌تونستیم با اون مقدار `5` و متغیر `s` سعی کنیم اولین کلمه رو بیرون بکشیم، ولی این یه باگ می‌شد، چون از وقتی `5` رو توی `word` ذخیره کردیم محتوای `s` عوض شده.

اینکه مدام نگران باشیم index توی `word` با دادهٔ `s` هماهنگ بمونه، خسته‌کننده و مستعد خطاست! اگه یه تابع `second_word` هم بنویسیم، مدیریت این indexها از این هم شکننده‌تر می‌شه. signatureش باید این شکلی باشه:

```rust,ignore
fn second_word(s: &String) -> (usize, usize) {
```

حالا داریم حساب یه index شروع _و_ یه index پایان رو نگه می‌داریم، و مقدارهای بیشتری داریم که از روی داده توی یه وضعیت خاص حساب شدن ولی اصلاً به اون وضعیت وصل نیستن. سه تا متغیر بی‌ربط این وسط داریم که باید با هم هماهنگ نگهشون داریم.

خوشبختانه راست برای این مشکل یه راه‌حل داره: string sliceها.

<span id="string-slices"></span>
### String Sliceها

یه _string slice_ یه reference به یه دنبالهٔ پشت سر هم از عنصرهای یه `String` هست و این شکلیه:

```rust
{{#rustdoc_include ../listings/ch04-understanding-ownership/no-listing-17-slice/src/main.rs:here}}
```

به‌جای اینکه به کل `String` reference بده، `hello` به بخشی از `String` reference می‌ده که با اون `[0..5]` اضافه مشخص شده. sliceها رو با یه range داخل کروشه می‌سازیم و `[starting_index..ending_index]` رو مشخص می‌کنیم که _`starting_index`_ اولین موقعیت توی sliceه و _`ending_index`_ یکی بیشتر از آخرین موقعیت توی slice. ساختار دادهٔ slice از درون، موقعیت شروع و طول slice رو ذخیره می‌کنه که طول می‌شه _`ending_index`_ منهای _`starting_index`_. پس توی `let world = &s[6..11];`، متغیر `world` یه sliceه که یه pointer به بایت index 6 از `s` داره، با طول `5`.

شکل 4-7 این رو توی یه نمودار نشون می‌ده.

<img alt="Three tables: a table representing the stack data of s, which points to the byte at index 0 in a table of the string data &quot;hello world&quot; on the heap. The third table represents the stack data of the slice world, which has a length value of 5 and points to byte 6 of the heap data table." src="img/trpl04-07.svg" class="center" style="width: 50%;" />

<span class="caption">شکل 4-7: یه string slice که به بخشی از یه `String` اشاره می‌کنه</span>

با سینتکس range `..` توی راست، اگه می‌خواید از index 0 شروع کنید، می‌تونید مقدار قبل از دو تا نقطه رو ننویسید. به عبارت دیگه، این دو تا برابرن:

```rust
let s = String::from("hello");

let slice = &s[0..2];
let slice = &s[..2];
```

به همین شکل، اگه sliceتون آخرین بایت `String` رو شامل می‌شه، می‌تونید عدد آخر رو ننویسید. یعنی این دو تا برابرن:

```rust
let s = String::from("hello");

let len = s.len();

let slice = &s[3..len];
let slice = &s[3..];
```

می‌تونید هر دو مقدار رو هم ننویسید تا یه slice از کل رشته بگیرید. پس این دو تا برابرن:

```rust
let s = String::from("hello");

let len = s.len();

let slice = &s[0..len];
let slice = &s[..];
```

> نکته: indexهای range یه string slice باید روی مرز معتبر کاراکترهای UTF-8 باشن. اگه بخواید وسط یه کاراکتر چندبایتی string slice بسازید، برنامه‌تون با خطا خارج می‌شه.

با همهٔ این اطلاعات، بیاید `first_word` رو دوباره بنویسیم تا یه slice برگردونه. نوعی که نشون‌دهندهٔ «string slice» هست به شکل `&str` نوشته می‌شه:

<Listing file-name="src/main.rs">

```rust
{{#rustdoc_include ../listings/ch04-understanding-ownership/no-listing-18-first-word-slice/src/main.rs:here}}
```

</Listing>

index آخر کلمه رو مثل لیست 4-7 به دست میاریم، یعنی با گشتن دنبال اولین فاصله. وقتی یه فاصله پیدا کردیم، با استفاده از شروع رشته و index فاصله به‌عنوان indexهای شروع و پایان، یه string slice برمی‌گردونیم.

حالا وقتی `first_word` رو فراخوانی می‌کنیم، یه مقدار تکی می‌گیریم که به دادهٔ اصلی وصله. این مقدار از یه reference به نقطهٔ شروع slice و تعداد عنصرهای توی slice تشکیل شده.

برگردوندن slice برای تابع `second_word` هم کار می‌کنه:

```rust,ignore
fn second_word(s: &String) -> &str {
```

حالا یه API سرراست داریم که خراب کردنش خیلی سخت‌تره، چون کامپایلر مطمئن می‌شه referenceها به `String` معتبر بمونن. باگ برنامهٔ لیست 4-8 یادتونه؟ همون که index آخر کلمهٔ اول رو گرفتیم ولی بعد رشته رو پاک کردیم و indexمون نامعتبر شد؟ اون کد از نظر منطقی اشتباه بود ولی خطای فوری‌ای نشون نمی‌داد. مشکل بعداً خودش رو نشون می‌داد، وقتی می‌خواستیم از index کلمهٔ اول روی یه رشتهٔ خالی‌شده استفاده کنیم. sliceها این باگ رو غیرممکن می‌کنن و خیلی زودتر بهمون می‌گن که کدمون مشکل داره. استفاده از نسخهٔ slice تابع `first_word` خطای زمان کامپایل می‌ده:

<Listing file-name="src/main.rs">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch04-understanding-ownership/no-listing-19-slice-error/src/main.rs:here}}
```

</Listing>

این هم خطای کامپایلر:

```console
{{#include ../listings/ch04-understanding-ownership/no-listing-19-slice-error/output.txt}}
```

از قوانین قرض‌گیری یادتونه که اگه یه immutable reference به چیزی داشته باشیم، نمی‌تونیم یه mutable reference هم بهش بگیریم. چون `clear` باید `String` رو خالی کنه، لازمه یه mutable reference بگیره. `println!` بعد از فراخوانی `clear` از reference توی `word` استفاده می‌کنه، پس immutable reference باید تا اون لحظه هنوز فعال باشه. راست اجازه نمی‌ده mutable reference توی `clear` و immutable reference توی `word` همزمان وجود داشته باشن و کامپایل شکست می‌خوره. راست نه فقط استفاده از APIمون رو راحت‌تر کرده، بلکه یه دستهٔ کامل از خطاها رو هم موقع کامپایل حذف کرده!

<!-- Old headings. Do not remove or links may break. -->

<a id="string-literals-are-slices"></a>

<span id="string-literals-as-slices"></span>
#### String Literalها به‌عنوان Slice

یادتونه گفتیم string literalها داخل باینری ذخیره می‌شن. حالا که با sliceها آشنا شدیم، می‌تونیم string literalها رو درست بفهمیم:

```rust
let s = "Hello, world!";
```

نوع `s` اینجا `&str` هست: یه slice که به اون نقطهٔ خاص از باینری اشاره می‌کنه. برای همین هم string literalها تغییرناپذیرن؛ `&str` یه immutable referenceه.

<span id="string-slices-as-parameters"></span>
#### String Sliceها به‌عنوان پارامتر

حالا که می‌دونیم می‌شه هم از literalها و هم از مقدارهای `String` slice گرفت، به یه بهبود دیگه برای `first_word` می‌رسیم، و اون signatureشه:

```rust,ignore
fn first_word(s: &String) -> &str {
```

یه راستی باتجربه‌تر به‌جاش signature لیست 4-9 رو می‌نویسه، چون اجازه می‌ده از همون تابع هم روی مقدارهای `&String` و هم روی مقدارهای `&str` استفاده کنیم.

<Listing number="4-9" caption="بهتر کردن تابع `first_word` با استفاده از string slice برای نوع پارامتر `s`">

```rust,ignore
{{#rustdoc_include ../listings/ch04-understanding-ownership/listing-04-09/src/main.rs:here}}
```

</Listing>

اگه یه string slice داشته باشیم، می‌تونیم مستقیم پاسش بدیم. اگه یه `String` داشته باشیم، می‌تونیم یه slice از `String` یا یه reference به `String` پاس بدیم. این انعطاف‌پذیری از deref coercion استفاده می‌کنه؛ قابلیتی که توی بخش [«استفاده از Deref Coercion توی تابع‌ها و متدها»][deref-coercions]<!-- ignore --> توی فصل ۱۵ توضیحش می‌دیم.

اینکه تابع رو طوری تعریف کنیم که به‌جای reference به یه `String`، یه string slice بگیره، APIمون رو کلی‌تر و مفیدتر می‌کنه، بدون اینکه قابلیتی رو از دست بدیم:

<Listing file-name="src/main.rs">

```rust
{{#rustdoc_include ../listings/ch04-understanding-ownership/listing-04-09/src/main.rs:usage}}
```

</Listing>

<span id="other-slices"></span>
### Sliceهای دیگه

string sliceها، همون‌طور که شاید حدس زده باشید، مخصوص رشته‌ها هستن. ولی یه نوع slice کلی‌تر هم داریم. این array رو در نظر بگیرید:

```rust
let a = [1, 2, 3, 4, 5];
```

همون‌طور که ممکنه بخوایم به بخشی از یه رشته اشاره کنیم، ممکنه بخوایم به بخشی از یه array هم اشاره کنیم. این‌طوری انجامش می‌دیم:

```rust
let a = [1, 2, 3, 4, 5];

let slice = &a[1..3];

assert_eq!(slice, &[2, 3]);
```

نوع این slice `&[i32]` هست. درست مثل string sliceها کار می‌کنه، یعنی یه reference به اولین عنصر و یه طول رو ذخیره می‌کنه. از این جور slice برای همه‌جور کالکشن دیگه‌ای هم استفاده می‌کنید. این کالکشن‌ها رو وقتی توی فصل ۸ دربارهٔ vectorها حرف می‌زنیم مفصل بررسی می‌کنیم.

<span id="summary"></span>
## خلاصه

مفاهیم مالکیت، قرض‌گیری و sliceها امنیت حافظه رو توی برنامه‌های راست موقع کامپایل تضمین می‌کنن. زبان راست هم مثل بقیهٔ زبان‌های برنامه‌نویسی سیستمی کنترل مصرف حافظه رو به شما می‌ده. ولی چون وقتی مالک داده از scope خارج می‌شه خودش داده رو خودکار پاک می‌کنه، لازم نیست برای داشتن این کنترل کد اضافه بنویسید و دیباگ کنید.

مالکیت روی کار خیلی از بخش‌های دیگهٔ راست تأثیر می‌ذاره، پس توی بقیهٔ کتاب هم بیشتر سراغ این مفاهیم میایم. بیاید بریم فصل ۵ و ببینیم چطور می‌شه تیکه‌های داده رو توی یه `struct` کنار هم گذاشت.

[ch13]: ch13-02-iterators.html
[ch6]: ch06-02-match.html#patterns-that-bind-to-values
[strings]: ch08-02-strings.html#storing-utf-8-encoded-text-with-strings
[deref-coercions]: ch15-02-deref.html#using-deref-coercions-in-functions-and-methods