// Project pages: the contents beside the text, figures that open larger, the BibTeX button, and the paper's links in the top bar.
// Everything here is optional; the page reads fine without it.
(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const paper = $('.paper'); if (!paper) return;
  const make = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); e.innerHTML = html; return e; };

  // ---------- contents ----------
  const main = $('main', paper), heads = $$('section[id]', main).map((s) => [s, $('h2', s)]).filter(([, h]) => h);
  const toc = make('nav', { class: 'toc', 'aria-label': 'On this page' }), list = make('ol'); toc.append(list);
  const links = heads.map(([s, h]) => { const li = make('li'), a = make('a', { href: '#' + s.id }); a.textContent = h.textContent; li.append(a); list.append(li); return a; });
  list.append(make('li', { 'aria-hidden': 'true' }, '<span class="dot"></span>')); main.append(toc);

  // ---------- the paper's links, again, once the first ones are out of sight ----------
  const first = $('header .btns', paper), res = $('.top__res'); if (first && res) $$('a.btn', first).forEach((a) => res.append(a.cloneNode(true)));

  let on = null, tick = false, held = -1;                    // a link that was clicked stays marked until the reader moves on, also near the end of the page
  links.forEach((a, i) => a.addEventListener('click', () => { held = i; ask(); })); ['wheel', 'touchmove', 'keydown'].forEach((k) => addEventListener(k, (e) => { if (e.key !== 'Enter') held = -1; }, { passive: true }));
  const read = () => {
    tick = false; const line = innerHeight * 0.32; let now = 0;
    heads.forEach(([s], i) => { if (s.getBoundingClientRect().top < line) now = i; });
    if (scrollY + innerHeight > document.documentElement.scrollHeight - 320 && heads.at(-1)[0].getBoundingClientRect().top < innerHeight * 0.75) now = heads.length - 1;
    if (held >= 0) now = held;
    if (first && res) { const out = first.getBoundingClientRect().bottom < 60; if (res.classList.contains('on') !== out) res.classList.toggle('on', out); }
    if (links[now] === on) return; on = links[now];
    links.forEach((a) => { a.classList.toggle('on', a === on); a === on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
    list.style.setProperty('--y', on.parentElement.offsetTop + 'px');
    if (toc.scrollHeight > toc.clientHeight) toc.scrollTop = on.parentElement.offsetTop - toc.clientHeight / 2;
  };
  const ask = () => { if (!tick) { tick = true; requestAnimationFrame(read); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); document.fonts?.ready.then(() => { on = null; ask(); }); read();

  // ---------- figures ----------
  const box = make('dialog', { class: 'zoom', 'aria-label': 'Figure' }, '<button type="button" aria-label="Close figure">×</button><img alt="">'); document.body.append(box);
  $$('figure', paper).forEach((f) => {
    const img = $('img', f); if (!img) return; let b = img.closest('a, button');
    if (!b) { b = make('button', { type: 'button' }); img.replaceWith(b); b.append(img); }
    b.className = 'shot'; b.setAttribute('aria-haspopup', 'dialog');
    b.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); const big = img.cloneNode(); big.removeAttribute('loading'); $('img', box).replaceWith(big); box.showModal(); box.scrollTo(0, 0); });
  });
  box.addEventListener('click', () => box.close());

  // ---------- BibTeX ----------
  $$('.copy', paper).forEach((b) => {
    const pre = $('pre', b.closest('section')), say = make('span', { class: 'sr-only', role: 'status' }), label = b.textContent; b.after(say);
    b.addEventListener('click', async () => {
      let ok = true;
      try { await navigator.clipboard.writeText(pre.textContent); } catch { const r = document.createRange(); r.selectNodeContents(pre); const s = getSelection(); s.removeAllRanges(); s.addRange(r); ok = document.execCommand('copy'); }
      b.textContent = ok ? 'Copied' : 'Select and copy'; say.textContent = ok ? 'BibTeX copied' : 'Copy failed. The citation is selected.';
      setTimeout(() => { b.textContent = label; say.textContent = ''; }, 1800);
    });
  });
})();
