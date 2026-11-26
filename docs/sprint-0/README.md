# Sprint 0 — discovery and Go/No-Go

**Project:** Gemeente Amsterdam demo (M10 keuzedeel)
**Client:** M10 vocational programme (fictional municipal assignment)
**Prepared:** 26 November 2026
**Owner:** Othman
**Status:** Go/No-Go package for the interim delivery on 17 December 2026 and the final delivery on 14 January 2027.

## Documents

| # | Document | Question it answers |
|---|---|---|
| 1 | [Debrief](01-debrief.md) | What was asked, for whom, why, and what is in scope? |
| 2 | [Target-group analysis](02-doelgroepanalyse.md) | Who uses the site, in what context, and what do they need? |
| 3 | [Sitemap](03-sitemap.md) | Which pages and URLs exist, and how are they connected? |
| 4 | [Wireframes](04-wireframes.md) | How is each screen structured, including the future CMS? |
| 5 | [ERD and API plan](05-erd.md) | What data model and endpoints will the Laravel phase use? |
| 6 | [Deepening plan](06-verdiepingsplan.md) | What does K0505 add beyond the frontend? |
| 7 | [Framework choice](07-frameworkkeuze.md) | Why this stack, and which alternatives were rejected? |
| 8 | [AI accountability](08-ai-verantwoording.md) | Where was AI used, and how was the output verified? |
| 9 | [Learning goals](09-leerdoelen.md) | Which SMART goals cover K0722 and K0505? |

## Go/No-Go checklist

| Item | Evidence | Status |
|---|---|---|
| Problem, goal, and scope agreed | `01-debrief.md` | Done |
| Target groups and accessibility needs identified | `02-doelgroepanalyse.md` | Done |
| Sitemap and URL strategy | `03-sitemap.md` | Done |
| Wireframes for public pages and CMS | `04-wireframes.md` | Done |
| ERD and API plan for the backend phase | `05-erd.md` | Done |
| Deepening plan for K0505 | `06-verdiepingsplan.md` | Done |
| Framework choice with trade-offs | `07-frameworkkeuze.md` | Done |
| AI use recorded and verified | `08-ai-verantwoording.md` | Done |
| SMART learning goals | `09-leerdoelen.md` | Done |
| Working frontend increment | `http://127.0.0.1:4173` (local) | Done |
| Automated checks | 37 tests, 5 datasets, 12 pages, 9 contrast pairs | Pass |
| Accessibility evidence | axe 0 violations; Lighthouse 100 accessibility | Pass |
| Backend start approved by the client | User approval still required | **Conditional** |
| Public deployment approved | No host or URL authorized | **No-Go by design** |

## Decision

**GO for the frontend interim delivery on 17 December 2026.** The public frontend is complete, locally verified, and documented.

**CONDITIONAL GO for the Laravel + SQLite backend (K0505).** The data model, API plan, and deepening plan are ready. Implementation starts only after explicit client approval, as agreed in the project brief. No public deployment happens before a separate host, domain, privacy, and indexability decision.

## Risks at the gate

| Risk | Mitigation |
|---|---|
| Backend scope is larger than the remaining time | The frontend is already a complete fallback; the backend is additive and can be demonstrated locally |
| No real Firefox/Safari/Edge or screen-reader pass yet | Scheduled before the final delivery; limitations are documented |
| Public deployment could confuse the demo with an official municipal site | Demo banner, disclaimer, `noindex` recommendation, and no deployment without approval |
| Content is fictional | Visible demo notices and a content model that marks the data as sample content |

## Sign-off

| Role | Name | Decision | Date |
|---|---|---|---|
| Student / developer | Othman | Go | 2026-11-26 |
| Client / assessor | — | Pending | — |
