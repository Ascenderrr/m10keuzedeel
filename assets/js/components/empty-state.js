export function createEmptyState({ title, text, actionLabel = '', onAction = null }) {
  const wrapper = document.createElement('div');
  wrapper.className = 'empty-state';

  const heading = document.createElement('h3');
  heading.textContent = title;

  const paragraph = document.createElement('p');
  paragraph.textContent = text;

  wrapper.append(heading, paragraph);

  if (actionLabel && typeof onAction === 'function') {
    const button = document.createElement('button');
    button.className = 'button button--secondary';
    button.type = 'button';
    button.textContent = actionLabel;
    button.addEventListener('click', onAction);
    wrapper.append(button);
  }

  return wrapper;
}

export function createLoadError({ title, text, onRetry }) {
  const alert = document.createElement('div');
  alert.className = 'alert';
  alert.setAttribute('role', 'alert');

  const heading = document.createElement('h3');
  heading.textContent = title;

  const paragraph = document.createElement('p');
  paragraph.textContent = text;

  const button = document.createElement('button');
  button.className = 'button';
  button.type = 'button';
  button.textContent = 'Opnieuw proberen';
  button.addEventListener('click', onRetry);

  alert.append(heading, paragraph, button);
  return alert;
}
