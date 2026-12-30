<span id="advanced-functions-and-closures"></span>
## تابع‌ها و Closureهای پیشرفته

این بخش بعضی از ویژگی‌های پیشرفتهٔ مربوط به تابع‌ها و closureها رو بررسی می‌کنه، از جمله اشاره‌گرهای تابع و برگردوندن closureها.

<span id="function-pointers"></span>
### اشاره‌گرهای تابع

دربارهٔ پاس دادن closureها به تابع‌ها حرف زدیم؛ می‌تونید تابع‌های معمولی رو هم به تابع‌ها پاس بدید! این تکنیک وقتی به درد می‌خوره که بخواید تابعی که از قبل تعریف کردید رو پاس بدید، نه اینکه یه closure جدید تعریف کنید. تابع‌ها به نوع `fn` (با _f_ کوچیک) تبدیل می‌شن، که نباید با trait مربوط به closure یعنی `Fn` قاطیش کنید. به نوع `fn` می‌گن _اشاره‌گر تابع (function pointer)_. پاس دادن تابع‌ها با اشاره‌گرهای تابع بهتون اجازه می‌ده از تابع‌ها به‌عنوان آرگومان تابع‌های دیگه استفاده کنید.

سینتکس مشخص کردن اینکه یه پارامتر اشاره‌گر تابعه شبیه closureهاست، همون‌طور که توی لیست 20-28 می‌بینید؛ اونجا یه تابع به اسم `add_one` تعریف کردیم که 1 رو به پارامترش اضافه می‌کنه. تابع `do_twice` دو تا پارامتر می‌گیره: یه اشاره‌گر تابع به هر تابعی که یه پارامتر `i32` می‌گیره و یه `i32` برمی‌گردونه، و یه مقدار `i32`. تابع `do_twice` تابع `f` رو دو بار فراخوانی می‌کنه و مقدار `arg` رو بهش پاس می‌ده، بعد نتیجهٔ دو تا فراخوانی رو با هم جمع می‌کنه. تابع `main`، `do_twice` رو با آرگومان‌های `add_one` و `5` فراخوانی می‌کنه.

<Listing number="20-28" file-name="src/main.rs" caption="Using the `fn` type to accept a function pointer as an argument">

```rust
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-28/src/main.rs}}
```

</Listing>

این کد `The answer is: 12` رو چاپ می‌کنه. مشخص می‌کنیم که پارامتر `f` توی `do_twice` یه `fn` هست که یه پارامتر از نوع `i32` می‌گیره و یه `i32` برمی‌گردونه. بعد می‌تونیم `f` رو توی بدنهٔ `do_twice` فراخوانی کنیم. توی `main` می‌تونیم اسم تابع `add_one` رو به‌عنوان آرگومان اول به `do_twice` پاس بدیم.

برخلاف closureها، `fn` یه نوعه نه یه trait، پس `fn` رو مستقیم به‌عنوان نوع پارامتر مشخص می‌کنیم، نه اینکه یه پارامتر نوع generic با یکی از traitهای `Fn` به‌عنوان trait bound تعریف کنیم.

اشاره‌گرهای تابع هر سه تا trait مربوط به closureها (`Fn`، `FnMut` و `FnOnce`) رو پیاده‌سازی می‌کنن، یعنی همیشه می‌تونید یه اشاره‌گر تابع رو به‌عنوان آرگومان به تابعی پاس بدید که closure می‌خواد. بهتره تابع‌ها رو با یه نوع generic و یکی از traitهای closure بنویسید تا تابع‌هاتون هم تابع قبول کنن و هم closure.

با این حال، یه مثال از جایی که بخواید فقط `fn` قبول کنید و closure نه، وقتیه که با کد خارجی‌ای کار می‌کنید که closure نداره: تابع‌های C می‌تونن تابع به‌عنوان آرگومان بگیرن، ولی C، closure نداره.

به‌عنوان مثالی از جایی که می‌تونید هم از یه closure درجا تعریف‌شده و هم از یه تابع نام‌دار استفاده کنید، بیاید یه استفاده از متد `map` رو ببینیم که trait `Iterator` کتابخونهٔ استاندارد فراهم می‌کنه. برای اینکه با متد `map` یه vector از عددها رو به یه vector از رشته‌ها تبدیل کنیم، می‌تونیم از یه closure استفاده کنیم، مثل لیست 20-29.

<Listing number="20-29" caption="Using a closure with the `map` method to convert numbers to strings">

```rust
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-29/src/main.rs:here}}
```

</Listing>

یا می‌تونیم به‌جای closure، اسم یه تابع رو به‌عنوان آرگومان به `map` بدیم. لیست 20-30 نشون می‌ده این چه شکلی می‌شه.

<Listing number="20-30" caption="Using the `String::to_string` function with the `map` method to convert numbers to strings">

```rust
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-30/src/main.rs:here}}
```

</Listing>

دقت کنید که باید از سینتکس کاملاً مشخص که توی بخش [«Traitهای پیشرفته»][advanced-traits] درباره‌ش حرف زدیم استفاده کنیم، چون چندتا تابع به اسم `to_string` در دسترس هست.

اینجا داریم از تابع `to_string`ای استفاده می‌کنیم که توی trait `ToString` تعریف شده و کتابخونهٔ استاندارد برای هر نوعی که `Display` رو پیاده‌سازی کنه، پیاده‌سازیش کرده.

