<span id="refutability-whether-a-pattern-might-fail-to-match"></span>
## قابل رد بودن: آیا یه Pattern ممکنه match نشه؟

patternها دو جورن: قابل رد و غیرقابل رد. patternهایی که با هر مقدار ممکنی که
بهشون پاس داده بشه match می‌شن _غیرقابل رد (irrefutable)_ هستن. یه مثالش `x`
توی دستور `let x = 5;` هست، چون `x` با هر چیزی match می‌شه و برای همین
نمی‌تونه شکست بخوره. patternهایی که ممکنه برای بعضی مقدارها match نشن _قابل
رد (refutable)_ هستن. یه مثالش `Some(x)` توی عبارت
`if let Some(x) = a_value` هست، چون اگه مقدار متغیر `a_value` به‌جای `Some`،
`None` باشه، pattern `Some(x)` match نمی‌شه.

پارامترهای تابع، دستورهای `let` و حلقه‌های `for` فقط می‌تونن patternهای
غیرقابل رد بگیرن، چون وقتی مقدارها match نشن برنامه نمی‌تونه هیچ کار
معناداری بکنه. عبارت‌های `if let` و `while let` و دستور `let...else` هم
patternهای قابل رد رو قبول می‌کنن و هم غیرقابل رد رو، ولی کامپایلر دربارهٔ
patternهای غیرقابل رد هشدار می‌ده، چون این‌ها طبق تعریف برای مدیریت شکست
احتمالی ساخته شدن: کار یه شرط همینه که بتونه بسته به موفقیت یا شکست، متفاوت
رفتار کنه.

به‌طور کلی، لازم نیست نگران فرق patternهای قابل رد و غیرقابل رد باشید؛ ولی
باید با مفهوم قابل رد بودن آشنا باشید تا وقتی توی یه پیام خطا دیدیدش بدونید
چی کار کنید. توی اون موارد، بسته به رفتاری که از کد می‌خواید، باید یا
pattern رو عوض کنید یا ساختاری که pattern رو باهاش به کار می‌برید.

بیاید یه مثال ببینیم از اینکه وقتی جایی که راست یه pattern غیرقابل رد لازم
داره، سعی کنیم از یه pattern قابل رد استفاده کنیم (و برعکس) چی می‌شه. لیست
19-8 یه دستور `let` رو نشون می‌ده، ولی به‌عنوان pattern، `Some(x)` رو
گذاشتیم که یه pattern قابل رده. همون‌طور که شاید انتظار داشته باشید، این کد
کامپایل نمی‌شه.

<Listing number="19-8" caption="Attempting to use a refutable pattern with `let`">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-08/src/main.rs:here}}
```

</Listing>

اگه `some_option_value` یه مقدار `None` بود، با pattern `Some(x)` match
نمی‌شد، یعنی این pattern قابل رده. ولی دستور `let` فقط می‌تونه یه pattern
غیرقابل رد بگیره، چون هیچ کار معتبری نیست که کد بتونه با یه مقدار `None`
بکنه. موقع کامپایل، راست غر می‌زنه که سعی کردیم جایی که یه pattern غیرقابل
رد لازمه از یه pattern قابل رد استفاده کنیم:

```console
{{#include ../listings/ch19-patterns-and-matching/listing-19-08/output.txt}}
```

چون با pattern `Some(x)` همهٔ مقدارهای معتبر رو پوشش ندادیم (و نمی‌تونستیم
هم بدیم!)، راست حق داره که خطای کامپایلر بده.

اگه جایی که یه pattern غیرقابل رد لازمه یه pattern قابل رد داشته باشیم،
می‌تونیم با تغییر کدی که از pattern استفاده می‌کنه درستش کنیم: به‌جای `let`
می‌تونیم از `let...else` استفاده کنیم. اون‌وقت اگه pattern جور نشه، کد داخل
آکولادها به مقدار رسیدگی می‌کنه. لیست 19-9 نشون می‌ده چطور کد لیست 19-8 رو
درست کنیم.

<Listing number="19-9" caption="Using `let...else` and a block with refutable patterns instead of `let`">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-09/src/main.rs:here}}
```

</Listing>

به کد یه راه فرار دادیم! این کد کاملاً معتبره، هرچند یعنی نمی‌تونیم بدون
گرفتن هشدار از یه pattern غیرقابل رد استفاده کنیم. اگه به `let...else` یه
pattern بدیم که همیشه match می‌شه، مثل `x` که توی لیست 19-10 می‌بینید،
کامپایلر یه هشدار می‌ده.

<Listing number="19-10" caption="Attempting to use an irrefutable pattern with `let...else`">

```rust
{{#rustdoc_include ../listings/ch19-patterns-and-matching/listing-19-10/src/main.rs:here}}
```

</Listing>

راست غر می‌زنه که استفاده از `let...else` با یه pattern غیرقابل رد معنی
نداره، چون `else` هیچ‌وقت اجرا نمی‌شه:

```console
{{#include ../listings/ch19-patterns-and-matching/listing-19-10/output.txt}}
```

برای همین، armهای match باید از patternهای قابل رد استفاده کنن، به‌جز arm
آخر که باید همهٔ مقدارهای باقی‌مونده رو با یه pattern غیرقابل رد match کنه.
راست اجازه می‌ده توی یه `match` که فقط یه arm داره از یه pattern غیرقابل رد
استفاده کنیم، ولی این سینتکس فایدهٔ خاصی نداره و می‌شه با یه دستور `let`
ساده‌تر عوضش کرد.

حالا که می‌دونید کجا از patternها استفاده کنید و فرق patternهای قابل رد و
غیرقابل رد چیه، بیاید همهٔ سینتکسی که می‌تونیم برای ساختن pattern به کار
ببریم رو مرور کنیم.