# Live vs New Site SEO/AEO/AI Comparison Report

Date: 2026-02-24
Live site: `https://tovatech.com`
New site: `http://localhost:3000`

## Executive Scorecard
| Category | New Site | Live Site | Delta |
|---|---:|---:|---:|
| Overall Site Score (Avg Total) | 92.4 | 74.0 | +18.4 |
| SEO Score (Avg) | 59.7 | 58.1 | +1.6 |
| AEO Score (Avg) | 32.8 | 15.9 | +16.8 |
| Keyword Strength (Avg) | 91.6 | 86.5 | +5.2 |
| UX Heuristic Score (Avg) | 99.2 | 89.9 | +9.4 |
| Confidence-Weighted Site Score | 91.21 | 73.90 | +17.31 |
| Exact-Path-Only Site Score | 89.92 | 75.38 | +14.54 |
| Business-Weighted Site Score | 91.21 | 73.90 | +17.31 |
| Improved / Neutral / Regressed | 37 / 8 / 0 | - | - |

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

### Keyword Strength (Avg)
- What it is: The average on-page keyword alignment score across compared pages.
- How it is scored: Per page, 0-100 from primary keyword token coverage in title, H1, meta description, and body occurrences.
- Why it is valuable: It shows whether primary intent terms are consistently reinforced in high-signal fields.

### UX Heuristic Score (Avg)
- What it is: The average content-UX quality score derived from page HTML structure.
- How it is scored: Per page, 0-100 from heading structure, internal linking depth, image alt coverage, paragraph/list scannability, and CTA presence.
- Why it is valuable: It provides a repeatable UX proxy for content discoverability and conversion readiness.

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
- Added diagnostics: keyword-strength signals, UX-heuristic signals, redirect/final URL behavior, robots/meta/x-robots indexability, canonical target checks, sitemap inclusion, schema required-field coverage.
- Traffic weighting not provided (all rows use default weight 1.0).
- Classification: `Improved` >= +8, `Regressed` <= -8 total score delta.

## Coverage
- New-site paths discovered: **320**
- Candidate new-site HTML paths: **80**
- Compared pages (new site + matched live): **45**
- Exact path matches: **13**
- Mapped URL matches: **32**
- Manual mapped comparisons: **8**
- Similarity mapped comparisons: **24**
- Unmatched new-site pages: **35**
- Expected unmatched new-only pages: **17**
- Fetch/analyze errors: **0**
- Robots.txt fetch status: local **200**, live **200**

## Confidence Bands
- High confidence: **13 exact-path comparisons**.
- Medium confidence: **8 mapped comparisons** using curated path mappings.
- Medium confidence: **24 mapped comparisons** using slug/token similarity.
- Low confidence: unmatched new-site paths are listed but not force-matched to unrelated live URLs.

## Expected New-Only Pages
- These paths are expected to be unmatched because they do not exist on the live site.
- `/aerospace/`
- `/automotive-industry/`
- `/crest/`
- `/electronics-industry/`
- `/firearms-industry/`
- `/industrial-mro/`
- `/industries/`
- `/l-r/`
- `/laboratory-industry/`
- `/medical-device-manufacturing-industry/`
- `/medical-instrument-cleaning/`
- `/optics-industry/`
- `/pharmaceutical-and-biotech/`
- `/plastics-injection-molding-industry/`
- `/precision-machining-and-tooling/`
- `/sonicator/`
- `/tovatech/`

## Mapping Quality
- High-confidence mapped rows (score >= 0.80): **16**
- Medium-confidence mapped rows (0.50 - 0.79): **8**
- Low-confidence mapped rows (< 0.50): **8**

## Headline Result
- Improved: **37**
- Neutral: **8**
- Regressed: **0**
- Avg total score: new site **92.4** vs live **74.0** (delta **18.4**)
- Avg SEO score: new site **59.7** vs live **58.1** (delta **1.6**)
- Avg AEO score: new site **32.8** vs live **15.9** (delta **16.8**)
- Avg keyword strength: new site **91.6** vs live **86.5** (delta **5.2**)
- Avg UX heuristic score: new site **99.2** vs live **89.9** (delta **9.4**)
- Confidence-weighted avg total delta: **17.31**
- Exact-path-only avg total delta: **14.54**
- Business-weighted avg total delta: **17.31**
- Rows with business weight > 0: **45**

