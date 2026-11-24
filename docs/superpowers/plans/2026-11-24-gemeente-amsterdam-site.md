# Gemeente Amsterdam Demo Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete zero-build, client-side Gemeente Amsterdam demo site: shared shell, homepage, services directory and detail, news feed and detail, report form with saved reports, accessibility statement, privacy note, and 404.

**Architecture:** Static HTML shells at the repository root share header/footer partials synchronized by Node scripts. Vanilla ES modules fetch local JSON through a cached data store; pure logic is unit-tested with `node:test`. CSS uses cascade layers with page-specific files. No framework, bundler, runtime dependency, backend, or external service.

**Tech Stack:** HTML5, CSS3 (cascade layers, custom properties), ES2022 modules, Node 24 built-in test runner, zero runtime dependencies.

**Spec:** `docs/superpowers/specs/2026-11-21-gemeente-amsterdam-site-design.md`

## Global Constraints

- All user-visible copy is Dutch; code identifiers, comments, and docs are English.
- No backend, database, CMS, authentication, framework, build step, runtime dependency, analytics, cookie, or third-party request.
- All pages live at the repository root; assets use relative paths; JSON resolves through `new URL('../../../data/', import.meta.url)`.
- WCAG 2.1 AA baseline plus WCAG 2.2 AA items named in the spec; visible focus; 4.5:1 text contrast; 24×24 px minimum and 44×44 px preferred targets; `prefers-reduced-motion`; 320 px reflow.
- Never use `innerHTML` with JSON or user input. Build DOM nodes and set `textContent`.
- A visible demo disclaimer appears on every page: the site is not an official municipal website.
- Data stays in the browser. Reports are saved only in `localStorage` and are never sent anywhere.
- No public deployment, sitemap, or robots file in this plan.
- Work on `feat/gemeente-amsterdam-site`; never commit to `main`. Commit after every task with a conventional message.
- Every HTML page contains `<!-- header:start -->`/`<!-- header:end -->` and `<!-- footer:start -->`/`<!-- footer:end -->` markers.

## Review Focus

1. **Search normalization:** `"PASPOORT"`, `"café"` typed as `"cafe"`, and repeated spaces must still match the right service.
2. **URL state:** an unknown or stale `categorie` value must fall back to all services instead of rendering a blank directory.
3. **Detail slugs:** a missing, unknown, or malformed `slug` must render a not-found state with recovery links, never a blank page or raw error.
4. **Storage failure:** when `localStorage` is unavailable or full, the report form must keep every value and show an actionable error.
5. **Untrusted text:** service/news body text and every form value must render as text, never as executable markup.

Each is pinned by a test in the task that owns the code.

---

## File Structure

```text
/                         index, regelen, dienst, nieuws, bericht, melding,
                          toegankelijkheid, privacy, 404
assets/css/               tokens, base, layout, components, pages/*
assets/js/core/           dom, data-store, storage, a11y, format, text,
                          services, news, url-state, validation, report
assets/js/components/     dialog, card, body-blocks, form-field,
                          error-summary, empty-state
assets/js/features/       services-directory, news-feed, report-form,
                          detail-page
assets/js/pages/          home, services, service-detail, news,
                          news-detail, report
assets/img/               favicon.svg, mark.svg
data/                     services, service-categories, news, news-tags,
                          report-types
partials/                 header.html, footer.html
scripts/                  layout-sync, sync-layout, check-layout,
                          validate-data, contrast, check-contrast,
                          check-html
tests/unit/               *.test.mjs
docs/                     architecture, accessibility, content-model, scrum
```

---

### Task 1: Foundation and layout synchronization

**Files:**
- Create: `package.json`, `.editorconfig`, `.gitignore`, `README.md`
- Create: `scripts/layout-sync.mjs`, `scripts/sync-layout.mjs`, `scripts/check-layout.mjs`
- Create: `partials/header.html`, `partials/footer.html`
- Test: `tests/unit/layout-sync.test.mjs`

**Interfaces:**
- Produces: `replaceMarkedBlock(html: string, name: 'header'|'footer', partial: string): string`
- Produces: `readMarkedBlock(html: string, name: string): string`
- Produces: `syncPage(html: string, partials: {header: string, footer: string}): string`
- Produces: npm scripts `test`, `sync:layout`, `check:layout`, `validate:data`, `check:contrast`, `check:html`

- [ ] **Step 1: Write the failing test**

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { replaceMarkedBlock, syncPage } from '../../scripts/layout-sync.mjs';

const page = '<body><!-- header:start -->old<!-- header:end --><main></main><!-- footer:start -->old<!-- footer:end --></body>';

test('replaces only the marked block', () => {
  assert.equal(
    replaceMarkedBlock(page, 'header', '<header>new</header>'),
    '<body><!-- header:start --><header>new</header><!-- header:end --><main></main><!-- footer:start -->old<!-- footer:end --></body>'
  );
});

test('throws a named error when a marker is missing', () => {
  assert.throws(() => replaceMarkedBlock('<body></body>', 'header', 'x'), /header:start/);
});

