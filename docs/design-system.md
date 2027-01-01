# Design system

Tokens and components live in `assets/css/portfolio.css`.

## Direction
A scholarly record: the research question leads, and each research theme sits beside the outputs that support it.

## Tokens
| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | #ffffff | #0f1719 | page |
| `--wash` | #f1f5f5 | #162224 | contact band, target highlight |
| `--ink` | #152326 | #e7eeee | text |
| `--muted` | #4c5d61 | #a8babd | secondary text |
| `--rule` | #d5dedf | #2b3b3e | dividers |
| `--accent` | #005c66 | #6fd0d6 | links, actions, focus (the only accent) |

Type: Source Serif 4 for headings, Source Sans 3 for text, both self-hosted (latin subset, SIL OFL).
Spacing: `--s1` to `--s5`. One radius. Borders only; the sole shadow is the open mobile menu.
Controls are at least 44px tall (inline metadata links 32px).

## Components and content sources
| Component | Template | Data |
|---|---|---|
| Publication | `_includes/publication.html` | `_data/publications.yml` |
| Research theme | `_pages/about.html`, `_pages/research.md` | `_data/research.yml` |
| Committee roles | `_includes/committees.html` | `_data/committees.yml` |
| Editorial roles | `_includes/editorial.html` | in the include |
| Structured data | `_includes/jsonld.html` | config and publications |

## Updating
- New paper: add a record to `_data/publications.yml`; add it to `_pages/cv.md` too (the CV is hand-written).
- After editing the CV: `bundle exec jekyll build && node scripts/build-academic-assets.js _site`, then commit the PDF.
