export const MIN_LENGTH = 8;

// Every rule is required for a new password
export const passwordRules = [
  { key: 'tooShort', test: (value) => value.length >= MIN_LENGTH },
  { key: 'noUppercase', test: (value) => /[A-Z]/.test(value) },
  { key: 'noNumber', test: (value) => /[0-9]/.test(value) },
  // any ASCII symbol, such as ! @ # $ % ^ & * ( )
  { key: 'noSymbol', test: (value) => /[!-/:-@[-`{-~]/.test(value) },
];
