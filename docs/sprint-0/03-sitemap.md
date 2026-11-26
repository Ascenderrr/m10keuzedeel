# 03 — Sitemap

## Public site

```mermaid
graph TD
  Home["/index.html — Home"]
  Services["/regelen.html — Regelen en aanvragen"]
  Service["/dienst.html?slug=… — Dienst"]
  News["/nieuws.html — Nieuws en werkzaamheden"]
  NewsItem["/bericht.html?slug=… — Bericht"]
  Report["/melding.html — Melding openbare ruimte"]
  Projects["/projecten.html — Projecten"]
  Jobs["/werken-bij.html — Werken bij"]
  Contact["/contact.html — Contact en hulp"]
  A11y["/toegankelijkheid.html — Toegankelijkheid"]
  Privacy["/privacy.html — Privacy"]
  NotFound["/404.html — Pagina niet gevonden"]

  Home --> Services
  Home --> Report
  Home --> News
  Home --> A11y
  Services --> Service
  Service --> Report
  Service --> Services
  News --> NewsItem
  NewsItem --> News
  Home --> Projects
  Home --> Jobs
  Home --> Contact
  Contact --> Report
  Contact --> Services
  Contact --> News
  Contact --> A11y
  A11y --> Privacy
  Privacy --> Report
  NotFound --> Home
  NotFound --> Services
  NotFound --> News
```

## Primary navigation

| Label | Target | Current-page mapping |
|---|---|---|
| Home | `index.html` | `home` |
| Regelen | `regelen.html` | `services`, `service-detail` |
| Projecten | `projecten.html` | `projects` |
| Nieuws | `nieuws.html` | `news`, `news-detail` |
| Melding | `melding.html` | `report` |
| Contact | `contact.html` | `contact` |

The footer adds: all services, news, report, projects, vacancies, contact, accessibility, privacy, and home.

**Why "Melding" and not "Melding openbare ruimte" in the header:** the long label breaks the 320 px header. The visible label is short, the accessible name is complete via `aria-label`, and the footer uses the full label.

## URL rules

| Pattern | Example | Notes |
|---|---|---|
| Flat page | `/regelen.html` | No folder nesting; relative links work from any base path |
| Service detail | `/dienst.html?slug=paspoort-aanvragen` | Slug is stable public API |
| News detail | `/bericht.html?slug=brug-jordaan-vernieuwd` | Slug is stable public API |
| Service search | `/regelen.html?zoek=paspoort` | Normalized, trimmed |
| Service category | `/regelen.html?categorie=parkeren-en-vervoer` | Unknown values are ignored |
| News type | `/nieuws.html?type=werkzaamheden` | `nieuws`, `werkzaamheden`, `besluit` |
| News tag | `/nieuws.html?tag=verkeer` | Tag ID from `news-tags.json` |
| 404 | `/404.html` | Host-configured; static hosts may return 200 |

## Future CMS (Laravel)

```mermaid
graph TD
  Login["/admin/login — Inloggen"]
  Dashboard["/admin — Dashboard"]
  Services["/admin/services — Diensten"]
  ServiceEdit["/admin/services/{id}/edit — Dienst bewerken"]
  Categories["/admin/categories — Categorieën"]
  News["/admin/news — Nieuws"]
  NewsEdit["/admin/news/{id}/edit — Bericht bewerken"]
  Tags["/admin/tags — Tags"]
  ReportTypes["/admin/report-types — Meldingssoorten"]
  Projects["/admin/projects — Projecten"]
  Vacancies["/admin/vacancies — Vacatures"]
  Users["/admin/users — Gebruikers"]

  Login --> Dashboard
  Dashboard --> Services
  Services --> ServiceEdit
  Dashboard --> Categories
  Dashboard --> News
  News --> NewsEdit
  Dashboard --> Tags
  Dashboard --> ReportTypes
  Dashboard --> Projects
  Dashboard --> Vacancies
  Dashboard --> Users
```

### CMS navigation principles

- One sidebar with content types; the dashboard shows counts and recent edits.
- List pages have search, sort, and a primary "Nieuw" action.
- Edit pages use a two-column layout: form on the left, metadata and publish controls on the right.
- Destructive actions require a confirmation dialog and show the affected item name.
- The public site stays read-only; editors never edit HTML.
- Role model for the MVP: `admin` (everything) and `editor` (content only, including report types, but no users).
- The CMS has no reports screen. Reports stay in the resident's browser and are never sent to the server, so there is nothing to show; report **types** are editable content.

## Navigation states

| State | Desktop | Mobile |
|---|---|---|
| Default | Horizontal nav, current page marked with a red underline | Menu button, dialog closed |
| Current page | `aria-current="page"`, red underline | `aria-current="page"`, red left border |
| Menu open | Not applicable | Native modal dialog, focus on Close, Escape closes |
| No JavaScript | Horizontal/wrapped nav visible, menu button hidden | Static wrapped nav visible, dialog styles removed |
| Error | Global retry alert in `main` | Same |

## Content hierarchy

- One `h1` per page.
- Page header: eyebrow, `h1`, lead.
- Sections use `h2`; cards and subsections use `h3`.
- Body blocks may use `h2`–`h4`; they never introduce an `h1`.
- Breadcrumbs appear on detail pages only.
- The footer is a landmark with three navigation groups and a demo note.
