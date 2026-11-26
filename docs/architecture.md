# Architecture

The site is a zero-build, multi-page static application. Every page is a real HTML file in the repository root; there is no bundler, framework, client-side router, or server code.

## Page map

| File | `data-page` | Purpose |
|---|---|---|
| `index.html` | `home` | Hero, four featured services, report CTA, accessibility band |
| `regelen.html` | `services` | Service directory with live search, category filter, URL state, empty/error states |
| `dienst.html` | `service-detail` | Detail view for one service, selected with `?slug=` |
| `nieuws.html` | `news` | News and works feed with type and tag filters |
| `bericht.html` | `news-detail` | Detail view for one news item, selected with `?slug=` |
| `melding.html` | `report` | Report form, confirmation panel, saved reports, delete dialog |
| `projecten.html` | `projects` | Project overview from `data/projects.json` |
| `werken-bij.html` | `jobs` | Vacancy overview from `data/vacancies.json` |
| `contact.html` | `contact` | Static help page with demo-only contact clarification |
| `toegankelijkheid.html` | `accessibility` | Accessibility statement and known limitations |
| `privacy.html` | — | Privacy statement for the report form and `localStorage` |
| `404.html` | — | Static not-found page, served by the host |

All URLs are flat and relative (`./regelen.html`). The site can be served from a repository root or any subdirectory as long as the directory structure is preserved. No absolute paths are used, so a project-site base path such as `/m10keuzedeel/` needs no configuration.

## Module graph

```
main.js
├── components/dialog.js        mobile navigation dialog
└── pages/<page>.js             loaded lazily from body[data-page]
    ├── core/data-store.js      fetch + schema check for every dataset
    ├── core/format.js          dates, currency, text helpers
    ├── core/text.js            normalization and search matching
    ├── core/a11y.js            live-region announcements, focus, busy state
    ├── core/url-state.js       read/write query parameters
    ├── core/news.js            news normalization and filtering
    ├── core/validation.js      report validation rules
    ├── core/report.js          report creation and reference format
    ├── core/storage.js         localStorage persistence for reports
    ├── components/*            cards, icons, body blocks, empty states, form fields, error summary
    └── features/*              directory, news feed, detail page, report form
```

`main.js` runs once per page:

1. Sets `documentElement.dataset.js = 'true'` so CSS can hide the `<noscript>` fallback only when scripts run.
2. Initializes the navigation dialog, `aria-current`, and the footer year.
3. Dynamically imports the module named by `body[data-page]` and calls its named `init()` export.
4. Catches initialization failures and renders a retry alert in `main`.

Only the current page's module and its dependencies are downloaded. Shared modules are fetched once and cached by the browser.

## Data flow

1. A page module calls `loadJson(name)` from `core/data-store.js`.
2. `loadJson` fetches `./data/<name>`, rejects non-2xx responses, and validates the top-level shape (`schemaVersion`, `items`).
3. Page-level normalizers (`core/news.js`, `core/report.js`) trim and copy values; rendering uses `textContent` only.
4. Lists and filters keep their state in the query string. On load, the page reads the query string, normalizes it, renders the results, and rewrites the URL with `history.replaceState`.
5. User input is debounced before filtering and before the URL update. Filter changes update `aria-busy` and a polite live region.
6. Reports are created from validated values, stored under `gemeente-demo:reports:v1`, and rendered from that array. Nothing leaves the browser.

Every dataset is optional at runtime: a failed fetch renders an inline alert with a retry button instead of breaking the page shell.

## Error states

| Failure | Behaviour |
|---|---|
| Dataset fetch fails | `aria-busy="false"`, alert with title, explanation, and retry button |
| Unknown service or news slug | Rendered not-found heading, explanation, and link back to the overview; document title and breadcrumb update |
| Missing `?slug=` | Same not-found state as an unknown slug |
| Invalid filter value | Ignored; the valid state is written back to the URL |
| Form validation fails | Error summary with links to fields, per-field messages, focus moves to the summary |
| `localStorage` full or blocked | Alert above the form, confirmation is not shown, nothing is stored |
| Page module throws | Global retry alert in `main` |

## Layout sync

`partials/header.html` and `partials/footer.html` are canonical. Each page carries the pair of markers:

```
<!-- header:start --> ... <!-- header:end -->
<!-- footer:start --> ... <!-- footer:end -->
```

`npm run sync:layout` replaces the content between the markers on every root HTML file. `npm run check:layout` fails when a page differs. Never edit the copied header or footer inside a page; edit the partial and sync. `<h1>`, intros, and page-specific `<head>` content stay in the page.

## CSS layers

`tokens.css` defines custom properties (colour, spacing, type, radii, shadows, layout). `base.css` resets, typography, and global accessibility rules. `layout.css` holds the shell, header, footer, and containers. `components.css` holds buttons, cards, badges, alerts, forms, and dialogs. `assets/css/pages/*.css` holds page-specific layout. All page CSS is wrapped in `@layer pages` so component rules keep precedence.

## Constraints

- No backend, database, authentication, payment, analytics, or external data service.
- No runtime dependency, CDN asset, web font, or remote image.
- `fetch()` requires HTTP; `file://` previews do not work.
- JavaScript is required for the JSON-driven lists and detail views. The header, navigation, static text, and `<noscript>` notices work without it.
