const root = document.documentElement;
const ONE_YEAR = 60 * 60 * 24 * 365;

const isDark = () =>
  root.dataset.theme
    ? root.dataset.theme === 'crm-dark'
    : window.matchMedia('(prefers-color-scheme: dark)').matches;

document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
  button.addEventListener('click', () => {
    const theme = isDark() ? 'crm' : 'crm-dark';
    root.dataset.theme = theme;
    document.cookie = `theme=${theme}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
  });
});