## Crawl + Indexability Snapshot
- Effective indexable pages: local **0** vs live **45**
- Indexable-for-scoring pages: local **45** vs live **45**
- Robots.txt blocked pages: local **45** vs live **0**
- X-Robots noindex pages: local **0** vs live **0**
- In sitemap: local **2** vs live **45**

## Canonical + Redirect Snapshot
- Avg redirect hops: local **0.16** vs live **0.00**
- Self-referencing canonicals: local **45** vs live **45**
- Canonical target indexable: local **45** vs live **45**

## Structured Data Snapshot (Compared Set)
- Pages with JSON-LD: new site **45** vs live **45**
- Pages with FAQPage schema: new site **32** vs live **1**
- Pages with HowTo schema: new site **5** vs live **0**
- Avg required-field schema coverage: local **93.0%** vs live **100.0%**
- Invalid JSON-LD blocks: local **0** vs live **0**
- Schema quality issues (missing required fields): local **136** vs live **0**

## Keyword Snapshot
- Pages with extracted primary keyword phrase: local **45** vs live **45**
- Avg keyword body-token coverage: local **99.4%** vs live **97.2%**
- Avg keyword strength score: local **91.6** vs live **86.5**

## UX Snapshot
- Avg UX heuristic score: local **99.2** vs live **89.9**
- Avg image alt coverage: local **98.0%** vs live **80.3%**
- Avg CTA elements per page: local **43.5** vs live **1.7**

## Landing Page Snapshot
| Path | New Site | Live | Delta | Match Type |
|---|---:|---:|---:|---|
| `/` | 97 | 74 | 23 | exact |
| `/ultrasonic-cleaners/` | 100 | 88 | 12 | exact |

## Exact-Path Snapshot (High Confidence)
| Path | New Site | Live | Delta | Status |
|---|---:|---:|---:|---|
| `/ultrasonic-cleaners/industrial/` | 100 | 69 | 31 | Improved |
| `/moisture-analyzers/` | 104 | 80 | 24 | Improved |
| `/ultrasonic-cleaners/benchtop/` | 100 | 76 | 24 | Improved |
| `/` | 97 | 74 | 23 | Improved |
| `/digital-scales/` | 100 | 82 | 18 | Improved |
| `/ultrasonic-cleaners/accessories/` | 100 | 82 | 18 | Improved |
| `/blog/` | 85 | 69 | 16 | Improved |
| `/ultrasonic-cleaners/` | 100 | 88 | 12 | Improved |
| `/learning-center/` | 80 | 69 | 11 | Improved |
| `/blog/25879/ultrasonic-cleaner-blogs/selecting-ultrasonic-cleaning-solutions/` | 77 | 74 | 3 | Neutral |
| `/blog/26568/ultrasonic-cleaner-blogs/how-to-specify-an-industrial-ultrasonic-cleaner/` | 72 | 69 | 3 | Neutral |
| `/blog/622/ultrasonic-cleaner-blogs/ultrasonic-cleaner-efficient-for-machine-parts/` | 77 | 74 | 3 | Neutral |
| `/blog/719/ultrasonic-cleaner-blogs/protect-equipment-during-ultrasonic-cleaning/` | 77 | 74 | 3 | Neutral |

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
| `/moisture-analyzers/` | `/moisture-analyzers/` | exact | 1 | 104 | 80 | 24 |
| `/ultrasonic-cleaners/benchtop/` | `/ultrasonic-cleaners/benchtop/` | exact | 1 | 100 | 76 | 24 |
| `/` | `/` | exact | 1 | 97 | 74 | 23 |
| `/ultrasonic-cleaners/benchtop/elmasonic-p/` | `/ultrasonic-cleaners/elmasonic-p-line-cleaners/` | mapped | 0.84 | 97 | 74 | 23 |
| `/ultrasonic-cleaners/benchtop/elmasonic-select/` | `/ultrasonic-cleaners/elmasonic-select-ultrasonic-cleaner/` | mapped | 1 | 97 | 74 | 23 |
| `/ultrasonic-cleaners/benchtop/elmasonic-xtra/` | `/ultrasonic-cleaners/elma-xtra/` | mapped | 0.883 | 97 | 74 | 23 |
| `/ultrasonic-cleaners/industrial/elmasonic-xtra-st/` | `/ultrasonic-cleaners/xtra-st-ulrasonic-cleaners/` | mapped | 0.6 | 97 | 74 | 23 |
| `/ultrasonic-cleaners/industrial/shiraclean/` | `/ultrasonic-cleaners/shiraclean/` | mapped | 1 | 97 | 74 | 23 |
| `/flammable-solvent-cleaning/elmasolvex/` | `/ultrasonic-cleaners/elmasolvex-va-explosion-proof-tabletop-ultrasonic-cleaner/` | mapped | 1 | 93 | 74 | 19 |
| `/digital-scales/` | `/digital-scales/` | exact | 1 | 100 | 82 | 18 |
| `/ultrasonic-cleaners/accessories/` | `/ultrasonic-cleaners/accessories/` | exact | 1 | 100 | 82 | 18 |
| `/ultrasonic-cleaners/accessories/lids/` | `/ultrasonic-cleaners/accessories/` | mapped | 0.6 | 100 | 82 | 18 |

