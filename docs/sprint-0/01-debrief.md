# 01 — Debrief

## Assignment

Design and build a modern, accessible municipal website for the fictional municipality of Amsterdam. The project covers two keuzedelen:

- **K0722 Frontend** — semantic HTML, modern CSS, vanilla JavaScript, responsive and accessible interaction.
- **K0505 Verdieping software** — a Laravel + SQLite backend and CMS that replaces the static JSON content source.

The frontend is delivered first as a complete, standalone product. The backend is a separate, approved phase so the project always has a demonstrable fallback.

## Problem statement

Residents struggle to find the right municipal service, understand what they need to bring, and report a problem in public space. Municipal sites often:

- spread one task across several pages and PDFs;
- use dense, formal language and hidden costs or lead times;
- break on small screens and with keyboard or screen-reader use;
- mix news, policy, and actual tasks without a clear hierarchy;
- offer no clear confirmation that a report was received.

## Goal

Give residents one clear, fast, accessible route to the four most common tasks, a searchable service overview, readable news, and a report form that is honest about what happens to the data.

## Success criteria

| Criterion | Measure |
|---|---|
| Task clarity | A user can find a service and its cost, lead time, and required documents in at most three interactions from the homepage |
| Accessibility | WCAG 2.1 AA; axe 0 serious/critical; Lighthouse accessibility 100; full keyboard pass |
| Performance | Lighthouse 95–100 in all categories on home, services, and report form |
| Responsive behaviour | No horizontal scroll at 320, 768, and 1280 px; one `h1` per page |
| Honesty | Demo disclaimer visible; no claim of official status; no real request is sent |
| Maintainability | Content lives in validated data; shell lives in one canonical header/footer; docs explain how to extend |
| Backend readiness | ERD, API plan, and CMS wireframes are ready before the Laravel phase |

## Target groups

1. **Residents with a concrete task** — passport, parking, waste, housing, care. Primary group.
2. **Residents reporting a public-space problem** — broken streetlight, waste, unsafe situation.
3. **Residents who consume news and decisions** — works, participation, local decisions.
4. **People with disabilities or low digital literacy** — keyboard, screen reader, zoom, cognitive load.
5. **Entrepreneurs and visitors** — smaller share, same clarity needs.
6. **Municipal content editors (future CMS)** — non-technical staff who update services and news.

## Scope

### In scope

- 12 public pages: home, services, service detail, news, news detail, report, projects, vacancies, contact, accessibility, privacy, 404.
- Local JSON for services, categories, news, tags, report types, projects, and vacancies.
- Live search, category and tag filters, URL state, empty and error states.
- Accessible report form with validation, error summary, confirmation, `localStorage`, saved reports, delete dialog.
- Responsive, keyboard-accessible navigation with a mobile drawer and global search.
- Design system with documented contrast ratios.
- Static checks, unit tests, browser verification, axe, Lighthouse.
- Documentation: architecture, content model, accessibility, Scrum, Sprint 0.
- Future: Laravel + SQLite CMS, authentication, server-side validation, database-backed content.

### Out of scope

- Real municipal transactions, payments, appointments, or case handling.
- Authentication for residents, DigiD, or personal data.
- Real e-mail, SMS, or push notifications.
- Official municipal data, logos, photos, or huisstijl assets.
- Analytics, tracking, or third-party embeds.
- Public deployment without explicit approval.

## Constraints

- Zero-build frontend: no bundler, framework, CSS framework, or runtime dependency.
- Local JSON is the only content source in the frontend phase.
- A static server is required for `fetch()`; `file://` does not work.
- Dynamic lists and detail views require JavaScript; the static shell must still explain this.
- All visible copy in Dutch; code, comments, and docs in English.
- WCAG 2.1 AA plus the agreed WCAG 2.2 items.
- No official Amsterdam assets; branding must be original and clearly marked as a demo.
- Backend starts only after explicit approval.

## Deliverables and planning

| Date | Deliverable | Status |
|---|---|---|
| 26 Nov 2026 | Sprint 0 package and Go/No-Go | This package |
| 17 Dec 2026 | Interim delivery: complete frontend, docs, board, demo | Frontend ready; cross-browser audit pending |
| 14 Jan 2027 | Final delivery: frontend + Laravel/SQLite CMS, final audit, handover | Backend conditional |

## Assumptions

- The assessor values a complete, honest frontend over a half-finished full stack.
- The fictional content is acceptable if it is clearly marked as a demo.
- A local Laravel demo is acceptable for the backend if no host is authorized.
- The student works alone; Scrum is applied in a lightweight, evidence-based way.

## Open questions for the client

1. Which host and domain may be used for a public demo, if any?
2. Must the final delivery include a live URL, or is a local demo with a deploy guide enough?
3. Are real photos or the official huisstijl available, or should the original demo branding stay?
4. Which browsers and assistive technologies will the assessor use?
5. Is a CMS login with one admin role enough, or are multiple roles required?
