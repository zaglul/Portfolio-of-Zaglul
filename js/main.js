/* Navigation, theme toggle, back-to-top, and contact form behavior */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNav();
  initBackToTop();
  initContactForm();
  Utils.qs('#year') && (Utils.qs('#year').textContent = new Date().getFullYear());
});

function initTheme() {
  const stored = localStorage.getItem('hp-theme');
  if (stored) document.documentElement.setAttribute('data-theme', stored);

  const toggle = Utils.qs('.theme-toggle');
  if (!toggle) return;

  updateToggleIcon(toggle);

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    if (next === 'dark') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', 'light');
    localStorage.setItem('hp-theme', next);
    updateToggleIcon(toggle);
  });
}

function updateToggleIcon(toggle) {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  toggle.textContent = isLight ? '🌙' : '☀️';
}

function initNav() {
  const navbar = Utils.qs('.navbar');
  const hamburger = Utils.qs('.hamburger');

  if (hamburger && navbar) {
    hamburger.addEventListener('click', () => navbar.classList.toggle('menu-open'));
    Utils.qsa('.nav-links a').forEach((link) =>
      link.addEventListener('click', () => navbar.classList.remove('menu-open'))
    );
  }

  const page = document.body.dataset.page;
  if (page) {
    Utils.qsa('.nav-links a').forEach((link) => {
      if (link.dataset.page === page) link.classList.add('active');
    });
  }
}

function initBackToTop() {
  const btn = Utils.qs('.back-to-top');
  if (!btn) return;
  window.addEventListener(
    'scroll',
    Utils.debounce(() => btn.classList.toggle('visible', window.scrollY > 500), 100)
  );
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initContactForm() {
  const form = Utils.qs('#contact-form');
  if (!form) return;

  const status = Utils.qs('#form-status');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const name = Utils.qs('#name', form);
    const email = Utils.qs('#email', form);
    const message = Utils.qs('#message', form);

    [name, email, message].forEach((field) => field.closest('.form-group').classList.remove('invalid'));

    if (!name.value.trim()) {
      name.closest('.form-group').classList.add('invalid');
      valid = false;
    }
    if (!Utils.isValidEmail(email.value)) {
      email.closest('.form-group').classList.add('invalid');
      valid = false;
    }
    if (!message.value.trim() || message.value.trim().length < 10) {
      message.closest('.form-group').classList.add('invalid');
      valid = false;
    }

    if (!valid) {
      status.textContent = 'Please fix the highlighted fields before sending.';
      status.className = 'form-status show error';
      return;
    }

    // NOTE: No backend is wired up yet. Replace this block with a real submit
    // (e.g. fetch() to Formspree/Netlify Forms/your API) when one is ready.
    status.textContent = `Thanks, ${name.value.trim().split(' ')[0]}! Your message has been captured locally — email backend integration is still pending.`;
    status.className = 'form-status show success';
    form.reset();
  });
}
