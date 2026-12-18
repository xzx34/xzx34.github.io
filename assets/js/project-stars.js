// The project link and launch milestone remain usable without the GitHub API.
document.querySelectorAll('a[data-github-stars]').forEach(async (link) => {
  const repo = new URL(link.href);
  if (repo.origin !== 'https://github.com') return;

  try {
    const response = await fetch('https://api.github.com/repos' + repo.pathname, {
      credentials: 'omit',
      referrerPolicy: 'no-referrer'
    });
    if (!response.ok) return;
    const { stargazers_count: count } = await response.json();
    if (!Number.isSafeInteger(count) || count < 0) return;
    const stars = count.toLocaleString('en-US') + (count === 1 ? ' star' : ' stars');
    link.append(' · ' + stars);
    link.setAttribute('aria-label', link.getAttribute('aria-label') + ', ' + stars);
  } catch {
    // Leave the ordinary Code button in place when the request is unavailable.
  }
});
