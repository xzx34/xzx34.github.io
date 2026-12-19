// Keep the first links visible and move only the overflow into the menu.
(() => {
  const nav = document.getElementById('site-nav');
  const button = nav.querySelector('button');
  const row = nav.querySelector('.visible-links');
  const more = nav.querySelector('.hidden-links');

  function setOpen(open) {
    more.classList.toggle('hidden', !open);
    button.classList.toggle('close', open);
    button.setAttribute('aria-expanded', String(open));
  }

  function fitLinks() {
    setOpen(false);
    row.append(...more.children);
    button.classList.remove('hidden');
    const available = nav.clientWidth - button.offsetWidth - 15;
    while (row.childElementCount && row.offsetWidth > available) {
      more.prepend(row.lastElementChild);
    }
    button.classList.toggle('hidden', !more.childElementCount);
  }

  fitLinks();
  window.addEventListener('resize', fitLinks);
  button.addEventListener('click', () => setOpen(more.classList.contains('hidden')));
  nav.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !more.classList.contains('hidden')) {
      setOpen(false);
      button.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!nav.contains(event.target)) setOpen(false);
  });

  nav.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    setOpen(false);
    if (link.pathname !== location.pathname) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;

    event.preventDefault();
    window.scrollBy({
      top: target.getBoundingClientRect().top - 20,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  });
})();
