import test from 'node:test';
import assert from 'node:assert/strict';
import { replaceMarkedBlock, readMarkedBlock, syncPage } from '../../scripts/layout-sync.mjs';

const page =
  '<body><!-- header:start -->old<!-- header:end --><main></main><!-- footer:start -->old<!-- footer:end --></body>';

test('replaces only the marked block', () => {
  assert.equal(
    replaceMarkedBlock(page, 'header', '<header>new</header>'),
    '<body><!-- header:start --><header>new</header><!-- header:end --><main></main><!-- footer:start -->old<!-- footer:end --></body>'
  );
});

test('throws a named error when a marker is missing', () => {
  assert.throws(() => replaceMarkedBlock('<body></body>', 'header', 'x'), /header:start/);
});

test('reads the marked block content', () => {
  assert.equal(readMarkedBlock(page, 'header'), 'old');
});

test('syncs both blocks', () => {
  const out = syncPage(page, { header: 'H', footer: 'F' });
  assert.match(out, /header:start -->H<!-- header:end/);
  assert.match(out, /footer:start -->F<!-- footer:end/);
});
