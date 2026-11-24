import test from 'node:test';
import assert from 'node:assert/strict';
import { validateDataset } from '../../scripts/validate-data.mjs';

const categories = [{ id: 'reizen' }];
const base = {
  schemaVersion: 1,
  items: [
    {
      id: 'paspoort',
      slug: 'paspoort',
      title: 'Paspoort',
      summary: 'Vraag een paspoort aan.',
      categoryId: 'reizen',
      tags: [],
      featured: true,
      homeOrder: 1,
      icon: 'passport',
      cost: '€ 83,85',
      leadTime: '5 werkdagen',
      lastUpdated: '2026-11-01',
      body: [
        { type: 'paragraph', text: 'Tekst.' },
        { type: 'heading', level: 2, text: 'Kop' }
      ]
    }
  ]
};

test('accepts a valid dataset', () => {
  assert.deepEqual(validateDataset(base, { categories }), []);
});

test('rejects duplicate slugs', () => {
  const data = structuredClone(base);
  data.items.push({ ...structuredClone(base.items[0]), id: 'tweede' });
  assert.match(validateDataset(data, { categories }).join('\n'), /duplicate slug/i);
});

test('rejects an unknown category and a bad date', () => {
  const data = structuredClone(base);
  data.items[0].categoryId = 'bestaat-niet';
  data.items[0].lastUpdated = '01-11-2026';
  const errors = validateDataset(data, { categories }).join('\n');
  assert.match(errors, /unknown category/i);
  assert.match(errors, /ISO date/i);
});

test('rejects an unsupported body block', () => {
  const data = structuredClone(base);
  data.items[0].body.push({ type: 'html', text: '<b>x</b>' });
  assert.match(validateDataset(data, { categories }).join('\n'), /unsupported block/i);
});

test('validates category datasets', () => {
  const valid = { schemaVersion: 1, items: [{ id: 'x', label: 'X', order: 1 }] };
  assert.deepEqual(validateDataset(valid, { kind: 'categories' }), []);
  const invalid = { schemaVersion: 1, items: [{ id: 'x', label: 'X', order: '1' }] };
  assert.match(validateDataset(invalid, { kind: 'categories' }).join('\n'), /order/);
});
