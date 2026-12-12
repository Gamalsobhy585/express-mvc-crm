import { passwordRules } from './passwordRules.mjs';

// weak: a rule is missing. Above that, longer passwords score higher.
export function passwordStrength(value) {
  if (!passwordRules.every((rule) => rule.test(value))) return 'weak';
  if (value.length >= 16 && /[a-z]/.test(value)) return 'veryStrong';
  if (value.length >= 12) return 'strong';
  return 'medium';
}
