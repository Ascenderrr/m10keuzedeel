# 05 — ERD and API plan

Data model for the K0505 backend phase. The frontend phase already uses the same field names in `data/*.json`, so the migration is a mapping exercise, not a redesign.

## Entity-relationship diagram

```mermaid
erDiagram
  USERS ||--o{ CONTENT_REVISIONS : writes
  SERVICE_CATEGORIES ||--o{ SERVICES : groups
  NEWS_ITEMS ||--o{ NEWS_ITEM_TAG : has
  NEWS_TAGS ||--o{ NEWS_ITEM_TAG : labels

  USERS {
    bigint id PK
    string name
    string email UK
    string password_hash
    string role "admin | editor"
    timestamp created_at
    timestamp updated_at
  }

  SERVICE_CATEGORIES {
    bigint id PK
    string slug UK
    string label
    int sort_order
    timestamp created_at
    timestamp updated_at
  }

  SERVICES {
    bigint id PK
    string slug UK
    string title
    string summary
    bigint category_id FK
    json body "allowlisted blocks"
    string cost
    string lead_time
    string icon
    boolean featured
    int home_order
    date last_updated
    timestamp published_at
    timestamp created_at
    timestamp updated_at
  }

  NEWS_ITEMS {
    bigint id PK
    string slug UK
    string title
    string excerpt
    string type "nieuws | werkzaamheden | besluit"
    string stadsdeel
    json body "allowlisted blocks"
    date published_at
    timestamp created_at
    timestamp updated_at
  }

  NEWS_TAGS {
    bigint id PK
    string slug UK
    string label
    int sort_order
  }

  NEWS_ITEM_TAG {
    bigint news_item_id FK
    bigint tag_id FK
  }

  REPORT_TYPES {
    bigint id PK
    string slug UK
    string label
    int sort_order
  }

  PROJECTS {
    bigint id PK
    string slug UK
    string title
    string summary
    string status
    string stadsdeel
    date updated_at
  }

  VACANCIES {
    bigint id PK
    string slug UK
    string title
    string summary
    string hours
    string salary
    string location
    date closes_at
    timestamp created_at
    timestamp updated_at
  }

  CONTENT_REVISIONS {
    bigint id PK
    bigint user_id FK
    string entity_type
    bigint entity_id
    json snapshot
    timestamp created_at
  }
```

Laravel's own `sessions`, `cache`, `jobs`, and `password_reset_tokens` tables are framework infrastructure and are omitted here.

## Design decisions

| Decision | Choice | Why |
|---|---|---|
| Body content | JSON column validated against an allowlist of block types | The frontend already consumes `paragraph`, `heading`, `list`, and `callout`. Normalising every block would add four tables and join complexity for no user benefit. |
| Slugs | Unique, immutable after publish by default | URLs are the public contract; a slug change requires an explicit redirect entry. |
| Categories and tags | Separate tables with `sort_order` | Editors rename labels without touching content; ordering is editorial. |
| News tags | Many-to-many pivot | One item can carry several neighbourhood or theme tags, matching the current JSON. |
| Reports | **Not stored server-side in the MVP** | The demo promises that a report never leaves the device. Adding server storage would require a privacy basis, retention policy, and real security review. The CMS shows an explanation instead of a reports list. |
| Revisions | Append-only `content_revisions` | Supports the audit trail promised in the CMS wireframes and allows a simple restore. |
| Rich text | No WYSIWYG HTML | HTML from editors is an XSS and consistency risk. Structured blocks keep the public templates safe. |
| Soft deletes | Services, news, projects, vacancies | An accidental delete must be recoverable; public queries filter `deleted_at`. |

## Mapping from the current JSON

