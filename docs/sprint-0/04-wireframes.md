# 04 — Wireframes

Low-fidelity wireframes for the public pages and the future CMS. They describe hierarchy, order, and states, not final visual design. The implemented pages are the high-fidelity version.

Legend: `[ ]` button, `( )` input, `▸` link, `▓` image/decorative panel, `…` dynamic content.

## 1. Home — desktop

```
┌──────────────────────────────────────────────────────────────────────┐
│ DEMO — school project, not an official municipal website             │
├──────────────────────────────────────────────────────────────────────┤
│  XXX  Gemeente Amsterdam [DEMO]      Home Regelen Projecten Nieuws   │
│                                      Melding Contact    [Zoek____][Q]│
├──────────────────────────────────────────────────────────────────────┤
│ GEMEENTE AMSTERDAM · DEMO                                            │
│                                                                      │
│ Snel regelen                              ┌───────────────────────┐  │
│ voor uw stad                              │                       │  │
│                                           │   decorative canal    │  │
│ Van een paspoort aanvragen tot            │   houses / crosses    │  │
│ grofvuil laten ophalen.                   │                       │  │
│                                           │                       │  │
│ [Bekijk alle diensten →]                  │                       │  │
│ [Melding openbare ruimte]                 └───────────────────────┘  │
│ • Duidelijk per dienst  • Toetsenbord  • Geen echte aanvragen        │
├──────────────────────────────────────────────────────────────────────┤
│ VEELGRAAGD                                          ▸ Alle diensten  │
│ Direct regelen                                                       │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐                 │
│ │ icon     │ │ icon     │ │ icon     │ │ icon     │                 │
│ │ Dienst   │ │ Dienst   │ │ Dienst   │ │ Dienst   │                 │
│ │ summary  │ │ summary  │ │ summary  │ │ summary  │                 │
│ │ categorie│ │ categorie│ │ categorie│ │ categorie│                 │
│ │ kosten   │ │ kosten   │ │ kosten   │ │ kosten   │                 │
│ └──────────┘ └──────────┘ └──────────┘ └──────────┘                 │
├──────────────────────────────────────────────────────────────────────┤
│ Iets kapot of vies in de stad?                                       │
│ [Doe een melding]                              (red CTA band)        │
├──────────────────────────────────────────────────────────────────────┤
│ Toegankelijk voor iedereen                                           │
│ Korte uitleg                                      ▸ Lees de verklaring│
├──────────────────────────────────────────────────────────────────────┤
│ Footer: demo note · Regelen · Meer · Over deze site                  │
└──────────────────────────────────────────────────────────────────────┘
```

**Focus order:** skip link → brand → menu (mobile) → global search → nav → hero links → cards → CTA → accessibility link → footer.

**States:** four cards replace the loading status after JSON loads; a failed fetch shows an alert with "Opnieuw proberen" in the card area.

## 2. Home — mobile

```
┌─────────────────────────────┐
│ DEMO — school project …     │
├─────────────────────────────┤
│ XXX Gemeente Amsterdam [☰]  │
│ (Zoek een dienst______)[Q]  │
├─────────────────────────────┤
│ GEMEENTE AMSTERDAM · DEMO   │
│                             │
│ Snel regelen                │
│ voor uw stad                │
│                             │
│ Van een paspoort aanvragen  │
│ tot grofvuil laten ophalen. │
│                             │
│ [Bekijk alle diensten →]    │
│ [Melding openbare ruimte]   │
│ • Duidelijk per dienst      │
│ • Werkt met toetsenbord     │
│ • Geen echte aanvragen      │
│                             │
│ ┌─────────────────────────┐ │
│ │  decorative SVG panel   │ │
│ └─────────────────────────┘ │
├─────────────────────────────┤
│ Direct regelen              │
│ ┌─────────────────────────┐ │
│ │ card                    │ │
│ └─────────────────────────┘ │
│ … 3 more cards              │
└─────────────────────────────┘
```

**Menu open:** native modal dialog from the right, 92 vw wide, close button first, six links, demo note, Escape closes, focus returns to Menu.

## 3. Services directory

```
┌──────────────────────────────────────────────────────────────────────┐
│ Header (same as home)                                                │
├──────────────────────────────────────────────────────────────────────┤
│ REGELEN                                                              │
│ Regelen en aanvragen                                                 │
│ Zoek en filter diensten …                                            │
├──────────────────────────────────────────────────────────────────────┤
│ (Zoek een dienst________)  (Categorie ▼)  [Filters wissen]           │
│                                                                      │
│ [live region] 9 diensten gevonden                                    │
│ ┌────────────────────────┐ ┌────────────────────────┐                │
│ │ icon  title            │ │ icon  title            │                │
│ │ summary                │ │ summary                │                │
│ │ category · cost        │ │ category · cost        │                │
│ └────────────────────────┘ └────────────────────────┘                │
│ … 7 more cards, 1 / 2 / 3 columns by breakpoint                       │
│                                                                      │
│ Empty: "Geen diensten gevonden" + [Filters wissen]                   │
│ Error: "Diensten konden niet worden geladen" + [Opnieuw proberen]    │
└──────────────────────────────────────────────────────────────────────┘
```

