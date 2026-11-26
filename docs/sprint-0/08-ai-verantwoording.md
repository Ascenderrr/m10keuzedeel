# 08 — AI accountability

## Position

AI was used as an assistant, not as the author of record. Every artefact in this repository was read, executed, and verified by the developer before it was committed. Claims in the documentation point to commands that can be re-run, not to the model's confidence.

## Tools used

| Tool | Purpose |
|---|---|
| OpenCode (agent harness) | Editing files, running commands, browser automation, Lighthouse and axe runs |
| A large language model through OpenCode | Drafting code, documentation, tests, and review prompts |
| Trello MCP integration | Board setup and card updates |
| Lighthouse 13 and axe-core 4.10 | Automated quality evidence |

The model is a free-tier model and can change without notice. Its output is treated as a draft from a fast but fallible collaborator.

## What AI helped with

| Area | AI contribution | Human verification |
|---|---|---|
| Architecture | Compared zero-build versus framework options, drafted module boundaries | Decisions were chosen against the brief and recorded in the design spec |
| HTML and CSS | Drafted semantic markup, layout, tokens, responsive rules | Inspected in Chrome at 320/768/1280 px; axe and Lighthouse run; contrast computed |
| JavaScript | Drafted modules for filters, detail views, form validation, storage, dialogs | Unit tests written and run; manual keyboard and browser checks |
| Tests | Drafted test cases and edge cases | Tests executed; failures fixed rather than skipped |
| Documentation | Drafted README, architecture, content model, accessibility, Sprint 0 | Claims checked against the repository and command output |
| Debugging | Proposed causes for the mobile CLS regression | Reproduced, measured before/after, verified CLS 0 |
| Scrum | Drafted card text, acceptance criteria, and board structure | Cards reviewed against scope; evidence comments added manually |

## What AI did not do

- It did not decide the assignment scope, the target groups, or the ethical position on reports and privacy.
- It did not approve the backend phase; that decision belongs to the client and the developer.
- It did not run the assessment or sign off any deliverable.
- It did not receive personal data, credentials, `.env` files, or API keys.
- It did not publish, deploy, or push anything to a public host.

## Privacy and data handling

- No resident data exists: the report form stores fictional demo input in the browser's `localStorage` only.
- No secrets were pasted into prompts. Trello and GitHub credentials stay in their own tool configuration.
- Source code and documentation were sent to the model provider as part of normal assistant use. This is disclosed here rather than hidden.
- No analytics, tracking, or third-party embeds exist in the product.

## Risks of AI assistance

| Risk | Example | Mitigation |
|---|---|---|
| Plausible but wrong code | An API that does not exist in the target browser | Run it; check browser support; prefer platform APIs |
| Accessibility theatre | `aria-*` attributes that duplicate or contradict native semantics | axe plus manual keyboard and screen-reader checks; prefer native elements |
| Invented facts | A framework version or WCAG rule that is wrong | Verify against official documentation before publishing a claim |
| Test gaming | Weakening a test to make it pass | Tests are reviewed; a failing test blocks the commit |
| Over-generation | Large, clever code that is hard to maintain | Smallest change; delete dead code; match existing patterns |
| Hidden licence issues | Copied code with unclear provenance | Prefer original code and platform APIs; no copied assets |
| Dependency on a free model | Model disappears mid-project | Work is committed incrementally; the repository is the source of truth |

## Verification trail

| Claim | How to verify |
|---|---|
| 37 unit tests pass | `node --test` |
| Datasets are valid | `node scripts/validate-data.mjs` |
| Layout is in sync | `node scripts/check-layout.mjs` |
| Contrast passes | `node scripts/check-contrast.mjs` |
| HTML invariants hold | `node scripts/check-html.mjs` |
| Accessibility | `docs/accessibility.md` — axe, Lighthouse, keyboard, reduced motion, forced colours |
| Scope and decisions | `docs/superpowers/specs/2026-11-21-gemeente-amsterdam-site-design.md` |
| Work history | `git log` and the Trello board |

## Disclosure for assessment

The brief requires an AI-accountability document. This file is that document. If the programme requires a different format or a signed statement, the same content can be exported without changing the facts.

**Statement:** AI assisted with drafting and tooling. The developer remains responsible for the design, the code, the evidence, and every claim in this repository.
