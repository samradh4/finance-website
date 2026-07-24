const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.classList.toggle('active', !isOpen);
    nav.classList.toggle('open', !isOpen);
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.classList.remove('active');
      nav.classList.remove('open');
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.classList.remove('active');
      nav.classList.remove('open');
    }
  });
}

const revealItems = document.querySelectorAll('.reveal');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

const validators = {
  name: (value) => value.trim().length >= 2 ? '' : 'Please enter at least 2 characters.',
  email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ? '' : 'Please enter a valid email address.',
  budget: (value) => value ? '' : 'Please select a budget range.',
  message: (value) => value.trim().length >= 20 ? '' : 'Please share at least 20 characters.',
  consent: (_, field) => field.checked ? '' : 'Please confirm that we may contact you.'
};

function setFieldState(field, message) {
  const error = document.querySelector(`#${field.id}-error`);
  field.classList.toggle('is-invalid', Boolean(message));
  field.setAttribute('aria-invalid', String(Boolean(message)));
  if (error) {
    error.textContent = message;
    field.setAttribute('aria-describedby', error.id);
  }
}

function validateField(field) {
  const validator = validators[field.id];
  if (!validator) return true;
  const message = validator(field.value, field);
  setFieldState(field, message);
  return !message;
}

if (form) {
  Object.keys(validators).forEach((id) => {
    const field = document.querySelector(`#${id}`);
    if (!field) return;
    const eventName = field.type === 'checkbox' || field.tagName === 'SELECT' ? 'change' : 'input';
    field.addEventListener(eventName, () => validateField(field));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.textContent = '';

    const fields = Object.keys(validators)
      .map((id) => document.querySelector(`#${id}`))
      .filter(Boolean);

    const isValid = fields.map(validateField).every(Boolean);

    if (!isValid) {
      const firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.focus();
      formStatus.textContent = 'Please review the highlighted fields.';
      formStatus.style.color = '#b42318';
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = 'Sending…';

    window.setTimeout(() => {
      form.reset();
      fields.forEach((field) => setFieldState(field, ''));
      formStatus.textContent = 'Thanks — your project details are ready to send.';
      formStatus.style.color = '#1ea977';
      submitButton.disabled = false;
      submitButton.innerHTML = 'Send project details <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7.5 4 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    }, 700);
  });
}
