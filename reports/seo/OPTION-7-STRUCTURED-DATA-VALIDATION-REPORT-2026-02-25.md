# Option 7 Structured Data Validation Report

Date: 2026-02-25  
Live site: `https://tovatech.com`  
New site (local): `http://localhost:3000`

## Executive Summary
- Sample size: 4 key paths x 2 environments = 8 validations.
- Validation outcome: all 8 checks returned **0 errors** and **0 warnings**.
- In this sample, the new site exposes more AEO-oriented schema on category pages (`FAQPage`, `ItemList`) than live.
- One gap remains in sample pages: local `/moisture-analyzers/` did not expose `FAQPage`.

## Scope
Paths audited:
- `/`
- `/ultrasonic-cleaners/`
- `/digital-scales/`
- `/moisture-analyzers/`

## Method
1. **Live site** pages were validated with Schema Markup Validator URL mode (`url=<page>`).
2. **Localhost** pages were fetched locally, then submitted via HTML snippet mode (`html=<rendered HTML>`), since external validators cannot crawl `localhost`.
3. Returned JSON payloads were normalized to compare `totalNumErrors`, `totalNumWarnings`, `numObjects`, top-level schema `types`, and presence of `FAQPage`, `ItemList`, `Product`.

## Results Matrix
| Path | Live (Errors/Warnings) | Live Objects | Live Key Types | Local (Errors/Warnings) | Local Objects | Local Key Types | Notable Delta |
|---|---:|---:|---|---:|---:|---|---|
| `/` | 0 / 0 | 9 | `WebPage`, `Organization`, `ImageObject`, `CreativeWork` | 0 / 0 | 3 | `CollectionPage`, `WebPage`, `FAQPage` | Local adds `FAQPage` |
| `/ultrasonic-cleaners/` | 0 / 0 | 12 | `WebPage`, `Organization`, `ImageObject`, `VideoObject`, `CreativeWork`, `WebPage/CollectionPage` | 0 / 0 | 4 | `BreadcrumbList`, `ItemList`, `WebPage/CollectionPage`, `FAQPage` | Local adds `FAQPage` + `ItemList` |
| `/digital-scales/` | 0 / 0 | 25 | `WebPage`, `Organization`, `ImageObject`, `CreativeWork`, `WebPage/CollectionPage`, `BlogPosting` | 0 / 0 | 3 | `BreadcrumbList`, `WebPage/CollectionPage`, `FAQPage` | Local adds `FAQPage` |
| `/moisture-analyzers/` | 0 / 0 | 22 | `WebPage`, `Organization`, `ImageObject`, `CreativeWork`, `WebPage/CollectionPage`, `BlogPosting` | 0 / 0 | 2 | `BreadcrumbList`, `WebPage/CollectionPage` | No `FAQPage` on local sample page |

## Aggregate Snapshot
| Schema Signal | Live | Local |
|---|---:|---:|
| `FAQPage` present on sampled pages | 0/4 | 3/4 |
| `ItemList` present on sampled pages | 0/4 | 1/4 |
| `Product` present on sampled pages | 0/4 | 0/4 |

## Interpretation
- Both environments are structurally valid for the sampled pages (no schema parser errors/warnings).
- The new site schema is more aligned to answer-engine/search-feature intent on core category paths due to `FAQPage` and `ItemList`.
- Local `/moisture-analyzers/` is valid but does not yet show the same FAQ schema pattern seen on other local category pages in this sample.

## Limitations
- This report validates structured data syntax/shape, not guaranteed rich-result eligibility.
- Localhost checks were done in HTML mode; validator remote-render mode cannot directly access `localhost`.
- Sample covers 4 key pages, not full-site exhaustiveness.

## Artifacts
- Raw result JSON: `tovatech-theme/exports/option7-schema-validation-2026-02-25.json`
