// The homepage: the marker of the navigation, what appears while scrolling, and the star counts. Everything here is optional.
// The opening picture is in scene.js, the plane and the strands in theory.js, the figure in figure.js, day and night in site.js.
(() => {
  const root = document.documentElement, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private window */ } } };

  // the pronunciation note closes like a menu
  const say = $('.say'); addEventListener('click', (e) => { if (say.open && !say.contains(e.target)) say.open = false; }); addEventListener('keydown', (e) => { if (e.key === 'Escape' && say.open) { say.open = false; $('summary', say).focus(); } });

  // ---------- the marker of the navigation ----------
  const bar = $('.top__nav'), rib = $('.top__rib'), nav = $$('.top__nav a'), secs = nav.map((a) => $(a.getAttribute('href')));
  let on = null;
  const mark = () => {
    const line = innerHeight * 0.36; let now = null;
    secs.forEach((s, i) => { const b = s.getBoundingClientRect(); if (b.top < line && b.bottom > line) now = nav[i]; });
    if (now === on) return; on = now;
    nav.forEach((a) => { a.classList.toggle('on', a === on); a === on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
    place(); follow();
  };
  const place = () => { rib.style.setProperty('--ro', on ? 1 : 0); if (on) { rib.style.setProperty('--rx', on.offsetLeft + 'px'); rib.style.setProperty('--rw', on.offsetWidth / 100); } };
  // on phones the row of links is longer than the screen: it moves along with the page
  const follow = () => { if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: on ? on.offsetLeft - (bar.clientWidth - on.offsetWidth) / 2 : 0, behavior: calm.matches ? 'auto' : 'smooth' }); };
  bar.addEventListener('scroll', () => bar.style.setProperty('--fl', clamp(bar.scrollLeft / 24, 0, 1)), { passive: true });
  addEventListener('resize', place); document.fonts?.ready.then(place);

  // ---------- sections and rows appear once, when they arrive ----------
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -9% 0px' });
  $$('.sec, .dir, .pub, .tools > li, .jobs > li, .hon > li, .memo').forEach((s) => seen.observe(s)); $$('.dir__works').forEach((u) => [...u.children].forEach((li, i) => li.style.setProperty('--i', i)));
  addEventListener('scroll', mark, { passive: true });

  // ---------- stars: the page carries a count, GitHub has the current one; asked at most twice a day ----------
  $$('[data-stars]').forEach(async (e) => {
    const repo = e.dataset.stars, key = 'stars:' + repo; let [n, at] = (store.get(key) || '').split('@').map(Number);
    if (!(Date.now() - at < 432e5)) {
      try { const r = await fetch('https://api.github.com/repos/' + repo, { credentials: 'omit', referrerPolicy: 'no-referrer' }); n = r.ok ? (await r.json()).stargazers_count : NaN; } catch { n = NaN; }
      if (n > 0) store.set(key, n + '@' + Date.now());
    }
    if (n > 0) e.textContent = n.toLocaleString('en-US');
  });
  mark();
})();
