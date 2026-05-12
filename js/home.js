// ===== HOME PAGE JS =====

// Quotes Rotator
const quotes = [
  { text: "Yoga is not about touching your toes. It is about what you learn on the way down.", author: "— Jigar Gor" },
  { text: "The body benefits from movement, and the mind benefits from stillness.", author: "— Sakyong Mipham" },
  { text: "Yoga is the journey of the self, through the self, to the self.", author: "— The Bhagavad Gita" },
  { text: "True yoga is not about the shape of your body, but the shape of your life.", author: "— Aadil Palkhivala" },
  { text: "Yoga teaches us to cure what need not be endured and endure what cannot be cured.", author: "— B.K.S. Iyengar" },
  { text: "Health is the greatest gift, contentment the greatest wealth, faithfulness the best relationship.", author: "— Buddha" },
];

let quoteIdx = 0;
const slides = document.querySelectorAll('.quote-slide');
const dots = document.querySelectorAll('.quote-dot');

function showQuote(idx) {
  slides.forEach(s => s.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));
  if (slides[idx]) slides[idx].classList.add('active');
  if (dots[idx]) dots[idx].classList.add('active');
}

dots.forEach((dot, i) => dot.addEventListener('click', () => { quoteIdx = i; showQuote(i); }));

if (slides.length) {
  showQuote(0);
  setInterval(() => { quoteIdx = (quoteIdx + 1) % slides.length; showQuote(quoteIdx); }, 5000);
}

// Hero Quote Rotator
const heroQuoteEl = document.getElementById('heroQuote');
const heroQuoteAuthor = document.getElementById('heroQuoteAuthor');
let heroIdx = 0;

function rotateHeroQuote() {
  if (!heroQuoteEl) return;
  heroQuoteEl.style.opacity = 0;
  setTimeout(() => {
    heroIdx = (heroIdx + 1) % quotes.length;
    heroQuoteEl.textContent = `"${quotes[heroIdx].text}"`;
    heroQuoteAuthor.textContent = quotes[heroIdx].author;
    heroQuoteEl.style.opacity = 1;
  }, 400);
}

if (heroQuoteEl) {
  heroQuoteEl.textContent = `"${quotes[0].text}"`;
  heroQuoteAuthor.textContent = quotes[0].author;
  setInterval(rotateHeroQuote, 6000);
}

// Animated counters
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current) + suffix;
  }, 25);
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      document.querySelectorAll('[data-count]').forEach(el => {
        animateCounter(el, parseInt(el.dataset.count), el.dataset.suffix || '');
      });
      observer.disconnect();
    }
  });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.hero-stats');
if (statsSection) observer.observe(statsSection);
