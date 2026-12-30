<span id="reference-cycles-can-leak-memory"></span>
## چرخه‌های Reference می‌تونن حافظه رو Leak کنن

تضمین‌های امنیت حافظهٔ راست باعث می‌شن ساختن اتفاقی حافظه‌ای که هیچ‌وقت پاک‌سازی نمی‌شه (که بهش می‌گن _memory leak_) سخت باشه، ولی نه غیرممکن. جلوگیری کامل از memory leak یکی از تضمین‌های راست نیست، یعنی memory leak توی راست از نظر حافظه امنه. با استفاده از `Rc<T>` و `RefCell<T>` می‌بینیم که راست اجازهٔ memory leak رو می‌ده: می‌شه referenceهایی ساخت که آیتم‌ها توی یه چرخه به همدیگه اشاره کنن. این باعث memory leak می‌شه، چون شمارش reference هر آیتم توی چرخه هیچ‌وقت به ۰ نمی‌رسه و مقدارها هیچ‌وقت drop نمی‌شن.

<span id="creating-a-reference-cycle"></span>
### ساختن یه چرخهٔ Reference

بیاید ببینیم یه چرخهٔ reference چطور ممکنه پیش بیاد و چطور جلوش رو بگیریم. از تعریف enum `List` و یه متد `tail` توی لیست 15-25 شروع می‌کنیم.

<Listing number="15-25" file-name="src/main.rs" caption="تعریف یه cons list که یه `RefCell<T>` نگه می‌داره تا بتونیم چیزی رو که یه variant `Cons` بهش اشاره می‌کنه تغییر بدیم">

```rust
{{#rustdoc_include ../listings/ch15-smart-pointers/listing-15-25/src/main.rs:here}}
```

</Listing>

از یه شکل دیگه از تعریف `List` لیست 15-5 استفاده می‌کنیم. عنصر دوم variant `Cons` حالا `RefCell<Rc<List>>` هست، یعنی به‌جای اینکه مثل لیست 15-24 بتونیم مقدار `i32` رو تغییر بدیم، می‌خوایم مقدار `List`ای رو که یه variant `Cons` بهش اشاره می‌کنه تغییر بدیم. یه متد `tail` هم اضافه می‌کنیم تا اگه یه variant `Cons` داشتیم، دسترسی به آیتم دوم برامون راحت باشه.

توی لیست 15-26 یه تابع `main` اضافه می‌کنیم که از تعریف‌های لیست 15-25 استفاده می‌کنه. این کد یه لیست توی `a` می‌سازه و یه لیست توی `b` که به لیست توی `a` اشاره می‌کنه. بعد لیست توی `a` رو طوری تغییر می‌ده که به `b` اشاره کنه و این‌طوری یه چرخهٔ reference می‌سازه. توی مسیر دستورهای `println!` هست تا نشون بدن شمارش referenceها توی مرحله‌های مختلف این فرایند چنده.

<Listing number="15-26" file-name="src/main.rs" caption="ساختن یه چرخهٔ reference از دو تا مقدار `List` که به همدیگه اشاره می‌کنن">

```rust
{{#rustdoc_include ../listings/ch15-smart-pointers/listing-15-26/src/main.rs:here}}
```

</Listing>

یه نمونهٔ `Rc<List>` که یه مقدار `List` نگه می‌داره، با لیست اولیهٔ `5, Nil` توی متغیر `a` می‌سازیم. بعد یه نمونهٔ `Rc<List>` دیگه که یه مقدار `List` دیگه نگه می‌داره توی متغیر `b` می‌سازیم که مقدار `10` رو داره و به لیست توی `a` اشاره می‌کنه.

`a` رو طوری تغییر می‌دیم که به‌جای `Nil` به `b` اشاره کنه و این‌طوری یه چرخه می‌سازیم. این کار رو با متد `tail` انجام می‌دیم که یه reference به `RefCell<Rc<List>>` توی `a` می‌گیره و می‌ذاریمش توی متغیر `link`. بعد با متد `borrow_mut` روی `RefCell<Rc<List>>`، مقدار داخلش رو از یه `Rc<List>` که مقدار `Nil` رو نگه می‌داره به `Rc<List>` توی `b` عوض می‌کنیم.

