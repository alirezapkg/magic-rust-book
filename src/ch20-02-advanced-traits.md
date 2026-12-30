<span id="advanced-traits"></span>
## Traitهای پیشرفته

اولین بار توی بخش [«تعریف رفتار مشترک با Traitها»][traits]<!-- ignore -->
فصل ۱۰ دربارهٔ traitها حرف زدیم، ولی وارد جزئیات پیشرفته‌ترشون نشدیم. حالا
که بیشتر با راست آشنا شدید، می‌تونیم بریم سراغ ریزه‌کاری‌ها.

<!-- Old headings. Do not remove or links may break. -->

<a id="specifying-placeholder-types-in-trait-definitions-with-associated-types"></a>
<a id="associated-types"></a>

<span id="defining-traits-with-associated-types"></span>
### تعریف Traitها با نوع‌های Associated

_نوع‌های associated_ یه نوع جایگزین (placeholder) رو به یه trait وصل می‌کنن
تا تعریف متدهای trait بتونه توی امضاهاش از این نوع‌های جایگزین استفاده کنه.
کسی که trait رو پیاده‌سازی می‌کنه، نوع مشخصی که توی اون پیاده‌سازی خاص باید
به‌جای نوع جایگزین استفاده بشه رو تعیین می‌کنه. این‌طوری می‌تونیم traitای
تعریف کنیم که از یه سری نوع استفاده می‌کنه، بدون اینکه لازم باشه تا موقع
پیاده‌سازی trait دقیقاً بدونیم اون نوع‌ها چی هستن.

گفتیم که بیشتر ویژگی‌های پیشرفتهٔ این فصل به‌ندرت لازم می‌شن. نوع‌های
associated یه جایی این وسطن: کمتر از ویژگی‌هایی که توی بقیهٔ کتاب توضیح
دادیم استفاده می‌شن، ولی بیشتر از خیلی از ویژگی‌های دیگهٔ این فصل.

یه مثال از traitای که نوع associated داره، trait `Iterator` کتابخونهٔ
استاندارده. اسم نوع associated اون `Item` هست و جای نوع مقدارهایی می‌شینه که
نوع پیاده‌سازی‌کنندهٔ trait `Iterator` روشون می‌چرخه. تعریف trait `Iterator`
رو توی لیست 20-13 می‌بینید.

<Listing number="20-13" caption="The definition of the `Iterator` trait that has an associated type `Item`">

```rust,noplayground
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-13/src/lib.rs}}
```

</Listing>

نوع `Item` یه جایگزینه و تعریف متد `next` نشون می‌ده که مقدارهایی از نوع
`Option<Self::Item>` برمی‌گردونه. کسایی که trait `Iterator` رو پیاده‌سازی
می‌کنن، نوع مشخص `Item` رو تعیین می‌کنن و متد `next` یه `Option` برمی‌گردونه
که مقداری از اون نوع مشخص توشه.

نوع‌های associated شاید مفهومی شبیه genericها به نظر بیان، چون genericها هم
بهمون اجازه می‌دن یه تابع تعریف کنیم بدون اینکه مشخص کنیم با چه نوع‌هایی
می‌تونه کار کنه. برای اینکه فرق این دو تا مفهوم رو ببینیم، نگاهی می‌ندازیم
به پیاده‌سازی trait `Iterator` روی یه نوع به اسم `Counter` که نوع `Item` رو
`u32` مشخص می‌کنه:

<Listing file-name="src/lib.rs">

```rust,ignore
{{#rustdoc_include ../listings/ch20-advanced-features/no-listing-22-iterator-on-counter/src/lib.rs:ch19}}
```

</Listing>

این سینتکس شبیه سینتکس genericهاست. پس چرا trait `Iterator` رو مثل لیست
20-14 با genericها تعریف نکنیم؟

<Listing number="20-14" caption="A hypothetical definition of the `Iterator` trait using generics">

```rust,noplayground
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-14/src/lib.rs}}
```

</Listing>

