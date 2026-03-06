# Live vs New Site SEO/AEO/AI Comparison Report

Date: 2026-02-24
Live site: `https://tovatech.com`
New site: `http://localhost:3000`

## Executive Scorecard
| Category | New Site | Live Site | Delta |
|---|---:|---:|---:|
| Overall Site Score (Avg Total) | 97.1 | 75.0 | +22.0 |
| SEO Score (Avg) | 59.7 | 58.5 | +1.2 |
| AEO Score (Avg) | 37.4 | 16.5 | +20.8 |
| Confidence-Weighted Site Score | 96.46 | 75.12 | +21.35 |
| Exact-Path-Only Site Score | 98.00 | 78.71 | +19.29 |
| Business-Weighted Site Score | 96.46 | 75.12 | +21.35 |
| Improved / Neutral / Regressed | 32 / 1 / 0 | - | - |

## Score Definitions
### Overall Site Score (Avg Total)
- What it is: The average of each page's `total_score` for all compared pages.
- How it is scored: `total_score = seo_score + aeo_score` per page, then averaged across the compared set.
- Why it is valuable: It is the clearest single quality KPI for migration-readiness across the whole site.

### SEO Score (Avg)
- What it is: The average technical/on-page SEO score across compared pages.
- How it is scored: Per page, max 60 points from title length, meta description length, H1 usage, canonical, indexability, content depth, internal links, and structured-data presence.
- Why it is valuable: It reflects crawl/index and relevance fundamentals needed for stable organic rankings.

### AEO Score (Avg)
- What it is: The average answer-engine optimization score across compared pages.
- How it is scored: Per page, max 40 points from FAQ/HowTo/Product/ItemList-style schema signals plus FAQ/QA and heading extractability patterns.
- Why it is valuable: It indicates how well pages are structured for AI/search answer extraction and richer SERP visibility.

### Confidence-Weighted Site Score
- What it is: Average site score adjusted by comparison confidence.
- How it is scored: Weighted average using `confidence_weight` where exact matches are `1.0`, manual mappings are `0.9`, and heuristic mappings scale from `0.25` to `0.9` by `match_score`.
- Why it is valuable: It reduces overconfidence from weak URL matches and gives a more defensible migration signal.

### Exact-Path-Only Site Score
- What it is: Average score using only exact path matches between new and live.
- How it is scored: Simple averages on the exact-match subset only (no mapped rows).
- Why it is valuable: It is the highest-confidence apples-to-apples benchmark.

### Business-Weighted Site Score
- What it is: Average score adjusted by confidence and business traffic weight.
- How it is scored: Weighted average using `confidence_weight * traffic_weight`; if no traffic CSV is provided, weights default to `1.0`.
- Why it is valuable: It prioritizes performance where SEO changes most affect ultrasonic-cleaner traffic and revenue.

## Scope and Method
- Crawled new-site links from `/` + sitemap seeds up to depth 5 with max 320 discovered paths.
- For each new-site page, checked exact path on live site first.
- Applied curated manual path mappings for known URL migrations (8 mappings configured).
- If exact path was unavailable, matched to live sitemap URL by slug/token similarity (scored). 
- Some pages are intentionally new on the new site and may remain unmatched against live.
- Scoring: SEO (title/meta/h1/canonical/indexability/content/schema) + AEO/AI extractability (FAQ/HowTo/schema/QA readiness).
- Added diagnostics: redirect/final URL behavior, robots/meta/x-robots indexability, canonical target checks, sitemap inclusion, schema required-field coverage.
- Traffic weighting not provided (all rows use default weight 1.0).
- Classification: `Improved` >= +8, `Regressed` <= -8 total score delta.

## Coverage
- New-site paths discovered: **320**
- Candidate new-site HTML paths: **48**
- Compared pages (new site + matched live): **33**
- Exact path matches: **7**
- Mapped URL matches: **26**
- Manual mapped comparisons: **3**
- Similarity mapped comparisons: **23**
- Unmatched new-site pages: **15**
- Expected unmatched new-only pages: **9**
- Fetch/analyze errors: **0**
- Robots.txt fetch status: local **200**, live **200**

## Confidence Bands
- High confidence: **7 exact-path comparisons**.
- Medium confidence: **3 mapped comparisons** using curated path mappings.
- Medium confidence: **23 mapped comparisons** using slug/token similarity.
- Low confidence: unmatched new-site paths are listed but not force-matched to unrelated live URLs.

## Expected New-Only Pages
- These paths are expected to be unmatched because they do not exist on the live site.
- `/aerospace/`
- `/automotive-industry/`
- `/electronics-industry/`
- `/firearms-industry/`
- `/industrial-mro/`
- `/industries/`
- `/laboratory-industry/`
- `/medical-device-manufacturing-industry/`
- `/sonicator/`