test('syncs both blocks', () => {
  const out = syncPage(page, { header: 'H', footer: 'F' });
  assert.match(out, /header:start -->H<!-- header:end/);
  assert.match(out, /footer:start -->F<!-- footer:end/);
});
```

- [ ] **Step 2: Run it and confirm it fails**

Run: `node --test tests/unit/layout-sync.test.mjs`
Expected: FAIL, cannot find module `scripts/layout-sync.mjs`.

- [ ] **Step 3: Implement the sync tooling**

`replaceMarkedBlock` matches `<!-- name:start -->[\s\S]*?<!-- name:end -->`; on no match it throws `Missing <!-- name:start --> marker`. `readMarkedBlock` returns the inner content. `syncPage` applies both. `sync-layout.mjs` reads `partials/<name>.html`, rewrites every root `*.html`, and reports each file. `check-layout.mjs` compares and exits `1` listing drifted files.

`package.json`:

```json
{
  "name": "gemeente-amsterdam-demo",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "node --test tests/unit",
    "sync:layout": "node scripts/sync-layout.mjs",
    "check:layout": "node scripts/check-layout.mjs",
    "validate:data": "node scripts/validate-data.mjs",
    "check:contrast": "node scripts/check-contrast.mjs",
    "check:html": "node scripts/check-html.mjs"
  }
}
```

Create placeholder partials (`<header class="site-header">…</header>` and a minimal footer) so the scripts run; Task 4 replaces them. `.gitignore` covers `.DS_Store`, `Thumbs.db`, `node_modules/`, `.vscode/`, `*.log`. `README.md` states Node 24, `npx serve .`, and that `file://` cannot load JSON.

- [ ] **Step 4: Run the test and the sync check**

Run: `node --test tests/unit/layout-sync.test.mjs`
Expected: 3 passing.
Run: `node scripts/check-layout.mjs`
Expected: exit 0, “Layout is in sync” (no pages yet is acceptable; it must not crash).

- [ ] **Step 5: Commit**

```bash
git add package.json .editorconfig .gitignore README.md scripts tests partials
git commit -m "chore: add zero-build foundation and layout sync tooling"
```

---

### Task 2: Design tokens, base styles, and contrast checks

**Files:**
- Create: `assets/css/tokens.css`, `assets/css/base.css`, `docs/accessibility.md`
- Create: `scripts/contrast.mjs`, `scripts/check-contrast.mjs`
- Test: `tests/unit/contrast.test.mjs`

**Interfaces:**
- Produces: `hexToRgb(hex: string): {r: number, g: number, b: number}`
- Produces: `relativeLuminance(hex: string): number`
- Produces: `contrastRatio(a: string, b: string): number`
- Produces CSS custom properties consumed by every later CSS file.

- [ ] **Step 1: Write the failing test**

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { contrastRatio } from '../../scripts/contrast.mjs';

test('charcoal on white meets AAA', () => assert.ok(contrastRatio('#1a1a1a', '#ffffff') >= 7));
test('muted text on white meets AA', () => assert.ok(contrastRatio('#595959', '#ffffff') >= 4.5));
test('brand red passes on white but not on the tinted surface', () => {
  assert.ok(contrastRatio('#ec0000', '#ffffff') >= 4.5);
  assert.ok(contrastRatio('#ec0000', '#f5f5f5') < 4.5);
});
test('strong red on the tinted surface meets AA', () => assert.ok(contrastRatio('#c00000', '#f5f5f5') >= 4.5));
test('focus blue on white meets non-text contrast', () => assert.ok(contrastRatio('#004699', '#ffffff') >= 3));
```

- [ ] **Step 2: Run it and confirm it fails**

Run: `node --test tests/unit/contrast.test.mjs`
Expected: FAIL, cannot find `scripts/contrast.mjs`.

- [ ] **Step 3: Implement the palette and base styles**

`tokens.css` uses `@layer tokens` and defines: `--color-bg #ffffff`, `--color-surface #f5f5f5`, `--color-surface-strong #ececec`, `--color-text #1a1a1a`, `--color-text-muted #595959`, `--color-brand #ec0000`, `--color-brand-strong #c00000`, `--color-brand-soft #fdecec`, `--color-border #d9d9d9`, `--color-border-strong #767676`, `--color-focus #004699`, `--color-error #b30000`, `--color-success #006b3c`, `--color-on-dark #ffffff`, `--color-dark #1a1a1a`.

Add `--font-sans: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`; fluid sizes `--text-sm 0.875rem`, `--text-base 1rem`, `--text-lg clamp(1.125rem, 0.4vw + 1.05rem, 1.25rem)`, `--text-xl clamp(1.5rem, 1vw + 1.2rem, 2rem)`, `--text-2xl clamp(2rem, 2.2vw + 1.4rem, 2.75rem)`, `--text-hero clamp(2.5rem, 5vw + 1rem, 4.25rem)`; spacing `--space-1` through `--space-16` (4, 8, 12, 16, 24, 32, 48, 64 px); `--container 72rem`, `--measure 42rem`; radii `0.25/0.5/1rem`; `--shadow-sm`, `--shadow-md`; motion `150ms/220ms`; `--focus-width 3px`, `--focus-offset 2px`; `--header-height`; `--z-header 20`, `--z-dialog 100`.

`base.css` imports layers in order: `@layer reset, tokens, base, layout, components, pages, utilities;`. Include a compact reset, `html { scroll-padding-top: 8rem; }`, body typography, heading scale, `:focus-visible` ring, `.skip-link` (hidden until focus), `.visually-hidden`, `.container`, `.prose`, reduced-motion reset, and forced-colors fallbacks. Do not remove outlines.

`docs/accessibility.md` records each token pairing, ratio, and allowed use (body, muted, red large accent, red button, focus, error, on-dark).

