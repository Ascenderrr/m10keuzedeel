import test from 'node:test';
import assert from 'node:assert/strict';
import { parseDirectoryState, buildDirectorySearch } from '../../assets/js/core/url-state.js';

test('parses and trims directory state', () => {
  assert.deepEqual(parseDirectoryState('?zoek=%20paspoort%20&categorie=reizen'), {
    query: 'paspoort',
    categoryId: 'reizen'
  });
});

test('builds a stable query and omits empty values', () => {
  assert.equal(
    buildDirectorySearch({ query: 'paspoort', categoryId: 'reizen' }),
    '?zoek=paspoort&categorie=reizen'
  );
  assert.equal(buildDirectorySearch({ query: '', categoryId: '' }), '');
});

test('round-trips encoded values', () => {
  const state = { query: 'café & bar', categoryId: 'horeca' };
  assert.deepEqual(parseDirectoryState(buildDirectorySearch(state)), state);
});

test('never throws on malformed input', () => {
  assert.deepEqual(parseDirectoryState('%%%'), { query: '', categoryId: '' });
});
