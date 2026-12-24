const $ = s => document.querySelector(s);
const cn = () => document.documentElement.lang === 'zh-CN';
$('#lang').onclick = () => {
  const url = new URL(location);
  if (cn()) url.searchParams.delete('lang');
  else url.searchParams.set('lang','zh');
  document.documentElement.lang = cn() ? 'en' : 'zh-CN';
  history.replaceState(null,'',url);
};
const cover = $('#cover');
const motion = $('#motion');
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
function renderMotion() {
  cover.src = cover.dataset.base + (playing ? '.gif' : '.png');
  $('#play').hidden = playing;
  $('#pause').hidden = !playing;
}
motion.onclick = () => { playing = !playing; renderMotion(); };
renderMotion();
const dialog = $('dialog');
document.querySelectorAll('.zoom').forEach(el => {
  el.onclick = () => {
    const image = el.querySelector('img');
    dialog.classList.toggle('large-teaser', Boolean(image.closest('.teaser-motion')));
    dialog.querySelector('img').src = image.currentSrc || image.src;
    dialog.querySelector('img').alt = image.alt;
    dialog.showModal();
  };
});
dialog.onclick = () => dialog.close();
document.querySelectorAll('.switch').forEach(group => {
  const buttons = [...group.querySelectorAll('button')];
  for (const button of buttons) {
    button.onclick = () => {
      for (const b of buttons) {
        b.setAttribute('aria-pressed',String(b === button));
        if (b.dataset.panel) document.getElementById(b.dataset.panel).hidden = b !== button;
      }
      if (button.dataset.frame) {
        for (const img of document.querySelectorAll('img[data-series]')) {
          img.src = 'masks/' + img.dataset.series + '_' + button.dataset.frame + '.jpg';
          img.alt = img.dataset.label + ', iteration ' + button.textContent;
        }
      }
    };
  }
});
$('.copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('pre code').textContent);
    $('#copy-label').hidden = true;
    $('#done').hidden = false;
    setTimeout(() => { $('#copy-label').hidden = false; $('#done').hidden = true; }, 2000);
  } catch {
    const range = document.createRange();
    range.selectNodeContents($('pre code'));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $('.copy').textContent = cn() ? '已选中，请复制' : 'Selected for copying';
  }
};
