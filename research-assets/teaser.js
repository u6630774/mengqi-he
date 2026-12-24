(() => {
  const picture = document.querySelector('.teaser-motion');
  if (!picture) return;
  const source = picture.querySelector('source');
  const image = picture.querySelector('img');
  const controls = picture.closest('figure').querySelector('.teaser-tools');
  const toggle = controls.querySelector('button');
  const media = window.matchMedia(source.media);
  const still = controls.querySelector('[data-still]');
  const play = controls.querySelector('[data-play]');
  let animated;
  function show(on) {
    animated = on;
    source.media = on ? 'screen' : 'not all';
    still.hidden = !on;
    play.hidden = on;
  }
  toggle.addEventListener('click', () => {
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
  show(media.matches);
  toggle.hidden = false;
})();
