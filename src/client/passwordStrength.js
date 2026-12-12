import { passwordRules } from '../shared/validation/passwordRules.mjs';
import { passwordStrength } from '../shared/validation/passwordStrength.mjs';

// Full class names, so Tailwind can find them
const styles = {
  weak: { value: 1, bar: 'progress-error', text: 'text-error' },
  medium: { value: 2, bar: 'progress-warning', text: 'text-warning' },
  strong: { value: 3, bar: 'progress-success', text: 'text-success' },
  veryStrong: { value: 4, bar: 'progress-primary', text: 'text-primary' },
};

document.querySelectorAll('[data-password-strength]').forEach((meter) => {
  const input = meter.closest('form').elements.newPassword;
  const bar = meter.querySelector('[data-strength-bar]');
  const label = meter.querySelector('[data-strength-label]');
  const names = JSON.parse(meter.dataset.levels);

  const update = () => {
    const { value } = input;
    const level = value ? passwordStrength(value) : null;
    const style = styles[level];

    bar.value = style ? style.value : 0;
    bar.className = `progress w-full ${style ? style.bar : ''}`;
    label.textContent = level ? names[level] : '';
    label.className = `font-bold ${style ? style.text : ''}`;

    passwordRules.forEach((rule) => {
      const item = meter.querySelector(`[data-rule="${rule.key}"]`);
      const met = rule.test(value);
      item.classList.toggle('text-success', met);
      item.classList.toggle('opacity-60', !met);
      item.querySelector('[data-rule-mark]').textContent = met ? '✓' : '○';
    });
  };

  input.addEventListener('input', update);
  meter.hidden = false;
  update();
});
