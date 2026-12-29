'use strict';
document.querySelectorAll('.carousel').forEach(carousel => {
  const slides = Array.from(carousel.querySelectorAll('.slide'));
  const counter = carousel.querySelector('.image-count');
  let index = 0;

  // Match the control position to the actual visible image, not its letterbox.
  function alignControls() {
    const frame = slides[index]?.querySelector('.image-frame');
    const artwork = frame?.querySelector('img, svg');
    if (!frame || !artwork || !frame.clientWidth) return;
    let width, height;
    if (artwork instanceof SVGElement) {
      width = artwork.viewBox.baseVal.width;
      height = artwork.viewBox.baseVal.height;
    } else {
      width = artwork.naturalWidth;
      height = artwork.naturalHeight;
    }
    if (!width || !height) return;
    const cover = artwork instanceof HTMLImageElement && getComputedStyle(artwork).objectFit === 'cover';
    const visibleHeight = cover ? frame.clientHeight : Math.min(frame.clientHeight, frame.clientWidth * height / width);
    carousel.style.setProperty('--controls-offset', Math.max(0, (frame.clientHeight - visibleHeight) / 2) + 'px');
  }

  function move(step) {
    index = (index + step + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== index; });
    counter.textContent = (index + 1) + ' / ' + slides.length;
    alignControls();
  }

  carousel.querySelectorAll('img').forEach(img => img.addEventListener('load', alignControls));
  if ('ResizeObserver' in window) new ResizeObserver(alignControls).observe(carousel);
  else window.addEventListener('resize', alignControls);
  carousel.querySelector('.prev').addEventListener('click', () => move(-1));
  carousel.querySelector('.next').addEventListener('click', () => move(1));
  carousel.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  alignControls();
});
