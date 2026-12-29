/** Keeps the home page navbar transparent at the top, and closes the mobile menu after a tap. */
export function setupNavbar() {
  const navbar = document.getElementById('top-navbar');
  if (!navbar) return;

  if (navbar.classList.contains('homepage')) {
    const toggler = document.getElementById('navbar-toggler');
    const themeIcon = document.getElementById('navbar-theme-icon-svg');

    const update = () => {
      const scrolled = window.scrollY > 40;
      navbar.classList.toggle('transparent-navbar', !scrolled);
      navbar.classList.toggle('shadow', scrolled);
      toggler?.classList.toggle('navbar-dark', !scrolled);
      toggler?.classList.toggle('navbar-light', scrolled);
      themeIcon?.classList.toggle('svg-inverted', !scrolled);
    };

    document.addEventListener('scroll', update, { passive: true });
    update();
  }

  const menu = document.getElementById('top-nav-items');
  menu?.addEventListener('click', (event) => {
    const link = (event.target as Element).closest('a');
    if (link && !link.classList.contains('dropdown-toggle')) {
      menu.classList.remove('show');
      document.getElementById('navbar-toggler')?.setAttribute('aria-expanded', 'false');
    }
  });
}
