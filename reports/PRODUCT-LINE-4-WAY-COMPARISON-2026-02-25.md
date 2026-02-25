# Product-Line 4-Way SEO/AI Parse Comparison

Date: 2026-02-25  
Scoring model:
- SEO score from `tovatech-theme/scripts/compare-live-vs-local-seo.js` (max 60)
- AI Parse score (max 40) focused on machine-readable structure and extractability
- Transactional Intent score (max 30) focused on buyer conversion signals

## Summary
- Your new local page is strongest overall for machine readability and structure (`AI Parse 35/40`), but it still needs stronger explicit commerce signals to maximize sales conversion.
- Competitor stores can outperform when they look more transactional to searchers and bots (buy-path cues, pricing/availability context, and clearer shopping posture).
- Biggest practical gap to close now: add explicit commerce schema (`ProductGroup`, `ItemList`, `Product`, `Offer`) and stronger above-the-fold purchase CTAs on line pages.
- Immediate target: raise Transactional Intent from `15/30` (new local) to `20+/30` while maintaining high AI Parse.

## Why This Scoring Method Is Useful
- It aligns to documented Google search fundamentals: title quality, snippet/meta quality, canonicalization, indexability, and crawlable internal linking.
- It adds machine-readability checks (structured data, schema entities, heading/QA extractability) to estimate how easily search/AI systems can interpret page intent.
- It adds transactional checks (buy CTAs, price/availability cues, offer/product schema) because your business goal is product sales, not only informational visibility.
- It gives a practical decision framework:
  - `SEO` = baseline discoverability quality.
  - `AI Parse` = semantic clarity for extractive/AI systems.
  - `Transactional` = conversion-readiness for commercial intent.

Inference note:
- `AI Parse` and `Transactional Intent` are internal proxy scores built from published best practices. Google does not publish a single official numeric “AI score” or “transactional score.”
- These scores are for relative benchmarking and prioritization, not a guaranteed ranking predictor.