**Behaviour:** search is debounced; filter changes update `?zoek=` and `?categorie=` with `replaceState`; results count is announced; cards are links to `dienst.html?slug=`.

## 4. Service detail

```
┌──────────────────────────────────────────────────────────────────────┐
│ Header                                                               │
├──────────────────────────────────────────────────────────────────────┤
│ Home ▸ Regelen ▸ Paspoort aanvragen                                  │
│                                                                      │
│ Paspoort aanvragen                                                   │
│ Lead sentence                                                        │
│                                                                      │
│ € 83,85   ·   5 werkdagen   ·   Bijgewerkt 1 november 2026           │
│                                                                      │
│ ┌──────────────────────────────────┐ ┌─────────────────────────────┐ │
│ │ Body blocks                      │ │ Aanvragen                   │ │
│ │ paragraph                        │ │ [Naar melding] or info      │ │
│ │ h2 Wat u meeneemt                │ │                             │ │
│ │ list                             │ │ Hulp nodig?                 │ │
│ │ h2 Zo werkt het                  │ │ ▸ Contact                   │ │
│ │ paragraph / callout              │ └─────────────────────────────┘ │
│ └──────────────────────────────────┘                                 │
│                                                                      │
│ ▸ Terug naar alle diensten                                           │
├──────────────────────────────────────────────────────────────────────┤
│ Footer                                                               │
└──────────────────────────────────────────────────────────────────────┘
```

**States:** loading skeleton (`aria-busy="true"`, "Dienst laden…"), not found (h1 "Dienst niet gevonden", explanation, link back), fetch error (alert + retry). Focus moves to the `h1` after render.

## 5. News feed

```
┌──────────────────────────────────────────────────────────────────────┐
│ Header                                                               │
├──────────────────────────────────────────────────────────────────────┤
│ NIEUWS                                                               │
│ Nieuws en werkzaamheden                                              │
│ Berichten over de stad …                                             │
├──────────────────────────────────────────────────────────────────────┤
│ (Type ▼)  (Tag ▼)  [Filters wissen]        6 berichten gevonden      │
│ ┌──────────────────────────────────────────────────────────────────┐ │
│ │ ▓ type-coloured panel │ 20 november 2026 · Centrum               │ │
│ │                        │ Title                                    │ │
│ │                        │ Excerpt                                  │ │
│ │                        │ [Jordaan] [Wegwerkzaamheden]             │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│ … 5 more items                                                       │
└──────────────────────────────────────────────────────────────────────┘
```

**Why no photos:** fictional news has no rights-cleared images. A decorative, type-coloured panel avoids fake attribution and keeps the page fast. The data model still supports `image` with required `alt`.

## 6. Report form

```
┌──────────────────────────────────────────────────────────────────────┐
│ Header                                                               │
├──────────────────────────────────────────────────────────────────────┤
│ MELDING                                                              │
│ Melding openbare ruimte                                              │
│ Beschrijf wat er aan de hand is …                                    │
├───────────────────────────────────────────┬──────────────────────────┤
│ ⚠ Controleer uw melding: 4 fouten         │ Mijn meldingen           │
│   Soort melding: Kies …                   │ (count / live region)    │
│   Locatie: Vul …                          │ ┌──────────────────────┐ │
│   Omschrijving: …                         │ │ empty state          │ │
│   Bevestiging: …                          │ └──────────────────────┘ │
│                                           │                          │
│ Soort melding * (▼)                       │ Saved report:            │
│ Locatie * (____________________)          │ title · status           │
│ Omschrijving * (textarea)                 │ date · reference         │
│ Naam (____________________)               │ location                 │
│ E-mail (____________________)             │ description              │
│ ☐ Ik begrijp dat deze demo niets verstuurt│ [Verwijderen]            │
│                                           │                          │
│ [Melding opslaan]                         │                          │
├───────────────────────────────────────────┴──────────────────────────┤
│ Confirmation (replaces form):                                        │
│ ✔ Melding opgeslagen                                                 │
│ Referentie M-2026-XXXX                                               │
│ "Er is niets naar de gemeente verstuurd."                            │
│ [Nieuwe melding]  [Bekijk mijn meldingen]                            │
└──────────────────────────────────────────────────────────────────────┘
```

**Validation:** submit empty → summary receives focus, four fields get `aria-invalid` and inline errors; typing re-validates only after the first submit; values are preserved. **Storage failure:** alert above the form, no confirmation. **Delete:** native dialog with "Annuleren" focused first; confirm deletes, updates the list, announces the new count, and moves focus to "Mijn meldingen".

