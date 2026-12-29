import TypeIt from 'typeit';

/** Types and deletes each tagline from the hidden list, in a loop. */
export function setupTypingCarousel() {
  const items = document.querySelectorAll('#typing-carousel-data li');
  const taglines = Array.from(items, (item) => item.textContent ?? '');
  if (taglines.length === 0) return;

  const typed = new TypeIt('#typed', {
    speed: 100,
    deleteSpeed: 100,
    lifeLike: false,
    breakLines: false,
    cursorChar: '|',
    waitUntilVisible: true,
    html: false,
    loop: true,
  });

  taglines.forEach((tagline, index) => {
    typed.type(tagline);
    if (index < taglines.length - 1) typed.delete(tagline.length);
  });

  typed.go();
}
