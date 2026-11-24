import { loadServices, loadServiceCategories } from '../core/data-store.js';
import { formatDate } from '../core/format.js';
import { focusElement, setBusy } from '../core/a11y.js';
import { renderBodyBlocks } from '../components/body-blocks.js';
import {
  buildLoadError,
  renderNotFound,
  setBreadcrumb,
  updatePageMeta
} from '../features/detail-page.js';

export async function initServiceDetail() {
  const root = document.getElementById('detail-root');
  if (!root) return;

  const slug = (new URLSearchParams(window.location.search).get('slug') ?? '').trim();

  const load = async () => {
    setBusy(root, true);
    try {
      const [services, categories] = await Promise.all([
        loadServices(),
        loadServiceCategories()
      ]);

      const service = services.find((item) => item.slug === slug);
      if (!slug || !service) {
        renderNotFound({
          root,
          heading: 'Dienst niet gevonden',
          text: 'Deze dienst bestaat niet of de link is verouderd. Bekijk het volledige overzicht om de juiste dienst te vinden.',
          links: [
            { href: './regelen.html', label: 'Naar alle diensten' },
            { href: './index.html', label: 'Naar de homepage' }
          ]
        });
        return;
      }

      const category = categories.find((item) => item.id === service.categoryId);
      root.replaceChildren();

      const header = document.createElement('header');
      header.className = 'detail-header';

      if (category) {
        const eyebrow = document.createElement('p');
        eyebrow.className = 'eyebrow';
        eyebrow.textContent = category.label;
        header.append(eyebrow);
      }

      const title = document.createElement('h1');
      title.id = 'detail-title';
      title.tabIndex = -1;
      title.textContent = service.title;

      const lead = document.createElement('p');
      lead.className = 'detail-lead';
      lead.textContent = service.summary;

      header.append(title, lead);

      const meta = document.createElement('dl');
      meta.className = 'detail-meta';
      const rows = [
        ['Kosten', service.cost],
        ['Doorlooptijd', service.leadTime],
        ['Laatst bijgewerkt', formatDate(service.lastUpdated)]
      ];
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
      renderBodyBlocks(body, service.body);

      const aside = document.createElement('aside');
      aside.className = 'detail-aside';
      aside.setAttribute('aria-label', 'Aanvullende informatie');

      const callout = document.createElement('div');
      callout.className = 'callout';
      const calloutTitle = document.createElement('p');
      calloutTitle.className = 'callout__title';
      calloutTitle.textContent = 'Demonstratie';
      const calloutText = document.createElement('p');
      calloutText.textContent =
        'Deze website is een schoolproject. U kunt hier geen echte aanvraag doen of een afspraak maken.';
      callout.append(calloutTitle, calloutText);

      const back = document.createElement('a');
      back.className = 'button button--secondary';
      back.href = './regelen.html';
      back.textContent = 'Terug naar alle diensten';

      aside.append(callout, back);
      layout.append(body, aside);
      root.append(header, meta, layout);
      root.setAttribute('aria-busy', 'false');

      updatePageMeta({
        title: `${service.title} — Gemeente Amsterdam demo`,
        description: service.summary
      });
      setBreadcrumb(service.title);
      focusElement(title);
    } catch (error) {
      console.error('Service detail failed:', error);
      buildLoadError({ root, retry: load });
    }
  };

  await load();
}

export function init() {
  return initServiceDetail();
}