وقتی این کد رو اجرا کنیم و فعلاً آخرین `println!` رو کامنت‌شده نگه داریم، این خروجی رو می‌گیریم:

```console
{{#include ../listings/ch15-smart-pointers/listing-15-26/output.txt}}
```

بعد از اینکه لیست توی `a` رو تغییر می‌دیم تا به `b` اشاره کنه، شمارش reference نمونه‌های `Rc<List>` توی هر دو تا `a` و `b`، ۲ هست. آخر `main`، راست متغیر `b` رو drop می‌کنه که شمارش reference نمونهٔ `Rc<List>` مربوط به `b` رو از ۲ به ۱ کم می‌کنه. حافظه‌ای که `Rc<List>` روی heap داره اینجا drop نمی‌شه، چون شمارش referenceش ۱ هست، نه ۰. بعد راست `a` رو drop می‌کنه که شمارش reference نمونهٔ `Rc<List>` مربوط به `a` رو هم از ۲ به ۱ کم می‌کنه. حافظهٔ این نمونه رو هم نمی‌شه drop کرد، چون اون یکی نمونهٔ `Rc<List>` هنوز بهش اشاره می‌کنه. حافظه‌ای که به لیست تخصیص داده شده برای همیشه جمع‌آوری‌نشده می‌مونه. برای اینکه این چرخهٔ reference رو بهتر تصور کنید، نمودار شکل ۱۵-۴ رو کشیدیم.

<img alt="A rectangle labeled 'a' that points to a rectangle containing the integer 5. A rectangle labeled 'b' that points to a rectangle containing the integer 10. The rectangle containing 5 points to the rectangle containing 10, and the rectangle containing 10 points back to the rectangle containing 5, creating a cycle." src="img/trpl15-04.svg" class="center" />

<span class="caption">شکل ۱۵-۴: یه چرخهٔ reference از لیست‌های `a` و `b` که به همدیگه اشاره می‌کنن</span>

اگه آخرین `println!` رو از کامنت دربیارید و برنامه رو اجرا کنید، راست سعی می‌کنه این چرخه رو چاپ کنه: `a` به `b` اشاره می‌کنه، `b` به `a` اشاره می‌کنه و همین‌طور تا وقتی که stack سرریز (overflow) بشه.

در مقایسه با یه برنامهٔ واقعی، عواقب ساختن یه چرخهٔ reference توی این مثال خیلی وخیم نیست: درست بعد از ساختن چرخهٔ reference، برنامه تموم می‌شه. ولی اگه یه برنامهٔ پیچیده‌تر مقدار زیادی حافظه رو توی یه چرخه تخصیص بده و مدت زیادی نگهش داره، برنامه بیشتر از چیزی که لازم داره حافظه مصرف می‌کنه و ممکنه به سیستم فشار بیاره و حافظهٔ در دسترسش رو تموم کنه.

ساختن چرخهٔ reference راحت پیش نمیاد، ولی غیرممکن هم نیست. اگه مقدارهای `RefCell<T>`ای دارید که مقدارهای `Rc<T>` توشون هست یا ترکیب‌های تودرتوی مشابهی از نوع‌هایی با interior mutability و شمارش reference دارید، باید مطمئن بشید که چرخه نمی‌سازید؛ نمی‌تونید روی راست حساب کنید که بگیردشون. ساختن یه چرخهٔ reference یه باگ منطقی توی برنامه‌تونه که باید با تست‌های خودکار، code review و بقیهٔ روش‌های توسعهٔ نرم‌افزار به حداقل برسونیدش.

