const modal = document.getElementById('delete-modal');

document.querySelectorAll('[data-delete-url]').forEach((button) => {
  button.addEventListener('click', () => {
    modal.querySelector('form').action = button.dataset.deleteUrl;
    modal.querySelector('[data-delete-label]').textContent = button.dataset.deleteName;
    modal.showModal();
  });
});
