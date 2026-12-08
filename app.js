const branches = {
  mendeleeva: {
    address: "ул. Менделеева, 21", phone: "+73472011777", phoneLabel: "+7 (347) 201-17-77", entrance: "«Аркаим Экспо», цокольный этаж",
    map: "https://2gis.ru/ufa/firm/70000001063267603", specialist: "Приём хирурга-ортопеда",
    specialistSummary: "Консультация по хирургии и ортопедии."
  },
  revolyutsionnaya: {
    address: "ул. Революционная, 97", phone: "+79509412440", phoneLabel: "+7 (950) 941-24-40", entrance: "Первый этаж",
    map: "https://2gis.ru/ufa/firm/70000001100264918", specialist: "Приём ратолога",
    specialistSummary: "Консультация специалиста по мелким домашним животным."
  }
};
let currentBranch;
let currentCategory = "Все";
function branchServices() {
  return [
    ["Дневной приём", "Приём", "1 000", "Приём и постановка диагноза с 08:00 до 21:00."],
    ["Ночной приём", "Приём", "1 300", "Приём и постановка диагноза с 21:00 до 08:00."],
    [currentBranch.specialist, "Приём", "1 500", currentBranch.specialistSummary],
    ["УЗИ ЖКТ", "Диагностика", "1 800", "Ультразвуковое исследование желудочно-кишечного тракта."],
    ["Общий и биохимический анализ крови", "Диагностика", "2 500", "Комплекс анализов крови."],
    ["Вакцинация кошек «Мультифел»", "Процедуры", "3 040", "Вакцинация кошек."],
    ["Кастрация кота", "Процедуры", "2 500", "С инъекционным наркозом."],
    ["Стерилизация кошки", "Процедуры", "4 000", "С инъекционным наркозом."]
  ];
}
function setBranch(key) {
  currentBranch = branches[key];
  document.querySelectorAll('[data-branch-address]').forEach(node => { node.textContent = currentBranch.address; });
  document.querySelector('#branch-entrance').textContent = currentBranch.entrance;
  document.querySelectorAll('[data-branch-phone], [data-branch-call]').forEach(link => {
    link.href = 'tel:' + currentBranch.phone;
    link.setAttribute('aria-label', 'Позвонить в клинику: ' + currentBranch.address + ', ' + currentBranch.phoneLabel);
    if (link.hasAttribute('data-branch-phone')) link.textContent = currentBranch.phoneLabel;
  });
  document.querySelector('[data-branch-map]').href = currentBranch.map;
  document.querySelector('[data-branch-prices]').href = currentBranch.map + '/tab/prices';
  document.querySelectorAll('[data-branch]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.branch === key)));
  document.querySelector('#popular-list').innerHTML = branchServices().slice(0, 3).map(([name,,price,summary], index) =>
    '<article><span class="icon" aria-hidden="true">' + ['+', '◉', '✚'][index] + '</span><h3>' + name + '</h3><p>' + summary + '</p><strong class="price">' + price + ' ₽</strong><button class="btn quiet" data-book="' + name + '">Оставить заявку</button></article>'
  ).join('');
  filter(currentCategory);
}
const serviceList = document.querySelector('#service-list');
const dialog = document.querySelector('#booking');
const form = dialog.querySelector('form');
const chosen = document.querySelector('#chosen');
const done = document.querySelector('#done');
function filter(category) {
  currentCategory = category;
  document.querySelectorAll('[data-filter]').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.filter === category)));
  serviceList.innerHTML = branchServices().filter(service => category === 'Все' || service[1] === category).map(([name,,price,summary]) =>
    '<article class="service"><div><h3>'+name+'</h3><p>'+summary+'</p></div><strong class="price">'+price+' ₽</strong><button class="btn quiet" data-book="'+name+'">Оставить заявку</button></article>'
  ).join('');
}
setBranch('mendeleeva');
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

const branchPicker = document.querySelector('.branch-picker');
const branchSummary = branchPicker.querySelector('summary');
branchPicker.addEventListener('click', event => {
  const button = event.target.closest('[data-branch]');
  if (!button) return;
  setBranch(button.dataset.branch);
  branchPicker.open = false;
  branchSummary.focus();
});
document.addEventListener('click', event => {
  if (branchPicker.open && !branchPicker.contains(event.target)) branchPicker.open = false;
});
branchPicker.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !branchPicker.open) return;
  branchPicker.open = false;
  branchSummary.focus();
});