## Mapping Quality
- High-confidence mapped rows (score >= 0.80): **10**
- Medium-confidence mapped rows (0.50 - 0.79): **8**
- Low-confidence mapped rows (< 0.50): **8**

## Headline Result
- Improved: **32**
- Neutral: **1**
- Regressed: **0**
- Avg total score: new site **97.1** vs live **75.0** (delta **22.0**)
- Avg SEO score: new site **59.7** vs live **58.5** (delta **1.2**)
- Avg AEO score: new site **37.4** vs live **16.5** (delta **20.8**)
- Confidence-weighted avg total delta: **21.35**
- Exact-path-only avg total delta: **19.29**
- Business-weighted avg total delta: **21.35**
- Rows with business weight > 0: **33**

## Crawl + Indexability Snapshot
- Effective indexable pages: local **0** vs live **33**
- Indexable-for-scoring pages: local **33** vs live **33**
- Robots.txt blocked pages: local **33** vs live **0**
- X-Robots noindex pages: local **0** vs live **0**
- In sitemap: local **2** vs live **33**

## Canonical + Redirect Snapshot
- Avg redirect hops: local **0.00** vs live **0.00**
- Self-referencing canonicals: local **33** vs live **33**
- Canonical target indexable: local **33** vs live **33**

## Structured Data Snapshot (Compared Set)
- Pages with JSON-LD: new site **33** vs live **33**
- Pages with FAQPage schema: new site **30** vs live **0**
- Pages with HowTo schema: new site **5** vs live **0**
- Avg required-field schema coverage: local **93.1%** vs live **100.0%**
- Invalid JSON-LD blocks: local **0** vs live **0**
- Schema quality issues (missing required fields): local **119** vs live **0**

## Landing Page Snapshot
| Path | New Site | Live | Delta | Match Type |
|---|---:|---:|---:|---|
| `/` | 97 | 74 | 23 | exact |
| `/ultrasonic-cleaners/` | 100 | 88 | 12 | exact |

## Exact-Path Snapshot (High Confidence)
| Path | New Site | Live | Delta | Status |
|---|---:|---:|---:|---|
| `/ultrasonic-cleaners/industrial/` | 100 | 69 | 31 | Improved |
| `/ultrasonic-cleaners/benchtop/` | 100 | 76 | 24 | Improved |
| `/` | 97 | 74 | 23 | Improved |
| `/digital-scales/` | 100 | 82 | 18 | Improved |
| `/ultrasonic-cleaners/accessories/` | 100 | 82 | 18 | Improved |
| `/ultrasonic-cleaners/` | 100 | 88 | 12 | Improved |
| `/moisture-analyzers/` | 89 | 80 | 9 | Improved |

## Top Improved Paths
| New Site Path | Matched Live Path | Match Type | Match Score | New Site | Live | Delta |
|---|---|---|---:|---:|---:|---:|
| `/cleaning-with-flammable-solvents/` | `/ultrasonic-cleaners/cleaning-with-flammable-solvents/` | mapped | 1 | 94 | 63 | 31 |
| `/ultrasonic-cleaners/industrial/` | `/ultrasonic-cleaners/industrial/` | exact | 1 | 100 | 69 | 31 |
| `/ultrasonic-cleaners/kits/` | `/ultrasonic-cleaners/ultrasonic-cleaning-using-flammable-solvents-beaker-kits/` | mapped | 0.54 | 100 | 69 | 31 |
| `/ultrasonic-cleaners/benchtop/elmasonic-sieve-cleaners/` | `/ultrasonic-cleaners/ultrasonic-sieve-cleaning/` | mapped | 0.6 | 97 | 68 | 29 |
| `/steam-jet-cleaners/` | `/ultrasonic-cleaners/elmasteam-steam-jet-cleaners/` | mapped | 0.557 | 100 | 72 | 28 |
| `/ultrasonic-cleaners/benchtop/elmasonic-e-plus/` | `/ultrasonic-cleaners/elmasonic-e-plus-line-cleaners/` | mapped | 1 | 97 | 69 | 28 |
| `/ultrasonic-cleaners/accessories/drying-units/` | `/ultrasonic-cleaners/elmadry-td-drying-units/` | mapped | 0.74 | 100 | 74 | 26 |
| `/flammable-solvent-cleaning/sol-xp/` | `/ultrasonic-cleaners/tovatech-sol-xp-series-explosion-proof-ultrasonic-cleaner/` | mapped | 1 | 93 | 68 | 25 |
| `/ultrasonic-cleaners/benchtop/` | `/ultrasonic-cleaners/benchtop/` | exact | 1 | 100 | 76 | 24 |
| `/` | `/` | exact | 1 | 97 | 74 | 23 |
| `/ultrasonic-cleaners/benchtop/elmasonic-p/` | `/ultrasonic-cleaners/elmasonic-p-line-cleaners/` | mapped | 0.84 | 97 | 74 | 23 |
| `/ultrasonic-cleaners/benchtop/elmasonic-select/` | `/ultrasonic-cleaners/elmasonic-select-ultrasonic-cleaner/` | mapped | 1 | 97 | 74 | 23 |
| `/ultrasonic-cleaners/benchtop/elmasonic-xtra/` | `/ultrasonic-cleaners/elma-xtra/` | mapped | 0.883 | 97 | 74 | 23 |
| `/ultrasonic-cleaners/industrial/elmasonic-xtra-st/` | `/ultrasonic-cleaners/xtra-st-ulrasonic-cleaners/` | mapped | 0.6 | 97 | 74 | 23 |
| `/ultrasonic-cleaners/industrial/shiraclean/` | `/ultrasonic-cleaners/shiraclean/` | mapped | 1 | 94 | 74 | 20 |
| `/flammable-solvent-cleaning/elmasolvex/` | `/ultrasonic-cleaners/elmasolvex-va-explosion-proof-tabletop-ultrasonic-cleaner/` | mapped | 1 | 93 | 74 | 19 |
| `/digital-scales/` | `/digital-scales/` | exact | 1 | 100 | 82 | 18 |
| `/ultrasonic-cleaners/accessories/` | `/ultrasonic-cleaners/accessories/` | exact | 1 | 100 | 82 | 18 |
| `/ultrasonic-cleaners/accessories/lids/` | `/ultrasonic-cleaners/accessories/` | mapped | 0.6 | 100 | 82 | 18 |
| `/ultrasonic-cleaners/accessories/mats/` | `/ultrasonic-cleaners/accessories/` | mapped | 0.6 | 100 | 82 | 18 |

