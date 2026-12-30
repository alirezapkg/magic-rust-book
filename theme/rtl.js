document.documentElement.setAttribute('dir', 'rtl');
document.documentElement.setAttribute('lang', 'fa');
if (document.body) document.body.setAttribute('dir', 'rtl');

(function fixDirections() {
  const main = document.querySelector('main');
  if (!main) return;

  const PERSIAN = /[\u0600-\u06FF]/;
  const LATIN = /[A-Za-z]/;

  // Without a right-to-left mark, "Async، Await" and "پیوست C: Trait" are laid
  // out as one left-to-right phrase and read in the wrong order.
  for (const root of [main, document.getElementById('mdbook-sidebar') || document.getElementById('sidebar')]) {
    if (!root) continue;
    const texts = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (texts.nextNode()) {
      const node = texts.currentNode;
      if (!PERSIAN.test(node.data) || node.parentElement.closest('pre, code, script, style, svg')) continue;
      const marked = node.data
        .replace(/([،؛])(?=\s*[A-Za-z0-9])/g, '$1\u200F')
        .replace(/([\u0600-\u06FF]\s+[A-Za-z]:)(?=\s)/g, '$1\u200F');
      if (marked !== node.data) node.data = marked;
    }
  }

  // Blocks written entirely in English, such as "Filename: src/main.rs" or an
  // untranslated caption, read from left to right. Everything else keeps the
  // right-to-left direction of the page.
  for (const block of main.querySelectorAll('p, h1, h2, h3, h4, h5, h6, figcaption, .file-name, .caption')) {
    if (LATIN.test(block.textContent) && !PERSIAN.test(block.textContent)) {
      const prose = block.cloneNode(true);
      prose.querySelectorAll('code, pre').forEach((code) => code.remove());
      if (LATIN.test(prose.textContent)) block.dir = 'ltr';
    }
  }

  // Inside Persian text the browser shows "18-1" as "1-18" and "C++" as "++C".
  // Isolate these so that each keeps its own left-to-right order.
  const LTR_PARTS = /([0-9]+(?:-[0-9]+)+|\bC(?:\+\+|#))/;
  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) =>
      LTR_PARTS.test(node.data) && !node.parentElement.closest('pre, code, script, style, svg, [dir="ltr"]')
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT,
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  for (const node of nodes) {
    node.replaceWith(...node.data.split(LTR_PARTS).map((part, i) => {
      if (i % 2 === 0) return part;
      const bdi = document.createElement('bdi');
      bdi.dir = 'ltr';
      bdi.textContent = part;
      return bdi;
    }));
  }
})();
