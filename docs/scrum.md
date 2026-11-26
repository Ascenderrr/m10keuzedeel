# Scrum notes

**Board:** [keuzedeel](https://trello.com/b/7lzCn17m/keuzedeel)
**Cadence:** two-week sprints.
**Product goal:** an accessible, zero-build municipal website demo that proves the frontend keuzedeel (K0722) before any backend work starts.

## Board flow

```
Product Backlog → Sprint Backlog → In Progress (WIP 2) → Review / Testing → Done
```

- The Product Backlog is ordered by dependency, not by card number.
- The Sprint Backlog is the current commitment. Cards are pulled in dependency order: foundation, tokens, data, shell, homepage, services, audit, SEO, verification, deployment readiness, review.
- Work in progress is capped at two cards. A card is only moved to Review / Testing when its acceptance criteria and the Definition of Done are met locally.
- Blocked work gets a `blocked` label and a comment. There is no permanent Blocked list.
- Story points live in the Agile Practice Power-Up, not in the card text.
- At sprint close, unfinished cards return to the Product Backlog with a comment. Nothing is silently dropped.
- Sprint lists are not archived; the board keeps the history.

**Definition of Done:** acceptance criteria met and demonstrated; semantic HTML and heading order; keyboard pass with visible focus and no traps; 44 px targets; axe 0 serious/critical; Lighthouse 95+ with accessibility 100 or a documented exception; 320/768/1280 px, 200% zoom, reduced motion, forced colors; Chrome/Edge/Firefox/Safari smoke test; no console errors; data, layout, contrast, and HTML checks pass; docs and board updated; no public deployment without explicit authorization.

## Sprint 1

**Goal:** "A deployable, keyboard-accessible foundation with the global shell, homepage, and services directory; the design system and JSON pipeline proven."

**Committed scope:** S1-01 through S1-11, 35 story points.

| Card | Outcome |
|---|---|
| S1-01 Zero-build project foundation | `package.json`, editor config, gitignore, README skeleton, layout sync/check scripts |
| S1-02 Design tokens and base styles | Tokens, reset, typography, focus, reduced motion, forced colors, 9 contrast pairs |
| S1-06 JSON data pipeline and validation | Five datasets, loaders, normalizers, validator, unit tests |
| S1-03 Shared shell, navigation, and mobile drawer | Canonical partials, desktop nav, native dialog drawer, global search, skip link |
| S1-04 Homepage hero and top tasks | Hero, four featured services, report CTA, accessibility band |
| S1-05 Services directory with search and filters | 9 services, 5 categories, live search, category filter, URL state, empty/error states |
| S1-07 Accessibility baseline audit | Contrast, focus, targets, forms, live regions, reduced motion, forced colors |
| S1-08 Metadata, 404, and static quality | Unique titles/descriptions, theme colour, favicon, 404, JSON-LD, `check:html` |
| S1-09 Sprint 1 verification | Automated suite, browser pass, axe, Lighthouse, documentation |
| S1-10 Deployment readiness without public publish | Local production-like verification and a documented deploy path; no public URL |
| S1-11 Sprint review and retrospective | This document and the board update |

## Sprint 2 scope delivered early

The provisional Sprint 2 scope was implemented in the same increment so the interim delivery on 17 December has a complete frontend:

- News feed with type and tag filters (`nieuws.html`).
- News detail view with body blocks and tag list (`bericht.html`).
- Service detail view with breadcrumb and not-found state (`dienst.html`).
- Report form with accessible validation, error summary, confirmation, and `localStorage` (`melding.html`).
- Saved reports list and delete dialog.
- Accessibility statement (`toegankelijkheid.html`) and privacy note (`privacy.html`).

Additional pages delivered for the briefing: project overview (`projecten.html`), vacancies (`werken-bij.html`), and contact/help (`contact.html`).

This is recorded as extra scope, not as a silent change to the Sprint 1 commitment. The board keeps the original Sprint 1 cards; the extra stories stay visible so the review can decide whether to count them in Sprint 2.

## Sprint review

**Demonstration script (about 8 minutes):**

1. Homepage at 320 px: skip link, mobile menu, Escape, focus return, global search for "paspoort".
2. Services directory: search "afval", filter "Parkeren en vervoer", clear filters, empty state for an unknown term, deep link with `?categorie=`.
3. Service detail: open "Paspoort aanvragen", check cost, lead time, body sections, breadcrumb; open an unknown slug.
4. News: filter on type and tag, open a detail view, check tags and date.
5. Report: submit empty to show the error summary, fix the fields, submit, show the reference, reload to prove persistence, delete with the dialog.
6. Accessibility statement, 404, projecten, werken-bij, contact.
7. Show the automated checks and the Lighthouse/axe evidence in `docs/accessibility.md`.

**Result:** the frontend increment meets the sprint goal. All committed Sprint 1 cards are demonstrable. No public deployment was made.

## Retrospective

**Keep**

- Frontend-first sequencing: a complete, demonstrable site before the backend decision.
- Canonical partials plus a sync check; the header/footer never drift between pages.
- Content validation and static HTML checks catching broken links and duplicate IDs before review.
- Writing the not-found, empty, loading, and storage-failure states at the same time as the happy path.
- Verifying in a real browser at 320 px early; it exposed navigation and dialog issues that unit tests cannot see.

**Improve**

- Estimate the content work (nine services, six news items, three extra pages) separately; it was larger than the card suggested.
- Create the Sprint 2 cards on the board before starting the work, so the board reflects reality during the sprint instead of after it.
- Run Lighthouse earlier; performance is cheap to keep at 100 but expensive to recover if a dependency slips in.
- Keep the Trello Power-Up out of the critical path; the REST API cannot write plugin data, so points must be entered in the browser.

**Actions**

- Add Sprint 2 cards and points before the next planning.
- Re-run axe and Lighthouse after every content or CSS change that touches shared components.
- Keep the no-public-deploy rule until the client authorizes a host and URL.

## Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Scope grows before the 17 December interim | Incomplete demo | Frontend is already complete; new requests go to the Product Backlog |
| A free model or tool disappears | Lost time | Work is committed per task; no runtime dependency on a model |
| Assessment machine lacks a static server | JSON pages fail | README documents `npx serve .`; the shell and statement explain the JavaScript requirement |
| Backend phase starts before frontend approval | Rework | Backend is explicitly gated on user approval |

## Next sprint (provisional)

The Sprint 0 package in `docs/sprint-0/` records the Go/No-Go: go for the frontend interim delivery, conditional go for the backend. After explicit approval: Laravel + SQLite backend and CMS for services, news, report types, and projects; authentication for the CMS; server-side validation; migration of the JSON content; API or Blade integration with the existing frontend. The frontend stays deployable on its own until that integration is proven.
