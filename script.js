// Smooth scroll for internal links
document.addEventListener('click', function (event) {
  const target = event.target.closest('a[href^="#"]');
  if (!target) return;
  const href = target.getAttribute('href');
  if (href.length <= 1) return;
  const el = document.querySelector(href);
  if (!el) return;
  event.preventDefault();
  const y = el.getBoundingClientRect().top + window.scrollY - 60;
  window.scrollTo({ top: y, behavior: 'smooth' });
});

// Mobile menu toggle
const navToggle = document.querySelector('.nav__toggle');
const navLinks = document.querySelector('.nav__links');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.addEventListener('click', function (e) {
    if (e.target.closest('a')) {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// Active nav link on scroll
const sections = ['about', 'skills', 'projects', 'resume', 'contact'].map(id => ({
  id,
  el: document.getElementById(id)
}));

function updateActiveLink() {
  const scrollPosition = window.scrollY + 80;
  let currentId = '';
  for (const { id, el } of sections) {
    if (!el) continue;
    const top = el.offsetTop;
    if (scrollPosition >= top) currentId = id;
  }
  document.querySelectorAll('.nav__link').forEach(link => {
    link.classList.toggle('is-active', link.getAttribute('href') === `#${currentId}`);
  });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });
window.addEventListener('load', updateActiveLink);

// Reveal-on-scroll animations using IntersectionObserver
const observer = new IntersectionObserver(
  entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));

// Contact form basic validation (client-side only)
const contactForm = document.getElementById('contactForm');
const statusEl = document.querySelector('.form__status');
if (contactForm) {
  contactForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    let hasError = false;
    function setError(fieldName, msg) {
      const field = contactForm.querySelector(`[name="${fieldName}"]`);
      const error = field?.parentElement?.querySelector('.error');
      if (error) error.textContent = msg || '';
    }

    setError('name', '');
    setError('email', '');
    setError('message', '');

    if (name.length < 2) { setError('name', 'Please enter your name.'); hasError = true; }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) { setError('email', 'Enter a valid email.'); hasError = true; }
    if (message.length < 10) { setError('message', 'Message should be at least 10 characters.'); hasError = true; }

    if (hasError) return;

    if (statusEl) statusEl.textContent = 'Sending...';

    // Demo: fake send with timeout. Replace with real endpoint if available.
    await new Promise(res => setTimeout(res, 800));
    if (statusEl) statusEl.textContent = 'Thanks! I will get back to you soon.';
    contactForm.reset();
  });
}

// Year in footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Theme toggle with persistence
const rootEl = document.documentElement;
const themeBtn = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('theme');
if (savedTheme) rootEl.setAttribute('data-theme', savedTheme);
if (themeBtn) {
  themeBtn.textContent = rootEl.getAttribute('data-theme') === 'light' ? '🌙' : '☀️';
  themeBtn.addEventListener('click', function () {
    const current = rootEl.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    if (next === 'dark') rootEl.removeAttribute('data-theme'); else rootEl.setAttribute('data-theme', 'light');
    localStorage.setItem('theme', next === 'dark' ? '' : 'light');
    themeBtn.textContent = next === 'light' ? '🌙' : '☀️';
  });
}

// Scroll progress bar
const progressBar = document.querySelector('.progress__bar');
function updateProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (progressBar) progressBar.style.width = progress + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('load', updateProgress);

// Back to top button
const backToTop = document.getElementById('backToTop');
function updateBackToTop() {
  if (!backToTop) return;
  const isVisible = window.scrollY > 300;
  backToTop.classList.toggle('is-visible', isVisible);
}
if (backToTop) {
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
window.addEventListener('scroll', updateBackToTop, { passive: true });
window.addEventListener('load', updateBackToTop);

// Project filters
const filterButtons = document.querySelectorAll('.filter');
const projectCards = document.querySelectorAll('#projects .card');
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const filter = btn.getAttribute('data-filter');
    projectCards.forEach(card => {
      const tags = (card.getAttribute('data-tags') || '').split(',').map(t => t.trim());
      const show = filter === 'all' || tags.includes(filter);
      card.style.display = show ? '' : 'none';
    });
  });
});