فرقش اینه که وقتی مثل لیست 20-14 از genericها استفاده می‌کنیم، باید توی هر
پیاده‌سازی نوع‌ها رو مشخص کنیم؛ چون می‌تونیم `Iterator<String> for Counter`
یا هر نوع دیگه‌ای رو هم پیاده‌سازی کنیم، ممکنه چندتا پیاده‌سازی از
`Iterator` برای `Counter` داشته باشیم. به عبارت دیگه، وقتی یه trait پارامتر
generic داره، می‌شه چند بار برای یه نوع پیاده‌سازیش کرد و هر بار نوع‌های
مشخص پارامترهای generic رو عوض کرد. وقتی متد `next` رو روی `Counter` استفاده
می‌کنیم، باید نوع رو مشخص کنیم تا بگیم می‌خوایم از کدوم پیاده‌سازی
`Iterator` استفاده کنیم.

با نوع‌های associated لازم نیست نوع‌ها رو مشخص کنیم، چون نمی‌تونیم یه trait
رو چند بار روی یه نوع پیاده‌سازی کنیم. توی لیست 20-13 با تعریفی که از
نوع‌های associated استفاده می‌کنه، فقط یه بار می‌تونیم انتخاب کنیم نوع
`Item` چی باشه، چون فقط یه `impl Iterator for Counter` می‌تونه وجود داشته
باشه. لازم نیست هر جا `next` رو روی `Counter` فراخوانی می‌کنیم بگیم که یه
iterator از مقدارهای `u32` می‌خوایم.

نوع‌های associated بخشی از قرارداد trait هم می‌شن: کسایی که trait رو
پیاده‌سازی می‌کنن باید یه نوع بدن که جای نوع associated جایگزین بشینه.
نوع‌های associated معمولاً اسمی دارن که توصیف می‌کنه از اون نوع چطور استفاده
می‌شه، و کار خوبیه که نوع associated رو توی مستندات API توضیح بدید.

<!-- Old headings. Do not remove or links may break. -->

<a id="default-generic-type-parameters-and-operator-overloading"></a>

<span id="using-default-generic-parameters-and-operator-overloading"></span>
### استفاده از پارامترهای Generic پیش‌فرض و Operator Overloading

وقتی از پارامترهای نوع generic استفاده می‌کنیم، می‌تونیم یه نوع مشخص پیش‌فرض
برای نوع generic تعیین کنیم. این‌طوری اگه نوع پیش‌فرض به کار بیاد، دیگه لازم
نیست کسایی که trait رو پیاده‌سازی می‌کنن یه نوع مشخص تعیین کنن. نوع پیش‌فرض
رو موقع تعریف یه نوع generic با سینتکس `<PlaceholderType=ConcreteType>` مشخص
می‌کنید.

یه مثال عالی از موقعیتی که این تکنیک به درد می‌خوره _operator overloading_
هست، یعنی وقتی رفتار یه عملگر (مثل `+`) رو توی موقعیت‌های خاص سفارشی
می‌کنید.

راست اجازه نمی‌ده عملگرهای خودتون رو بسازید یا هر عملگری رو overload کنید.
ولی می‌تونید عملیات‌ها و traitهای متناظرشون که توی `std::ops` هستن رو با
پیاده‌سازی traitهای مربوط به اون عملگر overload کنید. مثلاً توی لیست 20-15
عملگر `+` رو overload می‌کنیم تا دو تا نمونهٔ `Point` رو با هم جمع کنه. این
کار رو با پیاده‌سازی trait `Add` روی struct `Point` انجام می‌دیم.

<Listing number="20-15" file-name="src/main.rs" caption="Implementing the `Add` trait to overload the `+` operator for `Point` instances">

```rust
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-15/src/main.rs}}
```

</Listing>

متد `add` مقدارهای `x` دو تا نمونهٔ `Point` و مقدارهای `y` دو تا نمونهٔ
`Point` رو جمع می‌کنه تا یه `Point` جدید بسازه. trait `Add` یه نوع
associated به اسم `Output` داره که نوعی که متد `add` برمی‌گردونه رو تعیین
می‌کنه.

نوع generic پیش‌فرض این کد توی trait `Add` هست. تعریفش اینه:

```rust
trait Add<Rhs=Self> {
    type Output;

    fn add(self, rhs: Rhs) -> Self::Output;
}
```

