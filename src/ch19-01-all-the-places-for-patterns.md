<span id="all-the-places-patterns-can-be-used"></span>
## همهٔ جاهایی که می‌شه از Pattern استفاده کرد

patternها توی راست یه عالمه جا سروکله‌شون پیدا می‌شه و شما بدون اینکه متوجه
بشید کلی ازشون استفاده کردید! این بخش همهٔ جاهایی که patternها معتبرن رو
بررسی می‌کنه.

<span id="match-arms"></span>
### armهای `match`

همون‌طور که توی فصل ۶ گفتیم، توی armهای عبارت‌های `match` از patternها
استفاده می‌کنیم. به‌طور رسمی، عبارت `match` این‌طوری تعریف می‌شه: کلیدواژهٔ
`match`، یه مقدار برای match شدن و یک یا چندتا arm که هر کدوم شامل یه
pattern و یه عبارتن که اگه مقدار با pattern اون arm match بشه اجرا می‌شه، به
این شکل:

<!--
  Manually formatted rather than using Markdown intentionally: Markdown does not
  support italicizing code in the body of a block like this!
-->

<pre><code>match <em>VALUE</em> {
    <em>PATTERN</em> => <em>EXPRESSION</em>,
    <em>PATTERN</em> => <em>EXPRESSION</em>,
    <em>PATTERN</em> => <em>EXPRESSION</em>,
}</code></pre>

مثلاً این عبارت `match` از لیست 6-5 هست که روی یه مقدار `Option<i32>` توی
متغیر `x` match می‌کنه:

```rust,ignore
match x {
    None => None,
    Some(i) => Some(i + 1),
}
```

patternهای این عبارت `match` همون `None` و `Some(i)` سمت چپ هر پیکانن.

یکی از شرط‌های عبارت‌های `match` اینه که باید کامل باشن، یعنی باید همهٔ
حالت‌های ممکن برای مقدار توی عبارت `match` در نظر گرفته بشن. یه راه برای
اینکه مطمئن بشید همهٔ حالت‌ها رو پوشش دادید اینه که برای arm آخر یه pattern
همه‌گیر (catch-all) بذارید: مثلاً اسم یه متغیر که با هر مقداری match می‌شه
هیچ‌وقت شکست نمی‌خوره و این‌طوری همهٔ حالت‌های باقی‌مونده رو پوشش می‌ده.

pattern خاص `_` با هر چیزی match می‌شه ولی هیچ‌وقت به متغیری bind نمی‌شه، پس
معمولاً توی arm آخر match استفاده می‌شه. pattern `_` مثلاً وقتی به درد
می‌خوره که بخواید هر مقداری که مشخصش نکردید رو نادیده بگیرید. جلوتر توی همین
فصل، توی بخش [«نادیده گرفتن مقدارها توی یه
Pattern»][ignoring-values-in-a-pattern]<!-- ignore -->، بیشتر دربارهٔ `_`
حرف می‌زنیم.

<span id="let-statements"></span>
### دستورهای `let`

تا قبل از این فصل، فقط صریحاً دربارهٔ استفاده از patternها با `match` و
`if let` حرف زده بودیم، ولی در واقع جاهای دیگه هم از patternها استفاده
کردیم، از جمله توی دستورهای `let`. مثلاً این انتساب سادهٔ متغیر با `let` رو
در نظر بگیرید:

```rust
let x = 5;
```

هر بار که از یه دستور `let` مثل این استفاده کردید، داشتید از patternها
استفاده می‌کردید، هرچند شاید متوجهش نشده باشید! یه دستور `let`، رسمی‌تر، این
شکلیه:

<!--
  Manually formatted rather than using Markdown intentionally: Markdown does not
  support italicizing code in the body of a block like this!
-->

<pre>
<code>let <em>PATTERN</em> = <em>EXPRESSION</em>;</code>
</pre>

توی دستورهایی مثل `let x = 5;` که جای PATTERN یه اسم متغیر اومده، اون اسم
متغیر فقط یه شکل خیلی ساده از یه patternه. راست عبارت رو با pattern مقایسه
می‌کنه و هر اسمی که پیدا کنه رو مقداردهی می‌کنه. پس توی مثال `let x = 5;`،
`x` یه patternه که یعنی «هر چیزی که اینجا match می‌شه رو به متغیر `x` bind
کن.» چون اسم `x` کل patternه، این pattern عملاً یعنی «همه‌چیز رو، هر مقداری
که هست، به متغیر `x` bind کن.»

برای اینکه جنبهٔ pattern matching توی `let` رو واضح‌تر ببینید، لیست 19-1 رو
در نظر بگیرید که با `let` از یه pattern برای destructure کردن یه tuple
استفاده می‌کنه.


