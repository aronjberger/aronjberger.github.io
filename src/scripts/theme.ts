// The inline script in Layout.astro reads the same key before first paint.
const STORAGE_KEY = 'theme-scheme';

export function setupThemeSelector() {
  const menu = document.getElementById('themeMenu');
  const icon = document.getElementById('navbar-theme-icon-svg') as HTMLImageElement | null;
  if (!menu || !icon) return;

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  let scheme = localStorage.getItem(STORAGE_KEY) || 'dark';

  const apply = () => {
    const theme = scheme === 'system' ? (prefersDark.matches ? 'dark' : 'light') : scheme;
    document.documentElement.dataset.theme = theme;

    const option = menu.querySelector<HTMLImageElement>(`[data-scheme="${scheme}"] img`);
    if (option) {
      icon.src = option.src;
      icon.alt = option.alt;
    }
  };

  menu.querySelectorAll<HTMLAnchorElement>('[data-scheme]').forEach((option) => {
    option.addEventListener('click', (event) => {
      event.preventDefault(); // href="#" would jump to the top of the page
      scheme = option.dataset.scheme!;
      localStorage.setItem(STORAGE_KEY, scheme);
      apply();
    });
  });
  prefersDark.addEventListener('change', apply);

  apply();
}
