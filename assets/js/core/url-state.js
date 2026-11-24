export function parseDirectoryState(search) {
  const params = new URLSearchParams(String(search ?? ''));
  return {
    query: (params.get('zoek') ?? '').trim(),
    categoryId: (params.get('categorie') ?? '').trim()
  };
}

export function parseNewsState(search) {
  const params = new URLSearchParams(String(search ?? ''));
  return {
    type: (params.get('type') ?? '').trim(),
    tag: (params.get('tag') ?? '').trim()
  };
}

export function buildNewsSearch({ type = '', tag = '' } = {}) {
  const params = new URLSearchParams();
  const trimmedType = String(type).trim();
  const trimmedTag = String(tag).trim();

  if (trimmedType) params.set('type', trimmedType);
  if (trimmedTag) params.set('tag', trimmedTag);

  const value = params.toString();
  return value ? `?${value}` : '';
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
