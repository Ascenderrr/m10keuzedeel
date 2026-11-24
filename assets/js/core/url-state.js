export function parseDirectoryState(search) {
  const params = new URLSearchParams(String(search ?? ''));
  return {
    query: (params.get('zoek') ?? '').trim(),
    categoryId: (params.get('categorie') ?? '').trim()
  };
}

export function buildDirectorySearch({ query = '', categoryId = '' } = {}) {
  const params = new URLSearchParams();
  const trimmedQuery = String(query).trim();
  const trimmedCategory = String(categoryId).trim();

  if (trimmedQuery) params.set('zoek', trimmedQuery);
  if (trimmedCategory) params.set('categorie', trimmedCategory);

  const value = params.toString();
  return value ? `?${value}` : '';
}
