import { loadServices, loadServiceCategories } from '../core/data-store.js';
import { featuredServices } from '../core/services.js';
import { setBusy } from '../core/a11y.js';
import { createServiceCard } from '../components/card.js';

function renderLoadError(container, retry) {
  container.replaceChildren();
  container.setAttribute('aria-busy', 'false');

  const alert = document.createElement('div');
  alert.className = 'alert';
  alert.setAttribute('role', 'alert');

  const title = document.createElement('h3');
  title.textContent = 'Diensten konden niet worden geladen';

  const text = document.createElement('p');
  text.textContent = 'Controleer of de website via een lokale server wordt geopend en probeer het opnieuw.';

  const button = document.createElement('button');
  button.className = 'button';
  button.type = 'button';
  button.textContent = 'Opnieuw proberen';
  button.addEventListener('click', retry);

  alert.append(title, text, button);
  container.append(alert);
}

export async function init() {
  const container = document.getElementById('featured-services');
  if (!container) return;

  const load = async () => {
    setBusy(container, true);
    container.replaceChildren();

    try {
      const [services, categories] = await Promise.all([
        loadServices(),
        loadServiceCategories()
      ]);
      const labels = new Map(categories.map((category) => [category.id, category.label]));
      const featured = featuredServices(services, 4);

      container.replaceChildren(
        ...featured.map((service) =>
          createServiceCard(service, { categoryLabel: labels.get(service.categoryId) ?? '' })
        )
      );
      container.setAttribute('aria-busy', 'false');
    } catch (error) {
      console.error('Featured services failed:', error);
      renderLoadError(container, load);
    }
  };

  await load();
}
