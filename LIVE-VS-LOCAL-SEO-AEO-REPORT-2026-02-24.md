# Live vs New Site SEO/AEO/AI Comparison Report

Date: 2026-02-24
Live site: `https://tovatech.com`
New site: `http://localhost:3000`

## Scope and Method
- Crawled new-site links from `/` + sitemap seeds up to depth 5 with max 320 discovered paths.
- For each new-site page, checked exact path on live site first.
- If exact path was unavailable, matched to live sitemap URL by slug/token similarity (scored). 
- Scoring: SEO (title/meta/h1/canonical/indexability/content/schema) + AEO/AI extractability (FAQ/schema/QA readiness).
- Classification: `Improved` >= +8, `Regressed` <= -8 total score delta.

## Coverage
- New-site paths discovered: **320**
- Candidate new-site HTML paths: **72**
- Compared pages (new site + matched live): **38**
- Exact path matches: **9**
- Mapped URL matches: **29**
- Unmatched new-site pages: **34**
- Fetch/analyze errors: **0**

## Confidence Bands
- High confidence: **9 exact-path comparisons**.
- Medium confidence: **29 mapped comparisons** using slug/token similarity.
- Low confidence: unmatched new-site paths are listed but not force-matched to unrelated live URLs.

## Mapping Quality
- High-confidence mapped rows (score >= 0.80): **10**
- Medium-confidence mapped rows (0.50 - 0.79): **9**
- Low-confidence mapped rows (< 0.50): **10**

## Headline Result
- Improved: **31**
- Neutral: **7**
- Regressed: **0**
- Avg total score: new site **92.2** vs live **75.4** (delta **16.8**)
- Avg SEO score: new site **60.0** vs live **58.3** (delta **1.7**)
- Avg AEO score: new site **32.2** vs live **17.1** (delta **15.1**)

## Structured Data Snapshot (Compared Set)
- Pages with JSON-LD: new site **38** vs live **38**
- Pages with FAQPage schema: new site **22** vs live **0**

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
| `/ultrasonic-cleaners/industrial/shiraclean/` | `/ultrasonic-cleaners/shiraclean/` | mapped | 1 | 94 | 74 | 20 |
| `/digital-scales/` | `/digital-scales/` | exact | 1 | 100 | 82 | 18 |
| `/ultrasonic-cleaners/accessories/` | `/ultrasonic-cleaners/accessories/` | exact | 1 | 100 | 82 | 18 |
| `/ultrasonic-cleaners/accessories/lids/` | `/ultrasonic-cleaners/accessories/` | mapped | 0.6 | 100 | 82 | 18 |
| `/ultrasonic-cleaners/accessories/mats/` | `/ultrasonic-cleaners/accessories/` | mapped | 0.6 | 100 | 82 | 18 |
| `/ultrasonic-cleaners/accessories/other/` | `/ultrasonic-cleaners/accessories/` | mapped | 0.6 | 100 | 82 | 18 |
| `/ultrasonic-cleaners/benchtop/elmasonic-sieve-cleaners/` | `/ultrasonic-cleaners/ultrasonic-sieve-cleaning/` | mapped | 0.6 | 85 | 68 | 17 |
| `/blog/` | `/blog/` | exact | 1 | 85 | 69 | 16 |
| `/ultrasonic-cleaners/benchtop/elmasonic-e-plus/` | `/ultrasonic-cleaners/elmasonic-e-plus-line-cleaners/` | mapped | 1 | 85 | 69 | 16 |
| `/ultrasonic-cleaners/` | `/ultrasonic-cleaners/` | exact | 1 | 100 | 88 | 12 |
| `/ultrasonic-cleaners/benchtop/elmasonic-p/` | `/ultrasonic-cleaners/elmasonic-p-line-cleaners/` | mapped | 0.84 | 85 | 74 | 11 |
| `/ultrasonic-cleaners/benchtop/elmasonic-select/` | `/ultrasonic-cleaners/elmasonic-select-ultrasonic-cleaner/` | mapped | 1 | 85 | 74 | 11 |
| `/ultrasonic-cleaners/benchtop/elmasonic-xtra-tt/` | `/ultrasonic-cleaners/elma-xtra-tt/` | mapped | 1 | 85 | 74 | 11 |

Low-confidence mapped improvements (score < 0.50) were excluded from the table: **8**.

## Regressed Paths (Review)
- No meaningful regressions in this run.

## Unmatched New-Site Paths
- `/about-us/`
- `/about-us/founders/`
- `/aerospace/`
- `/automotive-industry/`
- `/clearance-units/`
- `/contact-us/`
- `/crest/`
- `/electronics-industry/`
- `/firearms-industry/`
- `/flammable-solvent-cleaning/elmasolvex/`
- `/flammable-solvent-cleaning/sol-xp/`
- `/industrial-mro/`
- `/industries/`
- `/l-r/`
- `/laboratory-industry/`
- `/learning-center/glossary/`
- `/learning-center/ultrasonic-cleaners-faq/`
- `/learning-center/video-tutorials/`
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
- ... plus 4 more (see CSV).

## Artifacts
- CSV: `tovatech-theme/exports/live-vs-local-seo-aeo-comparison-2026-02-24.csv`
- Report: `LIVE-VS-LOCAL-SEO-AEO-REPORT-2026-02-24.md`

## Notes
- This is a rendered HTML comparison, not an organic rank report.
- Mapped-url rows are useful for migration benchmarking but carry lower certainty than exact path matches.