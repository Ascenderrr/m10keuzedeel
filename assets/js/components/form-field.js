export function setFieldError(field, message) {
  if (!(field instanceof HTMLElement)) return;
  field.setAttribute('aria-invalid', 'true');
  const error = document.getElementById(`${field.id}-error`);
  if (error) {
    error.textContent = message;
    error.hidden = false;
  }
}

export function clearFieldError(field) {
  if (!(field instanceof HTMLElement)) return;
  field.removeAttribute('aria-invalid');
  const error = document.getElementById(`${field.id}-error`);
  if (error) {
    error.textContent = '';
    error.hidden = true;
  }
}
