// On every page: day and night, the light round the pointer, the edge of the top bar.
(() => {
  const root = document.documentElement, $ = (s, e = document) => e.querySelector(s);
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), fine = matchMedia('(hover: hover) and (pointer: fine)');
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private window */ } } };

  // ---------- day and night ----------
  const button = $('.theme');
  const apply = (t) => { root.dataset.theme = t; dispatchEvent(new Event('themechange')); };
  button.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark'; store.set('theme', next);
    if (!document.startViewTransition || calm.matches) return apply(next);
    const b = button.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(() => apply(next)).ready.then(() => root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 720, easing: 'cubic-bezier(.45,0,.2,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => { if (!store.get('theme')) apply(e.matches ? 'dark' : 'light'); });

  // ---------- pointer light ----------
  const lamp = $('.lamp');
  let px = 0, py = 0, dirty = false;
  const light = () => { dirty = false; lamp.style.setProperty('--mx', px + 'px'); lamp.style.setProperty('--my', py + 'px'); const e = document.elementFromPoint(px, py)?.closest('.lit'); if (e) { const b = e.getBoundingClientRect(); e.style.setProperty('--x', px - b.left + 'px'); e.style.setProperty('--y', py - b.top + 'px'); } };
  if (fine.matches && !calm.matches) {
    addEventListener('pointermove', (e) => { px = e.clientX; py = e.clientY; lamp.classList.add('on'); if (!dirty) { dirty = true; requestAnimationFrame(light); } }, { passive: true });
    root.addEventListener('pointerleave', () => lamp.classList.remove('on'));
  }

  const top = $('.top');
  const onScroll = () => { top.classList.toggle('stuck', scrollY > 12); lamp.style.setProperty('--sy', -(scrollY % 22) + 'px'); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
})();
