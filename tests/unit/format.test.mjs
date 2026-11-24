import test from 'node:test';
import assert from 'node:assert/strict';
import { formatDate } from '../../assets/js/core/format.js';

test('formats ISO dates in Dutch', () => {
  assert.equal(formatDate('2026-11-18'), '18 november 2026');
});

test('returns an empty string for invalid input', () => {
  assert.equal(formatDate('geen-datum'), '');
  assert.equal(formatDate('2026-02-31'), '');
  assert.equal(formatDate(''), '');
});
