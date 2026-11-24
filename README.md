# Gemeente Amsterdam demo

A zero-build, 100% client-side municipal website built as an M10 vocational software-development project.

> **Demo:** this site is a school project. It is not an official website of the Municipality of Amsterdam and it does not process real requests.

## Requirements

- Node.js 24 or newer (only for the maintenance scripts and tests)
- A static file server for local preview

## Preview

```bash
npx serve .
```

Open the printed local URL. Do not open the HTML files with `file://`: browsers block `fetch()` of the local JSON files.

## Scripts

| Command | Purpose |
|---|---|
| `npm test` | Run the unit tests with `node:test` |
| `npm run sync:layout` | Copy the canonical header/footer partials into every page |
| `npm run check:layout` | Fail when a page differs from the partials |
| `npm run validate:data` | Validate every JSON dataset |
| `npm run check:contrast` | Check the documented colour pairings |
| `npm run check:html` | Check titles, headings, IDs, links, and layout markers |

The site itself has no build step and no runtime dependencies. See `docs/architecture.md` for the structure and `docs/accessibility.md` for the accessibility notes.

## Content

Service, news, category, tag, and report-type content lives in `data/*.json`. Edit the JSON, run `npm run validate:data`, and reload the page. Slugs are part of public URLs; do not rename one without adding a redirect.
