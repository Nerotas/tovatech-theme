# Reports Directory

Reports are organized by function:

- `reports/blogs/`
  - Blog grading, live-vs-local, WP parity, and blog link action lists.
- `reports/seo/`
  - SEO scoring, findability gates, lowest-scored pages, structured-data/voice audits.
- `reports/category/`
  - Category HowTo scan/validation and related-articles reports.
- `reports/launch/`
  - Launch gate, redirect coverage/validation, launch forecast.
- `reports/products/`
  - Product channel audits and remediation plans.
- `reports/comparisons/`
  - Cross-site 4-way and competitor comparison reports.
- `reports/research/`
  - Strategic research documents and external analysis.
- `reports/raw/`
  - Raw JSON artifacts (including Lighthouse raw outputs under `reports/raw/lighthouse-raw/`).

If you run scripts from `scripts/`, new reports will now default to these folders instead of the top-level `reports/` root.
