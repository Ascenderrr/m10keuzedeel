# 06 — Deepening plan (K0505)

## Why this is a real deepening, not a second CRUD exercise

K0722 proves frontend craft. K0505 must prove software engineering depth: a relational model, a server application with clear layers, authentication and authorization, validation at the boundary, automated tests, and a deployment story. The backend is not allowed to be a thin JSON editor; it must replace the existing data source without weakening the frontend's guarantees.

## Baseline already delivered

| Area | Evidence |
|---|---|
| Static frontend, 12 pages | `index.html` … `404.html` |
| Validated content source | 7 JSON datasets, `scripts/validate-data.mjs` |
| Design system with contrast proof | `assets/css/*`, `scripts/check-contrast.mjs` |
| Accessible interaction | drawer, filters, detail views, form, dialogs |
| Automated checks | 37 unit tests, HTML/layout/data checks |
| Accessibility evidence | axe 0 violations, Lighthouse 100 accessibility |
| Documentation | architecture, content model, accessibility, Scrum, Sprint 0 |

## Deepening goals

1. **Relational data modelling** — normalise the JSON into a schema with foreign keys, pivot tables, indexes, and seed data, documented with an ERD.
2. **Server-side application architecture** — Laravel MVC with thin controllers, form requests, policies, and a service layer where behaviour is more than CRUD.
3. **Security** — session authentication, CSRF, mass-assignment protection, authorization per role, rate limiting, escaped output, and an audit trail.
4. **Validation parity** — the server enforces the same rules as the frontend, with Dutch error messages and tests for every rule.
5. **Testing depth** — feature tests for each CMS flow, unit tests for slug generation and block validation, and a smoke test that the public API shape matches the frontend contract.
6. **Operational readiness** — migrations, seeding, a documented local setup, and a deploy guide with environment and backup notes.

## Technical scope

### In scope

- Laravel application with SQLite for local development and demonstration.
- Eloquent models, migrations, seeders, factories.
- Public JSON API for services, categories, news, tags, report types, projects, and vacancies.
- CMS for the same content types, plus users and audit history.
- Authentication with two roles: `admin`, `editor`.
- Server-side validation and authorization.
- Blade templates for the CMS, reusing the design tokens.
- PHPUnit or Pest feature and unit tests.
- Deployment guide; local production-like verification.
- Documentation of the schema, routes, and decisions.

### Out of scope

- Real reports, payments, appointments, DigiD, or citizen accounts.
- File uploads and image processing.
- Multi-language content.
- A public production deployment without an approved host.
- A JavaScript SPA for the CMS.
- Email delivery beyond Laravel's log driver.

## Architecture sketch

```
Route → FormRequest (validation) → Controller (thin) → Service/Action → Eloquent → SQLite
                                   ↓
                              Policy (authorization)
                                   ↓
                         Blade view or API Resource
```

- **Controllers** orchestrate only; no query building in views.
- **FormRequests** own validation and Dutch messages.
- **Policies** own role checks.
- **Actions** own multi-step behaviour such as publish, reorder, or restore.
- **API Resources** keep the public JSON shape stable and explicit.

## Sprint plan after approval

| Sprint | Dates | Goal | Output |
|---|---|---|---|
| Sprint 3 | 27 Nov – 4 Dec 2026 | Foundation | Laravel install, SQLite, migrations, models, seeders from JSON, first API endpoints, feature tests |
| Sprint 4 | 5 – 11 Dec 2026 | CMS read/write | Auth, dashboard, service and news CRUD, validation, policies, audit entries |
| Sprint 5 | 12 Dec – 8 Jan 2027 | Parity and hardening | Remaining content types, public API switch, accessibility re-check, security review, performance check |
| Sprint 6 | 9 – 14 Jan 2027 | Delivery | Cross-browser and screen-reader audit, deploy guide, handover, final demo |

The interim delivery on 17 December therefore lands after Sprint 4: the frontend plus a working CMS for the two most important content types.

## Definition of Done for backend work

- Migration and seeder run from an empty database.
- Feature tests cover create, read, update, delete, publish, and authorization.
- Validation rejects the same inputs as the frontend and returns Dutch messages.
- No raw HTML from editors reaches a page.
- The public API response passes a contract test used by the frontend.
- Accessibility checks still pass on changed public pages.
- Documentation and the Trello card are updated with evidence.
- No secrets in the repository.

## Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Laravel is new to the developer | Slower first sprint | Start with the official documentation and a minimal vertical slice; keep the frontend as fallback |
| Scope grows into a full municipal platform | Misses the final deadline | The out-of-scope list is fixed; only the seven content types and two roles are promised |
| SQLite behaves differently from MySQL | Deploy surprises | Use portable schema features; document the MySQL switch and test the migration on both if a host requires it |
| Frontend regressions after the API switch | Broken demo | Keep JSON fixtures; run the existing checks against the backend |
| Privacy expectations around reports | Trust and legal risk | Reports stay client-side; the CMS explains this instead of pretending to receive them |
| Time lost to deployment issues | No live demo | Local production-like demo is the baseline; deployment is optional and separately approved |

## Assessment evidence

- ERD and migration files.
- Route list and API contract tests.
- Authorization tests showing an editor cannot manage users.
- Validation tests with Dutch messages.
- Audit history screenshot.
- Before/after Lighthouse and axe results on public pages.
- A short demo script: log in, edit a service, publish, see the change on the public site, show the audit entry.
