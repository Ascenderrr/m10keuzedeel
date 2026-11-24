import { focusElement } from '../core/a11y.js';

export function updatePageMeta({ title, description }) {
  if (title) document.title = title;
  if (description) {
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', description);
  }
}

export function setBreadcrumb(text) {
  const crumb = document.querySelector('[data-detail-crumb]');
  if (crumb) crumb.textContent = text;
}

export function createTagList(tags, labels) {
  const list = document.createElement('ul');
  list.className = 'tag-list';
  list.setAttribute('aria-label', 'Onderwerpen');

  for (const tag of tags) {
    const item = document.createElement('li');
    item.className = 'badge';
    item.textContent = labels.get(tag) ?? tag;
    list.append(item);
  }

  return list;
}

export function renderNotFound({ root, heading, text, links }) {
  root.replaceChildren();
  root.setAttribute('aria-busy', 'false');

  const wrapper = document.createElement('div');
  wrapper.className = 'not-found';

  const title = document.createElement('h1');
  title.id = 'detail-title';
  title.tabIndex = -1;
  title.textContent = heading;

  const paragraph = document.createElement('p');
  paragraph.className = 'detail-lead';
  paragraph.textContent = text;

  const actions = document.createElement('div');
  actions.className = 'not-found__actions';
  for (const link of links) {
    const anchor = document.createElement('a');
    anchor.className = 'button button--secondary';
    anchor.href = link.href;
    anchor.textContent = link.label;
    actions.append(anchor);
  }

  wrapper.append(title, paragraph, actions);
  root.append(wrapper);

  updatePageMeta({ title: `${heading} — Gemeente Amsterdam demo` });
  setBreadcrumb(heading);
  focusElement(title);
}

export function buildLoadError({ root, retry }) {
  const alert = document.createElement('div');
  alert.className = 'alert';
  alert.setAttribute('role', 'alert');

  const title = document.createElement('h1');
  title.id = 'detail-title';
  title.textContent = 'De inhoud kon niet worden geladen';

  const text = document.createElement('p');
  text.textContent = 'Controleer de verbinding en probeer het opnieuw.';

  const button = document.createElement('button');
  button.className = 'button';
  button.type = 'button';
  button.textContent = 'Opnieuw proberen';
  button.addEventListener('click', retry);

  alert.append(title, text, button);
  root.replaceChildren(alert);
  root.setAttribute('aria-busy', 'false');
  focusElement(title);
}