`check-contrast.mjs` parses `assets/css/tokens.css` for `--color-*: #rrggbb`, checks the pairs above, prints a table, and exits non-zero on failure.

- [ ] **Step 4: Run the checks**

Run: `node --test tests/unit/contrast.test.mjs`
Expected: 5 passing.
Run: `node scripts/check-contrast.mjs`
Expected: exit 0 with every checked pair at or above its threshold.

- [ ] **Step 5: Commit**

```bash
git add assets/css/tokens.css assets/css/base.css docs/accessibility.md scripts/contrast.mjs scripts/check-contrast.mjs tests/unit/contrast.test.mjs
git commit -m "feat: add design tokens, base styles, and contrast checks"
```

---

### Task 3: Services data, validation, and pure core modules

**Files:**
- Create: `data/services.json`, `data/service-categories.json`
- Create: `scripts/validate-data.mjs`
- Create: `assets/js/core/data-store.js`, `text.js`, `services.js`, `format.js`, `url-state.js`
- Test: `tests/unit/data-validation.test.mjs`, `tests/unit/services.test.mjs`, `tests/unit/url-state.test.mjs`, `tests/unit/format.test.mjs`

**Interfaces:**
- Produces: `validateDataset(dataset: object, refs?: {categories?: {id: string}[], tags?: {id: string}[]}): string[]`
- Produces: `normalizeText(value: string): string`
- Produces: `filterServices(items: Service[], {query?: string, categoryId?: string}): Service[]`
- Produces: `featuredServices(items: Service[], limit = 4): Service[]`
- Produces: `formatDate(iso: string): string`
- Produces: `parseDirectoryState(search: string): {query: string, categoryId: string}`
- Produces: `buildDirectorySearch(state: {query?: string, categoryId?: string}): string`
- Produces: `loadJson(name: string): Promise<any>`, `loadServices()`, `loadServiceCategories()`

- [ ] **Step 1: Write the failing tests**

`data-validation.test.mjs`:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { validateDataset } from '../../scripts/validate-data.mjs';

const categories = [{ id: 'reizen' }];
const base = {
  schemaVersion: 1,
  items: [{
    id: 'paspoort', slug: 'paspoort', title: 'Paspoort', summary: 'Vraag een paspoort aan.',
    categoryId: 'reizen', tags: [], featured: true, homeOrder: 1, icon: 'passport',
    cost: '€ 83,85', leadTime: '5 werkdagen', lastUpdated: '2026-11-01',
    body: [{ type: 'paragraph', text: 'Tekst.' }, { type: 'heading', level: 2, text: 'Kop' }]
  }]
};

test('accepts a valid dataset', () => assert.deepEqual(validateDataset(base, { categories }), []));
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
```

`services.test.mjs`:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeText } from '../../assets/js/core/text.js';
import { filterServices, featuredServices } from '../../assets/js/core/services.js';

const items = [
  { id: 'a', title: 'Paspoort aanvragen', summary: 'Reisdocument', tags: ['paspoort'], categoryId: 'reizen', featured: true, homeOrder: 2 },
  { id: 'b', title: 'Cafévergunning', summary: 'Horeca', tags: ['horeca'], categoryId: 'ondernemen', featured: true, homeOrder: 1 },
  { id: 'c', title: 'Grofvuil', summary: 'Afval ophalen', tags: ['afval'], categoryId: 'schoon', featured: false, homeOrder: 3 }
];

test('normalizes case, accents, and whitespace', () => {
  assert.equal(normalizeText('  CAFÉ   Vergunning '), 'cafe vergunning');
});
test('matches title, summary, and tags without case or accents', () => {
  assert.deepEqual(filterServices(items, { query: 'PASPOORT' }).map(i => i.id), ['a']);
  assert.deepEqual(filterServices(items, { query: 'cafe' }).map(i => i.id), ['b']);
  assert.deepEqual(filterServices(items, { query: 'afval' }).map(i => i.id), ['c']);
});
test('combines query and category', () => {
  assert.deepEqual(filterServices(items, { query: 'aanvragen', categoryId: 'reizen' }).map(i => i.id), ['a']);
  assert.deepEqual(filterServices(items, { query: 'aanvragen', categoryId: 'schoon' }), []);
});
test('returns featured items in home order', () => {
  assert.deepEqual(featuredServices(items).map(i => i.id), ['b', 'a']);
});
```

`url-state.test.mjs`:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseDirectoryState, buildDirectorySearch } from '../../assets/js/core/url-state.js';

test('parses and trims directory state', () => {
  assert.deepEqual(parseDirectoryState('?zoek=%20paspoort%20&categorie=reizen'), { query: 'paspoort', categoryId: 'reizen' });
});
test('builds a stable query and omits empty values', () => {
  assert.equal(buildDirectorySearch({ query: 'paspoort', categoryId: 'reizen' }), '?zoek=paspoort&categorie=reizen');
  assert.equal(buildDirectorySearch({ query: '', categoryId: '' }), '');
});
test('round-trips encoded values', () => {
  const state = { query: 'café & bar', categoryId: 'horeca' };
  assert.deepEqual(parseDirectoryState(buildDirectorySearch(state)), state);
});
```

`format.test.mjs`:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { formatDate } from '../../assets/js/core/format.js';

test('formats ISO dates in Dutch', () => {
  assert.equal(formatDate('2026-11-18'), '18 november 2026');
});
test('returns an empty string for invalid input', () => {
  assert.equal(formatDate('geen-datum'), '');
});
```

