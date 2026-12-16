const toggle = document.querySelector('#toggle');
const menu = document.querySelector('#menu');
toggle.addEventListener('click', () => {
  const closed = menu.classList.toggle('hidden');
  toggle.setAttribute('aria-expanded', String(!closed));
  toggle.textContent = closed ? '☰' : '×';
});

const articles = [...document.querySelectorAll('article')];
const dialog = document.querySelector('dialog');
document.querySelectorAll('[data-id]').forEach(button => {
  button.addEventListener('click', () => {
    const article = articles[button.dataset.id];
    dialog.querySelector('h2').textContent = article.querySelector('h2').textContent;
    dialog.querySelector('p').textContent = article.querySelector('template').content.textContent;
    dialog.showModal();
  });
});

const search = document.querySelector('input[type="search"]');
const statusLine = document.querySelector('#status');
function normalize(text) {
  return text.toLowerCase().replaceAll('ё', 'е').trim();
}
function filterArticles() {
  const query = normalize(search.value);
  let count = 0;
  articles.forEach(article => {
    const matches = normalize(article.textContent + ' ' + article.querySelector('template').content.textContent).includes(query);
    article.classList.toggle('hidden', !matches);
    if (matches) count++;
  });
  statusLine.textContent = !query ? '' : count ? 'Найдено материалов: ' + count : 'Ничего не найдено. Попробуйте другое название или фамилию.';
}
search.addEventListener('input', filterArticles);
search.form.addEventListener('submit', event => {
  event.preventDefault();
  filterArticles();
  if (toggle.getAttribute('aria-expanded') === 'true') toggle.click();
  statusLine.scrollIntoView({block: 'center'});
});
