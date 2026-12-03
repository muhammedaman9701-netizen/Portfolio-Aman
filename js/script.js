// Small interactions for the portfolio. Keep each feature easy to follow.
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Open the mobile menu and close it after choosing a section.
menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

// Reveal content as it enters the screen. Keep it visible if this feature is unavailable.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));

// Highlight the navigation link for the section in view.
const sections = document.querySelectorAll('main section[id]');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll('.nav-links a').forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach((section) => sectionObserver.observe(section));

// Rotate through a few short learning notes in the hero.
const typedWord = document.querySelector('#typed-word');
const learningWords = ['learning', 'building', 'exploring', 'improving'];
let wordIndex = 0;
window.setInterval(() => {
  wordIndex = (wordIndex + 1) % learningWords.length;
  typedWord.textContent = learningWords[wordIndex];
}, 2200);

// Theme preference is saved only in this browser.
const themeButton = document.querySelector('.theme-toggle');
if (localStorage.getItem('portfolio-theme') === 'light') document.body.classList.add('light-theme');
function updateThemeButton() {
  const light = document.body.classList.contains('light-theme');
  themeButton.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
  themeButton.textContent = light ? '☾' : '☼';
}
updateThemeButton();
themeButton.addEventListener('click', () => {
  document.body.classList.toggle('light-theme');
  localStorage.setItem('portfolio-theme', document.body.classList.contains('light-theme') ? 'light' : 'dark');
  updateThemeButton();
});

// Show a back-to-top control after the reader scrolls down.
const topButton = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => topButton.classList.toggle('visible', window.scrollY > 500));
topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Project cards respond to keyboard focus as well as pointer hover.
document.querySelectorAll('.project-card').forEach((card) => {
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') card.classList.toggle('focused');
  });
});

// Certificate cards open an honest placeholder preview, not a fake certificate.
const certificateDialog = document.querySelector('#certificate-dialog');
document.querySelectorAll('.certificate-card').forEach((card) => {
  card.addEventListener('click', () => {
    document.querySelector('#dialog-title').textContent = card.dataset.certificate;
    document.querySelector('#dialog-details').textContent = `${card.dataset.issuer} · ${card.dataset.date}`;
    certificateDialog.showModal();
  });
});
document.querySelector('.dialog-close').addEventListener('click', () => certificateDialog.close());
certificateDialog.addEventListener('click', (event) => {
  if (event.target === certificateDialog) certificateDialog.close();
});

// Validate the form in this browser. There is no server, so nothing is sent.
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formStatus.className = 'form-status';
  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    formStatus.textContent = 'Please check the required fields and try again.';
    formStatus.classList.add('error');
    return;
  }
  formStatus.textContent = 'Your fields look good. This demo does not send messages; connect a backend to receive them.';
  formStatus.classList.add('success');
});

// Keep the footer year current.
document.querySelector('#year').textContent = new Date().getFullYear();