| JSON file | Table | Notes |
|---|---|---|
| `data/service-categories.json` | `service_categories` | `id` becomes `slug`; numeric `id` is internal |
| `data/services.json` | `services` | `categoryId` becomes `category_id`; `lastUpdated` becomes `last_updated` |
| `data/news.json` | `news_items` + `news_item_tag` | `tags[]` becomes pivot rows |
| `data/news-tags.json` | `news_tags` | `id` becomes `slug` |
| `data/report-types.json` | `report_types` | Seeded, edited in the CMS |
| `data/projects.json` | `projects` | No body blocks yet; add if the detail page grows |
| `data/vacancies.json` | `vacancies` | `closesAt` becomes `closes_at` |

## API plan

Two surfaces share one domain layer:

- **Public JSON API** under `/api/v1` for the existing vanilla frontend, so the frontend can switch from static JSON to the backend with a one-line base URL change.
- **CMS web routes** under `/admin`, rendered with Blade. The CMS does not need a separate SPA.

### Public endpoints

| Method | Path | Returns |
|---|---|---|
| `GET` | `/api/v1/services` | Published services; supports `?q=`, `?category=`, `?featured=1` |
| `GET` | `/api/v1/services/{slug}` | One published service or `404` |
| `GET` | `/api/v1/service-categories` | Categories ordered by `sort_order` |
| `GET` | `/api/v1/news` | Published news; supports `?type=`, `?tag=`, `?q=` |
| `GET` | `/api/v1/news/{slug}` | One published item or `404` |
| `GET` | `/api/v1/news-tags` | Tags ordered by `sort_order` |
| `GET` | `/api/v1/report-types` | Active report types |
| `GET` | `/api/v1/projects` | Published projects |
| `GET` | `/api/v1/vacancies` | Open vacancies; expired items excluded by default |

Response shape stays close to today's JSON: `{ "data": [...], "meta": { "count": 9 } }`. Errors use `{ "message": "...", "errors": { ... } }` with the correct status code.

### CMS routes

| Method | Path | Purpose |
|---|---|---|
| `GET/POST` | `/admin/login` | Session login; rate-limited |
| `POST` | `/admin/logout` | Session invalidation |
| `GET` | `/admin` | Dashboard counts and recent edits |
| `GET` | `/admin/services` | Searchable, sortable list |
| `GET/POST` | `/admin/services/create` | Create with validation |
| `GET/PUT/PATCH` | `/admin/services/{service}` | Edit and update |
| `DELETE` | `/admin/services/{service}` | Soft delete with confirmation |
| `POST` | `/admin/services/{service}/publish` | Publish or unpublish |
| `GET` | `/admin/services/{service}/preview` | Draft preview for signed-in editors |
| — | same pattern | Categories, news, tags, report types, projects, vacancies |
| `GET` | `/admin/users` | Admin only |
| `GET` | `/admin/audit` | Admin only; revision history |

### Validation rules

Mirror the frontend validators so the API cannot accept data the UI would reject:

| Field | Rule |
|---|---|
| `slug` | required, `alpha_dash`, max 80, unique per table |
| `title`, `label` | required, max 120 |
| `summary`, `excerpt` | required, max 280 |
| `body` | array of allowlisted blocks; heading level 2–4; list items non-empty strings |
| `type` (news) | in `nieuws, werkzaamheden, besluit` |
| `published_at`, `last_updated`, `closes_at` | valid date; `closes_at` may be in the future only |
| `role` | in `admin, editor`; the last admin cannot be demoted |
| `email` | required, unique, valid address |

### Security and privacy

- Session authentication with CSRF protection on every mutating CMS request.
- Authorization policies per content type; `editor` cannot manage users or settings.
- Rate limiting on login and on public search endpoints.
- Output escaped by Blade; structured blocks never render raw HTML.
- No report content is transmitted or stored server-side in the MVP.
- Audit entries record who changed what and when, without storing secrets.
- `.env` stays out of version control; the SQLite file is excluded from Git.

## Migration strategy

1. Create migrations and models, then seed from the existing JSON files unchanged.
2. Point the frontend at `/api/v1` through one configuration constant; keep the JSON files as fixtures for tests.
3. Run the existing unit, data, layout, HTML, and accessibility checks against the backend-rendered pages.
4. Keep the static build runnable as a fallback until the backend passes the same checks.