- [ ] **Step 2: Run them and confirm they fail**

Run: `node --test tests/unit/data-validation.test.mjs tests/unit/services.test.mjs tests/unit/url-state.test.mjs tests/unit/format.test.mjs`
Expected: FAIL, missing modules.

- [ ] **Step 3: Implement the data and modules**

Create 5 categories: `identiteit-en-reizen` “Identiteit en reizen”, `parkeren-en-vervoer` “Parkeren en vervoer”, `afval-en-schoon` “Afval en schoon”, `wonen-en-verbouwen` “Wonen en verbouwen”, `zorg-en-ondersteuning` “Zorg en ondersteuning”. Each has `id`, `label`, `order`.

Create 9 services with realistic Dutch demo copy, unique `slug`, valid `categoryId`, 2–4 `tags`, `featured` on four items (`homeOrder` 1–4), an `icon` from `passport|car|trash|home|document|tree|calendar|care|check`, `cost`, `leadTime`, `lastUpdated`, and 3–5 body blocks including one heading and one list. No official claims; add a `callout` explaining the demo where useful.

`validateDataset` checks `schemaVersion === 1`, non-empty `items`, unique `id` and `slug`, required strings, `YYYY-MM-DD` dates that parse, known `categoryId`, known tags when refs are supplied, `featured` boolean, numeric `homeOrder`, and body blocks limited to `paragraph|heading|list|callout` with heading levels 2–4. Return an array of human-readable strings; the CLI prints `OK: <n> items` or each error and exits `1`.

`data-store.js` caches successful promises, deletes the cache entry on failure, throws `Kon <name> niet laden (<status>)`, and exposes typed loaders returning `dataset.items`. `text.js` uses `String(value).normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/\s+/g, ' ').trim()`. `services.js` filters on title, summary, tags, and category; `featuredServices` filters `featured`, sorts by `homeOrder`, and slices to `limit`. `format.js` uses `Intl.DateTimeFormat('nl-NL', {day:'numeric', month:'long', year:'numeric'})` at `T12:00:00` and returns `''` for invalid dates. `url-state.js` trims and encodes `zoek`/`categorie`; parsing never throws.

- [ ] **Step 4: Run the tests and the real-data validation**

Run: `node --test tests/unit`
Expected: all tests pass.
Run: `node scripts/validate-data.mjs`
Expected: `OK: 9 services` and `OK: 5 categories`, exit 0.

- [ ] **Step 5: Commit**

```bash
git add data assets/js/core scripts/validate-data.mjs tests/unit
git commit -m "feat: add services data, validation, and core utilities"
```

---

### Task 4: Shared shell, navigation, and page skeletons

**Files:**
- Modify: `partials/header.html`, `partials/footer.html`
- Create: `assets/css/layout.css`, `assets/css/components.css`
- Create: `assets/js/main.js`, `assets/js/core/a11y.js`, `assets/js/components/dialog.js`
- Create: `assets/img/mark.svg`, `assets/img/favicon.svg`
- Create page shells: `index.html`, `regelen.html`, `dienst.html`, `nieuws.html`, `bericht.html`, `melding.html`, `toegankelijkheid.html`, `privacy.html`, `404.html`

**Interfaces:**
- Produces: `initNavigation(): void`, `announce(message: string, region?: HTMLElement): void`, `focusElement(element: HTMLElement): void`
- Produces: `main.js` mapping `body[data-page]` to a page module whose default export is `init()`
- Produces: nav links with `data-nav="home|services|news|report|accessibility"`

- [ ] **Step 1: Build the canonical shell**

`partials/header.html` contains, in order: skip link to `#main-content`; demo bar with the exact text “Demo — deze site is een schoolproject en geen officiële website van de gemeente Amsterdam.”; `<header class="site-header">` with an original brand link (`mark.svg` + “Gemeente” / “Amsterdam” wordmark + a “Demo” badge), a 44 px menu button (`aria-expanded="false"`, `aria-controls="site-nav"`), one `<dialog id="site-nav" open>` containing a visually hidden `h2`, a close button, and `<nav aria-label="Hoofdnavigatie">` with links to `./regelen.html`, `./nieuws.html`, `./melding.html`, `./toegankelijkheid.html`; and one global search form (`role="search"`, `action="./regelen.html"`, `method="get"`, labelled `name="zoek"`, 44 px submit button). Add a `<noscript>` style that forces the nav visible and static so no-JS mobile users keep navigation.

`partials/footer.html` contains the inline SVG symbol sprite (`icon-arrow`, `icon-search`, `icon-menu`, `icon-close`, `icon-passport`, `icon-car`, `icon-trash`, `icon-home`, `icon-document`, `icon-tree`, `icon-calendar`, `icon-care`, `icon-check`, `icon-alert`), three link columns (Regelen, Nieuws, Over deze site), the demo disclaimer, a `data-year` span, and “Demo-project M10 · niet verbonden aan de gemeente Amsterdam.”

Page shells use `<html lang="nl">`, a unique title and meta description, `<body data-page="…">`, the two marker pairs, `<main id="main-content" tabindex="-1">`, one static `h1`, and `<script type="module" src="./assets/js/main.js"></script>`. Dynamic pages (`dienst`, `bericht`) use the static h1 `Dienst` / `Nieuwsbericht` and a `[data-detail-root]` region. `404.html` uses paths that work from any missing URL by referencing `./assets/…`; document the static-host caveat in the page copy.

- [ ] **Step 2: Implement layout and components CSS**

