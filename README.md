# Gemeente Amsterdam demo

A zero-build, 100% client-side municipal website built as an M10 vocational software-development project (K0722 Frontend). The frontend is deliberately independent of any backend: all content comes from local JSON and all behaviour runs in the browser.

> **Demo:** this site is a school project. It is not an official website of the Municipality of Amsterdam, it is not affiliated with the municipality, and it does not process real requests or reports.

## Purpose

The demo shows how a municipal website can be fast, accessible, and easy to extend without a framework or build step. It covers the resident journeys named in the briefing:

- find and filter services;
- read news and works;
- submit a report for the public space, with validation, confirmation, and local persistence;
- browse projects, vacancies, and help pages.

Everything is in Dutch. Code, comments, and documentation are in English.

## Stack

- Semantic HTML5, multi-page, flat URLs.
- Modern CSS: custom properties, cascade layers, grid, container-free responsive layout, `prefers-reduced-motion`, forced colors.
- Vanilla ES modules, lazy-loaded per page.
- Local JSON as the content source.
- `node:test` and small Node scripts for verification.
- No framework, bundler, CSS framework, CDN, web font, analytics, or runtime dependency.

## Requirements

- Node.js 24 or newer (only for scripts and tests)
- A static file server for local preview

## Preview

```bash
npx serve .
```

Open the printed URL. Do not open the HTML files with `file://`: browsers block `fetch()` of the local JSON files, and module scripts may be blocked by the origin policy.

Recommended checks while developing:

```bash
npm test
npm run validate:data
npm run check:layout
npm run check:contrast
npm run check:html
```

## Scripts

| Command | Purpose |
|---|---|
| `npm test` | Run unit tests with `node:test` |
| `npm run sync:layout` | Copy the canonical header/footer partials into every page |
| `npm run check:layout` | Fail when a page differs from the partials |
| `npm run validate:data` | Validate the data envelope and service/news/report-type datasets |
| `npm run check:contrast` | Check the documented colour pairings |
| `npm run check:html` | Check titles, descriptions, headings, IDs, links, layout markers, and external assets |

On Windows PowerShell, `npm` may be blocked by the execution policy. Run the scripts directly with `node`, for example `node scripts/check-html.mjs`, or call npm through `cmd /c`.

## Content

Content lives in `data/*.json`:

- `services.json` + `service-categories.json`
- `news.json` + `news-tags.json`
- `report-types.json`
- `projects.json`, `vacancies.json`

Edit the JSON, run `npm run validate:data`, and reload. Slugs are public URLs; do not rename one without a redirect. The shapes, block allowlist, and date rules are documented in `docs/content-model.md`.

Report type labels also exist in `assets/js/core/report.js` so saved reports keep a readable label when the dataset fails to load. Keep both files in sync.

## Structure

```
index.html, regelen.html, dienst.html, nieuws.html, bericht.html,
melding.html, projecten.html, werken-bij.html, contact.html,
toegankelijkheid.html, privacy.html, 404.html
partials/            canonical header and footer
assets/css/          tokens, base, layout, components, page styles
assets/js/
  main.js            page dispatcher
  core/              data, text, format, URL state, validation, storage
  components/        cards, icons, dialogs, forms, empty states
  features/          directory, news feed, detail page, report form
  pages/             one module per page
data/                JSON content
scripts/             sync, validate, contrast, HTML checks
tests/unit/          node:test suites
docs/                architecture, content model, accessibility, Scrum, plans, Sprint 0
```

See `docs/architecture.md` for the module graph and data flow.

## Accessibility

Target: WCAG 2.1 AA, plus the WCAG 2.2 AA items named in the design (focus not obscured, no drag-only interaction, 24×24 px minimum targets, consistent help, redundant entry). The site has a skip link, full keyboard access, visible focus, a native dialog for the mobile menu, accessible validation with an error summary, polite live regions, reduced-motion support, and forced-colors support.

Known limitations: the JSON-driven lists and detail views require JavaScript; a static host cannot return a real 404 status for an unknown detail slug; the demo processes nothing. Evidence and exceptions are in `docs/accessibility.md`.

## Deployment checklist

There is **no public deployment** in this phase. Do not publish a URL until the client explicitly authorizes a host, a domain, and indexability.

When that approval exists:

1. Run `npm test`, `npm run validate:data`, `npm run check:layout`, `npm run check:contrast`, and `npm run check:html`.
2. Serve the repository root over HTTPS with the directory structure unchanged.
3. Configure the host to serve `404.html` for unknown paths, with a real 404 status where the host supports it.
4. Keep all paths relative; a subdirectory base path works without changes.
5. Add `noindex` while the site is a demo unless the client decides otherwise.
6. Re-run axe and Lighthouse on the deployed URL, and record the results in `docs/accessibility.md`.
7. Never add analytics, tracking, or a real form endpoint without a privacy review.

## Project documents

- `docs/architecture.md` — page map, module graph, data flow, error states.
- `docs/content-model.md` — JSON shapes, body blocks, slugs, dates, validation.
- `docs/accessibility.md` — contrast table, keyboard map, test log, limitations.
- `docs/scrum.md` — sprint goal, scope, review, retrospective.
- `docs/sprint-0/README.md` — debrief, target groups, sitemap, wireframes, ERD, deepening plan, framework choice, AI accountability, learning goals, and the Go/No-Go.
- `docs/superpowers/specs/` and `docs/superpowers/plans/` — approved design and implementation plan.