Low-confidence mapped improvements (score < 0.50) were excluded from the table: **8**.

## Sales-Weighted Impact
| Path | Match Type | Confidence | Traffic Weight | Delta | Weighted Impact |
|---|---|---:|---:|---:|---:|
| `/ultrasonic-cleaners/industrial/` | exact | 1 | 1 | 31 | 31 |
| `/cleaning-with-flammable-solvents/` | mapped | 0.9 | 1 | 31 | 27.9 |
| `/ultrasonic-cleaners/benchtop/elmasonic-e-plus/` | mapped | 0.9 | 1 | 28 | 25.2 |
| `/ultrasonic-cleaners/benchtop/` | exact | 1 | 1 | 24 | 24 |
| `/` | exact | 1 | 1 | 23 | 23 |
| `/flammable-solvent-cleaning/sol-xp/` | mapped | 0.9 | 1 | 25 | 22.5 |
| `/ultrasonic-cleaners/benchtop/elmasonic-select/` | mapped | 0.9 | 1 | 23 | 20.7 |
| `/ultrasonic-cleaners/accessories/drying-units/` | mapped | 0.731 | 1 | 26 | 19.006 |
| `/ultrasonic-cleaners/benchtop/elmasonic-xtra/` | mapped | 0.824 | 1 | 23 | 18.9509 |
| `/ultrasonic-cleaners/kits/` | mapped | 0.601 | 1 | 31 | 18.631 |
| `/ultrasonic-cleaners/benchtop/elmasonic-sieve-cleaners/` | mapped | 0.64 | 1 | 29 | 18.56 |
| `/ultrasonic-cleaners/benchtop/elmasonic-p/` | mapped | 0.796 | 1 | 23 | 18.308 |

## Sales-Weighted Risks
- No weighted regression risks were detected.

## Regressed Paths (Review)
- No meaningful regressions in this run.

## Unmatched New-Site Paths
- `/aerospace/`
- `/automotive-industry/`
- `/electronics-industry/`
- `/firearms-industry/`
- `/industrial-mro/`
- `/industries/`
- `/laboratory-industry/`
- `/medical-device-manufacturing-industry/`
- `/optical/`
- `/sitemap.php`
- `/sonicator/`
- `/ultrasonic-cleaners/benchtop/crest-powersonic/`
- `/ultrasonic-cleaners/benchtop/l-r-quantrex/`
- `/ultrasonic-cleaners/benchtop/sharpertek/`
- `/ultrasonic-cleaners/ultrasonic-cleaning-solutions/`

## Artifacts
- CSV: `exports/live-vs-local-seo-aeo-comparison-2026-02-24.csv`
- Report: `reports/seo/LIVE-VS-LOCAL-SEO-AEO-REPORT-2026-02-24.md`

## Notes
- This is a rendered HTML comparison, not an organic rank report.
- Mapped-url rows are useful for migration benchmarking but carry lower certainty than exact path matches.
- Use confidence-weighted and sales-weighted impact rows to prioritize pages most likely to affect ultrasonic cleaner traffic and revenue.