یه راه‌حل دیگه برای جلوگیری از چرخه‌های reference اینه که ساختمان داده‌هاتون رو طوری بچینید که بعضی referenceها بیانگر مالکیت باشن و بعضی‌ها نه. در نتیجه می‌تونید چرخه‌هایی داشته باشید که از چندتا رابطهٔ مالکیت و چندتا رابطهٔ غیرمالکیت تشکیل شدن، و فقط رابطه‌های مالکیت روی این اثر می‌ذارن که یه مقدار می‌تونه drop بشه یا نه. توی لیست 15-25، همیشه می‌خوایم variantهای `Cons` مالک لیستشون باشن، پس تغییر چیدمان ساختمان داده ممکن نیست. بیاید یه مثال با گراف‌هایی از گره‌های والد و گره‌های فرزند ببینیم تا بفهمیم کی رابطه‌های غیرمالکیت راه مناسبی برای جلوگیری از چرخه‌های reference هستن.

<!-- Old headings. Do not remove or links may break. -->

<a id="preventing-reference-cycles-turning-an-rct-into-a-weakt"></a>

<span id="preventing-reference-cycles-using-weakt"></span>
### جلوگیری از چرخه‌های Reference با استفاده از `Weak<T>`

تا اینجا نشون دادیم که فراخوانی `Rc::clone` مقدار `strong_count` یه نمونهٔ `Rc<T>` رو زیاد می‌کنه، و یه نمونهٔ `Rc<T>` فقط وقتی پاک‌سازی می‌شه که `strong_count`ش ۰ باشه. می‌تونید با فراخوانی `Rc::downgrade` و دادن یه reference به `Rc<T>`، یه weak reference هم به مقدار داخل یه نمونهٔ `Rc<T>` بسازید. _strong referenceها_ راهین برای شریک شدن توی مالکیت یه نمونهٔ `Rc<T>`. _weak referenceها_ بیانگر رابطهٔ مالکیت نیستن و شمارششون روی اینکه یه نمونهٔ `Rc<T>` کی پاک‌سازی بشه اثر نمی‌ذاره. باعث چرخهٔ reference نمی‌شن، چون هر چرخه‌ای که چندتا weak reference توش باشه، همین که شمارش strong reference مقدارهای توی چرخه ۰ بشه، می‌شکنه.

وقتی `Rc::downgrade` رو فراخوانی می‌کنید، یه اشاره‌گر هوشمند از نوع `Weak<T>` می‌گیرید. فراخوانی `Rc::downgrade` به‌جای اینکه `strong_count` نمونهٔ `Rc<T>` رو یکی زیاد کنه، `weak_count` رو یکی زیاد می‌کنه. نوع `Rc<T>` مثل `strong_count`، با `weak_count` دنبال می‌کنه که چندتا reference `Weak<T>` هست. فرقش اینه که لازم نیست `weak_count`، ۰ باشه تا نمونهٔ `Rc<T>` پاک‌سازی بشه.

چون مقداری که `Weak<T>` بهش اشاره می‌کنه ممکنه drop شده باشه، برای اینکه با مقداری که یه `Weak<T>` بهش اشاره می‌کنه هر کاری بکنید باید مطمئن بشید مقدار هنوز وجود داره. این کار رو با فراخوانی متد `upgrade` روی یه نمونهٔ `Weak<T>` انجام بدید که یه `Option<Rc<T>>` برمی‌گردونه. اگه مقدار `Rc<T>` هنوز drop نشده باشه نتیجهٔ `Some` می‌گیرید و اگه مقدار `Rc<T>` drop شده باشه نتیجهٔ `None`. چون `upgrade` یه `Option<Rc<T>>` برمی‌گردونه، راست مطمئن می‌شه که حالت `Some` و حالت `None` هر دو مدیریت بشن و هیچ اشاره‌گر نامعتبری نباشه.

به‌عنوان مثال، به‌جای لیستی که آیتم‌هاش فقط آیتم بعدی رو می‌شناسن، یه درخت می‌سازیم که آیتم‌هاش هم آیتم‌های فرزندشون _و_ هم آیتم‌های والدشون رو می‌شناسن.

