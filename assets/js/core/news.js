export const NEWS_TYPE_LABELS = {
  nieuws: 'Nieuws',
  werkzaamheden: 'Werkzaamheden',
  besluit: 'Besluit'
};

export function filterNews(items, { type = '', tag = '' } = {}) {
  return items
    .filter((item) => {
      if (type && item.type !== type) return false;
      if (tag && !(item.tags ?? []).includes(tag)) return false;
      return true;
    })
    .slice()
    .sort((a, b) => String(b.publishedAt ?? '').localeCompare(String(a.publishedAt ?? '')));
}