`layout.css` styles the demo bar, sticky header, brand, desktop nav, dialog drawer (`:modal`), search, page header, section rhythm, footer, and breadcrumbs. Use a 48em breakpoint. On desktop, `#site-nav[open]` is static and borderless; on mobile it is a right-side modal drawer with `::backdrop`, 44 px targets, and a reduced-motion-safe slide. `components.css` styles buttons (primary, secondary, ghost), cards, badges, form fields, selects, callouts, empty states, alerts, error summary, status text, and the service/news grids. Focus is always visible.

- [ ] **Step 3: Implement `main.js`, the nav dialog, and a11y helpers**

`main.js` sets `document.documentElement.dataset.js = 'true'`, initializes navigation, marks the current nav link with `aria-current="page"` from a map (`service-detail` → services, `news-detail` → news), sets the footer year, and dynamically imports the page module. On import failure it logs the error and renders an alert with a reload link inside `#main-content`; it never leaves a blank region. `dialog.js` adds `open` on desktop, removes it on mobile, toggles `showModal()`/`close()`, keeps `aria-expanded` in sync, closes on nav link click, and returns focus to the menu button. `a11y.js` sets text on a polite status region and focuses an element after making it programmatically focusable.

- [ ] **Step 4: Sync layout and verify the shell**

Run: `node scripts/sync-layout.mjs`
Run: `node scripts/check-layout.mjs`
Expected: all 9 pages in sync.
Run: `node scripts/check-html.mjs` if Task 9 has landed; otherwise check manually that every page has one h1 and both markers.
Manual: serve the root, verify the skip link, desktop nav, mobile drawer, Escape, focus return, search submission to `regelen.html?zoek=…`, and no console errors.

- [ ] **Step 5: Commit**

```bash
git add partials assets/css assets/js assets/img *.html
git commit -m "feat: add shared shell, navigation, and page skeletons"
```

---

### Task 5: Homepage featured services

**Files:**
- Create: `assets/js/pages/home.js`, `assets/js/components/card.js`
- Create: `assets/css/pages/home.css`
- Modify: `index.html`

**Interfaces:**
- Consumes: `loadServices()`, `featuredServices()`
- Produces: `createServiceCard(service: Service): HTMLElement`
- Produces: `renderFeaturedServices(container: HTMLElement, services: Service[]): void`

- [ ] **Step 1: Add the homepage content**

`index.html` gets a typographic hero (eyebrow, h1 “Snel regelen voor uw stad”, lead, primary link “Bekijk alle diensten”, secondary link “Melding openbare ruimte”), an original decorative SVG panel (three abstract crosses/canal-house shapes, `aria-hidden="true"`), a “Direct regelen” section with `h2` and `<div id="featured-services" aria-busy="true">`, a red CTA band for reports, and a short “Toegankelijk voor iedereen” band linking to the statement. No fake phone numbers or email addresses.

- [ ] **Step 2: Implement the card and page module**

`createServiceCard` builds `<article class="card service-card">` with a decorative `<svg><use href="#icon-…">`, `<h3><a href="./dienst.html?slug=…">`, the summary, and a meta line with category label and cost. It uses `textContent` only. `home.js` loads services, renders the first four featured items, sets `aria-busy="false"`, and on failure renders an alert with a retry button. `home.css` styles the two-column hero, visual panel, four-column card grid (1/2/4), CTA band, and section spacing.

- [ ] **Step 3: Verify in the browser**

Check at 320, 768, and 1280 px: no horizontal scroll, exactly four cards, correct link slugs, one h1, card headings are h3, focus ring visible on cards and buttons, and a forced fetch failure shows the retry state.

- [ ] **Step 4: Commit**

```bash
git add index.html assets/js/pages/home.js assets/js/components/card.js assets/css/pages/home.css
git commit -m "feat: build homepage hero and featured services"
```

---

### Task 6: Services directory and detail view

**Files:**
- Create: `assets/js/features/services-directory.js`, `assets/js/pages/services.js`
- Create: `assets/js/features/detail-page.js`, `assets/js/pages/service-detail.js`
- Create: `assets/js/components/body-blocks.js`, `assets/js/components/empty-state.js`
- Create: `assets/css/pages/services.css`, `assets/css/pages/detail.css`
- Modify: `regelen.html`, `dienst.html`

**Interfaces:**
- Produces: `initServicesDirectory(root?: Document): Promise<void>`
- Produces: `renderBodyBlocks(container: HTMLElement, blocks: BodyBlock[]): void`
- Produces: `createEmptyState({title, text, actionLabel, onAction}): HTMLElement`
- Produces: `initServiceDetail(): Promise<void>`

- [ ] **Step 1: Build the directory markup**

`regelen.html` has a static h1 and intro, a `role="search"` filter form with a labelled search input (`name="zoek"`, `type="search"`), a labelled category `<select name="categorie">` populated from JSON, a “Filters wissen” button, a polite result-count status, `<div id="service-results" aria-busy="true">`, and a `<noscript>` notice explaining that the list needs JavaScript and linking to the accessibility statement. No pre-rendered list.

- [ ] **Step 2: Implement the directory behavior**

`initServicesDirectory` loads services and categories, populates the select, reads `parseDirectoryState(location.search)`, and filters with `filterServices`. An unknown `categorie` is cleared. Search input is debounced at 150 ms; select changes and form submits apply immediately. Rendering updates the count (“1 dienst gevonden” / “n diensten gevonden” / “Geen diensten gevonden”), sets `aria-busy`, and calls `history.replaceState` with `buildDirectorySearch`. The empty state offers “Filters wissen”. Load failure renders an alert with a retry button. The clear action resets both controls, focuses the search input, and announces the reset.

