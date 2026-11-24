import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeText } from '../../assets/js/core/text.js';
import { filterServices, featuredServices } from '../../assets/js/core/services.js';

const items = [
  {
    id: 'a',
    title: 'Paspoort aanvragen',
    summary: 'Reisdocument',
    tags: ['paspoort'],
    categoryId: 'reizen',
    featured: true,
    homeOrder: 2
  },
  {
    id: 'b',
    title: 'Cafévergunning',
    summary: 'Horeca',
    tags: ['horeca'],
    categoryId: 'ondernemen',
    featured: true,
    homeOrder: 1
  },
  {
    id: 'c',
    title: 'Grofvuil',
    summary: 'Afval ophalen',
    tags: ['afval'],
    categoryId: 'schoon',
    featured: false,
    homeOrder: 3
  }
];

test('normalizes case, accents, and whitespace', () => {
  assert.equal(normalizeText('  CAFÉ   Vergunning '), 'cafe vergunning');
});

test('matches title, summary, and tags without case or accents', () => {
  assert.deepEqual(filterServices(items, { query: 'PASPOORT' }).map((item) => item.id), ['a']);
  assert.deepEqual(filterServices(items, { query: 'cafe' }).map((item) => item.id), ['b']);
  assert.deepEqual(filterServices(items, { query: 'afval' }).map((item) => item.id), ['c']);
});

test('combines query and category', () => {
  assert.deepEqual(
    filterServices(items, { query: 'aanvragen', categoryId: 'reizen' }).map((item) => item.id),
    ['a']
  );
  assert.deepEqual(filterServices(items, { query: 'aanvragen', categoryId: 'schoon' }), []);
});

test('returns featured items in home order', () => {
  assert.deepEqual(featuredServices(items).map((item) => item.id), ['b', 'a']);
});

test('handles empty and whitespace queries', () => {
  assert.equal(filterServices(items, { query: '   ' }).length, 3);
  assert.equal(filterServices(items).length, 3);
});
