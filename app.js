const services = [
  ["Первичный приём", "Приём", "от 1 800 ₽", "Осмотр питомца, обсуждение симптомов и план дальнейшего обследования."],
  ["Вакцинация", "Процедуры", "от 2 400 ₽", "Перед вакцинацией врач осмотрит питомца и проверит ветеринарный паспорт."],
  ["УЗИ", "Диагностика", "от 2 200 ₽", "Обследование по направлению врача. Подготовку уточнит администратор."],
  ["Лабораторные анализы", "Диагностика", "от 950 ₽", "Забор материала и исследования по назначению ветеринарного врача."],
  ["Консультация хирурга", "Приём", "от 2 100 ₽", "Осмотр, подготовка к вмешательству и рекомендации по восстановлению."],
  ["Чипирование", "Процедуры", "от 1 600 ₽", "Установка микрочипа и оформление данных питомца."]
];
const list = document.querySelector('#service-list');
const details = document.querySelector('#details');
const booking = document.querySelector('#booking');
const form = document.querySelector('#form');
const choice = document.querySelector('#choice');
const success = document.querySelector('#success');
function render(filter) {
  list.innerHTML = services.map(([title, category, price, description], index) => {
    if (filter !== 'Все' && filter !== category) return '';
    return `<article><h3>${title}</h3><p>${description}</p><div class="card-bottom"><strong>${price}</strong><button class="secondary" data-service="${index}" aria-label="Подробнее: ${title}">Подробнее</button></div></article>`;
  }).join('');
}
render('Все');
document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.hasAttribute('data-filter')) {
    document.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    render(button.dataset.filter);
  }
  if (button.hasAttribute('data-service')) {
    const [title, , price, description] = services[Number(button.dataset.service)];
    document.querySelector('#detail-title').textContent = title;
    document.querySelector('#detail-text').textContent = description;
    document.querySelector('#detail-price').textContent = price;
    document.querySelector('#detail-book').dataset.doctor = title;
    details.showModal();
  }
  if (button.hasAttribute('data-book')) {
    if (details.open) details.close();
    form.reset();
    form.hidden = false;
    success.hidden = true;
    choice.textContent = button.dataset.doctor || '';
    choice.hidden = !choice.textContent;
    booking.showModal();
  }
  if (button.hasAttribute('data-close')) button.closest('dialog').close();
});
form.addEventListener('submit', event => {
  event.preventDefault();
  form.reset();
  form.hidden = true;
  success.hidden = false;
  success.focus();
});
