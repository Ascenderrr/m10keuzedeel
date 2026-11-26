# Content model

All content lives in `data/*.json` and is fetched at runtime. There is no CMS and no build step. Edit a file, run `npm run validate:data`, and reload the page.

Every dataset has the same envelope:

```json
{
  "schemaVersion": 1,
  "items": []
}
```

`schemaVersion` must be `1`. `items` must be a non-empty array. IDs and slugs must be unique within a dataset. The loader rejects a response that does not match the envelope.

## Services

`data/services.json` — 9 items. Labels for `categoryId` live in `data/service-categories.json`.

| Field | Type | Rules |
|---|---|---|
| `id` | string | Stable internal ID, unique |
| `slug` | string | Public URL value, unique, lowercase kebab-case |
| `title` | string | Required |
| `summary` | string | Required, one or two sentences |
| `categoryId` | string | Must exist in `service-categories.json` |
| `tags` | string[] | Free-form search terms |
| `featured` | boolean | Required; featured items appear on the homepage |
| `homeOrder` | integer | Required; lower numbers come first |
| `icon` | string | One of the sprite IDs in the header partial |
| `cost` | string | Display text, for example `€ 83,85` or `Gratis` |
| `leadTime` | string | Display text, for example `5 werkdagen` |
| `lastUpdated` | ISO date | `YYYY-MM-DD` |
| `body` | block[] | Non-empty, see the block allowlist |

`data/service-categories.json` items: `id`, `label`, `order` (integer). Order controls the filter dropdown and card labels.

## News

`data/news.json` — 6 items. Tag labels live in `data/news-tags.json`.

| Field | Type | Rules |
|---|---|---|
| `id` | string | Stable internal ID, unique |
| `slug` | string | Public URL value, unique, lowercase kebab-case |
| `title` | string | Required |
| `excerpt` | string | Required summary for cards and meta description |
| `type` | string | `nieuws`, `werkzaamheden`, or `besluit` |
| `stadsdeel` | string | Required display text, for example `Centrum` |
| `publishedAt` | ISO date | `YYYY-MM-DD` |
| `updatedAt` | ISO date | Optional |
| `tags` | string[] | Each value must exist in `news-tags.json` |
| `image` | object | Optional `{ "src": "...", "alt": "..." }`; `alt` is required when `src` is present |
| `body` | block[] | Non-empty, see the block allowlist |

The current design does not use photos. Cards use a type-coloured decorative panel instead, so `image` is unused but supported by the validator and renderer.

## Report types

`data/report-types.json` — 6 items: `id`, `label`, `order`.

The same labels exist in `assets/js/core/report.js` as `REPORT_TYPE_LABELS`, because a saved report must keep a readable label even when the dataset changes or fails to load. When you add, rename, or remove a type, update both files.

## Projects and vacancies

`data/projects.json` and `data/vacancies.json` use simple display items:

- Project: `id`, `title`, `summary`, `status`, `stadsdeel`, `updatedAt`.
- Vacancy: `id`, `title`, `summary`, `hours`, `salary`, `location`, `closesAt`.

These datasets are rendered as read-only overview cards. They are not covered by the strict dataset validator because they are presentation-only, but they must keep the `schemaVersion`/`items` envelope.

## Body blocks

`body` is an allowlisted array. The renderer in `assets/js/components/body-blocks.js` supports four block types:

```json
{ "type": "paragraph", "text": "..." }
{ "type": "heading", "level": 2, "text": "..." }
{ "type": "list", "items": ["...", "..."] }
{ "type": "callout", "title": "Optional", "text": "..." }
```

Rules:

- `heading.level` is `2`, `3`, or `4`. Never use level 1; the page template owns the single `<h1>`.
- `list.items` is a non-empty array of strings.
- `callout.title` is optional; when present it must be a non-empty string.
- No HTML. Text is inserted with `textContent`; markup is never interpreted.
- Block order is the reading order. Keep headings sequential and do not skip levels.

Unsupported block types fail `npm run validate:data`.

## Slugs and URLs

- A slug is public API. Detail URLs look like `dienst.html?slug=paspoort-aanvragen` and `bericht.html?slug=brug-jordaan-vernieuwd`.
- Do not rename a slug without adding a redirect at the hosting layer or keeping the old item. A changed slug breaks bookmarks and shared links.
- Filter state uses `?zoek=`, `?categorie=`, `?type=`, and `?tag=`.
- Invalid filter values and unknown slugs are handled with an empty or not-found state, never a crash.

## Dates and numbers

- Dates are stored as `YYYY-MM-DD` and formatted for display with `Intl.DateTimeFormat('nl-NL')` in `assets/js/core/format.js`.
- Do not store localised date strings in JSON.
- Currency and lead times are display strings in the data, not numbers, because the demo has no calculation or payment flow.

## Validation

`npm run validate:data` checks:

- the envelope and schema version;
- required fields and types;
- unique IDs and slugs;
- known category and tag references;
- the body block allowlist and heading levels;
- ISO date shape.

The command exits non-zero on any error and prints one line per problem. Run it before every commit that touches `data/`.