<Listing number="19-1" caption="Using a pattern to destructure a tuple and create three variables at once">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-01/src/main.rs:here}}
```

</Listing>

اینجا یه tuple رو با یه pattern match می‌کنیم. راست مقدار `(1, 2, 3)` رو با
pattern `(x, y, z)` مقایسه می‌کنه و می‌بینه که مقدار با pattern جوره—یعنی
می‌بینه تعداد عنصرهای هر دو یکیه—پس `1` رو به `x`، `2` رو به `y` و `3` رو به
`z` bind می‌کنه. می‌تونید این pattern مربوط به tuple رو طوری ببینید که انگار
سه تا pattern متغیر جدا توی خودش داره.

اگه تعداد عنصرهای pattern با تعداد عنصرهای tuple یکی نباشه، نوع کلی جور
درنمیاد و خطای کامپایلر می‌گیریم. مثلاً لیست 19-2 سعی می‌کنه یه tuple با سه
تا عنصر رو توی دو تا متغیر destructure کنه، که جواب نمی‌ده.

<Listing number="19-2" caption="Incorrectly constructing a pattern whose variables don’t match the number of elements in the tuple">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-02/src/main.rs:here}}
```

</Listing>

تلاش برای کامپایل این کد به این خطای نوع می‌رسه:

```console
{{#include ../listings/ch19-patterns-and-matching/listing-19-02/output.txt}}
```

برای درست کردن خطا، می‌تونیم یک یا چندتا از مقدارهای tuple رو با `_` یا `..`
نادیده بگیریم، همون‌طور که توی بخش [«نادیده گرفتن مقدارها توی یه
Pattern»][ignoring-values-in-a-pattern]<!-- ignore --> می‌بینید. اگه مشکل
اینه که توی pattern زیادی متغیر داریم، راه‌حل اینه که با حذف متغیرها نوع‌ها
رو با هم جور کنیم تا تعداد متغیرها با تعداد عنصرهای tuple برابر بشه.

<span id="conditional-if-let-expressions"></span>
### عبارت‌های شرطی `if let`

توی فصل ۶ دیدیم که چطور از عبارت‌های `if let` استفاده کنیم، بیشتر به‌عنوان
یه راه کوتاه‌تر برای نوشتن معادل `match`ای که فقط یه حالت رو match می‌کنه.
`if let` می‌تونه به‌دلخواه یه `else` متناظر هم داشته باشه، با کدی که اگه
pattern توی `if let` جور نشد اجرا بشه.

لیست 19-3 نشون می‌ده که می‌شه عبارت‌های `if let`، `else if` و `else if let`
رو با هم ترکیب هم کرد. این کار نسبت به عبارت `match` که توش فقط می‌تونیم یه
مقدار رو با patternها مقایسه کنیم، انعطاف بیشتری بهمون می‌ده. تازه، راست
مجبورتون نمی‌کنه که شرط‌های یه سری arm از نوع `if let`، `else if` و
`else if let` به هم ربط داشته باشن.

کد لیست 19-3 بر اساس یه سری بررسی روی چندتا شرط، تعیین می‌کنه رنگ پس‌زمینه
چی باشه. برای این مثال، متغیرهایی با مقدارهای ثابت توی کد ساختیم که یه
برنامهٔ واقعی شاید از ورودی کاربر بگیره.

<Listing number="19-3" file-name="src/main.rs" caption="Mixing `if let`, `else if`, `else if let`, and `else`">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-03/src/main.rs}}
```

</Listing>

اگه کاربر یه رنگ مورد علاقه مشخص کنه، همون رنگ پس‌زمینه می‌شه. اگه رنگ مورد
علاقه‌ای مشخص نشده باشه و امروز سه‌شنبه باشه، رنگ پس‌زمینه سبزه. در غیر این
صورت، اگه کاربر سنش رو به‌شکل رشته بگه و بتونیم با موفقیت به عدد تبدیلش
کنیم، رنگ بسته به مقدار اون عدد یا بنفشه یا نارنجی. اگه هیچ‌کدوم از این
شرط‌ها برقرار نباشه، رنگ پس‌زمینه آبیه.

این ساختار شرطی بهمون اجازه می‌ده از نیازهای پیچیده پشتیبانی کنیم. با
مقدارهای ثابتی که اینجا داریم، این مثال
`Using purple as the background color` رو چاپ می‌کنه.

می‌بینید که `if let` هم می‌تونه مثل armهای `match` متغیرهای جدیدی معرفی کنه
که متغیرهای موجود رو shadow می‌کنن: خط `if let Ok(age) = age` یه متغیر جدید
`age` معرفی می‌کنه که مقدار داخل variant `Ok` رو داره و متغیر `age` موجود رو
shadow می‌کنه. یعنی باید شرط `if age > 30` رو داخل همون بلوک بذاریم:
نمی‌تونیم این دو تا شرط رو به‌شکل `if let Ok(age) = age && age > 30` ترکیب
کنیم. `age` جدیدی که می‌خوایم با ۳۰ مقایسه کنیم تا وقتی scope جدید با آکولاد
شروع نشه معتبر نیست.

عیب استفاده از عبارت‌های `if let` اینه که کامپایلر کامل بودنشون رو بررسی
نمی‌کنه، در حالی که برای عبارت‌های `match` این کار رو می‌کنه. اگه بلوک
`else` آخر رو نمی‌ذاشتیم و در نتیجه بعضی حالت‌ها از قلم می‌افتادن، کامپایلر
دربارهٔ این باگ منطقی احتمالی بهمون هشدار نمی‌داد.

<span id="while-let-conditional-loops"></span>
### حلقه‌های شرطی `while let`

حلقهٔ شرطی `while let` که ساختارش شبیه `if let` هست، اجازه می‌ده یه حلقهٔ
`while` تا وقتی یه pattern همچنان match می‌شه اجرا بشه. توی لیست 19-4 یه
حلقهٔ `while let` نشون می‌دیم که منتظر پیام‌های فرستاده‌شده بین نخ‌ها
می‌مونه، ولی این بار به‌جای `Option` یه `Result` رو بررسی می‌کنه.

<Listing number="19-4" caption="Using a `while let` loop to print values for as long as `rx.recv()` returns `Ok`">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-04/src/main.rs:here}}
```

