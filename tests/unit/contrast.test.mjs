import test from 'node:test';
import assert from 'node:assert/strict';
import { contrastRatio, hexToRgb } from '../../scripts/contrast.mjs';

test('converts hex colours to RGB', () => {
  assert.deepEqual(hexToRgb('#EC0000'), { r: 236, g: 0, b: 0 });
});

test('charcoal on white meets AAA', () => {
  assert.ok(contrastRatio('#1a1a1a', '#ffffff') >= 7);
});

test('muted text on white meets AA', () => {
  assert.ok(contrastRatio('#595959', '#ffffff') >= 4.5);
});

test('brand red passes on white but not on the tinted surface', () => {
  assert.ok(contrastRatio('#ec0000', '#ffffff') >= 4.5);
  assert.ok(contrastRatio('#ec0000', '#f5f5f5') < 4.5);
});

test('strong red on the tinted surface meets AA', () => {
  assert.ok(contrastRatio('#c00000', '#f5f5f5') >= 4.5);
});

test('focus blue on white meets non-text contrast', () => {
  assert.ok(contrastRatio('#004699', '#ffffff') >= 3);
});

test('rejects malformed colours', () => {
  assert.throws(() => hexToRgb('red'), /Invalid hex/);
});