این کد باید در کل براتون آشنا باشه: یه trait با یه متد و یه نوع associated.
بخش جدیدش `Rhs=Self` هست: به این سینتکس می‌گن _پارامترهای نوع پیش‌فرض_.
پارامتر نوع generic `Rhs` (مخفف “right-hand side” یعنی سمت راست) نوع پارامتر
`rhs` توی متد `add` رو تعریف می‌کنه. اگه موقع پیاده‌سازی trait `Add` نوع
مشخصی برای `Rhs` تعیین نکنیم، نوع `Rhs` به‌طور پیش‌فرض `Self` می‌شه، یعنی
همون نوعی که داریم `Add` رو روش پیاده‌سازی می‌کنیم.

وقتی `Add` رو برای `Point` پیاده‌سازی کردیم، از پیش‌فرض `Rhs` استفاده کردیم
چون می‌خواستیم دو تا نمونهٔ `Point` رو جمع کنیم. بیاید یه مثال از پیاده‌سازی
trait `Add` ببینیم که توش می‌خوایم به‌جای استفاده از پیش‌فرض، نوع `Rhs` رو
سفارشی کنیم.

دو تا struct به اسم‌های `Millimeters` و `Meters` داریم که مقدارها رو با
واحدهای مختلف نگه می‌دارن. به این پوشش نازک دور یه نوع موجود توی یه struct
دیگه می‌گن _الگوی newtype_، که توی بخش [«پیاده‌سازی Traitهای خارجی با الگوی
Newtype»][newtype]<!-- ignore --> با جزئیات بیشتری توضیحش می‌دیم. می‌خوایم
مقدارهای میلی‌متر رو با مقدارهای متر جمع کنیم و پیاده‌سازی `Add` تبدیل رو
درست انجام بده. می‌تونیم `Add` رو برای `Millimeters` با `Meters` به‌عنوان
`Rhs` پیاده‌سازی کنیم، همون‌طور که توی لیست 20-16 می‌بینید.

<Listing number="20-16" file-name="src/lib.rs" caption="Implementing the `Add` trait on `Millimeters` to add `Millimeters` and `Meters`">

```rust,noplayground
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-16/src/lib.rs}}
```

</Listing>

برای جمع کردن `Millimeters` و `Meters`، `impl Add<Meters>` رو می‌نویسیم تا
به‌جای استفاده از پیش‌فرض `Self`، مقدار پارامتر نوع `Rhs` رو تعیین کنیم.

از پارامترهای نوع پیش‌فرض بیشتر به دو شکل استفاده می‌کنید:

1. برای گسترش دادن یه نوع بدون خراب کردن کدهای موجود
2. برای اینکه بشه توی موارد خاصی که بیشتر کاربرها لازم ندارن سفارشی‌سازی کرد

trait `Add` کتابخونهٔ استاندارد یه مثال از هدف دومه: معمولاً دو تا نوع یکسان
رو با هم جمع می‌کنید، ولی trait `Add` امکان سفارشی کردن بیشتر از این رو هم
می‌ده. استفاده از یه پارامتر نوع پیش‌فرض توی تعریف trait `Add` یعنی بیشتر
وقت‌ها لازم نیست اون پارامتر اضافه رو مشخص کنید. به عبارت دیگه، یه مقدار از
کدهای تکراری پیاده‌سازی لازم نیست و استفاده از trait راحت‌تر می‌شه.

هدف اول شبیه دومیه ولی برعکس: اگه بخواید به یه trait موجود یه پارامتر نوع
اضافه کنید، می‌تونید بهش یه پیش‌فرض بدید تا بشه قابلیت‌های trait رو گسترش
داد بدون اینکه کدهای پیاده‌سازی موجود خراب بشن.

<!-- Old headings. Do not remove or links may break. -->

<a id="fully-qualified-syntax-for-disambiguation-calling-methods-with-the-same-name"></a>
<a id="disambiguating-between-methods-with-the-same-name"></a>

<span id="disambiguating-between-identically-named-methods"></span>
### تشخیص متدهای هم‌نام از همدیگه

توی راست هیچی جلوی این رو نمی‌گیره که یه trait متدی داشته باشه که با متد یه
trait دیگه هم‌اسمه، و راست جلوی پیاده‌سازی هر دو تا trait روی یه نوع رو هم
نمی‌گیره. می‌شه یه متد هم مستقیم روی نوع پیاده‌سازی کرد که با متدهای traitها
هم‌اسم باشه.

