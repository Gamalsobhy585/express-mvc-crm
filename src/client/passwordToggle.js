document.querySelectorAll('[data-password-toggle]').forEach((button) => {
  const input = document.getElementById(button.getAttribute('aria-controls'));

  const setVisible = (visible) => {
    input.type = visible ? 'text' : 'password';
    button.setAttribute('aria-pressed', String(visible));
    button.querySelector('[data-icon-show]').hidden = visible;
    button.querySelector('[data-icon-hide]').hidden = !visible;
  };

  button.addEventListener('click', () => setVisible(input.type === 'password'));
  // Hide it again before sending, so password managers still recognise the field
  input.form.addEventListener('submit', () => setVisible(false));
  button.hidden = false;
});
