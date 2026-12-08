const services = [
  ["Первичный приём","Приём","1 800","Осмотр питомца и план обследования."],
  ["Консультация хирурга","Приём","2 100","Осмотр и подготовка к операции."],
  ["УЗИ","Диагностика","2 200","Ультразвуковое исследование по направлению врача."],
  ["Лабораторные анализы","Диагностика","950","Забор материала и исследования по назначению."],
  ["Вакцинация","Процедуры","2 400","Осмотр перед прививкой и оформление ветпаспорта."],
  ["Чипирование","Процедуры","1 600","Установка микрочипа и оформление данных питомца."]
];
const serviceList = document.querySelector('#service-list');
const dialog = document.querySelector('#booking');
const form = dialog.querySelector('form');
const chosen = document.querySelector('#chosen');
const done = document.querySelector('#done');
function filter(category) {
  document.querySelectorAll('[data-filter]').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.filter === category)));
  serviceList.innerHTML = services.filter(service => category === 'Все' || service[1] === category).map(([name,,price,summary]) =>
    '<article class="service"><h3>'+name+'</h3><p>'+summary+'</p><strong class="price">от '+price+' ₽</strong><button class="btn quiet" data-book="'+name+'">Записаться</button></article>'
  ).join('');
}
filter('Все');
document.addEventListener('click', event => {
  const filterControl = event.target.closest('[data-filter],[data-filter-link]');
  if (filterControl) filter(filterControl.dataset.filter || filterControl.dataset.filterLink);
  const control = event.target.closest('[data-book]');
  if (!control) return;
  chosen.textContent = control.dataset.book;
  chosen.hidden = !chosen.textContent;
  form.reset();
  form.hidden = false;
  done.hidden = true;
  dialog.showModal();
});
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
form.addEventListener('submit', event => {
  event.preventDefault();
  form.reset();
  form.hidden = true;
  done.hidden = false;
  done.focus();
});
