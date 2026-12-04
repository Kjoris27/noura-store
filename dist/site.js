const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.toggleAttribute('data-open', open);
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.hasAttribute('data-open')) {
    setMenu(false);
    menu.focus();
  }
});

const filters = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('[data-category]')];
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
  cards.forEach(card => {
    card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
  });
}));

const dialog = document.querySelector('#film-dialog');
const video = dialog.querySelector('video');
document.querySelectorAll('[data-film]').forEach(button => button.addEventListener('click', () => {
  dialog.querySelector('h3').textContent = button.dataset.title;
  video.src = 'assets/' + button.dataset.film + '.mp4';
  dialog.showModal();
  video.play().catch(() => {});
}));
dialog.addEventListener('close', () => {
  video.pause();
  video.removeAttribute('src');
  video.load();
});
