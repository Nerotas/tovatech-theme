# WP vs Local Blog Content Parity Report

Date: 2026-02-27
WordPress origin: `https://tovatech.com`
Local origin: `http://localhost:3000`
Threshold: **0.950** (both directional coverages)

## Scope
- WordPress posts fetched: **100**
- WP API pages: **1**
- Posts compared: **100**

## Result
- Exact matches (hash): **0**
- Threshold matches: **98**
- Mismatches: **2**
- Missing on localhost (non-200): **0**
- Overall pass rate (Exact + Threshold): **98.0%**

## Similarity Averages
- WP coverage in local: **100.0%**
- Local coverage in WP: **97.7%**
- Jaccard similarity: **97.7%**

## Worst Mismatches
| ID | Title | Path | Local Status | WP->Local | Local->WP | Jaccard | WP Words | Local Words |
|---:|---|---|---:|---:|---:|---:|---:|---:|
| 26231 | We Want You to Sparkle and Shine! | `/blog/26231/ultrasonic-cleaner-blogs/we-want-you-to-sparkle-and-shine/` | 200 | 100.0% | 92.0% | 92.0% | 160 | 186 |
| 28412 | Introducing the Elmasonic Select Ultrasonic Cleaner Line | `/blog/28412/ultrasonic-cleaner-blogs/introducing-elmasonic-select/` | 200 | 100.0% | 94.6% | 94.6% | 295 | 321 |

## Artifacts
- CSV: `exports/wp-vs-local-blog-content-2026-02-27.csv`
- JSON: `exports/wp-vs-local-blog-content-2026-02-27.json`
- Report: `reports/blogs/WP-VS-LOCAL-BLOG-CONTENT-REPORT-2026-02-27.md`

## Notes
- Comparison targets blog body content only (`.blog-post` first, then article/main fallbacks).
- This check is technical parity only; it does not rewrite content.
