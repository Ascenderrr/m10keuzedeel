import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { syncPage } from './layout-sync.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const partials = {
  header: await readFile(new URL('../partials/header.html', import.meta.url), 'utf8'),
  footer: await readFile(new URL('../partials/footer.html', import.meta.url), 'utf8')
};

const entries = await readdir(root, { withFileTypes: true });
const pages = entries.filter((entry) => entry.isFile() && entry.name.endsWith('.html'));

const drifted = [];
for (const page of pages) {
  const html = await readFile(new URL(`../${page.name}`, import.meta.url), 'utf8');
  if (syncPage(html, partials) !== html) drifted.push(page.name);
}

if (drifted.length > 0) {
  console.error('Layout drift found in:');
  for (const name of drifted) console.error(`- ${name}`);
  console.error('Run: npm run sync:layout');
  process.exit(1);
}

console.log(`Layout is in sync across ${pages.length} page(s).`);
