import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

const INTERNAL_HTML = /href="([^"]+\.html(?:[?#][^"]*)?)"/g;
const SLUG_LINK = /href="([^"]*\?slug=[^"]*)"/g;

export function checkHtml(files) {
  const failures = [];
  const existing = new Set(files.map((file) => file.path));

  for (const file of files) {
    const { path, html } = file;
    const fail = (message) => failures.push(`${path}: ${message}`);

    if (!/<html[^>]*\blang="nl"/i.test(html)) fail('missing lang="nl"');

    const title = html.match(/<title>([\s\S]*?)<\/title>/i);
    if (!title || !title[1].trim()) fail('missing or empty <title>');

    if (!/<meta[^>]*name="description"[^>]*content="[^"]+"/i.test(html)) {
      fail('missing meta description');
    }

    const h1Count = (html.match(/<h1\b/gi) ?? []).length;
    if (h1Count !== 1) fail(`expected exactly one <h1>, found ${h1Count}`);

    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
    const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
    if (duplicates.length > 0) {
      fail(`duplicate id(s): ${[...new Set(duplicates)].join(', ')}`);
    }

    if (!/<!--\s*header:start\s*-->/.test(html) || !/<!--\s*header:end\s*-->/.test(html)) {
      fail('missing header layout markers');
    }
    if (!/<!--\s*footer:start\s*-->/.test(html) || !/<!--\s*footer:end\s*-->/.test(html)) {
      fail('missing footer layout markers');
    }

    if (!/<main[^>]*\bid="main-content"/i.test(html)) fail('missing main#main-content');
    if (!/class="skip-link"/.test(html) || !/href="#main-content"/.test(html)) {
      fail('missing skip link to #main-content');
    }

    for (const match of html.matchAll(/(?:src|href)="(https?:\/\/[^"]+)"/g)) {
      fail(`external asset URL: ${match[1]}`);
    }

    for (const match of html.matchAll(INTERNAL_HTML)) {
      const href = match[1];
      if (/^https?:|^\/\//.test(href)) continue;
      const target = href.split(/[?#]/)[0].replace(/^\.\//, '').replace(/^\//, '');
      if (target && !existing.has(target)) fail(`link to missing page: ${href}`);
    }

    for (const match of html.matchAll(SLUG_LINK)) {
      const href = match[1];
      const target = href.split('?')[0].replace(/^\.\//, '').replace(/^\//, '');
      if (target !== 'dienst.html' && target !== 'bericht.html') {
        fail(`?slug= link must target dienst.html or bericht.html: ${href}`);
      }
    }
  }

  return failures;
}

async function main() {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const entries = await readdir(root, { withFileTypes: true });
  const names = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.html'))
    .map((entry) => entry.name)
    .sort();

  const files = await Promise.all(
    names.map(async (name) => ({
      path: name,
      html: await readFile(new URL(`../${name}`, import.meta.url), 'utf8')
    }))
  );

  const failures = checkHtml(files);
  if (failures.length > 0) {
    for (const failure of failures) console.error(`FAIL ${failure}`);
    console.error(`${failures.length} HTML issue(s) across ${files.length} page(s).`);
    process.exit(1);
  }

  console.log(`HTML checks passed for ${files.length} page(s).`);
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  await main();
}
