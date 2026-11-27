const filter = document.getElementById('authorship-filter');
const select = document.getElementById('authorship');
const sections = document.querySelectorAll('.publication-year');

function filterPublications() {
  let total = 0;
  for (const section of sections) {
    let count = 0;
    for (const entry of section.querySelectorAll('[data-role]')) {
      entry.hidden = select.value !== 'all' && entry.dataset.role !== select.value;
      if (!entry.hidden) count++;
    }
    section.hidden = count === 0;
    total += count;
  }
  filter.querySelector('[role="status"]').textContent = total + ' publications shown.';
}

filter.hidden = false;
select.addEventListener('change', filterPublications);
filterPublications();
