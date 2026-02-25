# Landing Pages 4-Way SEO/AI/Transactional Comparison

Date: 2026-02-25

Scoring model:
- SEO score from `tovatech-theme/scripts/compare-live-vs-local-seo.js` (max 60)
- AI Parse score (max 40) for machine readability/extractability
- Transactional Intent score (max 30) for conversion and commerce signals

## Summary
- New local homepage is strongest overall on technical quality and AI parseability.
- iUltrasonic is strongest external competitor for storefront conversion cues.
- Biggest remaining opportunity for your homepage: add offer-level commerce schema and keep production canonical absolute.

## Pages Compared
- Sonicsonline: `https://www.sonicsonline.com/`
- Tovatech live: `https://tovatech.com/`
- iUltrasonic: `https://iultrasonic.com/`
- New site local: `http://localhost:3000/`

## Score Summary

| Page | SEO (60) | AI Parse (40) | SEO + AI (100) | Transactional (30) | Sell-Through (70) |
|---|---:|---:|---:|---:|---:|
| Sonicsonline | 44 | 10 | 54 | 15 | 25 |
| Tovatech Live | 60 | 20 | 80 | 7 | 27 |
| iUltrasonic | 50 | 11 | 61 | 18 | 29 |
| New Site Local | 60 | 33 | 93 | 18 | 51 |

`Sell-Through (70) = AI Parse (40) + Transactional (30)`

## AI Parse Breakdown

| Page | Structured Data (10) | Entity Schema (10) | Section Structure (8) | Answer Extraction (8) | Context (4) | AI Parse Total |
|---|---:|---:|---:|---:|---:|---:|
| Sonicsonline | 0 | 0 | 0 | 6 | 4 | 10 |
| Tovatech Live | 8 | 3 | 6 | 3 | 0 | 20 |
| iUltrasonic | 0 | 0 | 4 | 3 | 4 | 11 |
| New Site Local | 8 | 7 | 8 | 6 | 4 | 33 |

## Transactional Breakdown

| Page | CTA (10) | Commerce Proof (9) | Commerce Schema (7) | Decision Support (4) | Transactional Total |
|---|---:|---:|---:|---:|---:|
| Sonicsonline | 7 | 6 | 0 | 2 | 15 |
| Tovatech Live | 0 | 5 | 0 | 2 | 7 |
| iUltrasonic | 7 | 9 | 0 | 2 | 18 |
| New Site Local | 7 | 9 | 0 | 2 | 18 |

## Key Signals

| Signal | Sonicsonline | Tovatech Live | iUltrasonic | New Site Local |
|---|---:|---:|---:|---:|
| Title length | 81 | 56 | 59 | 48 |
| Meta description length | 175 | 136 | 142 | 137 |
| H1 count | 1 | 1 | 2 | 1 |
| H2 count | 2 | 6 | 4 | 16 |
| Word count | 868 | 310 | 799 | 1525 |
| Internal links | 45 | 22 | 59 | 79 |
| Product-like internal links | 13 | 10 | 89 | 135 |
| JSON-LD blocks | 0 | 1 | 0 | 1 |
| Product schema nodes | 0 | 0 | 0 | 0 |
| Offer schema nodes | 0 | 0 | 0 | 0 |
| Q/A pairs detected | 1 | 0 | 0 | 2 |

## What This Means
- New local homepage is clearly best for semantic clarity (`AI Parse 33/40`) and total technical quality (`SEO + AI 93/100`).
- iUltrasonic currently matches your local page on raw transactional cues (`18/30`) and beats Tovatech live on storefront posture.
- Tovatech live homepage is strong on SEO baseline but weak on direct conversion signaling (`7/30`).

## Priority Actions
1. Add `Offer`/`AggregateOffer` schema where homepage highlights sellable models or cards (currently `0` on all four pages).
2. Keep one H1 and maintain clear heading hierarchy (note: iUltrasonic currently has multiple H1s).
3. Ensure production homepage canonical is absolute (`https://.../`), not relative.
4. Preserve strong local conversion cues (buy/contact, pricing/availability language) when promoting to staging/live.

## Why This Scoring Method Is Useful
- It combines Google-documented SEO fundamentals with machine-readability and sales-intent checks, aligned to your ecommerce goal.
- `SEO` covers discoverability.
- `AI Parse` covers how easily systems can interpret/extract structure and meaning.
- `Transactional` covers conversion readiness for commercial intent.

Inference note:
- `AI Parse` and `Transactional Intent` are internal benchmark scores derived from published guidance. They are not official Google numeric scores.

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
