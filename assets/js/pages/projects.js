import { loadJson } from '../core/data-store.js';
import { formatDate } from '../core/format.js';
import { setBusy } from '../core/a11y.js';
import { createLoadError } from '../components/empty-state.js';

export async function init() {
  const results = document.getElementById('project-results');
  if (!results) return;

  const load = async () => {
    setBusy(results, true);
    results.replaceChildren();
    try {
      const data = await loadJson('projects.json');
      const items = Array.isArray(data?.items) ? data.items : [];

      results.append(
        ...items.map((project) => {
          const card = document.createElement('article');
          card.className = 'card';

          const badge = document.createElement('p');
          badge.className = 'badge badge--brand';
          badge.textContent = project.status;

          const title = document.createElement('h3');
          title.className = 'card__title';
          title.textContent = project.title;

          const summary = document.createElement('p');
          summary.className = 'card__summary';
          summary.textContent = project.summary;

          const meta = document.createElement('p');
          meta.className = 'card__meta';
          meta.textContent = `${project.stadsdeel} · bijgewerkt ${formatDate(project.updatedAt)}`;

          card.append(badge, title, summary, meta);
          return card;
        })
      );
      setBusy(results, false);
    } catch (error) {
      console.error('Projects failed:', error);
      results.append(
        createLoadError({
          title: 'Projecten konden niet worden geladen',
          text: 'Het projectoverzicht is niet beschikbaar. Probeer het opnieuw.',
          onRetry: load
        })
      );
      setBusy(results, false);
    }
  };

  await load();
}
