import test from 'node:test';
import assert from 'node:assert/strict';
import { filterNews } from '../../assets/js/core/news.js';
import { parseNewsState, buildNewsSearch } from '../../assets/js/core/url-state.js';

const items = [
  { id: '1', type: 'werkzaamheden', tags: ['jordaan'], publishedAt: '2026-11-18' },
  { id: '2', type: 'nieuws', tags: ['jordaan', 'verkeer'], publishedAt: '2026-11-20' },
  { id: '3', type: 'besluit', tags: ['verkeer'], publishedAt: '2026-11-10' }
];

test('filters news by type and tag', () => {
  assert.deepEqual(filterNews(items, { type: 'werkzaamheden' }).map((item) => item.id), ['1']);
  assert.deepEqual(filterNews(items, { tag: 'verkeer' }).map((item) => item.id), ['2', '3']);
  assert.deepEqual(filterNews(items, { type: 'nieuws', tag: 'jordaan' }).map((item) => item.id), ['2']);
});

test('sorts newest first', () => {
  assert.deepEqual(filterNews(items, {}).map((item) => item.id), ['2', '1', '3']);
});

test('round-trips news URL state', () => {
  const state = { type: 'nieuws', tag: 'verkeer' };
  assert.deepEqual(parseNewsState(buildNewsSearch(state)), state);
  assert.equal(buildNewsSearch({}), '');
});
