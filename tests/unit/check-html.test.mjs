import test from 'node:test';
import assert from 'node:assert/strict';
import { checkHtml } from '../../scripts/check-html.mjs';

const page = (body, { lang = 'nl', title = 'Titel', description = 'Beschrijving' } = {}) => `
<!doctype html>
<html lang="${lang}">
<head>
  <title>${title}</title>
  <meta name="description" content="${description}">
</head>
<body>
<!-- header:start --><!-- header:end -->
<main id="main-content">
  <a class="skip-link" href="#main-content">Direct naar de inhoud</a>
  ${body}
</main>
<!-- footer:start --><!-- footer:end -->
</body>
</html>`;

const valid = [
  { path: 'index.html', html: page('<h1>Welkom</h1><a href="./regelen.html">Regelen</a>') },
  { path: 'regelen.html', html: page('<h1>Regelen</h1>') }
];

test('accepts a valid page', () => {
  assert.deepEqual(checkHtml(valid), []);
});

test('rejects structural mistakes', () => {
  const broken = [
    {
      path: 'index.html',
      html: page('<h1>Een</h1><h1 id="dubbel">Twee</h1><p id="dubbel"></p>', { lang: 'en' })
    }
  ];
  const errors = checkHtml(broken).join('\n');
  assert.match(errors, /lang="nl"/);
  assert.match(errors, /exactly one <h1>/);
  assert.match(errors, /duplicate id/);
});

test('rejects broken links and external assets', () => {
  const broken = [
    {
      path: 'index.html',
      html: page(
        '<h1>Welkom</h1><a href="./bestaat-niet.html">Weg</a><a href="./regelen.html?slug=x">Fout</a><script src="https://example.com/x.js"></script>'
      )
    },
    { path: 'regelen.html', html: page('<h1>Regelen</h1>') }
  ];
  const errors = checkHtml(broken).join('\n');
  assert.match(errors, /missing page/);
  assert.match(errors, /slug/);
  assert.match(errors, /external asset/);
});
