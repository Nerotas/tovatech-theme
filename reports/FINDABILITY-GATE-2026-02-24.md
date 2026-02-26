# Findability Gate Report

Date: 2026-02-24
Input comparison CSV: `exports/live-vs-local-seo-aeo-comparison-2026-02-24.csv`
New site origin: `http://localhost:3000`

Mode: **Target Tracking** (non-blocking)
Targets Met: **5/6 (83.3%)**

## Gate Targets
| Metric | Target | Measured | Status |
|---|---|---|---|
| T0 Average New-Site Score | avg local total score >= 80.0 | avg 92.0 | **On Target** |
| G1 Exact-Path SEO Average Delta | new-site exact avg SEO >= live +1.0 | delta 2.22 | **On Target** |
| G2 Meta Description Compliance | exact-path 100% in 120-160 and overall >= 95% | exact 100.0%, overall 95.1% | **On Target** |
| G3 H1 Compliance | single H1 >= 98% overall and 100% on money pages | overall 100.0%, money-page 100%=yes | **On Target** |
| G4 Technical Crawlability | 0 missing canonical, 0 noindex, 0 broken internal links | missing canonical 0, noindex 0, broken links 1 | **Below Target** |
| G5 Landing Page Wins | `/` and `/ultrasonic-cleaners/` both score above live | / 100 vs 74; /ultrasonic-cleaners/ 100 vs 88 | **On Target** |

## Scoring System (Quick)
- Per-page total score = `SEO score + AEO score`.
- Current weighting is `SEO max 60` + `AEO max 40` (total max 100).
- `SEO score` covers title/meta length, single H1, canonical, indexability, content depth, internal links, and structured data presence.
- `AEO score` covers answer-extractability signals such as FAQ schema, Collection/Product/ItemList schema, visible FAQ/QA patterns, and heading structure.
- Report averages are calculated from the compared page set in the input CSV.

## Methodology Defense
- This is an **internal composite KPI**, not an official Google/Bing ranking score.
- There is no single widely accepted industry score for SEO+AEO; most tools use proprietary models. Our method is intentionally transparent and repeatable.
- The underlying signals are widely accepted best practices from search-engine guidance and schema standards (indexability, canonicalization, metadata, headings, internal linking, structured data, answer clarity).
- Why this is defensible for decision-making: **Transparent** (signals and thresholds are visible in code and output).
- Why this is defensible for decision-making: **Deterministic** (same input gives same score for consistent before/after comparisons).
- Why this is defensible for decision-making: **Actionable** (each point maps to concrete page-level fixes).
- Why this is defensible for decision-making: **Business-aligned** (combines crawlability fundamentals with AI answer extractability).
- Known limits (important to state):
- Known limits: It does not predict exact organic ranking positions.
- Known limits: It does not model backlink authority, competitor strength, or query-level intent shifts.
- Known limits: It is a pre-launch quality proxy and should be paired with post-launch GSC/analytics outcomes.

## Coverage
- Compared pages: 41
- Exact-path pages: 9
- Money pages evaluated: 10/10
- Technical scope: exact (9 pages crawled)
- Internal links checked: 130

## Broken Internal Links
- `/blog/27841/ultrasonic-cleaner-blogs/ultimate-resource-ultrasonic-cleaning-flammable-solvents/` (status 404)

