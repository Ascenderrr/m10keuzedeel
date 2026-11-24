import { loadServices, loadServiceCategories } from '../core/data-store.js';
import { filterServices } from '../core/services.js';
import { parseDirectoryState, buildDirectorySearch } from '../core/url-state.js';
import { setBusy } from '../core/a11y.js';
import { createServiceCard } from '../components/card.js';
import { createEmptyState, createLoadError } from '../components/empty-state.js';

export async function initServicesDirectory(root = document) {
  const form = root.getElementById?.('service-filters') ?? root.querySelector('#service-filters');
  const search = root.getElementById?.('service-search') ?? root.querySelector('#service-search');
  const category = root.getElementById?.('service-category') ?? root.querySelector('#service-category');
  const results = root.getElementById?.('service-results') ?? root.querySelector('#service-results');
  const status = root.getElementById?.('results-status') ?? root.querySelector('#results-status');
  const clear = root.getElementById?.('clear-filters') ?? root.querySelector('#clear-filters');

  if (!form || !search || !category || !results) return;

  let services = [];
  let categories = [];
  let labels = new Map();
  let debounce = 0;

  const currentState = () => ({
    query: search.value,
    categoryId: category.value
  });

  const syncUrl = () => {
    const searchString = buildDirectorySearch(currentState());
    const next = `${window.location.pathname}${searchString}`;
    if (`${window.location.pathname}${window.location.search}` !== next) {
      window.history.replaceState(null, '', next);
    }
  };

  const apply = ({ focusResults = false, announceReset = false } = {}) => {
    const state = currentState();
    const matches = filterServices(services, state);

    syncUrl();
    setBusy(results, true);
    results.replaceChildren();

    if (matches.length === 0) {
      results.append(
        createEmptyState({
          title: 'Geen diensten gevonden',
          text: 'Probeer een andere zoekterm of kies een andere categorie.',
          actionLabel: 'Filters wissen',
          onAction: () => reset()
        })
      );
      if (status) status.textContent = 'Geen diensten gevonden';
    } else {
      results.append(
        ...matches.map((service) =>
          createServiceCard(service, { categoryLabel: labels.get(service.categoryId) ?? '' })
        )
      );
      if (status) {
        const count =
          matches.length === 1 ? '1 dienst gevonden' : `${matches.length} diensten gevonden`;
        status.textContent = announceReset ? `Filters gewist. ${count}` : count;
      }
    }

    setBusy(results, false);
    if (focusResults) results.focus?.();
  };

  const reset = () => {
    search.value = '';
    category.value = '';
    apply({ announceReset: true });
    search.focus();
  };

  const load = async () => {
    setBusy(results, true);
    results.replaceChildren();
    try {
      [services, categories] = await Promise.all([loadServices(), loadServiceCategories()]);
      labels = new Map(categories.map((item) => [item.id, item.label]));

      const options = categories
        .slice()
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .map((item) => {
          const option = document.createElement('option');
          option.value = item.id;
          option.textContent = item.label;
          return option;
        });

      category.append(...options);

      const initial = parseDirectoryState(window.location.search);
      const knownCategory = categories.some((item) => item.id === initial.categoryId);
      search.value = initial.query;
      category.value = knownCategory ? initial.categoryId : '';

      apply();
    } catch (error) {
      console.error('Services directory failed:', error);
      results.replaceChildren(
        createLoadError({
          title: 'Diensten konden niet worden geladen',
          text: 'De lijst met diensten is niet beschikbaar. Probeer het opnieuw.',
          onRetry: load
        })
      );
      setBusy(results, false);
    }
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    window.clearTimeout(debounce);
    apply();
  });

  search.addEventListener('input', () => {
    window.clearTimeout(debounce);
    debounce = window.setTimeout(() => apply(), 150);
  });

  category.addEventListener('change', () => {
    window.clearTimeout(debounce);
    apply();
  });

  clear?.addEventListener('click', reset);

  await load();
}
