# Academic portfolio redesign

Developed on `claude/academic-redesign`; approved by the site owner. Screenshots: `before/` and `after/`.

## Audit of the previous site
The audit used a local build of `master`. The live text of the seven main pages was later checked and matches it.
- The homepage portrait was a 2 MB PNG: mobile Lighthouse Performance 75, LCP 11.6 s.
- Teaching, Open source, Service and CV were reachable on desktop only through an icon menu.
- Ten numbered sections, with committee roles absent from the homepage and no link from research themes to papers.
- No downloadable CV file (browser print only).
- CV education and appointment lines rendered as tables because of `|` characters.
- Person structured data was minimal and on the homepage only.

## Changes
- New layout, typography (Source Serif 4, Source Sans 3), one teal accent, light and dark themes.
- Full navigation on desktop; labelled menu below 60rem.
- Publications, research themes and committees are data-driven, with a theme filter that works as progressive enhancement.
- Portrait exported as WebP (26 KB and 57 KB) with the cut-out edge cleaned; original file kept.
- CV PDF, social sharing card, extended Person/ProfilePage/CollectionPage structured data.
- All previous page URLs and section anchors kept.

## Content changes to confirm
- Added by request or inferred from your brief: "agentic AI" as a research interest (no publication is attached to it), and an invitation for postdoctoral, faculty and editorial enquiries.
- Removed visible provenance notes ("as documented in the Master CV", "Historical CV record", "listed in prior CV"). One note on part-time lecturing remains.
- Pending invitations (UAI 2027, CCCI 2027) appear on the Service page only.
- Homepage News shows the three latest items.
- The Journal of High Speed Networks link now uses `doi.org/10.1177/09266801261512585` instead of the publisher URL.
- Theme tags on publications are editorial choices made from titles; check `_data/publications.yml`.

## Test results (local build)
- Lighthouse 12, mobile and desktop, on `/`, `/publications/`, `/research/`, `/service/`, `/cv/`: 100 Performance, 100 Accessibility, 100 Best Practices, 100 SEO. Mobile LCP 1.5–1.7 s, CLS ≤ 0.02, TBT 0 ms.
- axe (WCAG 2.0–2.2 A/AA and best practices): no violations on 7 pages at 1440, 820, 390 and 320 px, light and dark.
- No horizontal overflow or console errors in the same matrix.
- Internal links and fragment anchors: none broken.
- Playwright: skip link, menu, Escape, theme persistence, publication filter, no-JavaScript fallback.
- Independent design review before fixes: 27/40. Its main findings were addressed; it was not re-scored.

## Limitations
- All 16 DOIs resolve in Crossref with matching titles (authors and venues were not compared). Other external links (publishers, conferences, profiles) were not tested.
- No manual screen-reader test and no field Core Web Vitals.
- No teaching-supervision section: the repository holds no verified supervision record.
- No per-paper landing pages, so no Google Scholar `citation_*` tags.
- The CV page text is maintained by hand, separately from the publication data.
- Older theme files and unused assets remain in the repository.
