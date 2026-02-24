# Live vs New Site SEO/AEO/AI Comparison Report

Date: 2026-02-24
Live site: `https://tovatech.com`
New site: `http://localhost:3000`

## Scope and Method
- Crawled new-site links from `/` + sitemap seeds up to depth 5 with max 320 discovered paths.
- For each new-site page, checked exact path on live site first.
- Applied curated manual path mappings for known URL migrations (8 mappings configured).
- If exact path was unavailable, matched to live sitemap URL by slug/token similarity (scored). 
- Some pages are intentionally new on the new site and may remain unmatched against live.
- Scoring: SEO (title/meta/h1/canonical/indexability/content/schema) + AEO/AI extractability (FAQ/schema/QA readiness).
- Classification: `Improved` >= +8, `Regressed` <= -8 total score delta.

## Coverage
- New-site paths discovered: **320**
- Candidate new-site HTML paths: **72**
- Compared pages (new site + matched live): **45**
- Exact path matches: **9**
- Mapped URL matches: **36**
- Manual mapped comparisons: **8**
- Similarity mapped comparisons: **28**
- Unmatched new-site pages: **27**
- Expected unmatched new-only pages: **17**
- Fetch/analyze errors: **0**

## Confidence Bands
- High confidence: **9 exact-path comparisons**.
- Medium confidence: **8 mapped comparisons** using curated path mappings.
- Medium confidence: **28 mapped comparisons** using slug/token similarity.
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
- High-confidence mapped rows (score >= 0.80): **18**
- Medium-confidence mapped rows (0.50 - 0.79): **9**
- Low-confidence mapped rows (< 0.50): **9**

## Headline Result
- Improved: **35**
- Neutral: **10**
- Regressed: **0**
- Avg total score: new site **90.3** vs live **74.6** (delta **15.7**)
- Avg SEO score: new site **59.6** vs live **58.1** (delta **1.5**)
- Avg AEO score: new site **30.8** vs live **16.5** (delta **14.3**)

## Structured Data Snapshot (Compared Set)
- Pages with JSON-LD: new site **45** vs live **45**
- Pages with FAQPage schema: new site **25** vs live **1**

## Landing Page Snapshot
| Path | New Site | Live | Delta | Match Type |
|---|---:|---:|---:|---|
| `/` | 100 | 74 | 26 | exact |
| `/ultrasonic-cleaners/` | 100 | 88 | 12 | exact |

## Exact-Path Snapshot (High Confidence)
| Path | New Site | Live | Delta | Status |
|---|---:|---:|---:|---|
| `/ultrasonic-cleaners/industrial/` | 100 | 69 | 31 | Improved |
| `/` | 100 | 74 | 26 | Improved |
| `/ultrasonic-cleaners/benchtop/` | 100 | 76 | 24 | Improved |
| `/digital-scales/` | 100 | 82 | 18 | Improved |
| `/ultrasonic-cleaners/accessories/` | 100 | 82 | 18 | Improved |
| `/blog/` | 85 | 69 | 16 | Improved |
| `/ultrasonic-cleaners/` | 100 | 88 | 12 | Improved |
| `/learning-center/` | 77 | 69 | 8 | Improved |
| `/moisture-analyzers/` | 85 | 80 | 5 | Neutral |

