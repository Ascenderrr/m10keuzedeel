import { createIcon } from './icon.js';

export function createServiceCard(service, { categoryLabel = '' } = {}) {
  const article = document.createElement('article');
  article.className = 'card service-card';

  const iconWrap = document.createElement('div');
  iconWrap.className = 'card__icon';
  iconWrap.append(createIcon(service.icon));

  const title = document.createElement('h3');
  title.className = 'card__title';
  const link = document.createElement('a');
  link.href = `./dienst.html?slug=${encodeURIComponent(service.slug)}`;
  link.textContent = service.title;
  title.append(link);

  const summary = document.createElement('p');
  summary.className = 'card__summary';
  summary.textContent = service.summary;

  const meta = document.createElement('div');
  meta.className = 'card__meta';

  if (categoryLabel) {
    const category = document.createElement('span');
    category.textContent = categoryLabel;
    meta.append(category);
  }

  if (service.cost) {
    const cost = document.createElement('span');
    cost.textContent = service.cost;
    meta.append(cost);
  }

  article.append(iconWrap, title, summary, meta);
  return article;
}
