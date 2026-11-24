import { readFile } from 'node:fs/promises';

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const BLOCK_TYPES = new Set(['paragraph', 'heading', 'list', 'callout']);
const NEWS_TYPES = new Set(['nieuws', 'werkzaamheden', 'besluit']);

const isNonEmptyString = (value) => typeof value === 'string' && value.trim().length > 0;

const isIsoDate = (value) => {
  if (typeof value !== 'string' || !ISO_DATE.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
};

function validateBody(body, at, errors) {
  if (!Array.isArray(body) || body.length === 0) {
    errors.push(`${at}.body must be a non-empty array`);
    return;
  }

  body.forEach((block, index) => {
    const blockAt = `${at}.body[${index}]`;
    if (!block || typeof block !== 'object' || Array.isArray(block)) {
      errors.push(`${blockAt} must be an object`);
      return;
    }

    if (!BLOCK_TYPES.has(block.type)) {
      errors.push(`${blockAt} unsupported block type: ${block.type}`);
      return;
    }

    if (block.type === 'heading') {
      if (!Number.isInteger(block.level) || block.level < 2 || block.level > 4) {
        errors.push(`${blockAt}.level must be 2, 3, or 4`);
      }
      if (!isNonEmptyString(block.text)) errors.push(`${blockAt}.text is required`);
      return;
    }

    if (block.type === 'list') {
      if (
        !Array.isArray(block.items) ||
        block.items.length === 0 ||
        block.items.some((item) => !isNonEmptyString(item))
      ) {
        errors.push(`${blockAt}.items must be a non-empty array of strings`);
      }
      return;
    }

    if (!isNonEmptyString(block.text)) errors.push(`${blockAt}.text is required`);
    if (block.type === 'callout' && block.title !== undefined && !isNonEmptyString(block.title)) {
      errors.push(`${blockAt}.title must be a non-empty string when present`);
    }
  });
}

function validateImage(image, at, errors) {
  if (image === undefined || image === null) return;
  if (typeof image !== 'object' || Array.isArray(image)) {
    errors.push(`${at}.image must be an object`);
    return;
  }
  if (!isNonEmptyString(image.src)) errors.push(`${at}.image.src is required`);
  if (!isNonEmptyString(image.alt)) errors.push(`${at}.image.alt is required`);
}

export function validateDataset(dataset, { categories = [], tags = [], kind = 'services' } = {}) {
  const errors = [];

  if (!dataset || typeof dataset !== 'object' || Array.isArray(dataset)) {
    return ['Dataset must be an object'];
  }
  if (dataset.schemaVersion !== 1) errors.push('schemaVersion must be 1');
  if (!Array.isArray(dataset.items)) return [...errors, 'items must be an array'];
  if (dataset.items.length === 0) errors.push('items must not be empty');

  const ids = new Set();
  const slugs = new Set();
  const categoryIds = new Set(categories.map((item) => item.id));
  const tagIds = new Set(tags.map((item) => item.id));

  dataset.items.forEach((item, index) => {
    const at = `items[${index}]`;
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      errors.push(`${at} must be an object`);
      return;
    }

    if (!isNonEmptyString(item.id)) errors.push(`${at}.id is required`);
    else if (ids.has(item.id)) errors.push(`${at}.id duplicate: ${item.id}`);
    else ids.add(item.id);

    if (kind === 'categories' || kind === 'tags' || kind === 'report-types') {
      if (!isNonEmptyString(item.label)) errors.push(`${at}.label is required`);
      if (kind !== 'report-types' && !Number.isInteger(item.order)) {
        errors.push(`${at}.order must be an integer`);
      }
      return;
    }

    if (!isNonEmptyString(item.slug)) errors.push(`${at}.slug is required`);
    else if (slugs.has(item.slug)) errors.push(`${at} duplicate slug: ${item.slug}`);
    else slugs.add(item.slug);

    if (!isNonEmptyString(item.title)) errors.push(`${at}.title is required`);

    if (kind === 'services') {
      if (!isNonEmptyString(item.summary)) errors.push(`${at}.summary is required`);
      if (!isNonEmptyString(item.categoryId)) {
        errors.push(`${at}.categoryId is required`);
      } else if (categories.length > 0 && !categoryIds.has(item.categoryId)) {
        errors.push(`${at}.categoryId unknown category: ${item.categoryId}`);
      }
      if (typeof item.featured !== 'boolean') errors.push(`${at}.featured must be a boolean`);
      if (!Number.isInteger(item.homeOrder)) errors.push(`${at}.homeOrder must be an integer`);
      if (!isNonEmptyString(item.icon)) errors.push(`${at}.icon is required`);
      if (!isNonEmptyString(item.cost)) errors.push(`${at}.cost is required`);
      if (!isNonEmptyString(item.leadTime)) errors.push(`${at}.leadTime is required`);
      if (!isIsoDate(item.lastUpdated)) {
        errors.push(`${at}.lastUpdated must be an ISO date (YYYY-MM-DD)`);
      }
      if (!Array.isArray(item.tags)) errors.push(`${at}.tags must be an array`);
    }

    if (kind === 'news') {
      if (!isNonEmptyString(item.excerpt)) errors.push(`${at}.excerpt is required`);
      if (!isIsoDate(item.publishedAt)) {
        errors.push(`${at}.publishedAt must be an ISO date (YYYY-MM-DD)`);
      }
      if (item.updatedAt !== undefined && !isIsoDate(item.updatedAt)) {
        errors.push(`${at}.updatedAt must be an ISO date (YYYY-MM-DD)`);
      }
      if (!NEWS_TYPES.has(item.type)) {
        errors.push(`${at}.type must be nieuws, werkzaamheden, or besluit`);
      }
      if (!isNonEmptyString(item.stadsdeel)) errors.push(`${at}.stadsdeel is required`);
      if (!Array.isArray(item.tags)) {
        errors.push(`${at}.tags must be an array`);
      } else if (tags.length > 0) {
        for (const tag of item.tags) {
          if (!tagIds.has(tag)) errors.push(`${at}.tags unknown tag: ${tag}`);
        }
      }
      validateImage(item.image, at, errors);
    }

    validateBody(item.body, at, errors);
  });

  return errors;
}

const readJson = async (name) => {
  try {
    return JSON.parse(await readFile(new URL(`../data/${name}`, import.meta.url), 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
};

const files = [
  'services.json',
  'service-categories.json',
  'news.json',
  'news-tags.json',
  'report-types.json'
];
const datasets = Object.fromEntries(
  await Promise.all(files.map(async (name) => [name, await readJson(name)]))
);

const categories = datasets['service-categories.json']?.items ?? [];
const tags = datasets['news-tags.json']?.items ?? [];

const checks = [
  ['services.json', 'services', { categories }],
  ['service-categories.json', 'categories', {}],
  ['news.json', 'news', { tags }],
  ['news-tags.json', 'tags', {}],
  ['report-types.json', 'report-types', {}]
];

let failed = 0;
for (const [name, kind, refs] of checks) {
  const dataset = datasets[name];
  if (!dataset) continue;

  const errors = validateDataset(dataset, { kind, ...refs });
  if (errors.length > 0) {
    failed += 1;
    console.error(`FAIL: ${name}`);
    for (const error of errors) console.error(`  - ${error}`);
  } else {
    console.log(`OK: ${name} (${dataset.items.length} items)`);
  }
}

if (failed > 0) {
  console.error(`${failed} dataset(s) failed validation.`);
  process.exit(1);
}

console.log('All datasets are valid.');