موقع فراخوانی متدهای هم‌نام، باید به راست بگید کدومشون رو می‌خواید. کد لیست
20-17 رو در نظر بگیرید که توش دو تا trait به اسم `Pilot` و `Wizard` تعریف
کردیم که هر دو یه متد به اسم `fly` دارن. بعد هر دو تا trait رو روی یه نوع
`Human` پیاده‌سازی می‌کنیم که از قبل یه متد به اسم `fly` روش پیاده‌سازی شده.
هر متد `fly` یه کار متفاوت می‌کنه.

<Listing number="20-17" file-name="src/main.rs" caption="Two traits are defined to have a `fly` method and are implemented on the `Human` type, and a `fly` method is implemented on `Human` directly.">

```rust
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-17/src/main.rs:here}}
```

</Listing>

وقتی `fly` رو روی یه نمونه از `Human` فراخوانی می‌کنیم، کامپایلر به‌طور
پیش‌فرض متدی رو فراخوانی می‌کنه که مستقیم روی خود نوع پیاده‌سازی شده،
همون‌طور که توی لیست 20-18 می‌بینید.

<Listing number="20-18" file-name="src/main.rs" caption="Calling `fly` on an instance of `Human`">

```rust
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-18/src/main.rs:here}}
```

</Listing>

اجرای این کد `*waving arms furiously*` رو چاپ می‌کنه، که نشون می‌ده راست متد
`fly`ای که مستقیم روی `Human` پیاده‌سازی شده رو فراخوانی کرده.

برای فراخوانی متدهای `fly` از trait `Pilot` یا trait `Wizard`، باید از
سینتکس صریح‌تری استفاده کنیم تا مشخص بشه منظورمون کدوم متد `fly` هست. لیست
20-19 این سینتکس رو نشون می‌ده.

<Listing number="20-19" file-name="src/main.rs" caption="Specifying which trait’s `fly` method we want to call">

```rust
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-19/src/main.rs:here}}
```

</Listing>

نوشتن اسم trait قبل از اسم متد برای راست روشن می‌کنه که می‌خوایم کدوم
پیاده‌سازی `fly` رو فراخوانی کنیم. می‌تونستیم `Human::fly(&person)` هم
بنویسیم که معادل همون `person.fly()`ایه که توی لیست 20-19 استفاده کردیم، ولی
اگه لازم نباشه ابهامی رو برطرف کنیم، نوشتنش یه کم طولانی‌تره.

اجرای این کد این رو چاپ می‌کنه:

```console
{{#include ../listings/ch20-advanced-features/listing-20-19/output.txt}}
```

چون متد `fly` یه پارامتر `self` می‌گیره، اگه دو تا _نوع_ داشتیم که هر دو یه
_trait_ رو پیاده‌سازی می‌کردن، راست می‌تونست از روی نوع `self` بفهمه از کدوم
پیاده‌سازی trait استفاده کنه.

ولی تابع‌های associatedای که متد نیستن پارامتر `self` ندارن. وقتی چندتا نوع
یا trait هستن که تابع‌های غیرمتد هم‌نام تعریف می‌کنن، راست همیشه نمی‌دونه
منظورتون کدوم نوعه، مگه اینکه از سینتکس کاملاً مشخص (fully qualified syntax)
استفاده کنید. مثلاً توی لیست 20-20 یه trait برای یه پناهگاه حیوانات می‌سازیم
که می‌خواد اسم همهٔ توله‌سگ‌ها رو Spot بذاره. یه trait `Animal` با یه تابع
associated غیرمتد به اسم `baby_name` می‌سازیم. trait `Animal` برای struct
`Dog` پیاده‌سازی شده که خودش هم مستقیم یه تابع associated غیرمتد به اسم
`baby_name` داره.

<Listing number="20-20" file-name="src/main.rs" caption="A trait with an associated function and a type with an associated function of the same name that also implements the trait">

```rust
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-20/src/main.rs}}
```

</Listing>

کد مربوط به Spot گذاشتن اسم همهٔ توله‌ها رو توی تابع associated `baby_name`
که روی `Dog` تعریف شده پیاده‌سازی می‌کنیم. نوع `Dog`، trait `Animal` رو هم
پیاده‌سازی می‌کنه که ویژگی‌های مشترک همهٔ حیوان‌ها رو توصیف می‌کنه. به بچهٔ
سگ می‌گن puppy (توله) و این توی پیاده‌سازی trait `Animal` روی `Dog`، توی
تابع `baby_name` مربوط به trait `Animal` بیان شده.

