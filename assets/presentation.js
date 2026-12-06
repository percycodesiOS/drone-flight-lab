(() => {
  const deck = document.querySelector('[data-deck]');
  const slides = [...deck.querySelectorAll('.meeting-slide')];
  const controls = deck.querySelector('.deck-controls');
  const progress = deck.querySelector('[data-progress]');
  const previous = deck.querySelector('[data-prev]');
  const next = deck.querySelector('[data-next]');
  let current = 0;

  function sync(focus = false) {
    const requested = slides.findIndex(slide => '#' + slide.id === location.hash);
    current = Math.max(0, requested);
    slides.forEach((slide, i) => {
      slide.hidden = i !== current;
    });
    previous.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    progress.textContent = 'Slide ' + (current + 1) + ' of ' + slides.length;
    if (focus) {
      const heading = slides[current].querySelector('h2');
      heading.focus({preventScroll: true});
      if (heading.getBoundingClientRect().top < 0 || heading.getBoundingClientRect().bottom > innerHeight) {
        controls.scrollIntoView({block: 'start'});
      }
    }
  }

  function show(index) {
    if (index < 0 || index >= slides.length || index === current) return;
    history.pushState(null, '', '#' + slides[index].id);
    sync(true);
  }

  controls.hidden = false;
  document.querySelector('.deck-hint').hidden = false;
  previous.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  window.addEventListener('popstate', () => sync());
  window.addEventListener('hashchange', () => sync());
  document.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  sync();
})();
