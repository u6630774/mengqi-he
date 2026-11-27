const controls = document.querySelector('.filters');
const groups = Array.from(document.querySelectorAll('.year'));
const buttons = Array.from(controls.querySelectorAll('button'));
const papers = Array.from(document.querySelectorAll('.paper'));

function applyFilter(role) {
  let count = 0;
  for (const paper of papers) {
    paper.hidden = role !== 'all' && paper.dataset.role !== role;
    if (!paper.hidden) count += 1;
  }
  for (const group of groups) {
    group.hidden = !group.querySelector('.paper:not([hidden])');
  }
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === role));
  }
  document.getElementById('filter-status').textContent = count + ' publications shown.';
}

for (const button of buttons) {
  button.addEventListener('click', () => applyFilter(button.dataset.filter));
}
controls.hidden = false;
