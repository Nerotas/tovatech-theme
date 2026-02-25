# High-Traffic 4-Way SEO/AI/Transactional Comparison

Date: 2026-02-25

Scoring model:
- SEO score from `tovatech-theme/scripts/compare-live-vs-local-seo.js` (max 60)
- AI Parse score (max 40) for machine readability/extractability
- Transactional Intent score (max 30) for sales conversion signals

## Summary
- New local category page is strongest overall for technical and AI parsing quality.
- iUltrasonic is strongest competitor for raw transactional/storefront cues.
- Main gap to close for conversion: ensure offer-level commerce schema and explicit buy/quote paths are consistently visible and machine-readable.

## Why This Scoring Method Is Useful
- It combines Google-documented SEO fundamentals with machine-readability and sales-intent checks, which maps to your ecommerce goal (sell products).
- `SEO` covers discoverability baseline.
- `AI Parse` covers semantic/extractive clarity.
- `Transactional` covers conversion readiness for commercial queries.

Inference note:
- `AI Parse` and `Transactional Intent` are internal benchmark scores derived from published guidance; they are not official Google numeric scores.

## Sources
- Google Search Central: [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- Google Search Central: [Title links](https://developers.google.com/search/docs/advanced/appearance/title-link)
- Google Search Central: [Snippets and meta descriptions](https://developers.google.com/search/docs/appearance/snippet)
- Google Search Central: [Canonicalization](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- Google Search Central: [Robots meta and noindex](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)
- Google Search Central: [Intro to structured data](https://developers.google.com/search/docs/guides/intro-structured-data)
- Google Search Central: [Product structured data](https://developers.google.com/search/docs/appearance/structured-data/product)
- Google Search Central: [Merchant listing structured data](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing)
- Schema.org: [Product](https://schema.org/Product), [ProductGroup](https://schema.org/ProductGroup), [Offer](https://schema.org/Offer)

## Pages Compared
- Sonicsonline: `https://www.sonicsonline.com/collections/ultrasonic-cleaners`
- Tovatech live: `https://tovatech.com/ultrasonic-cleaners`
- iUltrasonic: `https://iultrasonic.com/ultrasonic-cleaners/`
- New site local: `http://localhost:3000/ultrasonic-cleaners/`

## Score Summary

| Page | SEO (60) | AI Parse (40) | SEO + AI (100) | Transactional (30) | Sell-Through (70) |
|---|---:|---:|---:|---:|---:|
| Sonicsonline | 49 | 5 | 54 | 15 | 20 |
| Tovatech Live | 60 | 29 | 89 | 7 | 36 |
| iUltrasonic | 60 | 27 | 87 | 18 | 45 |
| New Site Local | 60 | 40 | 100 | 22 | 62 |

`Sell-Through (70) = AI Parse (40) + Transactional (30)`

## AI Parse Breakdown

| Page | Structured Data (10) | Entity Schema (10) | Section Structure (8) | Answer Extraction (8) | Context (4) | AI Parse Total |
|---|---:|---:|---:|---:|---:|---:|
| Sonicsonline | 0 | 0 | 0 | 3 | 2 | 5 |
| Tovatech Live | 8 | 7 | 4 | 6 | 4 | 29 |
| iUltrasonic | 8 | 3 | 6 | 6 | 4 | 27 |
| New Site Local | 10 | 10 | 8 | 8 | 4 | 40 |

## Transactional Breakdown

| Page | CTA (10) | Commerce Proof (9) | Commerce Schema (7) | Decision Support (4) | Transactional Total |
|---|---:|---:|---:|---:|---:|
| Sonicsonline | 7 | 6 | 0 | 2 | 15 |
| Tovatech Live | 0 | 5 | 0 | 2 | 7 |
| iUltrasonic | 7 | 9 | 0 | 2 | 18 |
| New Site Local | 7 | 9 | 4 | 2 | 22 |

## Key Page Signals

| Signal | Sonicsonline | Tovatech Live | iUltrasonic | New Site Local |
|---|---:|---:|---:|---:|
| Title length | 56 | 60 | 49 | 46 |
| Meta description length | 239 | 120 | 135 | 129 |
| H1 count | 1 | 1 | 1 | 1 |
| H2 count | 0 | 4 | 7 | 11 |
| Word count | 505 | 1117 | 1401 | 1701 |
| Internal links | 70 | 34 | 72 | 112 |
| Product-like internal links | 41 | 34 | 107 | 169 |
| JSON-LD blocks | 0 | 1 | 1 | 5 |
| Product schema nodes | 0 | 0 | 0 | 6 |
| Offer schema nodes | 0 | 0 | 0 | 0 |
| Q/A pairs detected | 0 | 2 | 1 | 13 |

## What This Means
- Your new local page has the strongest technical foundation and best AI parseability by a wide margin.
- iUltrasonic is currently strongest among external competitors for storefront-style transactional signaling.
- Sonicsonline relies on store cues and linking but is weak in structured data and AI extraction structure.

## Priority Actions
1. Add `Offer`/`AggregateOffer` schema to local category-linked product entities so pricing/availability are machine-readable.
2. Keep current local structure advantages (FAQ/QA, H2 hierarchy, ItemList/ProductGroup schema) as non-negotiable.
3. Ensure production canonical is absolute on deployment (`https://.../ultrasonic-cleaners/`).
4. Strengthen visible quote/buy pathways on live pages so transactional score rises without losing informational quality.
