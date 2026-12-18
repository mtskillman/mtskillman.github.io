'use strict';
document.documentElement.classList.add('js');
const menu = document.querySelector('button.menu');
const nav = document.getElementById('nav');
menu.hidden = false;
function toggleMenu(open) {
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', e => {
  if (!nav.contains(e.target) && !menu.contains(e.target)) toggleMenu(false);
});
const clock = document.querySelector('[data-clock]');
if (clock) {
  const local = new Intl.DateTimeFormat('en-US', {
    timeZone:'America/Anchorage', hour:'numeric', minute:'2-digit', timeZoneName:'short'
  });
  function tick() {
    clock.textContent = local.format(new Date());
  }
  tick();
  setInterval(tick, 10000);
}
const filterBar = document.querySelector('.filters');
if (filterBar) {
  filterBar.hidden = false;
  const update = () => {
    const filter = ['cases','projects'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'all';
    for (const b of filterBar.children) b.setAttribute('aria-pressed', String(b.dataset.filter === filter));
    for (const section of document.querySelectorAll('[data-group]')) {
      section.hidden = filter !== 'all' && filter !== section.dataset.group;
    }
  };
  filterBar.addEventListener('click', e => {
    if (e.target.dataset.filter) location.hash = e.target.dataset.filter;
  });
  window.addEventListener('hashchange', update);
  update();
}
const range = document.getElementById('cost');
if (range) {
  range.closest('.calculator').hidden = false;
  function recalc() {
    const cost = Number(range.value);
    const fraction = cost / Number(range.max);
    range.setAttribute('aria-valuetext', cost + ' milliseconds');
    document.getElementById('milliseconds').value = cost + ' ms';
    document.getElementById('remaining').textContent = ((range.max - cost) / 1000).toFixed(2) + ' s';
    document.getElementById('gain').textContent = Number((fraction * 100).toFixed(1)) + '% saved';
    document.querySelector('.track div').style.width = (1 - fraction) * 100 + '%';
  }
  range.addEventListener('input', recalc);
  recalc();
}
