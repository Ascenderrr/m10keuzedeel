# Accessibility notes

This document records the accessibility decisions and evidence for the demo site. The target is WCAG 2.1 AA, plus the WCAG 2.2 AA items named in the design.

## Colour pairings

The palette lives in `assets/css/tokens.css`. Ratios are calculated with the WCAG relative-luminance formula by `npm run check:contrast`.

| Foreground | Background | Ratio | Use |
|---|---|---|---|
| `#1a1a1a` text | `#ffffff` | 17.4:1 | Body text |
| `#595959` muted | `#ffffff` | 7.0:1 | Secondary text |
| `#ec0000` brand | `#ffffff` | 4.60:1 | Large accent shapes and large text only |
| `#ec0000` brand | `#f5f5f5` | 4.22:1 | Not allowed for text or controls |
| `#c00000` strong red | `#f5f5f5` | 5.94:1 | Red text and buttons on tinted surfaces |
| `#ffffff` | `#1a1a1a` | 17.4:1 | Footer and dark surfaces |
| `#004699` focus | `#ffffff` | 8.97:1 | Focus ring |
| `#b30000` error | `#ffffff` | 7.20:1 | Error text |
| `#006b3c` success | `#ffffff` | 6.62:1 | Success text |
| `#767676` strong border | `#ffffff` | 4.54:1 | Control boundaries |

`#ec0000` is reserved for large accents on white. Text, icons that carry meaning, and button backgrounds use `#c00000` on tinted surfaces.

## Focus

- `:focus-visible` uses a 3 px `#004699` outline with a 2 px offset on light surfaces.
- Focus is never removed. Forced-colors mode uses `CanvasText`.
- The mobile navigation is a native `<dialog>`; Escape and focus containment come from the platform.
- After a route change inside a page (detail render, confirmation), focus moves to the new `h1` or `h2`.

## Keyboard map

| Area | Keys | Behaviour |
|---|---|---|
| Skip link | `Tab` on load | First focusable element; jumps to `main#main-content` |
| Header | `Tab`, `Shift+Tab` | Brand, menu button (mobile), search, navigation links in DOM order |
| Mobile drawer | `Enter`/`Space` on Menu | Opens a labelled native modal dialog; focus moves to Close |
| Mobile drawer | `Escape` | Closes the dialog and returns focus to Menu |
| Mobile drawer | `Tab` / `Shift+Tab` | Focus stays inside the dialog because it is modal |
| Search | `Enter` | Submits to `regelen.html?zoek=<term>` |
| Directory | `Tab`, typing, arrows in the select | Search and category filter update results and the URL |
| Directory | `Enter` on a card | Opens the service detail page |
| Detail pages | `Tab` | Breadcrumb, content links, back links; heading receives focus after render |
| Report form | `Tab`, `Enter`, `Space` | Native controls; checkbox toggled with Space |
| Report form | `Enter` in a field | Submits; invalid input moves focus to the error summary |
| Error summary | `Enter` on an error link | Moves focus to the invalid field |
| Saved reports | `Enter` on Verwijderen | Opens a native confirmation dialog; `Escape` cancels and returns focus |
| All pages | `Tab` | Visible 3 px focus ring; no keyboard trap outside the modal drawer |

## Target sizes

- Primary buttons, navigation links, icon buttons, and form controls target at least 44×44 CSS px.
- The minimum accepted target is 24×24 CSS px, per WCAG 2.2 AA.
- Checkbox and radio labels are clickable across their full text.

## Motion

- `prefers-reduced-motion: reduce` removes transitions, animations, and smooth scrolling. Emulated check: transition and animation durations collapse to `0.00001s`, `scroll-behavior` becomes `auto`.
- No motion carries meaning and nothing autoplays.

## Known limitations

- Service and news lists are rendered from local JSON, so they require JavaScript. The static shell, navigation, and `<noscript>` notices explain this.
- Detail pages use a query string. A static host cannot return a real HTTP 404 status for an unknown slug; the page renders a not-found state instead.
- This is a demonstration project. It does not process real requests and offers no official contact channel.
- Real Safari/iOS and NVDA testing must be repeated on the assessment machine; automated checks are not proof. The same applies to Firefox and Edge, which were not installed on the build machine.

## Test log

**Date:** 24–26 November 2026
**Build:** branch `feat/gemeente-amsterdam-site`, local static server at `http://127.0.0.1:4173`
**Browser:** Chrome 158 headless via `agent-browser`; Lighthouse 13.6.0

### Automated checks

| Check | Result |
|---|---|
| `node --test` | 37 tests, 37 pass, 0 fail |
| `npm run validate:data` | 5 datasets valid (services 9, categories 5, news 6, tags 6, report types 6) |
| `npm run check:layout` | 12 pages in sync |
| `npm run check:contrast` | 9/9 colour pairs pass |
| `npm run check:html` | 12 pages pass: one `h1`, no duplicate IDs, markers, internal links, no external assets |

### axe-core 4.10.2 (WCAG 2.0/2.1/2.2 A and AA tags)

| Page or state | Violations | Notes |
|---|---|---|
| Home | 0 | 7 `color-contrast` incomplete: hero gradient; manually checked at the darkest stop (`#feedee`-ish): text 15.37:1, muted 6.19:1, strong red 5.72:1 |
| Services directory (default) | 0 | |
| Services directory (no results) | 0 | |
| Service detail (valid slug) | 0 | |
| Service detail (unknown slug) | 0 | |
| News feed | 0 | |
| News detail | 0 | |
| Report form (default) | 0 | 1 `color-contrast` incomplete on the textarea, reported as partially obscured during the scan; manual check shows no overlap at rest |
| Report form (error summary) | 0 | |
| Delete dialog | 0 | |
| Mobile menu (open) | 0 | |
| Projects | 0 | |
| Vacancies | 0 | |
| Contact | 0 | |
| Accessibility statement | 0 | |
| Privacy | 0 | |
| 404 | 0 | |

### Lighthouse

| Page | Mode | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|---|
| Home | Mobile | 100 | 100 | 100 | 100 |
| Services directory | Mobile | 100 | 100 | 100 | 100 |
| Report form | Mobile | 100 | 100 | 100 | 100 |
| Home | Desktop | 100 | 100 | 100 | 100 |

The initial home run scored 97 because the mobile drawer was open in the markup before JavaScript initialized and then closed, producing CLS 0.104. Fixed by removing the `open` attribute, adding `assets/js/boot.js` before the header to set `data-js` before first paint, and scoping the mobile hide rule to `html[data-js]`. Re-run: CLS 0, performance 100.

### Manual checks

- Reflow at 320, 768, and 1280 px on home, services, service detail, news, report, projects, and 404: `scrollWidth` equals the viewport, one `h1` per page, no horizontal scroll.
- Keyboard: skip link first; mobile drawer opens, traps focus, closes on Escape, and returns focus to Menu; global search submits to the directory; directory filters and cards work; form errors move focus to the summary; delete dialog cancels with Escape.
- Reduced motion: emulated; durations collapse, no smooth scroll.
- Forced colors: emulated via CDP; system palette applied (Canvas/CanvasText/Highlight), focus outline uses `CanvasText`, no `forced-color-adjust: none`.
- No console errors or page errors on the checked pages.
- No-JS fallback: with `data-js` removed, the mobile navigation displays as a static list and the menu button is hidden.

### Not yet run

- Firefox, Safari, Edge, iOS Safari, NVDA, and VoiceOver on the assessment machine.
- Real 200% and 400% browser zoom (the layout reflow checks cover the equivalent widths).
- Public-host 404 status behaviour, because nothing is deployed.