Low-confidence mapped improvements (score < 0.50) were excluded from the table: **8**.

## Sales-Weighted Impact
| Path | Match Type | Confidence | Traffic Weight | Delta | Weighted Impact |
|---|---|---:|---:|---:|---:|
| `/ultrasonic-cleaners/industrial/` | exact | 1 | 1 | 31 | 31 |
| `/cleaning-with-flammable-solvents/` | mapped | 0.9 | 1 | 31 | 27.9 |
| `/ultrasonic-cleaners/benchtop/elmasonic-e-plus/` | mapped | 0.9 | 1 | 28 | 25.2 |
| `/moisture-analyzers/` | exact | 1 | 1 | 24 | 24 |
| `/ultrasonic-cleaners/benchtop/` | exact | 1 | 1 | 24 | 24 |
| `/` | exact | 1 | 1 | 23 | 23 |
| `/flammable-solvent-cleaning/sol-xp/` | mapped | 0.9 | 1 | 25 | 22.5 |
| `/ultrasonic-cleaners/benchtop/elmasonic-select/` | mapped | 0.9 | 1 | 23 | 20.7 |
| `/ultrasonic-cleaners/industrial/shiraclean/` | mapped | 0.9 | 1 | 23 | 20.7 |
| `/ultrasonic-cleaners/accessories/drying-units/` | mapped | 0.731 | 1 | 26 | 19.006 |
| `/ultrasonic-cleaners/benchtop/elmasonic-xtra/` | mapped | 0.824 | 1 | 23 | 18.9509 |
| `/ultrasonic-cleaners/kits/` | mapped | 0.601 | 1 | 31 | 18.631 |

## Sales-Weighted Risks
- No weighted regression risks were detected.

## Regressed Paths (Review)
- No meaningful regressions in this run.

## Unmatched New-Site Paths
- `/about-us/`
- `/about-us/founders/`
- `/aerospace/`
- `/automotive-industry/`
- `/brands/`
- `/branson/`
- `/corepoint/`
- `/crest/`
- `/electronics-industry/`
- `/firearms-industry/`
- `/how-to-use-a-beaker-kit/`
- `/industrial-mro/`
- `/industries/`
- `/kern/`
- `/l-r/`
- `/laboratory-industry/`
- `/medical-device-manufacturing-industry/`
- `/medical-instrument-cleaning/`
- `/optical/`
- `/optics-industry/`
- `/pharmaceutical-and-biotech/`
- `/plastics-injection-molding-industry/`
- `/precisa/`
- `/precision-machining-and-tooling/`
- `/sharpertek/`
- `/sitemap.php`
- `/sitemap/categories/`
- `/sitemap/pages/`
- `/sonicator/`
- `/tovatech/`
- ... plus 5 more (see CSV).

## Artifacts
- CSV: `exports/live-vs-local-seo-aeo-comparison-2026-02-24.csv`
- Report: `reports/seo/LIVE-VS-LOCAL-SEO-AEO-REPORT-2026-02-24.md`

## Notes
- This is a rendered HTML comparison, not an organic rank report.
- `Keyword Strength` and `UX Heuristic` are deterministic HTML/content proxies, not rank-position or Core Web Vitals metrics.
- Mapped-url rows are useful for migration benchmarking but carry lower certainty than exact path matches.
- Use confidence-weighted and sales-weighted impact rows to prioritize pages most likely to affect ultrasonic cleaner traffic and revenue.