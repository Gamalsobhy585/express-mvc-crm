import { changePasswordSchema } from '../shared/validation/changePasswordSchema.mjs';
import { loginSchema } from '../shared/validation/loginSchema.mjs';
import { validate } from '../shared/validation/validate.mjs';

const schemas = { login: loginSchema, changePassword: changePasswordSchema };

function showError(form, name, message = '') {
  const input = form.elements[name];
  input.classList.toggle('input-error', Boolean(message));
  input.setAttribute('aria-invalid', String(Boolean(message)));
  form.querySelector(`[data-error-for="${name}"]`).textContent = message;
}

function check(form) {
  const schema = schemas[form.dataset.validate];
  const { errors = {} } = validate(schema, Object.fromEntries(new FormData(form)));
  Object.keys(schema.shape).forEach((name) => showError(form, name, errors[name]));
  return Object.keys(errors);
}

document.querySelectorAll('form[data-validate]').forEach((form) => {
  let submitted = false;
  form.noValidate = true; // show our messages instead of the browser bubbles

  form.addEventListener('submit', (event) => {
    submitted = true;
    const invalid = check(form);
    if (invalid.length) {
      event.preventDefault();
      form.elements[invalid[0]].focus();
    }
  });

  // After the first try, update the messages while the user types
  form.addEventListener('input', () => submitted && check(form));
});
