'use strict';
document.querySelectorAll('.carousel').forEach(carousel => {
  const slides = Array.from(carousel.querySelectorAll('.slide'));
  const counter = carousel.querySelector('.image-count');
  let index = 0;
  function move(step) {
    index = (index + step + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== index; });
    counter.textContent = (index + 1) + ' / ' + slides.length;
  }
  carousel.querySelector('.prev').addEventListener('click', () => move(-1));
  carousel.querySelector('.next').addEventListener('click', () => move(1));
  carousel.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
});