- [ ] **Step 3: Implement the detail renderer**

`dienst.html` has a breadcrumb (`Home / Regelen / <span data-detail-crumb>`), a detail root with a loading status, and a `<noscript>` notice. `initServiceDetail` reads `slug`, loads services, and finds an exact match. Missing/unknown slug renders `h1` “Dienst niet gevonden”, a short explanation, and links to `regelen.html` and `index.html`, with focus on the h1. Success renders the title as the h1 (with `tabindex="-1"`), summary, a definition list for cost/lead time/last updated, body blocks via `renderBodyBlocks`, and a demo callout with a link back to the directory. It updates `document.title` and the meta description, sets the breadcrumb crumb, and focuses the h1. Body blocks support only `paragraph`, `heading` (2–4), `list`, and `callout`; unknown blocks are skipped. All text uses `textContent`.

- [ ] **Step 4: Verify behavior and edge cases**

Manual checks: `regelen.html`, `?zoek=paspoort`, `?categorie=parkeren-en-vervoer`, combined filters, unknown category, zero results, clear action, URL updates without reload, count announced, and keyboard order. For details: a valid slug, a missing slug, `?slug=bestaat-niet`, and a slug with markup characters. Confirm h1 focus, title update, breadcrumb, and recovery links.

- [ ] **Step 5: Commit**

```bash
git add regelen.html dienst.html assets/js/features assets/js/pages assets/js/components assets/css/pages
git commit -m "feat: add services directory and service detail view"
```

---

### Task 7: News feed and detail view

**Files:**
- Create: `data/news.json`, `data/news-tags.json`
- Create: `assets/js/core/news.js`, `assets/js/features/news-feed.js`, `assets/js/pages/news.js`
- Create: `assets/js/pages/news-detail.js`
- Create: `assets/css/pages/news.css`
- Modify: `assets/js/core/url-state.js`, `scripts/validate-data.mjs`, `nieuws.html`, `bericht.html`
- Test: `tests/unit/news.test.mjs`

**Interfaces:**
- Produces: `filterNews(items: NewsItem[], {type?: string, tag?: string}): NewsItem[]`
- Produces: `parseNewsState(search: string): {type: string, tag: string}`
- Produces: `buildNewsSearch(state: {type?: string, tag?: string}): string`
- Produces: `initNewsFeed(root?: Document): Promise<void>`, `initNewsDetail(): Promise<void>`

- [ ] **Step 1: Write the failing tests**

```js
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
  assert.deepEqual(filterNews(items, { type: 'werkzaamheden' }).map(i => i.id), ['1']);
  assert.deepEqual(filterNews(items, { tag: 'verkeer' }).map(i => i.id), ['2', '3']);
  assert.deepEqual(filterNews(items, { type: 'nieuws', tag: 'jordaan' }).map(i => i.id), ['2']);
});
test('sorts newest first', () => {
  assert.deepEqual(filterNews(items, {}).map(i => i.id), ['2', '1', '3']);
});
test('round-trips news URL state', () => {
  const state = { type: 'nieuws', tag: 'verkeer' };
  assert.deepEqual(parseNewsState(buildNewsSearch(state)), state);
  assert.equal(buildNewsSearch({}), '');
});
```

- [ ] **Step 2: Run it and confirm it fails**

Run: `node --test tests/unit/news.test.mjs`
Expected: FAIL, missing modules.

- [ ] **Step 3: Implement news data and feed**

Create 6 news items across `nieuws`, `werkzaamheden`, and `besluit`, with unique slugs, ISO dates, `stadsdeel`, 1–3 tags, excerpt, and body blocks. Add 6 tags (`jordaan`, `wegwerkzaamheden`, `verkeer`, `groen`, `participatie`, `besluiten`). Extend the validator to accept both service and news datasets without weakening service checks.

`filterNews` filters by exact type/tag and sorts `publishedAt` descending. The feed page has labelled type and tag selects, a polite count, an `aria-busy` results region, an empty state with “Filters wissen”, and URL state through `history.replaceState`. Cards show type badge, Dutch date, h3 link, excerpt, stadsdeel, and tags. No images are required; use a decorative type-coloured panel marked `aria-hidden="true"`.

- [ ] **Step 4: Implement the news detail**

`bericht.html` mirrors the service detail structure. Render title, publication and update dates, stadsdeel, type badge, tags, body blocks, and a back link. Missing/unknown slug renders “Bericht niet gevonden” with links to `nieuws.html` and `index.html`. Focus the h1, update title/meta description, and skip unknown blocks. Add `news.css` for the card visual, type badges, and the feed grid.

- [ ] **Step 5: Verify and commit**

Manual: each filter, combined filter, zero results, clear, URL reload, valid/invalid/missing slug, focus, and headings. Run `node scripts/validate-data.mjs`.

```bash
git add data/news.json data/news-tags.json assets/js/core/news.js assets/js/core/url-state.js assets/js/features/news-feed.js assets/js/pages/news.js assets/js/pages/news-detail.js assets/css/pages/news.css scripts/validate-data.mjs nieuws.html bericht.html tests/unit/news.test.mjs
git commit -m "feat: add news feed and news detail view"
```

---

