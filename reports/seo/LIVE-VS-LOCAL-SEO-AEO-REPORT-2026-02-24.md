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
- Scoring: SEO (title/meta/h1/canonical/indexability/content/schema) + AEO/AI extractability (FAQ/HowTo/schema/QA readiness).
- Classification: `Improved` >= +8, `Regressed` <= -8 total score delta.

## Coverage
- New-site paths discovered: **320**
- Candidate new-site HTML paths: **68**
- Compared pages (new site + matched live): **41**
- Exact path matches: **9**
- Mapped URL matches: **32**
- Manual mapped comparisons: **8**
- Similarity mapped comparisons: **24**
- Unmatched new-site pages: **27**
- Expected unmatched new-only pages: **17**
- Fetch/analyze errors: **0**

## Confidence Bands
- High confidence: **9 exact-path comparisons**.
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
- Neutral: **4**
- Regressed: **0**
- Avg total score: new site **92.0** vs live **74.1** (delta **17.8**)
- Avg SEO score: new site **59.8** vs live **58.0** (delta **1.7**)
- Avg AEO score: new site **32.2** vs live **16.1** (delta **16.1**)

## Structured Data Snapshot (Compared Set)
- Pages with JSON-LD: new site **41** vs live **41**
- Pages with FAQPage schema: new site **25** vs live **1**
- Pages with HowTo schema: new site **5** vs live **0**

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
| `/learning-center/` | 80 | 69 | 11 | Improved |
| `/moisture-analyzers/` | 89 | 80 | 9 | Improved |

## Top Improved Paths
| New Site Path | Matched Live Path | Match Type | Match Score | New Site | Live | Delta |
|---|---|---|---:|---:|---:|---:|
| `/cleaning-with-flammable-solvents/` | `/ultrasonic-cleaners/cleaning-with-flammable-solvents/` | mapped | 1 | 94 | 63 | 31 |
| `/ultrasonic-cleaners/industrial/` | `/ultrasonic-cleaners/industrial/` | exact | 1 | 100 | 69 | 31 |
| `/ultrasonic-cleaners/kits/` | `/ultrasonic-cleaners/ultrasonic-cleaning-using-flammable-solvents-beaker-kits/` | mapped | 0.54 | 100 | 69 | 31 |
| `/steam-jet-cleaners/` | `/ultrasonic-cleaners/elmasteam-steam-jet-cleaners/` | mapped | 0.557 | 100 | 72 | 28 |
| `/` | `/` | exact | 1 | 100 | 74 | 26 |
| `/ultrasonic-cleaners/accessories/drying-units/` | `/ultrasonic-cleaners/elmadry-td-drying-units/` | mapped | 0.74 | 100 | 74 | 26 |
| `/flammable-solvent-cleaning/sol-xp/` | `/ultrasonic-cleaners/tovatech-sol-xp-series-explosion-proof-ultrasonic-cleaner/` | mapped | 1 | 93 | 68 | 25 |
| `/ultrasonic-cleaners/benchtop/` | `/ultrasonic-cleaners/benchtop/` | exact | 1 | 100 | 76 | 24 |
| `/ultrasonic-cleaners/industrial/shiraclean/` | `/ultrasonic-cleaners/shiraclean/` | mapped | 1 | 94 | 74 | 20 |
| `/flammable-solvent-cleaning/elmasolvex/` | `/ultrasonic-cleaners/elmasolvex-va-explosion-proof-tabletop-ultrasonic-cleaner/` | mapped | 1 | 93 | 74 | 19 |
| `/digital-scales/` | `/digital-scales/` | exact | 1 | 100 | 82 | 18 |
| `/ultrasonic-cleaners/accessories/` | `/ultrasonic-cleaners/accessories/` | exact | 1 | 100 | 82 | 18 |
| `/ultrasonic-cleaners/accessories/lids/` | `/ultrasonic-cleaners/accessories/` | mapped | 0.6 | 100 | 82 | 18 |
| `/ultrasonic-cleaners/accessories/mats/` | `/ultrasonic-cleaners/accessories/` | mapped | 0.6 | 100 | 82 | 18 |
| `/ultrasonic-cleaners/accessories/other/` | `/ultrasonic-cleaners/accessories/` | mapped | 0.6 | 100 | 82 | 18 |
| `/contact-us/` | `/contact/` | mapped | 1 | 74 | 57 | 17 |
| `/ultrasonic-cleaners/benchtop/elmasonic-sieve-cleaners/` | `/ultrasonic-cleaners/ultrasonic-sieve-cleaning/` | mapped | 0.6 | 85 | 68 | 17 |
| `/blog/` | `/blog/` | exact | 1 | 85 | 69 | 16 |
| `/ultrasonic-cleaners/benchtop/elmasonic-e-plus/` | `/ultrasonic-cleaners/elmasonic-e-plus-line-cleaners/` | mapped | 1 | 85 | 69 | 16 |
| `/ultrasonic-cleaners/` | `/ultrasonic-cleaners/` | exact | 1 | 100 | 88 | 12 |

Low-confidence mapped improvements (score < 0.50) were excluded from the table: **8**.

## Regressed Paths (Review)
- No meaningful regressions in this run.

## Unmatched New-Site Paths
- `/about-us/`
- `/about-us/founders/`
- `/aerospace/`
- `/automotive-industry/`
- `/branson/`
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
- `/sharpertek/`
- `/sitemap.php`
- `/sonicator/`
- `/tovatech/`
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