<!-- Old headings. Do not remove or links may break. -->

<a id="creating-a-tree-data-structure-a-node-with-child-nodes"></a>

<span id="creating-a-tree-data-structure"></span>
#### ساختن یه ساختمان دادهٔ درختی

برای شروع، یه درخت با گره‌هایی می‌سازیم که گره‌های فرزندشون رو می‌شناسن. یه struct به اسم `Node` می‌سازیم که مقدار `i32` خودش و referenceهایی به مقدارهای `Node` فرزندش رو نگه می‌داره:

<span class="filename">Filename: src/main.rs</span>

```rust
{{#rustdoc_include ../listings/ch15-smart-pointers/listing-15-27/src/main.rs:here}}
```

می‌خوایم یه `Node` مالک فرزندهاش باشه و می‌خوایم این مالکیت رو با متغیرها شریک بشیم تا بتونیم مستقیم به هر `Node` توی درخت دسترسی داشته باشیم. برای این کار، آیتم‌های `Vec<T>` رو مقدارهایی از نوع `Rc<Node>` تعریف می‌کنیم. می‌خوایم بتونیم تغییر هم بدیم که کدوم گره‌ها فرزند یه گره دیگه هستن، پس توی `children` یه `RefCell<T>` دور `Vec<Rc<Node>>` داریم.

بعد از تعریف structمون استفاده می‌کنیم و یه نمونهٔ `Node` به اسم `leaf` با مقدار `3` و بدون فرزند می‌سازیم و یه نمونهٔ دیگه به اسم `branch` با مقدار `5` که `leaf` یکی از فرزندهاشه، همون‌طور که توی لیست 15-27 می‌بینید.

<Listing number="15-27" file-name="src/main.rs" caption="ساختن یه گره `leaf` بدون فرزند و یه گره `branch` که `leaf` یکی از فرزندهاشه">

```rust
{{#rustdoc_include ../listings/ch15-smart-pointers/listing-15-27/src/main.rs:there}}
```

</Listing>

`Rc<Node>` توی `leaf` رو clone می‌کنیم و توی `branch` ذخیره می‌کنیم، یعنی `Node` توی `leaf` حالا دو تا مالک داره: `leaf` و `branch`. می‌تونیم از طریق `branch.children` از `branch` به `leaf` برسیم، ولی راهی برای رسیدن از `leaf` به `branch` نیست. دلیلش اینه که `leaf` هیچ referenceای به `branch` نداره و نمی‌دونه که به هم مربوطن. می‌خوایم `leaf` بدونه که `branch` والدشه. این کار رو بعدی انجام می‌دیم.

<span id="adding-a-reference-from-a-child-to-its-parent"></span>
#### اضافه کردن یه Reference از فرزند به والدش

برای اینکه گره فرزند والدش رو بشناسه، باید یه field `parent` به تعریف struct `Node` اضافه کنیم. مشکل اینه که تصمیم بگیریم نوع `parent` چی باشه. می‌دونیم که نمی‌تونه یه `Rc<T>` داشته باشه، چون این کار یه چرخهٔ reference می‌سازه که `leaf.parent` به `branch` و `branch.children` به `leaf` اشاره می‌کنه و باعث می‌شه مقدار `strong_count`شون هیچ‌وقت ۰ نشه.

بیاید از یه زاویهٔ دیگه به رابطه‌ها فکر کنیم: یه گره والد باید مالک فرزندهاش باشه: اگه یه گره والد drop بشه، گره‌های فرزندش هم باید drop بشن. ولی یه فرزند نباید مالک والدش باشه: اگه یه گره فرزند رو drop کنیم، والد باید همچنان وجود داشته باشه. اینجا جای weak referenceهاست!

پس به‌جای `Rc<T>`، نوع `parent` رو طوری می‌کنیم که از `Weak<T>` استفاده کنه، مشخصاً یه `RefCell<Weak<Node>>`. حالا تعریف struct `Node` ما این شکلیه:

