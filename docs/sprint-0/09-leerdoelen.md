# 09 — Learning goals

Four SMART goals: two for K0722 Frontend, two for K0505 Verdieping software. Each goal names evidence that an assessor can check.

## Goal 1 — Accessible frontend (K0722)

**Specific:** Build a multi-page municipal website whose interactive components — navigation drawer, service filters, detail views, report form, confirmation, and delete dialog — are fully operable with a keyboard and understandable with a screen reader.

**Measurable:**
- WCAG 2.1 AA plus the agreed WCAG 2.2 criteria; axe-core reports 0 violations on every page and state.
- Lighthouse accessibility 100 on home, services, and report form, mobile and desktop.
- Every interactive element has a visible 3 px focus ring.
- Text contrast at least 4.5:1; verified by script.
- A documented keyboard map covers every task.

**Achievable:** The scope is the 12 implemented pages; no third-party widgets.

**Relevant:** Municipal services must work for residents with disabilities and low digital literacy.

**Time-bound:** Interim delivery, 17 December 2026; re-checked before 14 January 2027.

**Evidence:** `docs/accessibility.md` (axe table, Lighthouse table, keyboard map, manual checks), `scripts/check-contrast.mjs`, browser runs.

## Goal 2 — Maintainable vanilla frontend (K0722)

**Specific:** Implement the frontend without a framework or bundler, using semantic HTML, CSS custom properties, and ES modules split into `core`, `components`, `features`, and `pages`.

**Measurable:**
- Zero runtime dependencies and zero build step.
- One canonical header and footer, automatically synchronised across all pages; `check:layout` passes for 12 pages.
- Every data file validates against a schema-like check; 7 datasets pass.
- Unit tests cover slug lookup, filtering, validation, report creation, storage, and formatting; at least 35 tests pass.
- A new page requires adding one HTML file, one page module, and one data entry — documented in the README.

**Achievable:** The feature set is bounded and the patterns already exist.

**Relevant:** Shows direct platform skills and keeps the project runnable on any static host.

**Time-bound:** 17 December 2026.

**Evidence:** `docs/architecture.md`, `docs/content-model.md`, `scripts/*.mjs`, `tests/unit/*`, `git log`.

## Goal 3 — Relational backend and CMS (K0505)

**Specific:** Replace the JSON content source with a Laravel + SQLite application that exposes a public JSON API and a role-based CMS for services, service categories, news, news tags, report types, projects, and vacancies.

**Measurable:**
- At least 7 normalised tables plus a pivot table and an audit table, documented with an ERD.
- Migrations and seeders rebuild the database from empty in one command.
- Feature tests cover create, read, update, delete, publish, and authorization for services and news; at least 25 backend tests pass.
- An `editor` role is denied access to user management and receives `403`.
- Server-side validation rejects the same inputs as the frontend and returns Dutch messages.
- The public frontend runs against `/api/v1` with unchanged behaviour.
- No report content is stored server-side.

**Achievable:** The data model and API contract are already specified; the frontend is a working fallback.

**Relevant:** Demonstrates software engineering depth: data modelling, MVC, security, testing, and operations.

**Time-bound:** Working CMS by 17 December 2026; parity and hardening by 14 January 2027.

**Evidence:** `docs/sprint-0/05-erd.md`, migrations, seeders, PHPUnit output, policy tests, API contract test, demo script.

## Goal 4 — Evidence-based Scrum delivery (professional skills)

**Specific:** Run the project in Scrum with a Trello board, sprint backlogs, a definition of done, and verifiable delivery evidence for every completed story.

**Measurable:**
- Five workflow lists with a WIP limit of 2 for In Progress.
- Every Sprint 1 story moved to Done with a commit hash and a verification comment.
- Story points recorded per card.
- A sprint review and retrospective note in `docs/scrum.md` per sprint.
- No story marked Done without passing checks.

**Achievable:** The board is already structured and populated.

**Relevant:** The programme assesses planning, reflection, and professional communication, not only code.

**Time-bound:** Sprint 1 review on 26 November 2026; Sprint 4 review on 11 December 2026; final retrospective on 14 January 2027.

**Evidence:** Trello board `keuzedeel`, `docs/scrum.md`, commit history, retro notes.

## Reflection loop

| Moment | Question |
|---|---|
| Daily | What moved, what is blocked, what is the next smallest step? |
| Sprint review | Does the increment meet the definition of done with evidence? |
| Retrospective | What helped, what hindered, what changes next sprint? |
| Before delivery | Which claim still lacks a command or screenshot behind it? |

## Mapping to the keuzedelen

| Goal | K0722 Frontend | K0505 Verdieping software |
|---|---|---|
| 1 Accessibility | Primary | Secondary (CMS accessibility) |
| 2 Maintainable frontend | Primary | Secondary (API contract) |
| 3 Backend and CMS | — | Primary |
| 4 Scrum delivery | Secondary | Secondary |
