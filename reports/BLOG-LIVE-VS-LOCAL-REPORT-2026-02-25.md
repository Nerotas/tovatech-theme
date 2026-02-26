# Blog Live vs Local Comparison Report

Date: 2026-02-25
Live origin: `https://tovatech.com`
Local origin: `http://localhost:3000`

## Scope
- Posts fetched from API: **137**
- Posts with resolvable path: **137**
- Published filter: **enabled**
- Tag filter: **enabled (`tovatech`)**
- Blog slugs compared: **80**
- Slug rule: compared on the same path on both sites (`/blog/.../`).

## Coverage
- Comparable (both renderable): **80**
- Local missing while live renders: **0**
- Live missing while local renders: **0**
- Both missing/unrenderable: **0**

## Slug Integrity
- Local exact slug (no redirect drift): **80/80**
- Live exact slug (no redirect drift): **80/80**
- Slug mismatches/redirects: **0**

## Headline Result
- Improved: **1**
- Neutral: **73**
- Regressed: **6**
- Local >= live on overall score: **26/80** (32.5%)
- Improvement threshold: **5+** points overall.

## Average Scores (Comparable Set)
- Overall: local **77.9** vs live **79.6** (delta **-1.7**)
- SEO: local **93.8** vs live **94.2** (delta **-0.4**)
- AEO: local **42.6** vs live **49.5** (delta **-6.9**)
- Schema: local **90.0** vs live **88.0** (delta **2.0**)
- Readability: local **79.6** vs live **82.5** (delta **-3.0**)

## Top Regressions
| ID | Title | Path | Local | Live | Delta | Local Issues |
|---:|---|---|---:|---:|---:|---|
| 96 | Lab Applications for Ultrasonic Cleaning Equipment | `/blog/10933/ultrasonic-cleaner-blogs/lab-apps-for-ultrasonic-cleaning-equipment/` | 69 | 80 | -11 | low_readability|low_aeo_readiness |
| 143 | We Want You to Sparkle and Shine! | `/blog/26231/ultrasonic-cleaner-blogs/we-want-you-to-sparkle-and-shine/` | 62 | 71 | -9 | thin_content|low_image_alt_coverage|low_aeo_readiness |
| 146 | Why Digital Crane Scale Maintenance is Important for Optimal Performa… | `/blog/25682/digital-scales/how-to-maintain-a-digital-crane-scale/` | 71 | 78 | -7 | low_aeo_readiness |
| 71 | How Moisture Analyzers Ensure Efficient and Clean Burning Wood Pellets | `/blog/1509/moisture-analyzers/use-a-moisture-analyzer-for-wood-pellet-quality-control/` | 74 | 80 | -6 | low_aeo_readiness |
| 53 | Boosting Efficiency with a Digital Platform Scale: The Versatile Solu… | `/blog/4477/digital-scales/digital-platform-scale-performs-multiple-functions/` | 73 | 79 | -6 | low_readability|low_aeo_readiness |
| 87 | How to Select the Right Parts Washers for Your Needs | `/blog/26257/ultrasonic-cleaner-blogs/how-to-select-parts-washers/` | 74 | 79 | -5 | low_aeo_readiness |

## Top Improvements
| ID | Title | Path | Local | Live | Delta |
|---:|---|---|---:|---:|---:|
| 93 | IQ, OQ, PQ Examples for Analytical Instruments | `/blog/27912/hplc-flow-meter/explanation-iq-oq-pq/` | 80 | 74 | 6 |

## Missing on One Side
- None.

## Artifacts
- CSV: `tovatech-theme/exports/blog-live-vs-local-comparison-2026-02-25.csv`
- JSON: `tovatech-theme/exports/blog-live-vs-local-comparison-2026-02-25.json`
- Report: `reports/BLOG-LIVE-VS-LOCAL-REPORT-2026-02-25.md`

## Notes
- This is rendered-page comparison on identical blog slugs.
- If either side fails to render, the row is marked `Unmatched` and excluded from score deltas.