<span class="filename">Filename: src/main.rs</span>

```rust
{{#rustdoc_include ../listings/ch15-smart-pointers/listing-15-28/src/main.rs:here}}
```

یه گره می‌تونه به گره والدش اشاره کنه ولی مالک والدش نیست. توی لیست 15-28، `main` رو به‌روزرسانی می‌کنیم تا از این تعریف جدید استفاده کنه و گره `leaf` راهی برای اشاره به والدش، `branch`، داشته باشه.

<Listing number="15-28" file-name="src/main.rs" caption="یه گره `leaf` با یه weak reference به گره والدش، `branch`">

```rust
{{#rustdoc_include ../listings/ch15-smart-pointers/listing-15-28/src/main.rs:there}}
```

</Listing>

ساختن گره `leaf` شبیه لیست 15-27 هست، جز field `parent`: `leaf` اولش والدی نداره، پس یه نمونهٔ جدید و خالی از reference `Weak<Node>` می‌سازیم.

توی این مرحله، وقتی می‌خوایم با متد `upgrade` یه reference به والد `leaf` بگیریم، یه مقدار `None` می‌گیریم. این رو توی خروجی اولین دستور `println!` می‌بینیم:

```text
leaf parent = None
```

وقتی گره `branch` رو می‌سازیم، اون هم یه reference `Weak<Node>` جدید توی field `parent` داره، چون `branch` گره والدی نداره. `leaf` هنوز یکی از فرزندهای `branch` هست. وقتی نمونهٔ `Node` رو توی `branch` داشتیم، می‌تونیم `leaf` رو تغییر بدیم تا یه reference `Weak<Node>` به والدش بهش بدیم. متد `borrow_mut` رو روی `RefCell<Weak<Node>>` توی field `parent` از `leaf` به کار می‌بریم و بعد با تابع `Rc::downgrade` از `Rc<Node>` توی `branch` یه reference `Weak<Node>` به `branch` می‌سازیم.

وقتی دوباره والد `leaf` رو چاپ کنیم، این بار یه variant `Some` می‌گیریم که `branch` رو داره: حالا `leaf` می‌تونه به والدش دسترسی داشته باشه! وقتی `leaf` رو چاپ می‌کنیم، از اون چرخه‌ای هم که توی لیست 15-26 آخرش به سرریز stack می‌رسید جلوگیری می‌کنیم؛ referenceهای `Weak<Node>` به شکل `(Weak)` چاپ می‌شن:

```text
leaf parent = Some(Node { value: 5, parent: RefCell { value: (Weak) },
children: RefCell { value: [Node { value: 3, parent: RefCell { value: (Weak) },
children: RefCell { value: [] } }] } })
```

نبودن خروجی بی‌نهایت نشون می‌ده که این کد چرخهٔ reference نساخته. این رو با نگاه کردن به مقدارهایی که از فراخوانی `Rc::strong_count` و `Rc::weak_count` می‌گیریم هم می‌تونیم بفهمیم.

<span id="visualizing-changes-to-strong_count-and-weak_count"></span>
#### دیدن تغییرات `strong_count` و `weak_count`

بیاید با ساختن یه scope داخلی جدید و بردن ساختن `branch` به داخل اون scope، ببینیم مقدارهای `strong_count` و `weak_count` نمونه‌های `Rc<Node>` چطور عوض می‌شن. این‌طوری می‌تونیم ببینیم وقتی `branch` ساخته می‌شه و بعد وقتی از scope خارج می‌شه و drop می‌شه چه اتفاقی می‌افته. تغییرات رو توی لیست 15-29 می‌بینید.

<Listing number="15-29" file-name="src/main.rs" caption="ساختن `branch` توی یه scope داخلی و بررسی شمارش strong و weak reference">

```rust
{{#rustdoc_include ../listings/ch15-smart-pointers/listing-15-29/src/main.rs:here}}
```

