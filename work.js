'use strict';
document.querySelectorAll('.carousel').forEach(carousel => {
  const slides = Array.from(carousel.querySelectorAll('.slide'));
  const counter = carousel.querySelector('.image-count');
  let index = 0;

  const project = carousel.closest('.project');
  const copy = project.querySelector('.project-copy');

  // Use the visible artwork's height, capped at the shared 4:3 frame size.
  // Center the image and description without reserving empty letterbox space.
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
    const maxHeight = frame.clientWidth * 0.75;
    const visibleHeight = Math.max(1, Math.round(cover ? maxHeight : Math.min(maxHeight, frame.clientWidth * height / width)));
    carousel.style.setProperty('--frame-height', visibleHeight + 'px');
    const copyHeight = copy.getBoundingClientRect().height;
    project.style.setProperty('--gallery-top', Math.max(0, (copyHeight - visibleHeight) / 2) + 'px');
    project.style.setProperty('--copy-top', Math.max(0, (visibleHeight - copyHeight) / 2) + 'px');
  }

  function move(step) {
    index = (index + step + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== index; });
    counter.textContent = (index + 1) + ' / ' + slides.length;
    alignControls();
  }

  carousel.querySelectorAll('img').forEach(img => img.addEventListener('load', alignControls));
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(alignControls);
    observer.observe(carousel);
    observer.observe(copy);
  }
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
