# Product SEO/Schema Audit Report (Tovatech Channel)

Date: 2026-02-25
Source products file: `tovatech-theme/exports/products-2026-02-25.json`
Origin checked: `http://localhost:3000`

## Summary
- Visible products audited: **234**
- Products passing all checks: **18**
- Products with one or more issues: **216**
- Non-200 product pages: **2**
- Missing Product schema: **2**
- Missing Offer/AggregateOffer schema: **2**
- Missing Product `@id`: **2**

## Check Pass Rates
| Check | Pass Rate |
|---|---:|
| API: Page title present | 100.0% (234/234) |
| API: Page title length 35-65 | 34.2% (80/234) |
| API: Meta description present | 100.0% (234/234) |
| API: Meta description length 120-160 | 28.2% (66/234) |
| API: Search keywords present | 100.0% (234/234) |
| Rendered page status is 200 | 99.1% (232/234) |
| Rendered: title tag present | 100.0% (234/234) |
| Rendered: meta description present | 100.0% (234/234) |
| Rendered: meta description length 120-160 | 29.1% (68/234) |
| Rendered: canonical link present | 99.1% (232/234) |
| Rendered: single H1 | 100.0% (234/234) |
| Schema: JSON-LD block present | 100.0% (234/234) |
| Schema: JSON-LD parses cleanly | 100.0% (234/234) |
| Schema: Product type present | 99.1% (232/234) |
| Schema: Offer/AggregateOffer type present | 99.1% (232/234) |
| Schema: Product @id present | 99.1% (232/234) |
| Schema: Offer @id present | 99.1% (232/234) |
| Schema: Offer itemOffered links Product @id | 99.1% (232/234) |
| Schema: Offer URL present | 99.1% (232/234) |
| Schema: Offer priceCurrency present | 99.1% (232/234) |
| Schema: Offer availability present | 99.1% (232/234) |
| Schema: Product SKU matches API SKU | 99.1% (232/234) |

## Highest-Risk Products
| Path | SKU | HTTP | Score | Failed Checks |
|---|---|---:|---:|---|
| `/stainless-steel-basket-for-elmasonic-s450h/` | `100 9030` | 404 | 40.9% | data_page_title_len_ok;data_meta_desc_len_ok;render_status_200;render_canonical_present;schema_has_product;schema_has_offer;schema_product_id_present;schema_offer_id_present;schema_offer_itemoffered_links_product;schema_offer_url_present;schema_offer_price_currency_present;schema_offer_availability_present;schema_sku_matches_product |
| `/elma-ultrasonic-cleaner-s180h/` | `100 7156` | 404 | 45.5% | data_meta_desc_len_ok;render_status_200;render_canonical_present;schema_has_product;schema_has_offer;schema_product_id_present;schema_offer_id_present;schema_offer_itemoffered_links_product;schema_offer_url_present;schema_offer_price_currency_present;schema_offer_availability_present;schema_sku_matches_product |
| `/acid-resistant-tub-for-100-120-tank-sizes/` | `207 090 0000` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |
| `/acid-resistant-tub-for-180-tank-size/` | `207 091 0000` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |
| `/acid-resistant-tub-for-30-40-60-size-tanks/` | `207 089 0000` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |
| `/auxiliary-pan-for-crest-1100-models-ap325cr/` | `SSAP1100` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |
| `/auxiliary-pan-for-crest-1200-models-ap250cr/` | `SSAP1200` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |
| `/auxiliary-pan-for-crest-1800-models/` | `SSAP1800` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |
| `/auxiliary-pan-for-crest-230-models-ap075cr/` | `SSAP230` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |
| `/auxiliary-pan-for-crest-2600-models-ap700cr/` | `SSAP2600` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |
| `/auxiliary-pan-for-crest-360-models-ap100cr/` | `SSAP360` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |
| `/auxiliary-pan-for-crest-500-models-ap150cr/` | `SSAP500` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |
| `/basket-elmasonic-500-models-stainless-steel/` | `110 7675` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |
| `/basket-elmasonic-70-models-modular-stainless-steel/` | `112 7527` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |
| `/branson-sonifier-stand-with-rod/` | `101-063-1108` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |
| `/branson-sonifier-tapered-microtip/` | `101-148-062` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |
| `/converter-clamp-for-use-with-sfx250-sfx550-sonifier/` | `101-063-1110` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |
| `/converter-clamp-sfx150-sonifier/` | `101-063-1109` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |
| `/cooling-coil-for-30-40-70-150-tank-sizers/` | `103 8735` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |
| `/cooling-coil-for-60-80-100-120-180-300-tank-sizes/` | `103 7515` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |
| `/double-step-1-8-dia-coupler-branson-sonfier/` | `101-063-212` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |
| `/elma-clean-260-ultrasonic-solution-02-5l/` | `800 0072` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |
| `/elma-clean-260-ultrasonic-solution-10l/` | `800 0073` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |
| `/elma-digital-ultrasonic-cleaner-p30h/` | `103 3218-002` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |
| `/elma-digital-ultrasonic-cleaner-p30se/` | `104 8321` | 200 | 86.4% | data_page_title_len_ok;data_meta_desc_len_ok;render_meta_desc_len_ok |

## Artifacts
- CSV: `tovatech-theme/exports/product-channel-audit-2026-02-25.csv`
- JSON: `tovatech-theme/exports/product-channel-audit-2026-02-25.json`
