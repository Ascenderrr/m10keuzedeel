import { loadJson } from '../core/data-store.js';
import { formatDate } from '../core/format.js';
import { setBusy } from '../core/a11y.js';
import { createLoadError } from '../components/empty-state.js';

export async function init() {
  const results = document.getElementById('vacancy-results');
  if (!results) return;

  const load = async () => {
    setBusy(results, true);
    results.replaceChildren();
    try {
      const data = await loadJson('vacancies.json');
      const items = Array.isArray(data?.items) ? data.items : [];

      results.append(
        ...items.map((vacancy) => {
          const card = document.createElement('article');
          card.className = 'card';

          const title = document.createElement('h3');
          title.className = 'card__title';
          title.textContent = vacancy.title;

          const summary = document.createElement('p');
          summary.className = 'card__summary';
          summary.textContent = vacancy.summary;

          const meta = document.createElement('dl');
          meta.className = 'vacancy-meta';
          const rows = [
            ['Uren', vacancy.hours],
            ['Salaris', vacancy.salary],
            ['Standplaats', vacancy.location],
            ['Sluit', formatDate(vacancy.closesAt)]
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

          const note = document.createElement('p');
          note.className = 'card__meta';
          note.textContent = 'Solliciteren kan niet via deze demo.';

          card.append(title, summary, meta, note);
          return card;
        })
      );
      setBusy(results, false);
    } catch (error) {
      console.error('Vacancies failed:', error);
      results.append(
        createLoadError({
          title: 'Vacatures konden niet worden geladen',
          text: 'Het vacatureoverzicht is niet beschikbaar. Probeer het opnieuw.',
          onRetry: load
        })
      );
      setBusy(results, false);
    }
  };

  await load();
}