</Listing>

این مثال `1`، `2` و بعد `3` رو چاپ می‌کنه. متد `recv` اولین پیام رو از سمت
گیرندهٔ channel برمی‌داره و یه `Ok(value)` برمی‌گردونه. وقتی اولین بار
`recv` رو توی فصل ۱۶ دیدیم، خطا رو مستقیم unwrap کردیم یا با یه حلقهٔ `for`
مثل یه iterator باهاش کار کردیم. ولی همون‌طور که لیست 19-4 نشون می‌ده،
می‌تونیم از `while let` هم استفاده کنیم، چون متد `recv` تا وقتی فرستنده وجود
داره هر بار که پیامی می‌رسه یه `Ok` برمی‌گردونه و وقتی سمت فرستنده قطع بشه
یه `Err` تولید می‌کنه.

<span id="for-loops"></span>
### حلقه‌های `for`

توی یه حلقهٔ `for`، مقداری که درست بعد از کلیدواژهٔ `for` میاد یه patternه.
مثلاً توی `for x in y`، `x` همون patternه. لیست 19-5 نشون می‌ده چطور توی یه
حلقهٔ `for` از یه pattern استفاده کنیم تا یه tuple رو به‌عنوان بخشی از حلقهٔ
`for` destructure کنیم، یعنی از هم بازش کنیم.


<Listing number="19-5" caption="Using a pattern in a `for` loop to destructure a tuple">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-05/src/main.rs:here}}
```

</Listing>

کد لیست 19-5 این رو چاپ می‌کنه:


```console
{{#include ../listings/ch19-patterns-and-matching/listing-19-05/output.txt}}
```

با متد `enumerate` یه iterator رو طوری تغییر می‌دیم که یه مقدار و index اون
مقدار رو توی یه tuple تولید کنه. اولین مقداری که تولید می‌شه tuple
`(0, 'a')` هست. وقتی این مقدار با pattern `(index, value)` match بشه، index
برابر `0` و value برابر `'a'` می‌شه و خط اول خروجی چاپ می‌شه.


<span id="function-parameters"></span>
### پارامترهای تابع

پارامترهای تابع هم می‌تونن pattern باشن. کد لیست 19-6 که یه تابع به اسم
`foo` با یه پارامتر به اسم `x` از نوع `i32` تعریف می‌کنه، تا الان باید
براتون آشنا باشه.

<Listing number="19-6" caption="A function signature using patterns in the parameters">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-06/src/main.rs:here}}
```

</Listing>

بخش `x` یه patternه! همون‌طور که با `let` کردیم، می‌تونیم یه tuple توی
آرگومان‌های تابع رو هم با pattern match کنیم. لیست 19-7 مقدارهای توی یه
tuple رو موقع پاس دادنش به یه تابع از هم جدا می‌کنه.

<Listing number="19-7" file-name="src/main.rs" caption="A function with parameters that destructure a tuple">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-07/src/main.rs}}
```

</Listing>

این کد `Current location: (3, 5)` رو چاپ می‌کنه. مقدارهای `&(3, 5)` با
pattern `&(x, y)` match می‌شن، پس `x` مقدار `3` و `y` مقدار `5` رو داره.

توی لیست پارامترهای closureها هم می‌تونیم مثل لیست پارامترهای تابع از
patternها استفاده کنیم، چون همون‌طور که توی فصل ۱۳ گفتیم، closureها شبیه
تابع‌ها هستن.

تا اینجا چندتا راه برای استفاده از patternها دیدید، ولی patternها همه‌جا یه
جور کار نمی‌کنن. بعضی جاها patternها باید غیرقابل رد باشن؛ جاهای دیگه
می‌تونن قابل رد باشن. حالا می‌ریم سراغ این دو تا مفهوم.

[ignoring-values-in-a-pattern]: ch19-03-pattern-syntax.html#ignoring-values-in-a-pattern
