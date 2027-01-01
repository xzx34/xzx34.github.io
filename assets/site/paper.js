// Project pages: the marker of the navigation, figures that open larger, the BibTeX button. The page reads fine without it, and holds all its text without it.
(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const nav = $$('.top__nav a'), rib = $('.top__rib'), secs = nav.map((a) => $(a.getAttribute('href'))); let on = null;
  const place = () => { rib.style.setProperty('--ro', on ? 1 : 0); if (on) { rib.style.setProperty('--rx', on.offsetLeft + 'px'); rib.style.setProperty('--rw', on.offsetWidth / 100); } };
  const mark = () => { const y = innerHeight * .36; let now = null; secs.forEach((s, i) => { const b = s.getBoundingClientRect(); if (b.top < y && b.bottom > y) now = nav[i]; }); if (now === on) return; on = now; nav.forEach((a) => { a.classList.toggle('on', a === on); a === on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); place(); };
  addEventListener('scroll', mark, { passive: true }); addEventListener('resize', place); document.fonts?.ready.then(place); mark();
  const dlg = document.createElement('dialog'); dlg.className = 'zoom'; dlg.setAttribute('aria-label', 'Figure'); dlg.innerHTML = '<button type="button" aria-label="Close figure">×</button><img alt="">'; document.body.append(dlg);
  $$('.shot').forEach((b) => b.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); const big = $('img', b).cloneNode(); big.removeAttribute('loading'); $('img', dlg).replaceWith(big); dlg.showModal(); dlg.scrollTo(0, 0); })); dlg.addEventListener('click', () => dlg.close());
  $$('.copy').forEach((b) => { const pre = $('pre', b.parentElement), label = b.textContent; b.addEventListener('click', async () => { let ok = true; try { await navigator.clipboard.writeText(pre.textContent); } catch { const r = document.createRange(); r.selectNodeContents(pre); const s = getSelection(); s.removeAllRanges(); s.addRange(r); ok = document.execCommand('copy'); } b.textContent = ok ? 'Copied' : 'Select and copy'; setTimeout(() => { b.textContent = label; }, 1800); }); });
})();
