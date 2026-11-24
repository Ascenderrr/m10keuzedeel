import { normalizeText } from './text.js';

export function filterServices(items, { query = '', categoryId = '' } = {}) {
  const needle = normalizeText(query);

  return items.filter((item) => {
    if (categoryId && item.categoryId !== categoryId) return false;
    if (!needle) return true;

    const haystack = normalizeText(
      [item.title, item.summary, ...(item.tags ?? [])].join(' ')
    );
    return haystack.includes(needle);
  });
}

export function featuredServices(items, limit = 4) {
  return items
    .filter((item) => item.featured)
    .slice()
    .sort((a, b) => (a.homeOrder ?? Number.MAX_SAFE_INTEGER) - (b.homeOrder ?? Number.MAX_SAFE_INTEGER))
    .slice(0, limit);
}
