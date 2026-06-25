// ---------- Бургер-меню ----------
const burgerBtn = document.getElementById('burger-btn');
const nav = document.querySelector('nav');

burgerBtn.addEventListener('click', () => {
  nav.classList.toggle('open');
});

// Закрываем меню при клике на ссылку
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
  });
});

// ---------- Кнопка «Показать больше» ----------
const toggleBtn = document.getElementById('toggle-btn');
const extraInfo = document.getElementById('extra-info');

toggleBtn.addEventListener('click', () => {
  extraInfo.classList.toggle('expanded');
  toggleBtn.textContent = extraInfo.classList.contains('expanded')
    ? 'Скрыть'
    : 'Показать больше';
});