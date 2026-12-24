document.querySelectorAll('.teaser-motion').forEach(picture => {
  const source = picture.querySelector('source');
  const image = picture.querySelector('img');
  const controls = picture.closest('figure').querySelector('.teaser-tools');
  const toggle = controls.querySelector('button');
  const media = window.matchMedia('screen and (prefers-reduced-motion: no-preference)');
  const still = controls.querySelector('[data-still]');
  const play = controls.querySelector('[data-play]');
  let animated;
  function show(on) {
    animated = on;
    source.media = on ? 'screen' : 'not all';
    still.hidden = !on;
    play.hidden = on;
  }
  let observer;
  toggle.addEventListener('click', () => {
    if (observer) observer.disconnect();
    show(!animated);
    // The original EGA figure stacks both examples, so it is taller.
    requestAnimationFrame(() => {
      if (toggle.getBoundingClientRect().bottom > innerHeight)
        toggle.scrollIntoView({block:'nearest', behavior:'instant'});
    });
  });
  image.addEventListener('error', () => {
    if (!animated) return;
    show(false);
    toggle.hidden = true;
    controls.querySelector('a').hidden = true;
  });
  if (media.addEventListener) media.addEventListener('change', e => show(e.matches));
  if (picture.hasAttribute('data-start-on-view') && media.matches && 'IntersectionObserver' in window) {
    // Keep the static paper figure until the reader reaches it.
    show(false);
    observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      show(media.matches);
    }, {threshold:0.15});
    observer.observe(picture);
  } else {
    show(media.matches);
  }
  toggle.hidden = false;
});
