const DATA_ROOT = new URL('../../../data/', import.meta.url);
const cache = new Map();

export function loadJson(name) {
  if (!cache.has(name)) {
    const request = fetch(new URL(name, DATA_ROOT))
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Kon ${name} niet laden (${response.status})`);
        }
        return response.json();
      })
      .catch((error) => {
        cache.delete(name);
        throw error;
      });

    cache.set(name, request);
  }

  return cache.get(name);
}

const loadItems = async (name) => {
  const data = await loadJson(name);
  if (!data || !Array.isArray(data.items)) {
    throw new Error(`Ongeldige data in ${name}: items ontbreekt`);
  }
  return data.items;
};

export const loadServices = () => loadItems('services.json');
export const loadServiceCategories = () => loadItems('service-categories.json');
export const loadNews = () => loadItems('news.json');
export const loadNewsTags = () => loadItems('news-tags.json');
export const loadReportTypes = () => loadItems('report-types.json');
