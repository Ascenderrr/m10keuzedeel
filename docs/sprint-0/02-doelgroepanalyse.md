# 02 — Target-group analysis

## Method

This analysis combines:

- a heuristic review of existing municipal websites (navigation depth, mobile behaviour, form clarity);
- the accessibility requirements from WCAG 2.1 AA and the agreed WCAG 2.2 items;
- four provisional personas based on common resident tasks;
- assumptions that must be validated with real users before the final delivery.

No analytics, interviews, or usability tests have been run yet. Statements below are hypotheses, not measured facts. The test plan at the end describes how to validate them.

## Primary personas

### 1. Fatima — busy parent, mobile-first

| Attribute | Detail |
|---|---|
| Age / situation | 42, two children, works shifts |
| Device | Mid-range Android phone, 4G, one hand |
| Goal | Renew a passport and report bulky waste without visiting a desk |
| Frustration | Long pages, PDFs, unclear costs, forms that lose input |
| Digital skill | Medium; uses WhatsApp, banking, and shopping apps |
| Language | Dutch as a second language; prefers plain language |

**Needs:** visible costs and lead time, short steps, clear confirmation, no jargon, large touch targets.

### 2. Daan — keyboard and screen-reader user

| Attribute | Detail |
|---|---|
| Age / situation | 28, low vision, uses NVDA on Windows and VoiceOver on iPhone |
| Device | Desktop with keyboard; iPhone with zoom |
| Goal | Find opening hours and report a broken streetlight |
| Frustration | Unlabelled buttons, focus loss, modals that trap or hide focus, low contrast |
| Digital skill | High |

**Needs:** semantic landmarks, one `h1`, logical focus order, visible focus, live-region announcements, labels and error links, no drag-only interactions.

### 3. Els — low digital literacy

| Attribute | Detail |
|---|---|
| Age / situation | 67, retired, prefers paper and phone |
| Device | Older laptop; sometimes a tablet |
| Goal | Understand how to request help at home |
| Frustration | Dense menus, unexplained abbreviations, forms with unclear required fields |
| Digital skill | Low; reads slowly, avoids online payments |

**Needs:** plain language, one primary action per screen, visible help text, forgiving validation, no time limits, a clear route back.

### 4. Mark — entrepreneur

| Attribute | Detail |
|---|---|
| Age / situation | 51, runs a small café |
| Device | Laptop and phone |
| Goal | Check permits, parking rules, and waste collection for his business |
| Frustration | Information split between residents and businesses, outdated pages |
| Digital skill | Medium-high |

**Needs:** search that understands synonyms, category filters, last-updated dates, printable detail pages.

## Secondary groups

- **Visitors** — need practical information, not municipal policy.
- **Content editors (future CMS)** — need a predictable form, preview, validation, and a clear publish state.
- **Assessors and reviewers** — need evidence, documentation, and a reproducible demo.

## Needs → design implications

| User need | Design decision | Evidence |
|---|---|---|
| Find a task quickly | Four featured services on the homepage; global search in the header | Homepage cards, `regelen.html?zoek=` |
| Understand a service | Detail page with cost, lead time, last updated, and structured body | `dienst.html?slug=` |
| Scan news | Type and tag filters; short excerpts; date and stadsdeel | `nieuws.html` |
| Report a problem | Short form, plain labels, inline errors, error summary, confirmation with reference | `melding.html` |
| Know what happens to data | Privacy note and explicit "stays on this device" copy | `privacy.html`, confirmation panel |
| Use a phone | Mobile-first layout, 44 px targets, drawer navigation, no horizontal scroll | Responsive CSS, browser checks |
| Use a keyboard | Skip link, logical DOM order, visible focus, native dialogs | `docs/accessibility.md` |
| Use a screen reader | Landmarks, labels, `aria-live`, `aria-invalid`, error links | axe + manual pass |
| Low cognitive load | One `h1`, short sections, consistent components, no carousel | Page templates |
| Trust | Demo banner, disclaimer, no fake contact details, no official logo | Header, footer, statements |

## User stories and priority

| ID | Story | Priority |
|---|---|---|
| US-01 | As a resident, I want to search services so that I can find the right task without browsing every category | Must |
| US-02 | As a resident, I want to see cost, lead time, and required documents so that I can prepare | Must |
| US-03 | As a resident, I want to report a public-space problem and receive a reference so that I know it was recorded | Must |
| US-04 | As a resident, I want to filter news by type and neighbourhood so that I only see relevant updates | Should |
| US-05 | As a keyboard user, I want visible focus and no traps so that I can complete every task | Must |
| US-06 | As a screen-reader user, I want errors announced and linked to fields so that I can fix them | Must |
| US-07 | As a mobile user, I want the menu and forms to work one-handed so that I can finish on the go | Must |
| US-08 | As a content editor, I want to update a service without editing HTML so that the site stays consistent | Should (backend) |
| US-09 | As a privacy-conscious resident, I want to know where my report goes so that I can decide to submit | Must |
| US-10 | As an assessor, I want reproducible checks so that quality claims are verifiable | Should |

## Accessibility profile

- **Vision:** low vision, colour vision deficiency, blindness. Requirements: contrast, zoom/reflow, screen-reader semantics, no colour-only meaning.
- **Motor:** limited dexterity, tremor, one-handed use. Requirements: large targets, no drag-only interaction, keyboard alternatives.
- **Cognitive:** dyslexia, low literacy, attention limits. Requirements: plain language, short sections, consistent layout, no time pressure.
- **Hearing:** deaf or hard of hearing. No audio-only content, so no captions are needed in this phase.
- **Situational:** bright sunlight, noisy environment, slow connection, small screen.

## Research plan

| Activity | When | Output |
|---|---|---|
| Five-second test on the homepage with 3–5 people | Before 17 Dec | Does the primary task stand out? |
| Task-based usability test: find passport cost, report waste | Before 17 Dec | Completion rate and blockers |
| Keyboard-only pass with a colleague | Before 17 Dec | Focus and dialog issues |
| Screen-reader pass (NVDA) | Before 14 Jan | Announcement and label issues |
| Browser matrix (Chrome, Edge, Firefox, Safari) | Before 14 Jan | Compatibility notes |
| CMS usability test with one content editor | After backend MVP | Form and publish-flow issues |

## Open assumptions

1. Most residents arrive from a search engine on a service detail page, not the homepage. The detail pages must therefore stand alone.
2. Mobile share is at least 60%. The design is mobile-first.
3. Users prefer a short confirmation with a reference over an e-mail confirmation, because the demo sends no e-mail.
4. Plain Dutch is sufficient; a second language toggle is out of scope.
5. Content editors can work with a simple title/body form and a preview, without a page builder.
