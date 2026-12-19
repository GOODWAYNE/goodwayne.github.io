// 1. Плавное появление блоков при прокрутке
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // анимируем только один раз
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((el, i) => {
  // небольшая задержка, чтобы соседние элементы появлялись по очереди
  el.style.transitionDelay = (i % 4) * 0.1 + 's';
  observer.observe(el);
});

// 2. Меню становится непрозрачным после начала прокрутки
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 30);
});

// 3. Мобильное меню (кнопка-«бургер»)
const burger = document.querySelector('.burger');
const menu = document.querySelector('.menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => {
    menu.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
  })
);

// 4. Текущий год в подвале
document.getElementById('year').textContent = new Date().getFullYear();
