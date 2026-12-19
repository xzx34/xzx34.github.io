(() => {
  const root = document.documentElement;
  const theme = document.getElementById('theme-toggle');

  function updateIcon() {
    const dark = root.dataset.theme === 'dark';
    theme.querySelector('i').className = dark ? 'fas fa-sun' : 'fas fa-moon';
    theme.setAttribute('aria-pressed', String(dark));
  }

  updateIcon();
  theme.addEventListener('click', () => {
    if (root.dataset.theme === 'dark') delete root.dataset.theme;
    else root.dataset.theme = 'dark';
    updateIcon();
    try { localStorage.setItem('theme', root.dataset.theme || 'light'); } catch (_) {}
  });

  const favorites = document.getElementById('favorites-toggle');
  if (favorites) {
    favorites.addEventListener('click', () => {
      favorites.classList.toggle('active');
      document.getElementById('favorites-content').classList.toggle('open');
    });
  }

  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.classList.add('scroll-animations');

  function reveal(selector, options) {
    const observer = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        target.classList.add('animated');
        // Clear the entrance delay so hover effects respond immediately.
        if (target.style.transitionDelay) {
          const delay = parseFloat(target.style.transitionDelay) * 1000;
          setTimeout(() => target.style.removeProperty('transition-delay'), delay + 850);
        }
      }
    }, options);
    document.querySelectorAll(selector).forEach(element => observer.observe(element));
  }

  setTimeout(() => {
    document.querySelectorAll('.publication-list, .compact-list, .experience-list, .news-list, .service-list').forEach(list => {
      list.querySelectorAll(':scope > .animate-on-scroll').forEach((row, index) => {
        row.style.transitionDelay = Math.min(index, 5) * 0.1 + 's';
      });
    });
    reveal('.animate-on-scroll', {threshold: 0.1, rootMargin: '0px 0px -50px 0px'});
    reveal('.page__content .section-heading', {threshold: 0.3});
  }, 100);
})();