## Top Improved Paths
| New Site Path | Matched Live Path | Match Type | Match Score | New Site | Live | Delta |
|---|---|---|---:|---:|---:|---:|
| `/cleaning-with-flammable-solvents/` | `/ultrasonic-cleaners/cleaning-with-flammable-solvents/` | mapped | 1 | 94 | 63 | 31 |
| `/ultrasonic-cleaners/industrial/` | `/ultrasonic-cleaners/industrial/` | exact | 1 | 100 | 69 | 31 |
| `/ultrasonic-cleaners/kits/` | `/ultrasonic-cleaners/ultrasonic-cleaning-using-flammable-solvents-beaker-kits/` | mapped | 0.54 | 100 | 69 | 31 |
| `/steam-jet-cleaners/` | `/ultrasonic-cleaners/elmasteam-steam-jet-cleaners/` | mapped | 0.557 | 100 | 72 | 28 |
| `/` | `/` | exact | 1 | 100 | 74 | 26 |
| `/ultrasonic-cleaners/accessories/drying-units/` | `/ultrasonic-cleaners/elmadry-td-drying-units/` | mapped | 0.74 | 100 | 74 | 26 |
| `/ultrasonic-cleaners/benchtop/` | `/ultrasonic-cleaners/benchtop/` | exact | 1 | 100 | 76 | 24 |
| `/flammable-solvent-cleaning/sol-xp/` | `/ultrasonic-cleaners/tovatech-sol-xp-series-explosion-proof-ultrasonic-cleaner/` | mapped | 1 | 89 | 68 | 21 |
| `/ultrasonic-cleaners/industrial/shiraclean/` | `/ultrasonic-cleaners/shiraclean/` | mapped | 1 | 94 | 74 | 20 |
| `/digital-scales/` | `/digital-scales/` | exact | 1 | 100 | 82 | 18 |
| `/ultrasonic-cleaners/accessories/` | `/ultrasonic-cleaners/accessories/` | exact | 1 | 100 | 82 | 18 |
| `/ultrasonic-cleaners/accessories/lids/` | `/ultrasonic-cleaners/accessories/` | mapped | 0.6 | 100 | 82 | 18 |
| `/ultrasonic-cleaners/accessories/mats/` | `/ultrasonic-cleaners/accessories/` | mapped | 0.6 | 100 | 82 | 18 |
| `/ultrasonic-cleaners/accessories/other/` | `/ultrasonic-cleaners/accessories/` | mapped | 0.6 | 100 | 82 | 18 |
| `/contact-us/` | `/contact/` | mapped | 1 | 74 | 57 | 17 |
| `/ultrasonic-cleaners/benchtop/elmasonic-sieve-cleaners/` | `/ultrasonic-cleaners/ultrasonic-sieve-cleaning/` | mapped | 0.6 | 85 | 68 | 17 |
| `/blog/` | `/blog/` | exact | 1 | 85 | 69 | 16 |
| `/ultrasonic-cleaners/benchtop/elmasonic-e-plus/` | `/ultrasonic-cleaners/elmasonic-e-plus-line-cleaners/` | mapped | 1 | 85 | 69 | 16 |
| `/flammable-solvent-cleaning/elmasolvex/` | `/ultrasonic-cleaners/elmasolvex-va-explosion-proof-tabletop-ultrasonic-cleaner/` | mapped | 1 | 89 | 74 | 15 |
| `/ultrasonic-cleaners/` | `/ultrasonic-cleaners/` | exact | 1 | 100 | 88 | 12 |

Low-confidence mapped improvements (score < 0.50) were excluded from the table: **8**.

## Regressed Paths (Review)
- No meaningful regressions in this run.

## Unmatched New-Site Paths
- `/about-us/`
- `/about-us/founders/`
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
- `/optical/`
- `/optics-industry/`
- `/pharmaceutical-and-biotech/`
- `/plastics-injection-molding-industry/`
- `/precision-machining-and-tooling/`
- `/refrigerators/specialty-refrigerator-products/`
- `/refrigerators/vaccine-storage/`
- `/sitemap.php`
- `/sonicator/`
- `/tovatech/`
- `/ultrasonic-cleaners/benchtop/crest-powersonic/`
- `/ultrasonic-cleaners/benchtop/l-r-quantrex/`
- `/ultrasonic-cleaners/benchtop/sharpertek/`
- `/ultrasonic-cleaners/ultrasonic-cleaning-solutions/`

## Artifacts
- CSV: `tovatech-theme/exports/live-vs-local-seo-aeo-comparison-2026-02-24.csv`
- Report: `LIVE-VS-LOCAL-SEO-AEO-REPORT-2026-02-24.md`

## Notes
- This is a rendered HTML comparison, not an organic rank report.
- Mapped-url rows are useful for migration benchmarking but carry lower certainty than exact path matches.