توی `main` تابع `Dog::baby_name` رو فراخوانی می‌کنیم که مستقیم تابع
associated تعریف‌شده روی `Dog` رو صدا می‌زنه. این کد این رو چاپ می‌کنه:

```console
{{#include ../listings/ch20-advanced-features/listing-20-20/output.txt}}
```

این خروجی اون چیزی نیست که می‌خواستیم. می‌خوایم تابع `baby_name`ای رو
فراخوانی کنیم که بخشی از trait `Animal` هست و روی `Dog` پیاده‌سازیش کردیم،
تا کد `A baby dog is called a puppy` رو چاپ کنه. تکنیک نوشتن اسم trait که
توی لیست 20-19 استفاده کردیم اینجا کمکی نمی‌کنه؛ اگه `main` رو به کد لیست
20-21 تغییر بدیم، یه خطای کامپایل می‌گیریم.

<Listing number="20-21" file-name="src/main.rs" caption="Attempting to call the `baby_name` function from the `Animal` trait, but Rust doesn’t know which implementation to use">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-21/src/main.rs:here}}
```

</Listing>

چون `Animal::baby_name` پارامتر `self` نداره و ممکنه نوع‌های دیگه‌ای هم باشن
که trait `Animal` رو پیاده‌سازی می‌کنن، راست نمی‌تونه بفهمه کدوم پیاده‌سازی
`Animal::baby_name` رو می‌خوایم. این خطای کامپایلر رو می‌گیریم:

```console
{{#include ../listings/ch20-advanced-features/listing-20-21/output.txt}}
```

برای برطرف کردن ابهام و اینکه به راست بگیم می‌خوایم از پیاده‌سازی `Animal`
برای `Dog` استفاده کنیم، نه پیاده‌سازی `Animal` برای یه نوع دیگه، باید از
سینتکس کاملاً مشخص استفاده کنیم. لیست 20-22 نشون می‌ده چطور از این سینتکس
استفاده کنیم.

<Listing number="20-22" file-name="src/main.rs" caption="Using fully qualified syntax to specify that we want to call the `baby_name` function from the `Animal` trait as implemented on `Dog`">

```rust
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-22/src/main.rs:here}}
```

</Listing>

داریم داخل angle bracketها نوع رو برای راست مشخص می‌کنیم و می‌گیم که
می‌خوایم متد `baby_name` از trait `Animal` رو به همون شکلی که روی `Dog`
پیاده‌سازی شده فراخوانی کنیم، یعنی می‌خوایم برای این فراخوانی تابع، با نوع
`Dog` مثل یه `Animal` برخورد بشه. این کد حالا چیزی که می‌خوایم رو چاپ
می‌کنه:

```console
{{#include ../listings/ch20-advanced-features/listing-20-22/output.txt}}
```

به‌طور کلی، سینتکس کاملاً مشخص این‌طوری تعریف می‌شه:

```rust,ignore
<Type as Trait>::function(receiver_if_method, next_arg, ...);
```

برای تابع‌های associatedای که متد نیستن، `receiver` در کار نیست: فقط لیست
بقیهٔ آرگومان‌ها هست. می‌تونید هر جا که تابع یا متدی رو فراخوانی می‌کنید از
سینتکس کاملاً مشخص استفاده کنید. ولی اجازه دارید هر بخشی از این سینتکس رو که
راست می‌تونه از بقیهٔ اطلاعات برنامه بفهمه ننویسید. فقط وقتی لازمه از این
سینتکس طولانی‌تر استفاده کنید که چندتا پیاده‌سازی با یه اسم باشه و راست برای
تشخیص اینکه کدوم پیاده‌سازی رو می‌خواید فراخوانی کنید کمک لازم داشته باشه.

<!-- Old headings. Do not remove or links may break. -->

<a id="using-supertraits-to-require-one-traits-functionality-within-another-trait"></a>

<span id="using-supertraits"></span>
### استفاده از Supertraitها

گاهی ممکنه تعریف traitای رو بنویسید که به یه trait دیگه وابسته‌ست: برای
اینکه یه نوع بتونه trait اول رو پیاده‌سازی کنه، می‌خواید مجبورش کنید trait
دوم رو هم پیاده‌سازی کنه. این کار رو می‌کنید تا تعریف traitتون بتونه از
آیتم‌های associated توی trait دوم استفاده کنه. به traitای که تعریف trait شما
بهش تکیه داره می‌گن _supertrait_ مربوط به trait شما.

مثلاً فرض کنید می‌خوایم یه trait `OutlinePrint` با یه متد `outline_print`
بسازیم که یه مقدار رو طوری فرمت و چاپ می‌کنه که توی یه قاب از ستاره‌ها باشه.
یعنی اگه یه struct `Point` داشته باشیم که trait `Display` کتابخونهٔ
استاندارد رو پیاده‌سازی می‌کنه و نتیجه‌ش `(x, y)` می‌شه، وقتی
`outline_print` رو روی یه نمونهٔ `Point` فراخوانی کنیم که `x` اون `1` و `y`
اون `3` هست، باید این رو چاپ کنه:

```text
**********
*        *
* (1, 3) *
*        *
**********
```

توی پیاده‌سازی متد `outline_print` می‌خوایم از قابلیت trait `Display`
استفاده کنیم. پس باید مشخص کنیم که trait `OutlinePrint` فقط برای نوع‌هایی
کار می‌کنه که `Display` رو هم پیاده‌سازی کردن و قابلیتی که `OutlinePrint`
لازم داره رو فراهم می‌کنن. می‌تونیم این کار رو توی تعریف trait با نوشتن
`OutlinePrint: Display` انجام بدیم. این تکنیک شبیه اضافه کردن یه trait bound
به traitه. لیست 20-23 یه پیاده‌سازی از trait `OutlinePrint` رو نشون می‌ده.

<Listing number="20-23" file-name="src/main.rs" caption="Implementing the `OutlinePrint` trait that requires the functionality from `Display`">

```rust
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-23/src/main.rs:here}}
```

</Listing>

چون مشخص کردیم که `OutlinePrint` به trait `Display` نیاز داره، می‌تونیم از
تابع `to_string` استفاده کنیم که خودکار برای هر نوعی که `Display` رو
پیاده‌سازی کنه پیاده‌سازی می‌شه. اگه سعی می‌کردیم بدون اضافه کردن دونقطه و
نوشتن trait `Display` بعد از اسم trait از `to_string` استفاده کنیم، یه خطا
می‌گرفتیم که می‌گفت توی scope فعلی هیچ متدی به اسم `to_string` برای نوع
`&Self` پیدا نشد.

بیاید ببینیم وقتی سعی می‌کنیم `OutlinePrint` رو روی نوعی پیاده‌سازی کنیم که
`Display` رو پیاده‌سازی نمی‌کنه، مثل struct `Point`، چی می‌شه:

<Listing file-name="src/main.rs">

```rust,ignore,does_not_compile
{{#rustdoc_include ../listings/ch20-advanced-features/no-listing-02-impl-outlineprint-for-point/src/main.rs:here}}
```

</Listing>

یه خطا می‌گیریم که می‌گه `Display` لازمه ولی پیاده‌سازی نشده:

```console
{{#include ../listings/ch20-advanced-features/no-listing-02-impl-outlineprint-for-point/output.txt}}
```

برای درست کردنش، `Display` رو روی `Point` پیاده‌سازی می‌کنیم و شرطی که
`OutlinePrint` لازم داره رو برآورده می‌کنیم، این‌طوری:

<Listing file-name="src/main.rs">

```rust
{{#rustdoc_include ../listings/ch20-advanced-features/no-listing-03-impl-display-for-point/src/main.rs:here}}
```

</Listing>

حالا پیاده‌سازی trait `OutlinePrint` روی `Point` با موفقیت کامپایل می‌شه و
می‌تونیم `outline_print` رو روی یه نمونهٔ `Point` فراخوانی کنیم تا توی یه
قاب از ستاره‌ها نشونش بده.

<!-- Old headings. Do not remove or links may break. -->

<a id="using-the-newtype-pattern-to-implement-external-traits-on-external-types"></a>
<a id="using-the-newtype-pattern-to-implement-external-traits"></a>

<span id="implementing-external-traits-with-the-newtype-pattern"></span>
### پیاده‌سازی Traitهای خارجی با الگوی Newtype

توی بخش [«پیاده‌سازی یه Trait روی یه
نوع»][implementing-a-trait-on-a-type]<!-- ignore --> فصل ۱۰، به قاعدهٔ یتیم
(orphan rule) اشاره کردیم که می‌گه فقط وقتی اجازه داریم یه trait رو روی یه
نوع پیاده‌سازی کنیم که trait یا نوع، یا هر دو، مال crate خودمون باشن. می‌شه
با الگوی newtype این محدودیت رو دور زد، یعنی با ساختن یه نوع جدید توی یه
tuple struct. (توی بخش [«ساختن نوع‌های مختلف با Tuple
Structها»][tuple-structs]<!-- ignore --> فصل ۵ دربارهٔ tuple structها حرف
زدیم.) این tuple struct یه field داره و یه پوشش نازک دور نوعیه که می‌خوایم
براش یه trait پیاده‌سازی کنیم. این‌طوری نوع پوشش مال crate خودمونه و
می‌تونیم trait رو روی پوشش پیاده‌سازی کنیم. _Newtype_ اصطلاحیه که از زبان
برنامه‌نویسی Haskell اومده. استفاده از این الگو هیچ هزینهٔ کارایی‌ای موقع
اجرا نداره و نوع پوشش موقع کامپایل حذف می‌شه.

به‌عنوان مثال، فرض کنید می‌خوایم `Display` رو روی `Vec<T>` پیاده‌سازی کنیم،
کاری که قاعدهٔ یتیم نمی‌ذاره مستقیم انجامش بدیم، چون trait `Display` و نوع
`Vec<T>` بیرون از crate ما تعریف شدن. می‌تونیم یه struct `Wrapper` بسازیم که
یه نمونه از `Vec<T>` رو نگه می‌داره؛ بعد می‌تونیم `Display` رو روی `Wrapper`
پیاده‌سازی کنیم و از مقدار `Vec<T>` استفاده کنیم، همون‌طور که توی لیست 20-24
می‌بینید.

<Listing number="20-24" file-name="src/main.rs" caption="Creating a `Wrapper` type around `Vec<String>` to implement `Display`">

```rust
{{#rustdoc_include ../listings/ch20-advanced-features/listing-20-24/src/main.rs}}
```

</Listing>

پیاده‌سازی `Display` با `self.0` به `Vec<T>` داخلی دسترسی پیدا می‌کنه، چون
`Wrapper` یه tuple structه و `Vec<T>` آیتم index 0 توی tupleه. بعد می‌تونیم
از قابلیت trait `Display` روی `Wrapper` استفاده کنیم.

عیب استفاده از این تکنیک اینه که `Wrapper` یه نوع جدیده، پس متدهای مقداری که
نگه می‌داره رو نداره. باید همهٔ متدهای `Vec<T>` رو مستقیم روی `Wrapper`
پیاده‌سازی کنیم طوری که کار رو به `self.0` بسپارن، تا بتونیم با `Wrapper`
دقیقاً مثل یه `Vec<T>` رفتار کنیم. اگه می‌خواستیم نوع جدید همهٔ متدهای نوع
داخلی رو داشته باشه، پیاده‌سازی trait `Deref` روی `Wrapper` برای برگردوندن
نوع داخلی یه راه‌حل بود (دربارهٔ پیاده‌سازی trait `Deref` توی بخش [«رفتار با
اشاره‌گرهای هوشمند مثل Referenceهای معمولی»][smart-pointer-deref]<!-- ignore
--> فصل ۱۵ حرف زدیم). اگه نمی‌خواستیم نوع `Wrapper` همهٔ متدهای نوع داخلی رو
داشته باشه—مثلاً برای محدود کردن رفتار نوع `Wrapper`—باید فقط همون متدهایی
که می‌خوایم رو دستی پیاده‌سازی می‌کردیم.

این الگوی newtype حتی وقتی پای traitها وسط نیست هم به درد می‌خوره. بیاید
تمرکزمون رو عوض کنیم و چندتا راه پیشرفته برای کار با سیستم نوع راست ببینیم.

[newtype]: ch20-02-advanced-traits.html#implementing-external-traits-with-the-newtype-pattern
[implementing-a-trait-on-a-type]: ch10-02-traits.html#implementing-a-trait-on-a-type
[traits]: ch10-02-traits.html
[smart-pointer-deref]: ch15-02-deref.html#treating-smart-pointers-like-regular-references
[tuple-structs]: ch05-01-defining-structs.html#creating-different-types-with-tuple-structs
