import { loadNews, loadNewsTags } from '../core/data-store.js';
import { NEWS_TYPE_LABELS } from '../core/news.js';
import { formatDate } from '../core/format.js';
import { focusElement, setBusy } from '../core/a11y.js';
import { renderBodyBlocks } from '../components/body-blocks.js';
import {
  buildLoadError,
  createTagList,
  renderNotFound,
  setBreadcrumb,
  updatePageMeta
} from '../features/detail-page.js';

export async function initNewsDetail() {
  const root = document.getElementById('detail-root');
  if (!root) return;

  const slug = (new URLSearchParams(window.location.search).get('slug') ?? '').trim();

  const load = async () => {
    setBusy(root, true);
    try {
      const [items, tags] = await Promise.all([loadNews(), loadNewsTags()]);
      const item = items.find((entry) => entry.slug === slug);

      if (!slug || !item) {
        renderNotFound({
          root,
          heading: 'Bericht niet gevonden',
          text: 'Dit bericht bestaat niet of de link is verouderd. Bekijk het nieuwsoverzicht voor de laatste berichten.',
          links: [
            { href: './nieuws.html', label: 'Naar het nieuwsoverzicht' },
            { href: './index.html', label: 'Naar de homepage' }
          ]
        });
        return;
      }

      const tagLabels = new Map(tags.map((tag) => [tag.id, tag.label]));
      root.replaceChildren();

      const header = document.createElement('header');
      header.className = 'detail-header';

      const badge = document.createElement('p');
      badge.className = `badge news-card__badge news-card__badge--${item.type}`;
      badge.textContent = NEWS_TYPE_LABELS[item.type] ?? item.type;

      const title = document.createElement('h1');
      title.id = 'detail-title';
      title.tabIndex = -1;
      title.textContent = item.title;

      const lead = document.createElement('p');
      lead.className = 'detail-lead';
      lead.textContent = item.excerpt;

      header.append(badge, title, lead);

      const meta = document.createElement('dl');
      meta.className = 'detail-meta';
      const rows = [
        ['Gepubliceerd', formatDate(item.publishedAt)],
        item.updatedAt ? ['Bijgewerkt', formatDate(item.updatedAt)] : null,
        ['Stadsdeel', item.stadsdeel]
      ].filter(Boolean);

      for (const [term, value] of rows) {
        if (!value) continue;
        const group = document.createElement('div');
        const dt = document.createElement('dt');
        dt.textContent = term;
        const dd = document.createElement('dd');
        dd.textContent = value;
        group.append(dt, dd);
        meta.append(group);
      }

      const layout = document.createElement('div');
      layout.className = 'detail-layout';

      const body = document.createElement('div');
      body.className = 'detail-body';
      renderBodyBlocks(body, item.body);

      const aside = document.createElement('aside');
      aside.className = 'detail-aside';
      aside.setAttribute('aria-label', 'Aanvullende informatie');

      if (Array.isArray(item.tags) && item.tags.length > 0) {
        const tagsHeading = document.createElement('h2');
        tagsHeading.className = 'detail-aside__heading';
        tagsHeading.textContent = 'Onderwerpen';
        aside.append(tagsHeading, createTagList(item.tags, tagLabels));
      }

      const callout = document.createElement('div');
      callout.className = 'callout';
      const calloutTitle = document.createElement('p');
      calloutTitle.className = 'callout__title';
      calloutTitle.textContent = 'Demonstratie';
      const calloutText = document.createElement('p');
      calloutText.textContent =
        'Dit bericht is voorbeeldinhoud voor een schoolproject en geen officiële bekendmaking van de gemeente.';
      callout.append(calloutTitle, calloutText);

      const back = document.createElement('a');
      back.className = 'button button--secondary';
      back.href = './nieuws.html';
      back.textContent = 'Terug naar het nieuwsoverzicht';

      aside.append(callout, back);
      layout.append(body, aside);
      root.append(header, meta, layout);
      root.setAttribute('aria-busy', 'false');

      updatePageMeta({
        title: `${item.title} — Gemeente Amsterdam demo`,
        description: item.excerpt
      });
      setBreadcrumb(item.title);
      focusElement(title);
    } catch (error) {
      console.error('News detail failed:', error);
      buildLoadError({ root, retry: load });
    }
  };

  await load();
}

export function init() {
  return initNewsDetail();
}