## Sources
- Google Search Central: [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- Google Search Central: [Influencing title links](https://developers.google.com/search/docs/advanced/appearance/title-link)
- Google Search Central: [Control snippets / meta descriptions](https://developers.google.com/search/docs/appearance/snippet)
- Google Search Central: [Canonicalization (`rel=\"canonical\"`)](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- Google Search Central: [Robots meta and noindex](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)
- Google Search Central: [Google Search Essentials](https://developers.google.com/search/docs/essentials)
- Google Search Central: [Intro to structured data](https://developers.google.com/search/docs/guides/intro-structured-data)
- Google Search Central: [General structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- Google Search Central: [Introduction to Product structured data](https://developers.google.com/search/docs/appearance/structured-data/product)
- Google Search Central: [Product snippet structured data](https://developers.google.com/search/docs/appearance/structured-data/product-snippet)
- Google Search Central: [Merchant listing structured data](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing)
- Google Search Central: [Share product data with Google](https://developers.google.com/search/docs/specialty/ecommerce/share-your-product-data-with-google)
- Schema.org: [Product](https://schema.org/Product), [ProductGroup](https://schema.org/ProductGroup), [Offer](https://schema.org/Offer), [offers property](https://schema.org/offers)

## Pages Compared
- Sonicsonline: `https://www.sonicsonline.com/collections/branson-ultrasonic-cleaners`
- Tovatech live: `https://tovatech.com/ultrasonic-cleaners/elmasonic-e-plus-line-cleaners`
- iUltrasonic: `https://iultrasonic.com/ultrasonic-cleaners/elmasonic/elma-e-plus-series/`
- New site local: `http://localhost:3000/ultrasonic-cleaners/benchtop/elmasonic-e-plus/`

## Score Summary

| Page | SEO (60) | AI Parse (40) | Total (100) |
|---|---:|---:|---:|
| Sonicsonline product line | 49 | 7 | 56 |
| Tovatech live product line | 55 | 28 | 83 |
| iUltrasonic product line | 55 | 22 | 77 |
| New site local product line | 60 | 35 | 95 |

## AI Parse Rubric (40)
- Structured data availability (10):
  - JSON-LD present (4)
  - Parseable JSON-LD present (2)
  - 3+ parseable blocks (2)
  - All JSON-LD blocks parse cleanly (2)
- Entity schema coverage (10):
  - Contains one of: `ItemList`, `Product`, `ProductGroup`, `CollectionPage`, `ItemPage` (4)
  - Contains `BreadcrumbList` (3)
  - Contains `FAQPage` (3)
- Section structure (8):
  - H2 count >= 3 (4)
  - H2 count >= 6 (+2)
  - H2 count >= 10 (+2)
- Direct answer extraction (8):
  - FAQ-style heading detected (3)
  - At least 1 Q/A pair pattern (3)
  - At least 3 Q/A pairs (+2)
- Context signals (4):
  - Word count >= 600 (2)
  - Internal links >= 30 (2)

## AI Parse Breakdown

| Page | Structured Data (10) | Entity Schema (10) | Section Structure (8) | Answer Extraction (8) | Context (4) | AI Parse Total |
|---|---:|---:|---:|---:|---:|---:|
| Sonicsonline product line | 0 | 0 | 0 | 3 | 4 | 7 |
| Tovatech live product line | 8 | 7 | 6 | 3 | 4 | 28 |
| iUltrasonic product line | 8 | 3 | 4 | 3 | 4 | 22 |
| New site local product line | 10 | 7 | 8 | 6 | 4 | 35 |

## Transactional Intent Rubric (30)
- Conversion CTAs (10):
  - Buy/Add-to-cart style CTA (5)
  - Quote/RFQ CTA (3)
  - Contact-sales CTA (2)
- Commerce proof signals (9):
  - Price signals (4)
  - Availability signals like in-stock/lead-time (3)
  - Trust policy signals like shipping/warranty/returns (2)
- Commerce schema (7):
  - Product/ProductGroup schema (4)
  - Offer/AggregateOffer schema (3)
- Buyer decision support (4):
  - Comparison/spec guidance (2)
  - Where-to-buy/distributor guidance (2)

## Transactional Intent Breakdown

| Page | CTA (10) | Commerce Proof (9) | Commerce Schema (7) | Decision Support (4) | Transactional Intent (30) |
|---|---:|---:|---:|---:|---:|
| Sonicsonline product line | 7 | 6 | 0 | 2 | 15 |
| Tovatech live product line | 2 | 2 | 0 | 2 | 6 |
| iUltrasonic product line | 7 | 9 | 0 | 2 | 18 |
| New site local product line | 7 | 6 | 0 | 2 | 15 |

## Sell-Through Composite

Composite used for commercial readiness in this report: `AI Parse (40) + Transactional Intent (30)` = max `70`.

| Page | AI Parse (40) | Transactional Intent (30) | Sell-Through Composite (70) |
|---|---:|---:|---:|
| Sonicsonline product line | 7 | 15 | 22 |
| Tovatech live product line | 28 | 6 | 34 |
| iUltrasonic product line | 22 | 18 | 40 |
| New site local product line | 35 | 15 | 50 |

## Key Signals

| Signal | Sonicsonline | Tovatech Live | iUltrasonic | New Site Local |
|---|---:|---:|---:|---:|
| Title length | 71 | 47 | 54 | 45 |
| Meta description length | 156 | 162 | 58 | 156 |
| H1 count | 1 | 1 | 1 | 1 |
| H2 count | 0 | 6 | 3 | 10 |
| Word count | 2039 | 583 | 926 | 1205 |
| Internal links | 57 | 32 | 69 | 97 |
| JSON-LD blocks | 0 | 1 | 1 | 3 |
| FAQ heading detected | yes | yes | yes | yes |
| Q/A pairs detected | 0 | 0 | 0 | 1 |

## What Sonicsonline Is Doing Right
- Strong content depth (`2039` words), which supports coverage breadth.
- Good internal linking density (`57` internal links), helping crawl flow and discoverability.
- Solid baseline metadata hygiene: indexable, canonical present, one H1, and in-range meta description.
- Clear page intent in title/H1.

## How We Can Be Better
- Keep and extend structured data advantage on new site:
  - Add/verify `ItemList` for model listings.
  - Add/verify `ProductGroup` plus consistent model-level entities.
  - Add `FAQPage` schema on this line page for explicit answer retrieval.
- Add real commerce schema on sell pages:
  - Add `Product`/`ProductGroup` + `Offer` (price, currency, availability, URL).
  - This is currently the biggest shared transactional gap in all four pages (`Commerce Schema` is `0/7` for each).
- Increase explicit answer patterns on live and iUltrasonic line pages:
  - Add short Q/A blocks under high-intent H2 headings.
  - Maintain descriptive H2 sections for specs, use-cases, and selection guidance.
- Improve direct buyer signals on Tovatech live:
  - Add stronger buy-path CTA (or explicit distributor/where-to-buy CTA).
  - Add visible pricing guidance or qualifier text where policy allows.
  - Add availability or lead-time language where accurate.
- Tighten metadata quality:
  - Tovatech live meta description is `162` chars (slightly above 160 target).
  - iUltrasonic meta description is `58` chars (too short).
- Canonical hardening:
  - Ensure production canonical URLs are absolute and self-referential for consistency.

## Bottom Line
- For AI parseability, the new local page is strongest (`35/40`).
- For pure transactional intent signals, iUltrasonic is currently strongest (`18/30`) because it exposes stronger buy and availability cues.
- For sell-through readiness (`AI Parse + Transactional`), the new local page leads (`50/70`), but adding explicit commerce schema and stronger buy/availability signals is the next major win for product sales.

## Why Their Store Can Outperform Ours
- Intent alignment: competing ecommerce pages expose stronger buy context on-page (price-heavy catalog cues and clearer shopping posture), which better matches transactional search intent.
- Buy-path friction: Tovatech live line page currently behaves more like an informational brand page than a commerce landing page (`Transactional Intent 6/30`).
- Commerce schema gap: all four pages scored `0/7` for `Product/Offer` schema in this pass, so search/AI systems get weaker machine-readable commerce signals than they should.
- Conversion signal density: competitors surface more product-choice and commercial cues near browse flow; your new local page is structurally strong, but it still needs stronger explicit buy/availability schema and CTA intent language to maximize sales outcomes.

## Make Our Site Work (Sales-First Plan)

### P0 (Do First)
- Add explicit primary commerce CTA module above the fold on line pages:
  - `Shop Models`
  - `Request Quote`
  - `Talk to Product Specialist`
- Add machine-readable commerce entities:
  - `ProductGroup` for the line
  - `ItemList` of featured models
  - `Product` + `Offer` (price/priceCurrency/availability/url) for visible models
- Add visible availability and commercial qualifiers where accurate:
  - `In stock` / `Lead time`
  - `Free shipping` / `Warranty`

### P1 (Immediately After P0)
- Add a short model comparison block on the line page (capacity, frequency, controls, use-case).
- Add 3-5 purchase-intent Q&A items and `FAQPage` schema.
- Ensure all line-page canonicals are absolute on production.

### P2 (Measurement and Optimization)
- Track line-page conversion actions:
  - CTA clicks
  - quote form starts/submits
  - model click-through to PDP
- Run this same 4-way comparison after deploy and target:
  - `Transactional Intent >= 20/30`
  - `AI Parse >= 36/40`
  - `Sell-Through Composite >= 56/70`
