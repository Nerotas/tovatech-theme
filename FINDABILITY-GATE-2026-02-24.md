# Findability Gate Report

Date: 2026-02-24
Input comparison CSV: `exports/live-vs-local-seo-aeo-comparison-2026-02-24.csv`
New site origin: `http://localhost:3000`

Overall Decision: **NO-GO**

## Gate Results
| Gate | Target | Measured | Result |
|---|---|---|---|
| G1 Exact-Path SEO Average Delta | new-site exact avg SEO >= live +1.0 | delta -1.75 | **FAIL** |
| G2 Meta Description Compliance | exact-path 100% in 120-160 and overall >= 95% | exact 100.0%, overall 100.0% | **PASS** |
| G3 H1 Compliance | single H1 >= 98% overall and 100% on money pages | overall 51.4%, money-page 100%=no | **FAIL** |
| G4 Technical Crawlability | 0 missing canonical, 0 noindex, 0 broken internal links | missing canonical 0, noindex 0, broken links 12 | **FAIL** |
| G5 Landing Page Wins | `/` and `/ultrasonic-cleaners/` both score above live | / 73 vs 74; /ultrasonic-cleaners/ 96 vs 88 | **FAIL** |

## Coverage
- Compared pages: 37
- Exact-path pages: 8
- Money pages evaluated: 10/10
- Technical scope: exact (8 pages crawled)
- Internal links checked: 126

## Broken Internal Links
- `/blog/tag/tovatech/` (status 404)
- `/flammable-solvent-cleaning/` (status 404)
- `/automotive-powertrain/` (status 404)
- `/medical-instruments-reprocessing/` (status 404)
- `/blog/choosing-the-right-industrial-ultrasonic-cleaner-features-and-options/` (status 404)
- `/blog/avoid-product-damage-by-ultrasonic-waves/` (status 404)
- `/blog/how-to-efficiently-clean-machined-parts/` (status 404)
- `/blog/how-to-select-the-best-ultrasonic-cleaning-solution/` (status 404)
- `/pages.php/` (status 404)
- `/basket-elmasonic-40-models-modular-stainless-steel/` (status 0)
- `/ultrasonic-cleaners/accessories/beakers/` (status 404)
- `/search.php/` (status 404)

