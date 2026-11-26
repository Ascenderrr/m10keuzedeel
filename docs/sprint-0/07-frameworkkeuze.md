# 07 — Framework and stack choice

## Decision

| Layer | Choice | Version |
|---|---|---|
| Public frontend | Semantic HTML5, modern CSS, vanilla ES modules | No build step |
| Backend | Laravel | Current stable at implementation time (12.x line) |
| Database | SQLite locally; MySQL-compatible schema | SQLite 3 |
| CMS views | Blade server-rendered pages | Bundled with Laravel |
| Tests | PHPUnit via Laravel's test runner | Bundled |
| Frontend tests | `node --test` | Node 24 |
| Hosting | Local static server for the frontend; Laravel `artisan serve` for the demo | — |

## Why vanilla frontend

| Criterion | Vanilla ES modules | React / Vue + bundler |
|---|---|---|
| Fit with the assignment | Shows direct DOM, event, and accessibility skills | Shows framework knowledge, hides fundamentals |
| Runtime weight | ~40 KB of local JS, no framework | 45–150 KB before app code |
| Build complexity | None; open the folder with any static server | Node toolchain, lockfile, build output |
| Longevity | Platform APIs only | Framework upgrade cycle |
| Accessibility | Native elements, explicit ARIA | Easy to add ARIA, equally easy to break semantics |
| Testability | Small pure modules, 37 unit tests | Requires a test runner and DOM environment |

The frontend is small and state-light: filters, a drawer, two detail views, and a form. A framework would add ceremony without removing real complexity. The module boundaries (`core`, `components`, `features`, `pages`) keep it extendable.

**Rejected:** React, Vue, Svelte, Astro, Next.js, Tailwind, Bootstrap. Each adds a build step and a dependency surface that the project cannot justify.

## Why Laravel for the backend

| Criterion | Laravel | Symfony | Express + Prisma | Next.js API routes |
|---|---|---|---|---|
| Auth and sessions | Built in | Requires bundles | Manual | Manual / third-party |
| Validation | FormRequests | Manual or bundle | Manual / schema | Manual |
| Authorization | Policies and gates | Voters | Manual | Manual |
| Migrations and ORM | Eloquent, first-class | Doctrine, powerful but heavier | Prisma | Prisma / Drizzle |
| Learning curve for this project | Moderate; excellent docs | Steeper | Low, but more glue code | Low if React is known |
| Batteries included for a CMS | High | Medium | Low | Medium |
| Assessment fit | Standard PHP stack, easy to demonstrate | Enterprise-flavoured | JavaScript continuity | Couples backend to a React decision already rejected |

Laravel wins because the assignment needs exactly what it ships: sessions, CSRF, validation, policies, migrations, seeders, factories, and a test harness. Symfony is credible but requires assembling the same features from components. Express keeps one language but pushes security and structure onto custom code, which is the opposite of the deepening goal.

## Why SQLite

| Criterion | SQLite | MySQL / MariaDB | PostgreSQL |
|---|---|---|---|
| Setup for a demo | One file, zero server | Needs a service and credentials | Needs a service |
| Fit for 7 content types | More than enough | More than enough | More than enough |
| Portable schema | Mostly | Yes | Yes, with dialect care |
| Concurrent writers | One writer at a time | Many | Many |
| Deploy to shared hosting | Yes, if the host allows it | Common | Less common |
| Backup | Copy one file | Dump | Dump |

The CMS has one or two editors, so write concurrency is irrelevant. SQLite keeps the demo reproducible on any machine and removes credential handling. Migrations avoid SQLite-only syntax so a MySQL host can be supported later; that switch is documented, not assumed.

## Alternatives considered and rejected

- **Headless CMS (Strapi, Directus, Contentful):** would demonstrate integration, not software engineering. Also fails the "no external services" constraint.
- **Static site generator (Hugo, Eleventy):** good for content, but adds a build step and does not teach server-side architecture.
- **SPA plus API:** duplicates the frontend work and makes the CMS depend on a second build.
- **No database, flat-file CMS:** cannot demonstrate relational modelling, which is the core of K0505.
- **Docker-first setup:** useful, but a hard requirement for the assessor machine is a plain local install with clear commands.

## Consequences

- The public frontend stays runnable without PHP, which protects the interim delivery.
- The backend must expose a stable JSON contract so the frontend switch is a configuration change.
- Two test toolchains exist (`node --test` and PHPUnit); both are documented and run in CI-like local scripts.
- The CMS is server-rendered, so it inherits the same accessibility and progressive-enhancement principles with less JavaScript.
- SQLite limits concurrent writes; acceptable for the demo and documented as a constraint.
