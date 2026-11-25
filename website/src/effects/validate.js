import { ui } from '../data.js';

// Site-styled form validation (replaces the browser's "Please fill out this field" bubble).
// Marks each invalid field in red with a short message under it, focuses the first one,
// and clears a field's error as soon as the visitor fixes it.
function message(el) {
  if (el.validity.valueMissing) return ui.fieldRequired;
  if (el.validity.typeMismatch && el.type === 'email') return ui.fieldEmail;
  return ui.fieldInvalid;
}

function mark(el) {
  const field = el.closest('.field');
  const bad = !el.checkValidity();
  el.setAttribute('aria-invalid', bad ? 'true' : 'false');
  if (field) {
    field.classList.toggle('is-invalid', bad);
    if (bad) field.dataset.error = message(el);
    else delete field.dataset.error;
  }
  return bad;
}

export function validateForm(form) {
  const fields = [...form.querySelectorAll('input, select, textarea')].filter((el) => el.willValidate && el.type !== 'hidden');
  let first = null;
  for (const el of fields) {
    if (mark(el) && !first) first = el;
    if (!el.dataset.watch) {
      el.dataset.watch = '1';
      const recheck = () => { if (el.getAttribute('aria-invalid') === 'true') mark(el); };
      el.addEventListener('input', recheck);
      el.addEventListener('blur', recheck);
    }
  }
  if (first) {
    first.focus({ preventScroll: true });
    first.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return false;
  }
  return true;
}
