import { readFile, writeFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { syncPage } from './layout-sync.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const partials = {
  header: await readFile(new URL('../partials/header.html', import.meta.url), 'utf8'),
  footer: await readFile(new URL('../partials/footer.html', import.meta.url), 'utf8')
};

const entries = await readdir(root, { withFileTypes: true });
const pages = entries.filter((entry) => entry.isFile() && entry.name.endsWith('.html'));

let changed = 0;
for (const page of pages) {
  const path = new URL(`../${page.name}`, import.meta.url);
  const html = await readFile(path, 'utf8');
  const next = syncPage(html, partials);
  if (next !== html) {
    await writeFile(path, next, 'utf8');
    changed += 1;
  }
}

console.log(`Synced ${pages.length} page(s); ${changed} changed.`);
