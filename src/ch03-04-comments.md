<span id="comments"></span>
## کامنت‌ها

همهٔ برنامه‌نویس‌ها سعی می‌کنن کدشون راحت فهمیده بشه، ولی گاهی توضیح بیشتری لازمه. این‌جور وقت‌ها برنامه‌نویس‌ها توی کد منبعشون _کامنت_ می‌ذارن که کامپایلر نادیده‌ش می‌گیره، ولی ممکنه به درد کسایی که کد رو می‌خونن بخوره.

این یه کامنت ساده‌ست:

```rust
// hello, world
```

توی راست، سبک رایج اینه که کامنت با دو تا اسلش شروع بشه و تا آخر خط ادامه پیدا کنه. برای کامنت‌هایی که بیشتر از یه خط هستن، باید اول هر خط `//` بذارید، این‌طوری:

```rust
// So we're doing something complicated here, long enough that we need
// multiple lines of comments to do it! Whew! Hopefully, this comment will
// explain what's going on.
```

می‌شه کامنت رو آخر خط‌هایی که کد دارن هم گذاشت:

<span class="filename">Filename: src/main.rs</span>

```rust
{{#rustdoc_include ../listings/ch03-common-programming-concepts/no-listing-24-comments-end-of-line/src/main.rs}}
```

ولی بیشتر وقت‌ها این شکلی می‌بینیدشون، یعنی کامنت توی یه خط جدا، بالای کدی که درباره‌ش توضیح می‌ده:

<span class="filename">Filename: src/main.rs</span>

```rust
{{#rustdoc_include ../listings/ch03-common-programming-concepts/no-listing-25-comments-above-line/src/main.rs}}
```

راست یه نوع کامنت دیگه هم داره، کامنت‌های مستندسازی، که توی بخش [«انتشار یه Crate توی Crates.io»][publishing]<!-- ignore --> توی فصل ۱۴ درباره‌شون حرف می‌زنیم.

[publishing]: ch14-02-publishing-to-crates-io.html
