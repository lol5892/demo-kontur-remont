const price = new Intl.NumberFormat('ru-RU', {style:'currency', currency:'RUB', maximumFractionDigits:0});
const find = (selector) => document.querySelector(selector);
const estimate = find('#estimate');
function updatePrice() {
  const area = find('#area');
  const rate = Number(find('#tier').value) + (find('#demo').checked ? 1600 : 0);
  find('#cost').value = area.validity.valid ? price.format(Number(area.value) * rate) : 'Укажите 15–300 м²';
}
estimate.addEventListener('input', updatePrice);
estimate.addEventListener('submit', event => event.preventDefault());
updatePrice();

const questions = [
  ['В каком состоянии квартира?', ['С отделкой', 'Требует капремонта', 'Без отделки']],
  ['Какие работы запланированы?', ['Обновить покрытия', 'Заменить инженерные системы', 'Полностью реализовать проект']],
  ['Есть ли подробные чертежи?', ['Нет', 'Есть эскизы', 'Да, есть дизайн-проект']]
];
const choices = [];
const quiz = find('#quiz');
let step = 0;
function renderQuiz() {
  const [question, answers] = questions[step];
  find('#step').textContent = 'Вопрос ' + (step + 1) + ' из ' + questions.length;
  find('#question').textContent = question;
  find('#answer').replaceChildren(...answers.map((answer, i) => new Option(answer, i)));
  find('#answer').value = choices[step] ?? '0';
  find('#back').hidden = step === 0;
  find('#quiz-next').textContent = step === questions.length - 1 ? 'Показать результат' : 'Дальше';
  find('#recommendation').textContent = '';
}
find('#back').addEventListener('click', () => { choices[step] = find('#answer').value; step--; renderQuiz(); });
quiz.addEventListener('submit', event => {
  event.preventDefault();
  choices[step] = find('#answer').value;
  if (step < questions.length - 1) { step++; renderQuiz(); find('#answer').focus(); return; }
  const plan = choices[1] === '2' || choices[2] === '2' ? 'По дизайн-проекту' : choices[0] !== '0' || choices[1] === '1' ? 'Капитальный' : 'Косметический';
  find('#recommendation').textContent = 'Подходит тариф «' + plan + '». Уточните площадь в калькуляторе.';
  find('#tier').selectedIndex = ['Косметический', 'Капитальный', 'По дизайн-проекту'].indexOf(plan);
  updatePrice();
});
renderQuiz();
const dialog = find('#lightbox');
for (const photo of document.querySelectorAll('.photo')) {
  photo.addEventListener('click', () => {
    const image = dialog.querySelector('img');
    image.src = photo.dataset.image;
    image.alt = photo.dataset.caption;
    dialog.querySelector('figcaption').textContent = photo.dataset.caption;
    dialog.showModal();
  });
}
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
find('#request').addEventListener('submit', event => {
  event.preventDefault();
  event.currentTarget.querySelector('[role=status]').textContent = 'Демонстрационная заявка проверена. Данные не отправлены.';
});