</Listing>

بعد از ساخته شدن `leaf`، `Rc<Node>`ش strong count برابر ۱ و weak count برابر ۰ داره. توی scope داخلی، `branch` رو می‌سازیم و به `leaf` ربطش می‌دیم؛ اینجا وقتی شمارش‌ها رو چاپ کنیم، `Rc<Node>` توی `branch` strong count برابر ۱ و weak count برابر ۱ داره (به‌خاطر اینکه `leaf.parent` با یه `Weak<Node>` به `branch` اشاره می‌کنه). وقتی شمارش‌ها رو توی `leaf` چاپ کنیم، می‌بینیم strong count برابر ۲ داره، چون `branch` حالا یه clone از `Rc<Node>` مربوط به `leaf` رو توی `branch.children` ذخیره کرده، ولی weak countش هنوز ۰ هست.

وقتی scope داخلی تموم می‌شه، `branch` از scope خارج می‌شه و strong count `Rc<Node>` به ۰ کم می‌شه، پس `Node`ش drop می‌شه. weak count برابر ۱ که از `leaf.parent` میاد هیچ اثری روی اینکه `Node` drop بشه یا نه نداره، پس هیچ memory leakای نداریم!

اگه بعد از تموم شدن scope بخوایم به والد `leaf` دسترسی پیدا کنیم، دوباره `None` می‌گیریم. آخر برنامه، `Rc<Node>` توی `leaf` strong count برابر ۱ و weak count برابر ۰ داره، چون متغیر `leaf` حالا دوباره تنها reference به `Rc<Node>` هست.

همهٔ منطقی که شمارش‌ها و drop کردن مقدارها رو مدیریت می‌کنه توی `Rc<T>` و `Weak<T>` و پیاده‌سازی trait `Drop`شون ساخته شده. با مشخص کردن اینکه رابطهٔ یه فرزند با والدش باید توی تعریف `Node` یه reference `Weak<T>` باشه، می‌تونید گره‌های والدی داشته باشید که به گره‌های فرزند اشاره می‌کنن و برعکس، بدون اینکه چرخهٔ reference و memory leak بسازید.

<span id="summary"></span>
## خلاصه

این فصل نشون داد چطور با اشاره‌گرهای هوشمند، تضمین‌ها و مزایا و معایبی متفاوت از چیزی داشته باشید که راست به‌طور پیش‌فرض با referenceهای معمولی می‌ده. نوع `Box<T>` اندازهٔ مشخصی داره و به داده‌ای که روی heap تخصیص داده شده اشاره می‌کنه. نوع `Rc<T>` تعداد referenceها به دادهٔ روی heap رو دنبال می‌کنه تا داده بتونه چندتا مالک داشته باشه. نوع `RefCell<T>` با interior mutability خودش نوعی بهمون می‌ده که وقتی یه نوع immutable لازم داریم ولی باید یه مقدار داخلی اون نوع رو تغییر بدیم به درد می‌خوره؛ این نوع قوانین قرض‌گیری رو هم به‌جای موقع کامپایل، موقع اجرا اعمال می‌کنه.

دربارهٔ traitهای `Deref` و `Drop` هم حرف زدیم که بخش زیادی از قابلیت‌های اشاره‌گرهای هوشمند رو ممکن می‌کنن. چرخه‌های reference رو که می‌تونن باعث memory leak بشن و راه جلوگیری ازشون با `Weak<T>` رو هم بررسی کردیم.

اگه این فصل کنجکاوتون کرده و می‌خواید اشاره‌گرهای هوشمند خودتون رو پیاده‌سازی کنید، [«The Rustonomicon»][nomicon] رو برای اطلاعات بیشتر ببینید.

بعدش دربارهٔ همزمانی توی راست حرف می‌زنیم. حتی چندتا اشاره‌گر هوشمند جدید هم یاد می‌گیرید.

[nomicon]: https://doc.rust-lang.org/nomicon/index.html
