# Findability Gate Report

Date: 2026-02-24
Input comparison CSV: `exports/live-vs-local-seo-aeo-comparison-2026-02-24.csv`
New site origin: `http://localhost:3000`

Mode: **Target Tracking** (non-blocking)
Targets Met: **5/6 (83.3%)**

## Executive Scorecard
| Category | New Site | Live Site | Delta |
|---|---:|---:|---:|
| Overall Site Score (Avg Total) | 97.1 | 75.0 | +22.0 |
| SEO Score (Avg) | 59.7 | 58.5 | +1.2 |
| AEO Score (Avg) | 37.4 | 16.5 | +20.8 |
| Confidence-Weighted Site Score | 96.46 | 75.12 | +21.35 |
| Business-Weighted Site Score | 96.46 | 75.12 | +21.35 |
| Improved / Neutral / Regressed | 32 / 1 / 0 | - | - |

## Score Definitions
### Overall Site Score (Avg Total)
- What it is: The average of each page's `total_score` across all compared rows in the input CSV.
- How it is scored: `total_score = seo_score + aeo_score` per page, then averaged.
- Why it is valuable: It gives one clear KPI for whether the new site quality is actually higher than live.

### SEO Score (Avg)
- What it is: Average classic SEO quality score over the compared set.
- How it is scored: Per page, max 60 points from title, meta description, H1, canonical, indexability, content depth, internal links, and structured data presence.
- Why it is valuable: It tracks baseline search-engine readiness that supports sustainable ranking growth.

### AEO Score (Avg)
- What it is: Average answer-engine optimization score over the compared set.
- How it is scored: Per page, max 40 points from FAQ/HowTo/Product/ItemList-style schema and answer-extractability patterns.
- Why it is valuable: It measures how well your content can win AI answers and rich result opportunities.

### Confidence-Weighted Site Score
- What it is: Site score adjusted for match confidence between local and live pages.
- How it is scored: Weighted average using `confidence_weight` from the comparison CSV (exact and stronger mappings contribute more).
- Why it is valuable: It limits distortion from low-confidence URL mappings.

### Business-Weighted Site Score
- What it is: Site score adjusted by confidence and business traffic weight.
- How it is scored: Weighted average using `confidence_weight * traffic_weight`; when no traffic file is supplied, weight defaults to `1.0`.
- Why it is valuable: It focuses decisions on pages that matter most for traffic and ultrasonic-cleaner sales.

## Gate Targets
| Metric | Target | Measured | Status |
|---|---|---|---|
| T0 Average New-Site Score | avg local total score >= 80.0 | avg 97.1 | **On Target** |
| G1 Exact-Path SEO Average Delta | new-site exact avg SEO >= live +1.0 | delta 1.43 | **On Target** |
| G2 Meta Description Compliance | exact-path 100% in 120-160 and overall >= 95% | exact 100.0%, overall 93.9% | **Below Target** |
| G3 H1 Compliance | single H1 >= 98% overall and 100% on money pages | overall 100.0%, money-page 100%=yes | **On Target** |
| G4 Technical Crawlability | 0 missing canonical, 0 noindex, 0 broken internal links | missing canonical 0, noindex 0, broken links 0 | **On Target** |
| G5 Landing Page Wins | `/` and `/ultrasonic-cleaners/` both score above live | / 97 vs 74; /ultrasonic-cleaners/ 100 vs 88 | **On Target** |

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
- Compared pages: 33
- Exact-path pages: 7
- Money pages evaluated: 10/10
- Technical scope: exact (7 pages crawled)
- Internal links checked: 126

