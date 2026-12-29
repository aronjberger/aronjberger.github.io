/** Wires up the Show More / Show Less button under each degree's coursework. */
export function setupCourseToggles() {
  document.querySelectorAll<HTMLButtonElement>('.show-more-btn').forEach((button) => {
    const hidden = button.parentElement!.querySelectorAll('.hidden-course');

    button.addEventListener('click', () => {
      const expand = button.getAttribute('aria-expanded') !== 'true';
      hidden.forEach((course) => course.classList.toggle('hidden-course', !expand));
      button.setAttribute('aria-expanded', String(expand));
      button.textContent = expand ? 'Show Less' : 'Show More';
    });
  });
}
