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

## Target sizes

- Primary buttons, navigation links, icon buttons, and form controls target at least 44×44 CSS px.
- The minimum accepted target is 24×24 CSS px, per WCAG 2.2 AA.
- Checkbox and radio labels are clickable across their full text.

## Motion

- `prefers-reduced-motion: reduce` removes transitions, animations, and smooth scrolling.
- No motion carries meaning and nothing autoplays.

## Known limitations

- Service and news lists are rendered from local JSON, so they require JavaScript. The static shell, navigation, and `<noscript>` notices explain this.
- Detail pages use a query string. A static host cannot return a real HTTP 404 status for an unknown slug; the page renders a not-found state instead.
- This is a demonstration project. It does not process real requests and offers no official contact channel.
- Real Safari/iOS and NVDA testing must be repeated on the assessment machine; automated checks are not proof.

## Test log

Filled in after the verification task. See `docs/superpowers/plans/2026-11-24-gemeente-amsterdam-site.md`.
