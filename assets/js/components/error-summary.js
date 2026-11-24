export function showErrorSummary(container, errors) {
  if (!(container instanceof HTMLElement)) return;

  container.replaceChildren();

  if (errors.length === 0) {
    container.hidden = true;
    return;
  }

  const title = document.createElement('h2');
  title.textContent =
    errors.length === 1 ? 'Controleer uw melding: 1 fout' : `Controleer uw melding: ${errors.length} fouten`;

  const intro = document.createElement('p');
  intro.textContent = 'Herstel de onderstaande punten en verstuur de melding opnieuw.';

  const list = document.createElement('ul');

  for (const error of errors) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = `#${error.field.id}`;
    link.textContent = `${error.label}: ${error.message}`;
    link.addEventListener('click', (event) => {
      event.preventDefault();
      error.field.focus();
    });
    item.append(link);
    list.append(item);
  }

  container.append(title, intro, list);
  container.hidden = false;
}
