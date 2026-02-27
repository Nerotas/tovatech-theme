# Blog Live vs Local Comparison Report

Date: 2026-02-27
Live origin: `https://tovatech.com`
Local origin: `http://localhost:3000`

## Scope
- Posts fetched from API: **140**
- Posts with resolvable path: **140**
- Published filter: **enabled**
- Tag filter: **enabled (`tovatech`)**
- Blog slugs compared: **100**
- Slug rule: compared on the same path on both sites (`/blog/.../`).

## Coverage
- Comparable (both renderable): **100**
- Local missing while live renders: **0**
- Live missing while local renders: **0**
- Both missing/unrenderable: **0**

## Slug Integrity
- Local exact slug (no redirect drift): **100/100**
- Live exact slug (no redirect drift): **100/100**
- Slug mismatches/redirects: **0**

## Headline Result
- Improved: **0**
- Neutral: **94**
- Regressed: **6**
- Local >= live on overall score: **28/100** (28.0%)
- Improvement threshold: **5+** points overall.

## Average Scores (Comparable Set)
- Overall: local **77.8** vs live **79.6** (delta **-1.8**)
- SEO: local **93.5** vs live **94.3** (delta **-0.8**)
- AEO: local **44.0** vs live **50.4** (delta **-6.4**)
- Schema: local **90.0** vs live **87.9** (delta **2.1**)
- Readability: local **77.3** vs live **80.2** (delta **-3.0**)

## Top Regressions
| ID | Title | Path | Local | Live | Delta | Local Issues |
|---:|---|---|---:|---:|---:|---|
| 146 | Why Digital Crane Scale Maintenance is Important for Optimal Performa… | `/blog/25682/digital-scales/how-to-maintain-a-digital-crane-scale/` | 71 | 78 | -7 | low_aeo_readiness |
| 143 | We Want You to Sparkle and Shine! | `/blog/26231/ultrasonic-cleaner-blogs/we-want-you-to-sparkle-and-shine/` | 64 | 71 | -7 | thin_content|low_image_alt_coverage|low_aeo_readiness |
| 71 | How Moisture Analyzers Ensure Efficient and Clean Burning Wood Pellets | `/blog/1509/moisture-analyzers/use-a-moisture-analyzer-for-wood-pellet-quality-control/` | 74 | 80 | -6 | low_aeo_readiness |
| 53 | Boosting Efficiency with a Digital Platform Scale: The Versatile Solu… | `/blog/4477/digital-scales/digital-platform-scale-performs-multiple-functions/` | 73 | 79 | -6 | low_readability|low_aeo_readiness |
| 89 | How to Specify a Flammable Refrigerator | `/blog/25619/lab-refrigerator/when-to-specify-a-flammable-refrigerator/` | 74 | 79 | -5 | low_readability|low_aeo_readiness |
| 87 | How to Select the Right Parts Washers for Your Needs | `/blog/26257/ultrasonic-cleaner-blogs/how-to-select-parts-washers/` | 74 | 79 | -5 | low_aeo_readiness |

## Top Improvements
- None.

## Missing on One Side
- None.

## Artifacts
- CSV: `exports/blog-live-vs-local-comparison-2026-02-27.csv`
- JSON: `exports/blog-live-vs-local-comparison-2026-02-27.json`
- Report: `reports/blogs/BLOG-LIVE-VS-LOCAL-REPORT-2026-02-27.md`

## Notes
- This is rendered-page comparison on identical blog slugs.
- If either side fails to render, the row is marked `Unmatched` and excluded from score deltas.
