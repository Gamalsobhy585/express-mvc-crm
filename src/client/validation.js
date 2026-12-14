import { changePasswordSchema } from '../shared/validation/changePasswordSchema.mjs';
import { customerSchema } from '../shared/validation/customerSchema.mjs';
import { IMAGE_TYPES, MAX_IMAGE_BYTES } from '../shared/validation/imageRules.mjs';
import { messages } from '../shared/validation/messages.mjs';
import { countrySchema } from '../shared/validation/countrySchema.mjs';
import { governorateSchema } from '../shared/validation/governorateSchema.mjs';
import { loginSchema } from '../shared/validation/loginSchema.mjs';
import { validate } from '../shared/validation/validate.mjs';

const schemas = {
  login: loginSchema,
  changePassword: changePasswordSchema,
  country: countrySchema,
  governorate: governorateSchema,
  customer: customerSchema,
};

function showError(form, name, message = '') {
  const input = form.elements[name];
  let errorClass = input.tagName === 'SELECT' ? 'select-error' : 'input-error';
  if (input.type === 'file') errorClass = 'file-input-error';
  input.classList.toggle(errorClass, Boolean(message));
  input.setAttribute('aria-invalid', String(Boolean(message)));
  form.querySelector(`[data-error-for="${name}"]`).textContent = message;
}

function imageError(file) {
  if (!file) return '';
  if (!IMAGE_TYPES.includes(file.type)) return messages.imageType;
  return file.size > MAX_IMAGE_BYTES ? messages.imageTooLarge : '';
}

function check(form) {
  const schema = schemas[form.dataset.validate];
  const { errors = {} } = validate(schema, Object.fromEntries(new FormData(form)));
  Object.keys(schema.shape).forEach((name) => showError(form, name, errors[name]));
  const invalid = Object.keys(errors);

  if (form.elements.image) {
    const message = imageError(form.elements.image.files[0]);
    showError(form, 'image', message);
    if (message) invalid.push('image');
  }
  return invalid;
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
  form.addEventListener('input', (event) => {
    if (submitted) return check(form);
    // Clear an error sent by the server once the user edits that field
    const { name } = event.target;
    if (form.querySelector(`[data-error-for="${name}"]`)) showError(form, name);
    return undefined;
  });
});
