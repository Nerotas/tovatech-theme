# Live vs New Site SEO/AEO/AI Comparison Report

Date: 2026-02-24
Live site: `https://tovatech.com`
New site: `http://localhost:3000`

## Scope and Method
- Crawled new-site links from `/` + sitemap seeds up to depth 4 with max 320 discovered paths.
- For each new-site page, checked exact path on live site first.
- If exact path was unavailable, matched to live sitemap URL by slug/token similarity (scored). 
- Scoring: SEO (title/meta/h1/canonical/indexability/content/schema) + AEO/AI extractability (FAQ/schema/QA readiness).
- Classification: `Improved` >= +8, `Regressed` <= -8 total score delta.

## Coverage
- New-site paths discovered: **320**
- Candidate new-site HTML paths: **71**
- Compared pages (new site + matched live): **37**
- Exact path matches: **8**
- Mapped URL matches: **29**
- Unmatched new-site pages: **34**
- Fetch/analyze errors: **0**

## Confidence Bands
- High confidence: **8 exact-path comparisons**.
- Medium confidence: **29 mapped comparisons** using slug/token similarity.
- Low confidence: unmatched new-site paths are listed but not force-matched to unrelated live URLs.

## Mapping Quality
- High-confidence mapped rows (score >= 0.80): **10**
- Medium-confidence mapped rows (0.50 - 0.79): **9**
- Low-confidence mapped rows (< 0.50): **10**

## Headline Result
- Improved: **28**
- Neutral: **9**
- Regressed: **0**
- Avg total score: new site **89.5** vs live **75.6** (delta **13.9**)
- Avg SEO score: new site **57.8** vs live **58.4** (delta **-0.6**)
- Avg AEO score: new site **31.8** vs live **17.2** (delta **14.5**)

## Structured Data Snapshot (Compared Set)
- Pages with JSON-LD: new site **37** vs live **37**
- Pages with FAQPage schema: new site **21** vs live **0**

## Landing Page Snapshot
| Path | New Site | Live | Delta | Match Type |
|---|---:|---:|---:|---|
| `/` | 73 | 74 | -1 | exact |
| `/ultrasonic-cleaners/` | 96 | 88 | 8 | exact |

## Exact-Path Snapshot (High Confidence)
| Path | New Site | Live | Delta | Status |
|---|---:|---:|---:|---|
| `/ultrasonic-cleaners/industrial/` | 96 | 69 | 27 | Improved |
| `/ultrasonic-cleaners/benchtop/` | 96 | 76 | 20 | Improved |
| `/digital-scales/` | 100 | 82 | 18 | Improved |
| `/ultrasonic-cleaners/accessories/` | 96 | 82 | 14 | Improved |
| `/ultrasonic-cleaners/` | 96 | 88 | 8 | Improved |
| `/learning-center/` | 72 | 69 | 3 | Neutral |
| `/moisture-analyzers/` | 81 | 80 | 1 | Neutral |
| `/` | 73 | 74 | -1 | Neutral |

## Top Improved Paths
| New Site Path | Matched Live Path | Match Type | Match Score | New Site | Live | Delta |
|---|---|---|---:|---:|---:|---:|
| `/ultrasonic-cleaners/kits/` | `/ultrasonic-cleaners/ultrasonic-cleaning-using-flammable-solvents-beaker-kits/` | mapped | 0.54 | 100 | 69 | 31 |
| `/cleaning-with-flammable-solvents/` | `/ultrasonic-cleaners/cleaning-with-flammable-solvents/` | mapped | 1 | 90 | 63 | 27 |
| `/ultrasonic-cleaners/industrial/` | `/ultrasonic-cleaners/industrial/` | exact | 1 | 96 | 69 | 27 |
| `/steam-jet-cleaners/` | `/ultrasonic-cleaners/elmasteam-steam-jet-cleaners/` | mapped | 0.557 | 96 | 72 | 24 |
| `/ultrasonic-cleaners/accessories/drying-units/` | `/ultrasonic-cleaners/elmadry-td-drying-units/` | mapped | 0.74 | 96 | 74 | 22 |
| `/ultrasonic-cleaners/benchtop/` | `/ultrasonic-cleaners/benchtop/` | exact | 1 | 96 | 76 | 20 |
| `/ultrasonic-cleaners/industrial/shiraclean/` | `/ultrasonic-cleaners/shiraclean/` | mapped | 1 | 94 | 74 | 20 |
| `/digital-scales/` | `/digital-scales/` | exact | 1 | 100 | 82 | 18 |
| `/ultrasonic-cleaners/benchtop/elmasonic-sieve-cleaners/` | `/ultrasonic-cleaners/ultrasonic-sieve-cleaning/` | mapped | 0.6 | 85 | 68 | 17 |
| `/ultrasonic-cleaners/benchtop/elmasonic-e-plus/` | `/ultrasonic-cleaners/elmasonic-e-plus-line-cleaners/` | mapped | 1 | 85 | 69 | 16 |
| `/ultrasonic-cleaners/accessories/` | `/ultrasonic-cleaners/accessories/` | exact | 1 | 96 | 82 | 14 |
| `/ultrasonic-cleaners/accessories/lids/` | `/ultrasonic-cleaners/accessories/` | mapped | 0.6 | 96 | 82 | 14 |
| `/ultrasonic-cleaners/accessories/mats/` | `/ultrasonic-cleaners/accessories/` | mapped | 0.6 | 96 | 82 | 14 |
| `/ultrasonic-cleaners/accessories/other/` | `/ultrasonic-cleaners/accessories/` | mapped | 0.6 | 96 | 82 | 14 |
| `/ultrasonic-cleaners/benchtop/elmasonic-p/` | `/ultrasonic-cleaners/elmasonic-p-line-cleaners/` | mapped | 0.84 | 85 | 74 | 11 |
| `/ultrasonic-cleaners/benchtop/elmasonic-select/` | `/ultrasonic-cleaners/elmasonic-select-ultrasonic-cleaner/` | mapped | 1 | 85 | 74 | 11 |
| `/ultrasonic-cleaners/benchtop/elmasonic-xtra-tt/` | `/ultrasonic-cleaners/elma-xtra-tt/` | mapped | 1 | 85 | 74 | 11 |
| `/ultrasonic-cleaners/benchtop/elmasonic-xtra/` | `/ultrasonic-cleaners/elma-xtra/` | mapped | 0.883 | 85 | 74 | 11 |
| `/ultrasonic-cleaners/industrial/elmasonic-xtra-st/` | `/ultrasonic-cleaners/xtra-st-ulrasonic-cleaners/` | mapped | 0.6 | 85 | 74 | 11 |
| `/ultrasonic-cleaners/` | `/ultrasonic-cleaners/` | exact | 1 | 96 | 88 | 8 |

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