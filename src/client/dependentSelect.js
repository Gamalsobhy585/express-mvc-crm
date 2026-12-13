// Shows only the options that belong to the chosen parent, e.g. governorates of a country
document.querySelectorAll('select[data-depends-on]').forEach((select) => {
  const parent = select.form.elements[select.dataset.dependsOn];
  const placeholder = select.options[0];
  const all = [...select.options].slice(1);

  const update = () => {
    const current = select.value;
    const matching = all.filter((option) => option.dataset.parent === parent.value);
    select.replaceChildren(placeholder, ...matching);
    select.value = matching.some((option) => option.value === current) ? current : '';
  };

  parent.addEventListener('change', update);
  update();
});
