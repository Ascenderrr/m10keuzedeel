# Gemeente Amsterdam demo — design

- **Date:** 2026-11-21
- **Status:** Draft for approval
- **Project:** M10 keuzedeel, vocational software development
- **Repository:** `m10keuzedeel`
- **Board:** [`keuzedeel`](https://trello.com/b/7lzCn17m/keuzedeel)

## 1. Intent and why

Build a credible, accessible municipal website for **Gemeente Amsterdam** as a vocational software development project. The site is evaluated by a client (the teacher) on usability, visual identity, technical quality, responsiveness, and strict legal accessibility.

The site is **100% client-side**: semantic HTML, modern CSS, vanilla ES modules, local JSON, and `localStorage`. There is no backend, CMS, database, authentication, payment flow, or external data API. The report form is a simulated citizen journey; submissions stay in the browser.

The visual identity is inspired by Amsterdam: crisp white surfaces, dark charcoal text, accessible Amsterdam red accents, clean sans-serif typography, and generous whitespace. It must feel trustworthy and municipal, not like a generic template.

## 2. Goals, non-goals, anti-goals

### Goals

- A deployable static multi-page site with:
  - accessible global header, navigation, mobile drawer, and search;
  - homepage hero and “Direct regelen” top tasks;
  - services directory with live search and category filtering;
  - services detail view;
  - news and works feed with tag/type filtering and detail view;
  - “Melding openbare ruimte” form with accessible validation, confirmation, and saved reports;
  - accessibility statement page.
- WCAG 2.1 AA compliance, plus WCAG 2.2 AA considerations where applicable.
- Lighthouse 95–100 across Performance, Accessibility, Best Practices, and SEO, verified with manual accessibility testing.
- A modular structure that can absorb new client requirements without rewrites.
- A Scrum board with ordered backlog, sprint backlog, user stories, and acceptance criteria.

### Non-goals

- Real municipal transactions, payments, authentication, or case processing.
- Real report submission by email or HTTP.
- A CMS or admin interface.
- Native mobile apps.
- Multi-language support in the first release.
- Dark mode in the first release.
- User accounts, notifications, or real-time updates.
- Server-side rendering, serverless functions, or a database.

### Anti-goals

- One monolithic JavaScript file or one giant CSS file.
- Content hardcoded in multiple places.
- A framework or build step that hides the vanilla HTML/CSS/JS being assessed.
- Accessibility treated as a final checklist rather than a design constraint.
- Fake official branding, fake contact details, or claims that the demo is an official municipal service.
- Infinite scroll, autoplaying carousels, heavy hero video, or motion that ignores `prefers-reduced-motion`.
- A “clickable div” card pattern or nested interactive controls.

## 3. Constraints

- **Frontend only.** No backend, database, CMS, or external API.
- **Local JSON** is the source for dynamic collections. No content is fetched from a remote service.
- **Dutch UI copy**, **English code comments and documentation**.
- **Static hosting.** The site must run from any static file server and be easy to deploy to GitHub Pages, Netlify, Vercel, or similar.
- **Modern browsers:** current Chrome, Edge, Firefox, and Safari; mobile and desktop viewports.
- **No official Amsterdam assets** unless the client supplies approved files. The default is an original wordmark and mark inspired by the city, plus a visible demo disclaimer.
- **Local server required for JSON.** Browsers block `fetch()` from `file://`; the README and demo instructions must state this clearly.

## 4. Approaches considered

### A. Zero-build static multi-page site — chosen

Plain HTML pages, shared CSS files, ES modules, and JSON fetched at runtime. No bundler, framework, or build step. Pages live at the repository root so relative paths and shared partials behave consistently on static hosts.

- **Pros:** the simplest possible deployment; source is exactly what runs; no dependency lock-in; easy for an assessor to inspect; excellent performance baseline; no toolchain to break.
- **Cons:** no minification or bundling; shared header/footer must be synchronized by a script; JSON requires a local server; URLs end in `.html`; no build-time data validation (mitigated by a validation script).
- **Mitigations:** flat page structure, `sync-layout`/`check-layout` scripts, zero-dependency data validation, ES modules with page-level dynamic imports, and a documented local preview command.

### B. Vite + vanilla multi-page site

Vite as dev server and production build, with a small HTML-include plugin for shared layout.

- **Pros:** dev server, minification, hashed assets, code splitting, clean build output.
- **Cons:** Node/npm required for development and deployment; adds a build step and configuration surface; the deliverable is `dist/`, not the source; unnecessary for a site of this size.

### C. Static site generator (Astro/Eleventy)

Build-time layouts and data handling.

- **Pros:** excellent for content-heavy sites with many pages.
- **Cons:** introduces a templating paradigm and framework concepts beyond the requested vanilla stack; overkill for 5–8 pages; harder to justify in a vocational assessment focused on HTML/CSS/JS fundamentals.

### Why A

The client explicitly chose a strictly frontend, zero-build approach. It keeps the project transparent, portable, and easy to inspect. The main weakness — duplicated layout — is solved with a lightweight, dependency-free synchronization script rather than a full build system. If the site later grows beyond roughly 10–12 pages, the same HTML, CSS, JSON, and module contracts can migrate to Vite without changing the content model.

## 5. Architecture

### 5.1 Pages and URLs

All pages live at the repository root. This keeps relative asset and data paths identical across pages, which is essential for a zero-build site deployed to a subpath such as a GitHub Pages project site.

| File | Purpose | Primary `h1` |
|---|---|---|
| `index.html` | Homepage, hero, top tasks | “Snel regelen voor uw stad” |
| `regelen.html` | Services directory, live search, category filter | “Regelen en aanvragen” |
| `dienst.html?slug=…` | Service detail view | Service title from JSON |
| `nieuws.html` | News and works feed, type/tag filters | “Nieuws en werkzaamheden” |
| `bericht.html?slug=…` | News detail view | Article title from JSON |
| `melding.html` | Report form, confirmation, saved reports | “Melding openbare ruimte” |
| `toegankelijkheid.html` | Accessibility statement | “Toegankelijkheid” |
| `404.html` | Not found | “Pagina niet gevonden” |
| `privacy.html` | Privacy note for local reports (Sprint 2/3) | “Privacy” |

Detail views use a query string rather than generated pages. This is a deliberate zero-build trade-off: one reusable renderer, no build step, and shareable URLs. Invalid slugs render a clear “not found” state; a static host cannot return a real 404 status for a client-rendered detail page, and the accessibility statement documents that limitation.

### 5.2 Folder structure

```text
/
├─ index.html
├─ regelen.html
├─ dienst.html
├─ nieuws.html
├─ bericht.html
├─ melding.html
├─ toegankelijkheid.html
├─ privacy.html                 # Sprint 2/3
├─ 404.html
├─ assets/
│  ├─ css/
│  │  ├─ tokens.css
│  │  ├─ base.css
│  │  ├─ layout.css
│  │  ├─ components.css
│  │  └─ pages/
│  │     ├─ home.css
│  │     ├─ services.css
│  │     ├─ news.css
│  │     ├─ report.css
│  │     ├─ detail.css
│  │     └─ accessibility.css
│  ├─ js/
│  │  ├─ main.js
│  │  ├─ core/
│  │  │  ├─ dom.js
│  │  │  ├─ data-store.js
│  │  │  ├─ storage.js
│  │  │  ├─ a11y.js
│  │  │  ├─ format.js
│  │  │  └─ url-state.js
│  │  ├─ components/
│  │  │  ├─ dialog.js
│  │  │  ├─ card.js
│  │  │  ├─ form-field.js
│  │  │  ├─ error-summary.js
│  │  │  └─ empty-state.js
│  │  ├─ features/
│  │  │  ├─ services-directory.js
│  │  │  ├─ news-feed.js
│  │  │  ├─ report-form.js
│  │  │  └─ detail-page.js
│  │  └─ pages/
│  │     ├─ home.js
│  │     ├─ services.js
│  │     ├─ service-detail.js
│  │     ├─ news.js
│  │     ├─ news-detail.js
│  │     └─ report.js
│  ├─ img/
│  └─ icons/
├─ data/
│  ├─ services.json
│  ├─ service-categories.json
│  ├─ news.json
│  ├─ news-tags.json
│  └─ report-types.json
├─ partials/
│  ├─ header.html
│  └─ footer.html
├─ docs/
│  ├─ architecture.md
│  ├─ accessibility.md
│  ├─ content-model.md
│  ├─ scrum.md
│  └─ superpowers/specs/
├─ tests/
│  └─ unit/
├─ scripts/
│  ├─ sync-layout.mjs
│  ├─ check-layout.mjs
│  ├─ validate-data.mjs
│  └─ check-contrast.mjs
├─ .github/workflows/ci.yml    # optional, Sprint 2/3
├─ package.json                # scripts only; no runtime dependencies
├─ README.md
└─ .editorconfig
```

`package.json` exists only for developer convenience (`npm run sync:layout`, `validate:data`, `test`). The site itself has no build step and no runtime dependencies. `serve` may be added as the only dev dependency for local preview, or the README can use `npx serve .` / VS Code Live Server.

### 5.3 Shared layout without a build step

- `partials/header.html` and `partials/footer.html` are the canonical fragments.
- Every page contains marker comments:

```html
<!-- header:start -->
...
<!-- header:end -->
```

- `scripts/sync-layout.mjs` replaces the content between markers in every root HTML page with the current partial. It fails loudly if a marker is missing.
- `scripts/check-layout.mjs` verifies that every page matches the partials and exits non-zero on drift. It runs in CI and before a release.
- The checked-in HTML is complete and static. There is no runtime layout injection and no JavaScript dependency for the header, footer, or navigation.
- `<body data-page="services">` drives page-specific JavaScript initialization and CSS active-state styling.
- `main.js` adds `aria-current="page"` to the matching navigation link. CSS uses `body[data-page="…"] .nav-…` for the visible active state, so a no-JS visitor still sees the current section.

This is a maintenance script, not a build system. The site can be served directly from the repository.

### 5.4 CSS architecture

Use native cascade layers to keep the cascade predictable:

```css
@layer reset, tokens, base, layout, components, pages, utilities;
```

- `tokens.css` — design tokens only.
- `base.css` — reset, typography, links, media, focus, skip link, visually hidden utilities, reduced motion, forced colors.
- `layout.css` — containers, section spacing, header/footer/nav/hero layout.
- `components.css` — buttons, cards, badges, forms, error summary, dialog, empty state, breadcrumbs, load-more.
- `pages/*.css` — page-specific overrides only.
- Mobile-first: base styles target small screens; `min-width` media queries add complexity.
- No `!important` except the reduced-motion reset and genuinely global utilities.
- Use `rem` for type and spacing; `clamp()` for fluid headings; avoid viewport-only font sizing.
- Test 320px reflow, 200% zoom, 400% zoom, text spacing, and Windows forced-colors mode.
- No dark mode in v1; it would require a second contrast audit.

Starting token set:

```css
:root {
  --color-bg: #ffffff;
  --color-surface: #f5f5f5;
  --color-text: #1a1a1a;          /* 17.4:1 on white */
  --color-text-muted: #595959;    /* 7.0:1 on white */
  --color-brand: #ec0000;         /* 4.6:1 on white; large accents only */
  --color-brand-strong: #c00000;  /* 6.48:1 on white; red text/buttons */
  --color-border: #d9d9d9;
  --color-focus: #004699;         /* 8.99:1 on white */
  --color-error: #b30000;         /* 7.2:1 on white */
  --color-success: #006b3c;
  --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --focus-width: 3px;
  --focus-offset: 2px;
  --motion-fast: 150ms;
  --motion-base: 220ms;
}
```

**Contrast rule:** `#EC0000` is acceptable for large accent shapes and large text on white, but only 4.22:1 on `#F5F5F5`. Use `#C00000` for red text and button backgrounds on tinted surfaces. Every pairing used in the UI is recorded with its ratio in `docs/accessibility.md`.

Focus style:

```css
:focus-visible {
  outline: var(--focus-width) solid var(--color-focus);
  outline-offset: var(--focus-offset);
}
```

Never remove focus outlines. On dark or red surfaces, use a light focus color with sufficient contrast.

### 5.5 JavaScript architecture

- `main.js` is the only shared entry point. It initializes layout behavior and dynamically imports the page module based on `document.body.dataset.page`.
- Page modules export `init()` and are loaded only on their page, keeping the homepage free of form and directory code.
- Shared behavior lives in `core/`; reusable UI pieces in `components/`; feature orchestration in `features/`.
- No global variables, no inline event handlers, no framework runtime.
- `type="module"` scripts are deferred by default; no render-blocking JavaScript.
- Use `textContent` and DOM APIs for all data and user input. Never build markup with `innerHTML` from JSON or form values.
- JSDoc typedefs document data shapes; core modules may use `// @ts-check` for editor-level type checking without a compiler.
- All async work has a visible loading, empty, error, and success state.
- A page module failure must not silently leave a blank region: log the error and show an accessible error state with a retry action.

```text
main.js
  ├─ layout init (mobile dialog, current nav, year)
  └─ dynamic import by data-page
       ├─ home.js          → featured services
       ├─ services.js      → services-directory.js
       ├─ service-detail.js→ detail-page.js (services.json)
       ├─ news.js          → news-feed.js
       ├─ news-detail.js   → detail-page.js (news.json)
       └─ report.js        → report-form.js
```

### 5.6 Data flow

1. The browser loads a complete static HTML shell: header, navigation, footer, headings, and intro copy.
2. `main.js` dynamically imports the page module.
3. `data-store.js` fetches the required JSON using `new URL('../../data/<file>.json', import.meta.url)`. Resolving from the module URL makes data loading independent of the page URL and deployment subpath.
4. The store caches promises, so multiple components requesting the same file share one request.
5. The feature module renders cards/details with DOM APIs and updates the URL state with `history.replaceState`.
6. The report form writes to `localStorage` and renders saved reports from the same store.
7. No data leaves the browser; there are no cookies, analytics, or third-party requests.

Error behavior:

- JSON fetch failure → visible alert, retry button, console error with the file name.
- Invalid slug → “not found” state with links back to the directory and homepage.
- `localStorage` unavailable or full → visible error; form data is preserved; no silent failure.
- Empty search/filter result → explanatory empty state with a clear-filters action.

### 5.7 Hosting and base paths

- All pages live at the root and use relative paths (`./assets/...`, `./data/...`), so the site works at a domain root or a GitHub Pages project subpath.
- JSON loading uses `import.meta.url` rather than page-relative paths.
- `404.html` must be self-contained or use paths that work at arbitrary missing URLs; this is handled separately because static hosts serve the 404 file at the requested path.
- Sprint 1 does **not** publish a public URL. It delivers production-like local verification and a documented deploy path. Host selection, a public URL, and indexability are deferred until the client explicitly authorizes them.
- When a host is approved, Netlify or Vercel (root hosting, simple 404 handling) or GitHub Pages (zero-cost subpath) are the candidates. The 404 and base-path notes above then apply.

## 6. Content and data model

### 6.1 Files

Static UI copy (headings, intros, labels, footer) lives in HTML. Dynamic collections live in JSON:

| File | Purpose |
|---|---|
| `data/services.json` | Service directory entries and detail content |
| `data/service-categories.json` | Category IDs, Dutch labels, display order |
| `data/news.json` | News and works items, including body blocks |
| `data/news-tags.json` | Tag IDs, Dutch labels, display order |
| `data/report-types.json` | Report categories for the form select |

This avoids the over-engineering of putting every UI string in JSON while keeping the content that changes regularly out of JavaScript.

### 6.2 `services.json`

```json
{
  "schemaVersion": 1,
  "items": [
    {
      "id": "paspoort-aanvragen",
      "slug": "paspoort-aanvragen",
      "title": "Paspoort aanvragen",
      "summary": "Maak een afspraak voor een nieuw paspoort.",
      "categoryId": "identiteit-en-reizen",
      "tags": ["paspoort", "reisdocument"],
      "featured": true,
      "homeOrder": 1,
      "icon": "passport",
      "cost": "€ 83,85",
      "leadTime": "5 werkdagen",
      "lastUpdated": "2026-11-01",
      "body": [
        { "type": "paragraph", "text": "U vraagt een paspoort persoonlijk aan bij een stadsloket." },
        { "type": "heading", "level": 2, "text": "Wat u meeneemt" },
        { "type": "list", "items": ["Een geldig identiteitsbewijs", "Een recente pasfoto"] }
      ]
    }
  ]
}
```

### 6.3 `news.json`

```json
{
  "schemaVersion": 1,
  "items": [
    {
      "id": "2026-11-jordaan-werkzaamheden",
      "slug": "werkzaamheden-jordaan",
      "title": "Werkzaamheden in de Jordaan",
      "excerpt": "Van 24 november tot 12 december wordt de straat opnieuw ingericht.",
      "publishedAt": "2026-11-18",
      "updatedAt": "2026-11-19",
      "type": "werkzaamheden",
      "stadsdeel": "Centrum",
      "tags": ["jordaan", "wegwerkzaamheden"],
      "image": {
        "src": "./assets/img/news/jordaan-werkzaamheden.webp",
        "alt": "Werklieden plaatsen nieuwe bestrating in de Jordaan."
      },
      "body": [
        { "type": "paragraph", "text": "De gemeente vervangt de bestrating en past de stoep aan." },
        { "type": "heading", "level": 2, "text": "Wat merkt u ervan?" },
        { "type": "list", "items": ["De straat is overdag afgesloten.", "Omwonenden houden toegang."] }
      ]
    }
  ]
}
```

### 6.4 `report-types.json`

```json
{
  "schemaVersion": 1,
  "items": [
    { "id": "afval", "label": "Afval en grofvuil" },
    { "id": "wegdek", "label": "Wegdek of stoep" },
    { "id": "straatverlichting", "label": "Straatverlichting" },
    { "id": "groen", "label": "Groen en bomen" },
    { "id": "anders", "label": "Anders" }
  ]
}
```

### 6.5 Content rules

- All user-visible text is Dutch; code identifiers, comments, and docs are English.
- Dates use ISO `YYYY-MM-DD` in JSON; display uses `Intl.DateTimeFormat('nl-NL')`.
- `id` and `slug` are unique, lowercase, and stable. Slugs are used in URLs; changing one breaks links, so add a redirect map if content is renamed.
- Body content is a small allowlist of block types: `paragraph`, `heading` (level 2–4), `list`, `callout`. No raw HTML.
- Images require meaningful `alt` text; decorative images use an empty alt and are marked as decorative in the data model if added later.
- No personal data in JSON.
- Service and news content is realistic placeholder copy for the demo; the client replaces JSON values without touching the UI.

### 6.6 Validation

`scripts/validate-data.mjs` is dependency-free and checks:

- top-level `schemaVersion` and `items` array;
- unique `id` and `slug` values;
- required non-empty strings;
- valid ISO dates;
- valid `categoryId` and tag references;
- allowed body block types and heading levels;
- image objects with `src` and `alt`;
- report type IDs unique.

The script exits non-zero on failure and is part of the pre-release checklist. Runtime code still handles malformed data gracefully; validation is not a substitute for error states.

## 7. Accessibility

### 7.1 Target

WCAG 2.1 AA is the legal baseline. WCAG 2.2 AA criteria are added where they apply:

- **2.4.11 Focus Not Obscured (Minimum)** — sticky header/dialog must not hide the focused element.
- **2.5.7 Dragging Movements** — avoid drag-only interactions.
- **2.5.8 Target Size (Minimum)** — 24×24 CSS px minimum; 44×44 px preferred.
- **3.2.6 Consistent Help** — help/contact appears in the same place on every page.
- **3.3.7 Redundant Entry** — form values are preserved on error; no re-entry of data already provided.
- **3.3.8 Accessible Authentication** — not applicable unless authentication is added later.
- **2.4.13 Focus Appearance** — treated as best practice (AAA) for a clearly visible focus ring.

### 7.2 Structure and navigation

- One `<header>`, one `<nav aria-label="Hoofdnavigatie">`, one `<main id="main-content" tabindex="-1">`, one `<footer>`.
- One `h1` per page; sections use `h2`; cards use `h3`. No skipped levels.
- Skip link “Direct naar de inhoud” is the first focusable element and becomes visible on focus.
- Mobile navigation uses a native `<dialog>` with a labelled heading, close button, Escape support, focus containment, and focus return to the trigger. The trigger has `aria-expanded` and `aria-controls`.
- The desktop and mobile navigation share one DOM structure; CSS and the dialog control presentation. No duplicate navigation with conflicting IDs.
- The current page is indicated visually with CSS via `body[data-page]` and programmatically with `aria-current="page"`.

### 7.3 Header, search, and cards

- Header search is a `<form role="search" action="./regelen.html" method="get">` with a real label and a `name="zoek"` field. The form is a plain GET form, so it submits without JavaScript; **applying the query to the list requires JavaScript**. Without JS, the directory shows its static intro and `<noscript>` notice, not a filtered list.
- The services directory renders results from local JSON and filters them client-side. This is a JavaScript requirement, not an optional enhancement; the static shell remains navigable.
- The URL remains the source of truth (`?zoek=…&categorie=…`).
- Search results update after a short debounce; the result count is announced through a `role="status"` / `aria-live="polite"` region. The region is not updated on every keystroke before rendering.
- `aria-busy="true"` is set on the results region while data renders.
- Empty state: “Geen diensten gevonden”, a short explanation, and a “Filters wissen” button.
- Cards use one heading link as the primary action. No nested interactive elements and no clickable container without a real link. Hover and `:focus-within` styles make the active card obvious.
- Icons are decorative inline SVG with `aria-hidden="true"`; if an icon carries unique meaning, visually hidden text is added.

### 7.4 Detail views

- `dienst.html?slug=…` and `bericht.html?slug=…` share a detail renderer.
- The page sets a unique `document.title`, renders a breadcrumb navigation, and moves focus to the `h1` after the content loads so screen-reader users are placed at the new content.
- Loading state is announced with `role="status"`; error/not-found state is announced and offers links back.
- Body blocks render semantic elements (`p`, `h2`/`h3`, `ul`, `aside`) from the allowlist; text is inserted with `textContent`.
- A static host cannot return a real HTTP 404 for a client-rendered missing slug; the accessibility statement documents this limitation.

### 7.5 Forms

The report form is the highest-risk component and gets the most rigor.

- `<form novalidate>` with HTML5 attributes (`required`, `type="email"`, `minlength`, `maxlength`) retained for semantics.
- Every field has a visible `<label>`; hints are linked with `aria-describedby`; errors are linked with `aria-describedby` and set `aria-invalid="true"`.
- Grouped choices use `<fieldset>` and `<legend>`.
- On submit with errors:
  - an error summary appears at the top, receives focus, and contains links to each invalid field;
  - each inline error explains what to do in Dutch;
  - values are preserved;
  - no error relies on colour alone.
- Validation is re-run on input after the first submit attempt, not aggressively on first blur.
- Required fields: report type, location, description, consent checkbox. Optional: name, email. Email is validated only when filled.
- Description: 10–1000 characters, with a visible hint. No live character-count announcement on every keystroke.
- On success:
  - the report is saved to `localStorage` with a versioned key and a generated reference;
  - the form is replaced by a confirmation panel whose heading receives focus;
  - the confirmation states clearly that the report was saved only on this device and was not sent to the municipality;
  - “Nieuwe melding” resets the form; “Bekijk mijn meldingen” moves focus to the saved list.
- Saved reports:
  - each entry shows type, location, date, description, simulated status, and a delete button;
  - delete uses a confirmation `<dialog>` and returns focus sensibly;
  - deletion is announced through a status region;
  - empty state explains that no reports are stored yet.
- `localStorage` is wrapped in `try/catch`; quota/private-mode failures show an error and keep the form data.
- No personal data is sent anywhere; the privacy note is visible in the form and footer.

### 7.6 Contrast, focus, and motion

- Text contrast: at least 4.5:1 for normal text and 3:1 for large text/UI components.
- Charcoal `#1A1A1A` on white is 17.4:1; muted `#595959` is 7.0:1.
- Amsterdam red `#EC0000` is 4.6:1 on white but 4.22:1 on `#F5F5F5`; use `#C00000` for red text/buttons on tinted surfaces. `#EC0000` is reserved for large accent shapes.
- Focus ring: 3px solid `#004699` with 2px offset on light surfaces; a light ring on dark/red surfaces. The ring must remain visible in forced-colors mode.
- Target sizes: 44×44px for primary buttons, links in navigation, icon buttons, and form controls; never below 24×24px.
- `prefers-reduced-motion: reduce` disables transitions/animations and smooth scrolling; no autoplay.
- No parallax, hover-only information, or motion that carries meaning.
- Text remains readable at 200% zoom and with increased text spacing.
- 320px viewport reflow without horizontal scrolling.

### 7.7 Testing

Automated:

- axe DevTools on every page and on dynamic states (empty, error, dialog open, form errors).
- Lighthouse mobile and desktop.
- HTML validation (W3C Nu checker or `html-validate` if added later).
- Unit tests for pure functions: text normalization, filtering, validation, date formatting, URL state.
- `validate:data` and `check:layout` in CI.

Manual:

- Keyboard-only pass: skip link, header, mobile dialog, search, filters, cards, form, error summary, delete dialog. Check focus order, visible focus, Escape, and focus return.
- Screen reader: NVDA with Firefox or Chrome; headings/landmarks lists; form error announcement; live-region counts; confirmation focus.
- 320px width, 200%/400% zoom, text-spacing bookmarklet.
- Windows forced-colors mode.
- Reduced-motion setting.
- Chrome, Edge, Firefox, and Safari; Playwright WebKit as a proxy where real Safari is unavailable.
- Cross-check the accessibility statement against the actual limitations.

### 7.8 Known limitation: JavaScript requirement

The header, navigation, footer, headings, and intro copy are static. The service directory, news feed, detail views, and saved reports require JavaScript because the brief requires local JSON rendering. A `<noscript>` notice explains this and points to the homepage and accessibility statement. The accessibility statement documents the limitation instead of hiding it.

This is the accepted baseline: there is no pre-rendered fallback list. If no-JS or SEO visibility of the dynamic collections becomes a client requirement, add a development-time pre-render step and revisit the content model; do not bolt a second, hand-maintained copy of the data onto the pages.

## 8. Performance, SEO, and quality

### Performance

- No framework runtime, no bundler, no render-blocking scripts.
- System font stack by default; if a brand font is later required, self-host a subset WOFF2 with `font-display: swap` and a matched fallback.
- SVG logo and icons; no icon fonts.
- No heavy hero image or video. The hero is typographic with a lightweight decorative SVG/CSS element.
- News images: WebP/AVIF, explicit `width`/`height` or `aspect-ratio`, `loading="lazy"` below the fold, `decoding="async"`.
- Reserve space for dynamic result regions to avoid layout shift.
- Page-specific JS is dynamically imported; the homepage does not load form code.
- Budgets: initial CSS ≤ 30 KB gzip, JS ≤ 50 KB gzip, LCP ≤ 2.5 s on mobile, CLS < 0.1, INP < 200 ms.
- No third-party scripts, analytics, or tracking pixels.

### SEO

- Unique `<title>` and `<meta name="description">` per page.
- `lang="nl"` on `<html>`.
- Descriptive link text; no “Lees meer” links without context.
- `robots.txt` and a sitemap are deferred until a public host and base URL are authorized.
- `404.html` with helpful links.
- Open Graph/Twitter metadata only once an absolute base URL exists; no fake official claims.
- JSON-LD using `Organization`/`WebSite` with a demo-disambiguating description, not `GovernmentOrganization` claiming official status.
- No `meta keywords`.
- Crawlable navigation, headings, and intro copy are static; the JSON-driven lists and detail views require JavaScript. This is the accepted limitation documented in the accessibility statement.

### Quality

- HTML validated; no duplicate IDs; no skipped heading levels.
- No console errors or warnings in production.
- CSS and JS organized by responsibility; no dead code.
- README documents local preview, data editing, layout sync, validation, and deployment.
- `docs/architecture.md`, `docs/accessibility.md`, `docs/content-model.md`, and `docs/scrum.md` stay current.
- Cross-browser smoke test before each review.

## 9. Scrum setup

**Cadence:** 2-week sprints. Sprint 1 starts on design approval; calendar dates are to be confirmed. The assessment/demo date is not yet known and is added when the client provides it. If the date turns out to be tight, rebalance the sprint scope rather than silently dropping the Definition of Done.

### 9.1 Lists

In order:

1. **Product Backlog** — ordered, uncommitted work.
2. **Sprint Backlog** — committed for the current sprint.
3. **In Progress** — WIP limit 2.
4. **Review / Testing** — code review, accessibility, cross-browser, content check.
5. **Done** — meets the Definition of Done.

Blocked work gets a `blocked` label and a comment; there is no permanent “Blocked” list. Sprint membership is represented by the Sprint Backlog list. At sprint close, unfinished cards return to the Product Backlog; Trello activity preserves the history.

### 9.2 Labels and card template

Labels: `setup` (blue), `feature` (green), `a11y` (purple), `content` (yellow), `testing` (orange), and `blocked` (red) exist on the board. The official MCP cannot create labels; a local REST server configured outside the repo created and applies them. Cards keep title prefixes for readability, and priority is expressed by backlog order, not colour.

A `[Reference] Board guide` card at the top of the Product Backlog holds the goal, links, cadence, and Definition of Done; neither connected MCP can update the board description.

Every card uses:

```markdown
**User story**
As a resident, I want ..., so that ...

**Acceptance criteria**
- [ ] ...
- [ ] ...

**Accessibility**
- [ ] ...

**Definition of Done**
- [ ] ...
```

Acceptance criteria are observable and testable. Accessibility checks are explicit, not implied.

### 9.3 Product Backlog epics

1. Foundation and design system.
2. Global shell, navigation, and search.
3. Homepage and top tasks.
4. Services directory and detail view.
5. News and works feed and detail view.
6. Report form, confirmation, and saved reports.
7. Accessibility and quality assurance.
8. Content, SEO, and deployment readiness.
9. Documentation and handover.

### 9.4 Sprint 1

**Sprint goal:** “A deployable, keyboard-accessible foundation with the global shell, homepage, and services directory; the design system and JSON pipeline proven.”

**Duration:** 2 weeks from design approval; calendar dates to be confirmed.

| ID | Card | Outcome |
|---|---|---|
| S1-01 | Project foundation | Zero-build structure, pages, scripts, README, Git setup |
| S1-02 | Design tokens | Colour, type, spacing, focus, motion tokens + contrast table |
| S1-03 | Shared shell | Header, nav, mobile dialog, footer, skip link, current-page state |
| S1-04 | Homepage | Hero + four “Direct regelen” cards from JSON |
| S1-05 | Services directory | Live search, category filter, URL state, live count, empty state, `<noscript>` notice |
| S1-06 | Data pipeline | Services/categories JSON + validation script + cached fetch |
| S1-07 | Accessibility baseline | Landmarks, headings, keyboard, focus, targets, reduced motion; axe pass |
| S1-08 | SEO and static quality | Meta, favicon, 404, JSON-LD, HTML validation; robots/sitemap deferred until a public URL is approved |
| S1-09 | Verification | Lighthouse, axe, cross-browser smoke, 320px/zoom checks |
| S1-10 | Deployment readiness | Production-like local verification, deploy instructions, host checklist; no public publish |
| S1-11 | Review and retrospective | Demo, backlog update, docs |

Board note: the Sprint Backlog is ordered by dependency — foundation, tokens, data, shell, homepage, services, audit, SEO, verification, deployment readiness, review — not by the numeric card ID.

Sprint 2 provisional: news feed/detail, report form, saved reports, accessibility statement, privacy note, automated axe/Playwright if useful. Sprint 3 provisional: quality/polish, full cross-browser and screen-reader audit, Lighthouse 95–100 verification, documentation and handover.

### 9.5 Definition of Ready

- User story and acceptance criteria are clear.
- Dependencies and data/content needs are identified.
- The card is small enough to finish within the sprint.
- Accessibility requirements are listed.
- No unresolved design decision blocks implementation.

### 9.6 Definition of Done

- Acceptance criteria met and demonstrated.
- Semantic HTML and heading order verified.
- Keyboard-only pass; visible focus; no focus traps; target sizes checked.
- axe reports zero serious/critical issues; Lighthouse 95+ with accessibility at 100 or documented exceptions.
- Responsive at 320/768/1280; 200% zoom; reduced motion; forced colors.
- Chrome, Edge, Firefox, and Safari smoke test; no console errors.
- Data validation and layout sync pass.
- Docs/README/board updated.
- No secrets, no external trackers, no unnecessary personal data.
- No public deployment without explicit client authorization.

### 9.7 Ceremonies and board hygiene

- **Sprint planning:** confirm goal, pull ordered cards into Sprint Backlog, split anything too large.
- **Daily/asynchronous check:** update card status after each work block; add blockers as comments.
- **Sprint review:** demo the increment against acceptance criteria; record feedback in the Product Backlog.
- **Retrospective:** one keep, one drop, one try; record in `docs/scrum.md`.
- New client requirements go to the Product Backlog first and are ordered; they do not silently enter an active sprint.
- The board is the single source of truth for work status; chat summaries link back to cards.

## 10. Risks and assumptions

- **Local JSON needs a server.** `file://` will not work. The README and demo instructions will state this; the recommended preview is `npx serve .` or VS Code Live Server.
- **No backend means no real submission.** The confirmation and footer must say the report stays in the browser. This is both an ethical and a usability requirement.
- **No-JS baseline is accepted.** The JSON-driven lists and detail views require JavaScript; the static shell and `<noscript>` notice explain this. No pre-rendered fallback list exists. If no-JS/SEO visibility becomes a requirement, add a development-time pre-render step rather than a hand-maintained duplicate.
- **No public deployment in Sprint 1.** The demo stays local until the client authorizes a host, URL, and indexability. A future public demo needs `noindex` and a visible disclaimer unless the client explicitly decides otherwise.
- **Assessment date unknown.** Two-week sprints are the default; rebalance scope when the date is confirmed rather than silently weakening the Definition of Done.
- **Official branding is not assumed.** The demo uses an original wordmark/mark and a visible disclaimer. If the client supplies approved assets and font licences, they can be swapped in through tokens/partials.
- **Content accuracy.** Service and news copy is realistic placeholder content for the demo; the client replaces JSON values. The site must not present it as official current information.
- **Safari testing.** Real Safari/iOS may require a device or BrowserStack; Playwright WebKit is a proxy, not proof.
- **Zero-build limits.** No minification, bundling, or build-time includes. The sync/check scripts and small asset budget mitigate this. If the site grows past ~10–12 pages, revisit Vite; the HTML/CSS/JSON/module contracts can migrate unchanged.
- **Flat URLs.** `.html` URLs are a trade-off for portability. A host rewrite or a later build step can provide clean URLs without changing content.
- **Scope will change.** The architecture keeps pages, data, and components independent so new sections can be added without rewriting existing features.

## 11. What is left to the builder

- Exact visual design: typography scale, hero composition, illustration/mark, card styling, spacing rhythm.
- Final Dutch copy for services, news, report types, and the accessibility statement, within the content rules.
- Host/domain selection when public deployment is authorized; Sprint 1 stays local.
- Whether to add Playwright/axe automation or rely on manual + Lighthouse in the first release.
- Whether `privacy.html` ships in Sprint 2 or Sprint 3.
- Icon set: custom SVG vs an open-source set with compatible licensing.
- Whether to use story points in addition to the ordered backlog.
- Implementation details of the layout sync/check scripts and data validator.
- Final dataset size and whether any service/news content needs to be split into per-item files later.

## 12. Approval

This document is the design for the zero-build static site. Approval means the approach, architecture, data model, accessibility strategy, and Scrum setup are accepted. The board can be populated from this design; product code starts only after approval, and the next step after approval is the implementation plan.
