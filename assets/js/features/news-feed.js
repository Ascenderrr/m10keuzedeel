import { loadNews, loadNewsTags } from '../core/data-store.js';
import { filterNews, NEWS_TYPE_LABELS } from '../core/news.js';
import { formatDate } from '../core/format.js';
import { parseNewsState, buildNewsSearch } from '../core/url-state.js';
import { setBusy } from '../core/a11y.js';
import { createEmptyState, createLoadError } from '../components/empty-state.js';

function createNewsCard(item, tagLabels) {
  const article = document.createElement('article');
  article.className = 'card news-card';

  const visual = document.createElement('div');
  visual.className = `news-card__visual news-card__visual--${item.type}`;
  visual.setAttribute('aria-hidden', 'true');

  const body = document.createElement('div');
  body.className = 'news-card__body';

  const badge = document.createElement('p');
  badge.className = `badge news-card__badge news-card__badge--${item.type}`;
  badge.textContent = NEWS_TYPE_LABELS[item.type] ?? item.type;

  const meta = document.createElement('p');
  meta.className = 'news-card__meta';
  const time = document.createElement('time');
  time.dateTime = item.publishedAt;
  time.textContent = formatDate(item.publishedAt);
  meta.append(time, ` · ${item.stadsdeel}`);

  const title = document.createElement('h3');
  title.className = 'card__title';
  const link = document.createElement('a');
  link.href = `./bericht.html?slug=${encodeURIComponent(item.slug)}`;
  link.textContent = item.title;
  title.append(link);

  const excerpt = document.createElement('p');
  excerpt.className = 'card__summary';
  excerpt.textContent = item.excerpt;

  const tags = document.createElement('ul');
  tags.className = 'tag-list';
  tags.setAttribute('aria-label', 'Onderwerpen');
  for (const tag of item.tags ?? []) {
    const tagItem = document.createElement('li');
    tagItem.className = 'badge';
    tagItem.textContent = tagLabels.get(tag) ?? tag;
    tags.append(tagItem);
  }

  body.append(badge, meta, title, excerpt);
  if (tags.childElementCount > 0) body.append(tags);
  article.append(visual, body);
  return article;
}

export async function initNewsFeed(root = document) {
  const form = root.getElementById?.('news-filters') ?? root.querySelector('#news-filters');
  const type = root.getElementById?.('news-type') ?? root.querySelector('#news-type');
  const tag = root.getElementById?.('news-tag') ?? root.querySelector('#news-tag');
  const results = root.getElementById?.('news-results') ?? root.querySelector('#news-results');
  const status = root.getElementById?.('news-status') ?? root.querySelector('#news-status');
  const clear = root.getElementById?.('clear-news-filters') ?? root.querySelector('#clear-news-filters');

  if (!form || !type || !tag || !results) return;

  let items = [];
  let tags = [];
  let tagLabels = new Map();

  const apply = ({ announceReset = false } = {}) => {
    const matches = filterNews(items, { type: type.value, tag: tag.value });
    const search = buildNewsSearch({ type: type.value, tag: tag.value });
    const next = `${window.location.pathname}${search}`;
    if (`${window.location.pathname}${window.location.search}` !== next) {
      window.history.replaceState(null, '', next);
    }

    setBusy(results, true);
    results.replaceChildren();

    if (matches.length === 0) {
      results.append(
        createEmptyState({
          title: 'Geen berichten gevonden',
          text: 'Kies een ander type of onderwerp om meer berichten te zien.',
          actionLabel: 'Filters wissen',
          onAction: reset
        })
      );
      if (status) status.textContent = 'Geen berichten gevonden';
    } else {
      results.append(...matches.map((item) => createNewsCard(item, tagLabels)));
      if (status) {
        const count =
          matches.length === 1 ? '1 bericht gevonden' : `${matches.length} berichten gevonden`;
        status.textContent = announceReset ? `Filters gewist. ${count}` : count;
      }
    }

    setBusy(results, false);
  };

  const reset = () => {
    type.value = '';
    tag.value = '';
    apply({ announceReset: true });
    type.focus();
  };

  const load = async () => {
    setBusy(results, true);
    results.replaceChildren();
    try {
      [items, tags] = await Promise.all([loadNews(), loadNewsTags()]);
      tagLabels = new Map(tags.map((item) => [item.id, item.label]));

      const options = tags
        .slice()
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .map((item) => {
          const option = document.createElement('option');
          option.value = item.id;
          option.textContent = item.label;
          return option;
        });
      tag.append(...options);

      const initial = parseNewsState(window.location.search);
      type.value = NEWS_TYPE_LABELS[initial.type] ? initial.type : '';
      tag.value = tags.some((item) => item.id === initial.tag) ? initial.tag : '';

      apply();
    } catch (error) {
      console.error('News feed failed:', error);
      results.replaceChildren(
        createLoadError({
          title: 'Berichten konden niet worden geladen',
          text: 'Het nieuwsoverzicht is niet beschikbaar. Probeer het opnieuw.',
          onRetry: load
        })
      );
      setBusy(results, false);
    }
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    apply();
  });

  type.addEventListener('change', () => apply());
  tag.addEventListener('change', () => apply());
  clear?.addEventListener('click', reset);

  await load();
}
