# Blog Live vs Local Comparison Report

Date: 2026-03-06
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
- Neutral: **95**
- Regressed: **5**
- Local >= live on overall score: **30/100** (30.0%)
- Improvement threshold: **5+** points overall.

## Average Scores (Comparable Set)
- Overall: local **77.9** vs live **79.6** (delta **-1.7**)
- SEO: local **93.5** vs live **94.3** (delta **-0.8**)
- AEO: local **44.4** vs live **50.4** (delta **-6.0**)
- Schema: local **90.0** vs live **88.0** (delta **2.0**)
- Readability: local **77.3** vs live **80.2** (delta **-3.0**)

## Top Regressions
| ID | Title | Path | Local | Live | Delta | Local Issues |
|---:|---|---|---:|---:|---:|---|
| 146 | Why Digital Crane Scale Maintenance is Important for Optimal Performa… | `/blog/25682/digital-scales/how-to-maintain-a-digital-crane-scale/` | 71 | 78 | -7 | low_aeo_readiness |
| 71 | How Moisture Analyzers Ensure Efficient and Clean Burning Wood Pellets | `/blog/1509/moisture-analyzers/use-a-moisture-analyzer-for-wood-pellet-quality-control/` | 74 | 80 | -6 | low_aeo_readiness |
| 53 | Boosting Efficiency with a Digital Platform Scale: The Versatile Solu… | `/blog/4477/digital-scales/digital-platform-scale-performs-multiple-functions/` | 73 | 79 | -6 | low_readability|low_aeo_readiness |
| 89 | How to Specify a Flammable Refrigerator | `/blog/25619/lab-refrigerator/when-to-specify-a-flammable-refrigerator/` | 74 | 79 | -5 | low_readability|low_aeo_readiness |
| 150 | Qualifying a Sonicator Bath for Sample Preparation | `/blog/29385/ultrasonic-cleaner-blogs/qualifying-sonicator-bath/` | 77 | 82 | -5 | low_aeo_readiness |

## Top Improvements
- None.

## Missing on One Side
- None.

## Artifacts
- CSV: `exports/blog-live-vs-local-comparison-2026-03-06.csv`
- JSON: `exports/blog-live-vs-local-comparison-2026-03-06.json`
- Report: `reports/blogs/BLOG-LIVE-VS-LOCAL-REPORT-2026-03-06.md`

## Notes
- This is rendered-page comparison on identical blog slugs.
- If either side fails to render, the row is marked `Unmatched` and excluded from score deltas.