## 7. CMS — dashboard and list

```
┌───────────────┬──────────────────────────────────────────────────────┐
│ Gemeente CMS  │ Dashboard                                            │
│               │                                                      │
│ ▸ Dashboard   │ Welkom, editor                       [Nieuwe dienst]  │
│ ▸ Diensten    │                                                      │
│ ▸ Categorieën │ ┌────────────┐ ┌────────────┐ ┌────────────┐         │
│ ▸ Nieuws      │ │ 9 diensten │ │ 6 berichten│ │ 4 projecten│         │
│ ▸ Tags        │ └────────────┘ └────────────┘ └────────────┘         │
│ ▸ Meldings-   │                                                      │
│   soorten     │ Recent bewerkt                                       │
│ ▸ Projecten   │ ┌──────────────────────────────────────────────────┐ │
│ ▸ Vacatures   │ │ Titel                    Type       Bijgewerkt   │ │
│ ▸ Gebruikers  │ │ Paspoort aanvragen       Dienst     24-11-2026   │ │
│               │ │ …                                                │ │
│ [Uitloggen]   │ └──────────────────────────────────────────────────┘ │
└───────────────┴──────────────────────────────────────────────────────┘

List page:
┌───────────────┬──────────────────────────────────────────────────────┐
│ Sidebar       │ Diensten                            [+ Nieuwe dienst]│
│               │ (Zoek____________________)                           │
│               │ ┌──────────────────────────────────────────────────┐ │
│               │ │ Titel ▾        Categorie      Status   Acties    │ │
│               │ │ Paspoort …     Identiteit     Gepubliceerd  ✎ 🗑  │ │
│               │ │ …                                                │ │
│               │ └──────────────────────────────────────────────────┘ │
│               │ [1] 2 3 …                    Pagination              │
└───────────────┴──────────────────────────────────────────────────────┘
```

## 8. CMS — edit service

```
┌───────────────┬──────────────────────────────────────────────────────┐
│ Sidebar       │ Dienst bewerken                     [Opslaan] [Ann.] │
│               │                                                      │
│               │ ┌───────────────────────────┐ ┌────────────────────┐ │
│               │ │ Titel *                   │ │ Publicatie         │ │
│               │ │ (_______________________) │ │ Status: (●) Publiek│ │
│               │ │ Slug *                    │ │        ( ) Concept │ │
│               │ │ (_______________________) │ │                    │ │
│               │ │ Samenvatting *            │ │ Categorie * (▼)    │ │
│               │ │ (_______________________) │ │ Uitgelicht [x]     │ │
│               │ │                           │ │ Volgorde (__)      │ │
│               │ │ Body                      │ │                    │ │
│               │ │ [+ Alinea] [+ Kop]        │ │ Kosten (________)  │ │
│               │ │ [+ Lijst]  [+ Callout]    │ │ Doorlooptijd (____)│ │
│               │ │ ┌───────────────────────┐ │ │ Bijgewerkt (date)  │ │
│               │ │ │ paragraph             │ │ │                    │ │
│               │ │ │ [tekst_____________]  │ │ │ [Verwijderen]      │ │
│               │ │ └───────────────────────┘ │ └────────────────────┘ │
│               │ │ preview / reorder         │                      │ │
│               │ └───────────────────────────┘                      │ │
└───────────────┴──────────────────────────────────────────────────────┘
```

**CMS behaviour:** server-side validation mirrors the JSON rules; slug uniqueness; body blocks are an allowlist; publish/unpublish; optimistic-lock warning if another editor changed the record; a public preview link; every save writes an audit entry.

## 9. State matrix

| Screen | Loading | Empty | Error | Success |
|---|---|---|---|---|
| Home cards | status text | not possible (9 services) | alert + retry | four cards |
| Directory | status text | "Geen diensten gevonden" + clear filters | alert + retry | cards + count |
| Service detail | "Dienst laden…" | not found | alert + retry | detail + focus |
| News | status text | "Geen berichten gevonden" + clear filters | alert + retry | cards + count |
| News detail | "Bericht laden…" | not found | alert + retry | detail + focus |
| Report form | type select disabled until loaded | saved list empty state | storage/type-load alert | confirmation + reference |
| CMS lists | table skeleton | "Nog geen items" + create | alert + retry | table + pagination |
| CMS edit | form skeleton | not applicable | field + summary errors | saved toast + updated timestamp |

## 10. Responsive rules

| Breakpoint | Layout |
|---|---|
| < 48 em (320–767 px) | Single column; drawer nav; stacked filters; one card per row; form below intro |
| 48–63.99 em (768–1023 px) | Two-column cards; horizontal nav still hidden; filters in two columns |
| ≥ 64 em (1024 px+) | Desktop nav; four cards on home; directory two columns; detail two columns; report form + sticky saved list |

No layout relies on hover. All interactive elements are reachable and visible with keyboard and touch.