### Task 8: Report form, saved reports, and privacy

**Files:**
- Create: `data/report-types.json`
- Create: `assets/js/core/validation.js`, `assets/js/core/report.js`, `assets/js/core/storage.js`
- Create: `assets/js/components/form-field.js`, `assets/js/components/error-summary.js`
- Create: `assets/js/features/report-form.js`, `assets/js/pages/report.js`
- Create: `assets/css/pages/report.css`
- Modify: `melding.html`, `privacy.html`
- Test: `tests/unit/validation.test.mjs`, `tests/unit/report.test.mjs`

**Interfaces:**
- Produces: `validateReport(values: ReportValues): {valid: boolean, errors: Record<string, string>}`
- Produces: `createReport(values: ReportValues, {now?: Date, id?: string}): Report`
- Produces: `loadReports(): Report[]`, `saveReport(report: Report): {ok: true} | {ok: false, error: string}`, `deleteReport(id: string): {ok: boolean, error?: string}`
- Produces: `setFieldError(field: HTMLElement, message: string): void`, `clearFieldError(field: HTMLElement): void`
- Produces: `showErrorSummary(container: HTMLElement, errors: {field: string, label: string, message: string}[]): void`

- [ ] **Step 1: Write the failing tests**

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { validateReport } from '../../assets/js/core/validation.js';
import { createReport } from '../../assets/js/core/report.js';

const valid = { type: 'afval', location: 'Prinsengracht 1', description: 'Er ligt grofvuil op de stoep.', name: '', email: '', consent: true };

test('accepts a complete report', () => assert.deepEqual(validateReport(valid), { valid: true, errors: {} }));
test('requires type, location, description, and consent', () => {
  const result = validateReport({ type: '', location: '', description: '', name: '', email: '', consent: false });
  assert.equal(result.valid, false);
  assert.deepEqual(Object.keys(result.errors).sort(), ['consent', 'description', 'location', 'type']);
});
test('enforces the description length and optional email', () => {
  assert.match(validateReport({ ...valid, description: 'kort' }).errors.description, /10/);
  assert.match(validateReport({ ...valid, description: 'x'.repeat(1001) }).errors.description, /1000/);
  assert.match(validateReport({ ...valid, email: 'geen-email' }).errors.email, /e-mailadres/i);
  assert.equal(validateReport({ ...valid, email: '' }).valid, true);
});
test('creates a versioned, human-readable report', () => {
  const report = createReport(valid, { now: new Date('2026-11-24T10:00:00Z'), id: 'test-id' });
  assert.equal(report.id, 'test-id');
  assert.match(report.reference, /^M-2026-[A-Z0-9]{4}$/);
  assert.equal(report.status, 'Ontvangen (demo)');
  assert.equal(report.typeLabel, 'Afval en grofvuil');
});
```

- [ ] **Step 2: Run them and confirm they fail**

Run: `node --test tests/unit/validation.test.mjs tests/unit/report.test.mjs`
Expected: FAIL, missing modules.

- [ ] **Step 3: Implement validation, report creation, and storage**

Validation rules: type required and known; location 3–120 characters; description 10–1000; consent true; name optional max 80; email optional and matching a conservative `^[^\s@]+@[^\s@]+\.[^\s@]+$`. Dutch messages name the fix, not just the rule. `createReport` resolves the type label from `data/report-types.json` (pass labels in or import a small map), generates `M-<year>-<4 base36 chars>` when no reference is supplied, and stores ISO `createdAt`. `storage.js` uses key `gemeente-demo:reports:v1`, catches every access, validates the parsed array, and returns actionable errors. Reports are never sent anywhere.

- [ ] **Step 4: Build the form and saved list**

`melding.html` has an h1, a demo/privacy callout, a `<form novalidate>` with: type select (required), location input (required, minlength 3, maxlength 120, hint), description textarea (required, minlength 10, maxlength 1000, hint), optional name, optional email, consent checkbox with explicit “alleen op dit apparaat” wording, and a submit button. Each field has a visible label, hint, and error paragraph. The saved-reports section has a heading, a polite status region, and an empty state.

On submit: validate; if invalid, render the error summary at the top, focus it, set `aria-invalid` and inline errors, preserve values. Revalidate on input after the first submit. On success: `saveReport`; if storage fails, show an alert and keep the form; if it succeeds, replace the form with a confirmation panel (h2 focused) that states the report was saved only on this device and not sent, plus “Nieuwe melding” and “Bekijk mijn meldingen”. Render the saved list with type, location, Dutch date, description, status, and a delete button. Delete opens a confirmation `<dialog>`; confirm removes the report, announces it, and moves focus to the list heading; cancel returns focus to the delete button. `privacy.html` explains localStorage, what is stored, that nothing is transmitted, how to delete, and that no cookies/analytics are used.

- [ ] **Step 5: Verify and commit**

Manual: empty submit, each invalid field, preserved values, valid submit, reload persistence, storage-disabled simulation, delete cancel/confirm, focus return, and heading order. Run `node --test tests/unit` and `node scripts/validate-data.mjs`.

```bash
git add data/report-types.json melding.html privacy.html assets/js/core assets/js/components assets/js/features/report-form.js assets/js/pages/report.js assets/css/pages/report.css tests/unit
git commit -m "feat: add accessible report form and saved reports"
```

---

### Task 9: Accessibility statement, 404, metadata, and static checks

**Files:**
- Modify: `toegankelijkheid.html`, `404.html`, all page `<head>`s
- Create: `scripts/check-html.mjs`
- Modify: `docs/accessibility.md`

**Interfaces:**
- Produces: `checkHtml(files: {path: string, html: string}[]): string[]`
- Produces: a zero-dependency `check:html` CLI that exits non-zero on violations.

- [ ] **Step 1: Implement the static HTML checks**

`check-html.mjs` verifies per page: `lang="nl"`, a non-empty `<title>`, a meta description, exactly one `<h1>`, no duplicate `id` values, both layout marker pairs, a `main#main-content`, a skip link, and no `http://` or `https://` asset URLs. It also checks that every internal `href` ending in `.html` points to an existing root file and that every `?slug=` link targets `dienst.html` or `bericht.html`. Print one line per failure and a summary; exit `1` on any failure.

