import './style.css';

const menuData = {
  quentes: [
    ['Espresso Noma', 'Doce, denso e persistente', 'R$ 9'],
    ['Cappuccino', 'Espresso, leite texturizado e cacau', 'R$ 15'],
    ['Coado do dia', 'Lote sazonal no método V60', 'R$ 14'],
    ['Mocha da casa', 'Chocolate 60%, espresso e leite', 'R$ 18']
  ],
  gelados: [
    ['Cold brew', 'Extração lenta, cítrica e refrescante', 'R$ 16'],
    ['Noma tonic', 'Espresso, tônica e casca de laranja', 'R$ 19'],
    ['Latte gelado', 'Espresso duplo e leite à escolha', 'R$ 17'],
    ['Cacau & café', 'Cold brew, cacau e creme leve', 'R$ 20']
  ],
  cozinha: [
    ['Pão de fermentação natural', 'Manteiga tostada e mel', 'R$ 17'],
    ['Bolo de cacau', 'Ganache leve e flor de sal', 'R$ 18'],
    ['Tostada da estação', 'Creme de ricota e folhas frescas', 'R$ 24'],
    ['Cookie Noma', 'Chocolate amargo e noz-pecã', 'R$ 12']
  ]
};

const menuList = document.querySelector('.menu-list');
const menuTabs = [...document.querySelectorAll('.menu-tabs button')];

function renderMenu(category) {
  menuList.innerHTML = menuData[category].map(([name, description, price], index) => `
    <article class="menu-item" style="animation-delay:${index * 45}ms">
      <h3>${name}</h3><p>${description}</p><strong>${price}</strong>
    </article>`).join('');
}

menuTabs.forEach((tab) => tab.addEventListener('click', () => {
  menuTabs.forEach((item) => item.setAttribute('aria-selected', String(item === tab)));
  renderMenu(tab.dataset.category);
}));
renderMenu('quentes');

const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
toggle.addEventListener('click', () => {
  const isOpen = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!isOpen));
  toggle.querySelector('.sr-only').textContent = isOpen ? 'Abrir menu' : 'Fechar menu';
  navigation.classList.toggle('open', !isOpen);
  document.body.classList.toggle('menu-open', !isOpen);
});
navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', 'false');
  toggle.querySelector('.sr-only').textContent = 'Abrir menu';
  navigation.classList.remove('open');
  document.body.classList.remove('menu-open');
}));

const quotes = [...document.querySelectorAll('.quotes blockquote')];
const count = document.querySelector('.quote-count span');
let currentQuote = 0;
document.querySelectorAll('.quote-nav button').forEach((button) => button.addEventListener('click', () => {
  quotes[currentQuote].classList.remove('active');
  currentQuote = button.dataset.direction === 'next'
    ? (currentQuote + 1) % quotes.length
    : (currentQuote - 1 + quotes.length) % quotes.length;
  quotes[currentQuote].classList.add('active');
  count.textContent = String(currentQuote + 1).padStart(2, '0');
}));

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reducedMotion) {
  document.querySelectorAll('.reveal').forEach((element) => element.classList.add('visible'));
} else {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
}