از بخش [«مقدارهای Enum»][enum-values] فصل ۶ یادتون هست که اسم هر variantای که توی enum تعریف می‌کنیم، یه تابع سازنده (initializer) هم می‌شه. می‌تونیم از این تابع‌های سازنده به‌عنوان اشاره‌گر تابعی که traitهای closure رو پیاده‌سازی می‌کنه استفاده کنیم، یعنی می‌تونیم تابع‌های سازنده رو به‌عنوان آرگومان به متدهایی بدیم که closure می‌گیرن، همون‌طور که توی لیست 20-31 می‌بینید.

<Listing number="20-31" caption="Using an enum initializer with the `map` method to create a `Status` instance from numbers">

```rust
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-31/src/main.rs:here}}
```

</Listing>

اینجا با تابع سازندهٔ `Status::Value`، از هر مقدار `u32` توی بازه‌ای که `map` روش فراخوانی شده یه نمونهٔ `Status::Value` می‌سازیم. بعضی‌ها این سبک رو ترجیح می‌دن و بعضی‌ها هم استفاده از closure رو. هر دو به یه کد کامپایل می‌شن، پس از هر سبکی که براتون واضح‌تره استفاده کنید.

<span id="returning-closures"></span>
### برگردوندن Closureها

closureها با traitها نشون داده می‌شن، یعنی نمی‌تونید مستقیم closure برگردونید. توی بیشتر مواردی که شاید بخواید یه trait رو برگردونید، می‌تونید به‌جاش از نوع مشخصی که اون trait رو پیاده‌سازی می‌کنه به‌عنوان مقدار برگشتی تابع استفاده کنید. ولی معمولاً نمی‌تونید این کار رو با closureها بکنید، چون نوع مشخصی ندارن که بشه برگردوندش؛ مثلاً اگه closure مقدارهایی رو از scopeش گرفته باشه، اجازه ندارید اشاره‌گر تابع `fn` رو به‌عنوان نوع برگشتی استفاده کنید.

به‌جاش معمولاً از سینتکس `impl Trait` که توی فصل ۱۰ یاد گرفتیم استفاده می‌کنید. با `Fn`، `FnOnce` و `FnMut` می‌تونید هر نوع تابعی رو برگردونید. مثلاً کد لیست 20-32 بدون مشکل کامپایل می‌شه.

<Listing number="20-32" caption="Returning a closure from a function using the `impl Trait` syntax">

```rust
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-32/src/lib.rs}}
```

</Listing>

ولی همون‌طور که توی بخش [«حدس زدن و مشخص کردن نوع‌های Closure»][closure-types] فصل ۱۳ گفتیم، هر closure نوع جدای خودش رو هم داره. اگه لازمه با چندتا تابع کار کنید که امضای یکسان ولی پیاده‌سازی متفاوت دارن، باید براشون از trait object استفاده کنید. ببینید اگه کدی مثل لیست 20-33 بنویسید چی می‌شه.

<Listing file-name="src/main.rs" number="20-33" caption="Creating a `Vec<T>` of closures defined by functions that return `impl Fn` types">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-33/src/main.rs}}
```

</Listing>

اینجا دو تا تابع داریم، `returns_closure` و `returns_initialized_closure`، که هر دو `impl Fn(i32) -> i32` برمی‌گردونن. دقت کنید که closureهایی که برمی‌گردونن با هم فرق دارن، با اینکه یه نوع رو پیاده‌سازی می‌کنن. اگه سعی کنیم این رو کامپایل کنیم، راست بهمون می‌گه که جواب نمی‌ده:

```text
{{#include ../listings/ch20-advanced-features/listing-20-33/output.txt}}
```

پیام خطا بهمون می‌گه هر وقت یه `impl Trait` برمی‌گردونیم، راست یه _نوع مات (opaque type)_ یکتا می‌سازه، یعنی نوعی که نمی‌تونیم جزئیات چیزی که راست برامون می‌سازه رو ببینیم و نمی‌تونیم حدس بزنیم راست چه نوعی تولید می‌کنه تا خودمون بنویسیمش. پس با اینکه این تابع‌ها closureهایی برمی‌گردونن که یه trait یعنی `Fn(i32) -> i32` رو پیاده‌سازی می‌کنن، نوع‌های ماتی که راست برای هر کدوم تولید می‌کنه از هم جدان. (این شبیه همونه که راست برای بلوک‌های async مختلف نوع‌های مشخص متفاوتی تولید می‌کنه، حتی وقتی نوع خروجیشون یکیه، همون‌طور که توی بخش [«نوع `Pin` و trait `Unpin`»][future-types] فصل ۱۷ دیدیم.) راه‌حل این مشکل رو تا حالا چند بار دیدیم: می‌تونیم از یه trait object استفاده کنیم، مثل لیست 20-34.

<Listing number="20-34" caption="Creating a `Vec<T>` of closures defined by functions that return `Box<dyn Fn>` so that they have the same type">

```rust
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-34/src/main.rs:here}}
```

</Listing>

این کد بدون مشکل کامپایل می‌شه. برای اطلاعات بیشتر دربارهٔ trait objectها، بخش [«استفاده از Trait Objectها برای انتزاع رفتار مشترک»][trait-objects] فصل ۱۸ رو ببینید.

حالا بیاید بریم سراغ ماکروها!

[advanced-traits]: ch20-02-advanced-traits.html#advanced-traits
[enum-values]: ch06-01-defining-an-enum.html#enum-values
[closure-types]: ch13-01-closures.html#closure-type-inference-and-annotation
[future-types]: ch17-05-traits-for-async.html#the-pin-type-and-the-unpin-trait
[trait-objects]: ch18-02-trait-objects.html