- [ ] **Step 2: Write the accessibility statement and 404**

`toegankelijkheid.html` states the WCAG 2.1 AA target and the WCAG 2.2 items applied, the measures taken (semantic structure, keyboard, focus, contrast, targets, reduced motion, forms), known limitations (dynamic lists require JavaScript; client-rendered detail pages cannot return a real 404 status; the demo does not process real requests), the demo disclaimer, and the date `24 november 2026`. It must not claim official certification or a contact channel that does not exist.

`404.html` explains that the page is not found, links to the homepage, services, news, and accessibility statement, and notes that a static host may show this page without a real 404 status when a client-rendered detail URL is wrong.

- [ ] **Step 3: Add metadata and JSON-LD**

Every page gets a unique title and description, `theme-color`, the SVG favicon, and `meta name="robots" content="index,follow"` (no public deployment yet). `index.html` gets a small `WebSite` JSON-LD block naming “Gemeente Amsterdam demo”, explicitly describing it as an educational demo, not a government service. No Open Graph tags without an absolute URL.

- [ ] **Step 4: Run all static checks**

Run: `node scripts/check-html.mjs`
Expected: all pages pass, exit 0.
Run: `node scripts/check-layout.mjs`
Expected: in sync.
Run: `node scripts/validate-data.mjs`
Expected: all datasets valid.

- [ ] **Step 5: Commit**

```bash
git add toegankelijkheid.html 404.html *.html scripts/check-html.mjs docs/accessibility.md
git commit -m "feat: add accessibility statement, 404, and static quality checks"
```

---

### Task 10: Verification, documentation, and sprint close

**Files:**
- Create: `docs/architecture.md`, `docs/content-model.md`, `docs/scrum.md`
- Modify: `README.md`, `docs/accessibility.md`
- No production code changes except fixes found by verification.

- [ ] **Step 1: Write the project docs**

`README.md`: purpose, demo disclaimer, stack, local preview (`npx serve .`; `file://` does not work), scripts, content editing, deployment checklist, and the no-public-deploy rule. `architecture.md`: page map, module graph, data flow, error states, layout sync, and base-path rules. `content-model.md`: JSON shapes, body block allowlist, slug stability, date rules, and validation. `scrum.md`: sprint goal, scope, board flow, review/retro notes. `accessibility.md`: contrast table, keyboard map, target sizes, test log, and known limitations.

- [ ] **Step 2: Run the full automated suite**

Run: `node --test tests/unit`
Run: `node scripts/validate-data.mjs`
Run: `node scripts/check-layout.mjs`
Run: `node scripts/check-contrast.mjs`
Run: `node scripts/check-html.mjs`
Expected: all exit 0.

- [ ] **Step 3: Run browser verification**

Serve the root. Check every page at 320, 768, and 1280 px for reflow, heading order, focus visibility, target sizes, and console errors. Keyboard pass: skip link, header, mobile dialog (open, Escape, focus return), search, directory filters, cards, detail pages, form errors, confirmation, saved reports, delete dialog. Check reduced motion and forced colors. Run Lighthouse mobile and desktop on the homepage, services directory, and report form; target 95–100 in all categories. Record scores and any documented exception in `docs/accessibility.md`. Run axe on the static pages and on the directory empty/error states, the form error state, and the delete dialog; record zero serious/critical issues or the exceptions.

- [ ] **Step 4: Fix findings and re-run**

Fix only defects found by verification, then re-run the affected checks. Do not weaken a test or an accessibility rule to make a check pass.

- [ ] **Step 5: Update Trello and close the sprint**

Move finished cards from Sprint Backlog to Done with a comment linking the commit and verification evidence; leave anything incomplete in the Sprint Backlog with a blocker comment. Add the review/retro notes to `docs/scrum.md`. Do not archive the sprint list; the board keeps the history.

- [ ] **Step 6: Commit**

```bash
git add README.md docs
git commit -m "docs: add architecture, content model, scrum, and verification notes"
```

---

## Self-Review Notes

- **Spec coverage:** every page, data file, accessibility requirement, and verification step in the design maps to a task above. `privacy.html` ships with the report form. No public deployment, sitemap, robots, dark mode, or authentication is included, matching the non-goals.
- **Review Focus coverage:** search normalization (Task 3), URL fallback (Task 6), detail slugs (Tasks 6–7), storage failure (Task 8), untrusted text (Tasks 4, 6, 7, 8).
- **Type consistency:** `Service`, `NewsItem`, `Report`, and `ReportValues` are used consistently; `loadServices`/`loadNews` return arrays; `filterServices`/`filterNews` take the documented option objects; `buildDirectorySearch`/`buildNewsSearch` return a leading `?` or an empty string.
