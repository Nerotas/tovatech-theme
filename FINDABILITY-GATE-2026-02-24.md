# Findability Gate Report

Date: 2026-02-24
Input comparison CSV: `exports/live-vs-local-seo-aeo-comparison-2026-02-24.csv`
New site origin: `http://localhost:3000`

Mode: **Target Tracking** (non-blocking)
Targets Met: **6/6 (100.0%)**

## Gate Targets
| Metric | Target | Measured | Status |
|---|---|---|---|
| T0 Average New-Site Score | avg local total score >= 80.0 | avg 92.2 | **On Target** |
| G1 Exact-Path SEO Average Delta | new-site exact avg SEO >= live +1.0 | delta 2.22 | **On Target** |
| G2 Meta Description Compliance | exact-path 100% in 120-160 and overall >= 95% | exact 100.0%, overall 100.0% | **On Target** |
| G3 H1 Compliance | single H1 >= 98% overall and 100% on money pages | overall 100.0%, money-page 100%=yes | **On Target** |
| G4 Technical Crawlability | 0 missing canonical, 0 noindex, 0 broken internal links | missing canonical 0, noindex 0, broken links 0 | **On Target** |
| G5 Landing Page Wins | `/` and `/ultrasonic-cleaners/` both score above live | / 100 vs 74; /ultrasonic-cleaners/ 100 vs 88 | **On Target** |

## Scoring System (Quick)
- Per-page total score = `SEO score + AEO score`.
- `SEO score` covers title/meta length, single H1, canonical, indexability, content depth, internal links, and structured data presence.
- `AEO score` covers answer-extractability signals such as FAQ schema, Collection/Product/ItemList schema, visible FAQ/QA patterns, and heading structure.
- Report averages are calculated from the compared page set in the input CSV.

## Coverage
- Compared pages: 38
- Exact-path pages: 9
- Money pages evaluated: 10/10
- Technical scope: exact (9 pages crawled)
- Internal links checked: 132

