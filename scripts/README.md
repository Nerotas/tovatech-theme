# BigCommerce Service Scripts

This directory contains utility scripts for interacting with the BigCommerce API.

## Directory Layout

- `scripts/bc-service.js` shared BigCommerce API helper used by most scripts
- `scripts/seo/` SEO/AEO audits, comparisons, and gate reports
- `scripts/blogs/` blog export, sync, compare, and grading workflows
- `scripts/categories/` category exports and category/page widget sync scripts
- `scripts/pages/` content/page CRUD and SEO upsert utilities
- `scripts/products/` product exports and remediation/audit scripts
- `scripts/media/` media download/scan/image processing helpers
- `scripts/updates/` bulk update/apply scripts for catalog content
- `scripts/automation/` orchestration scripts (multi-step pushes)
- `scripts/config/` configuration JSON consumed by scripts

## Setup

1. Copy `.env.example` to `.env` in the repo root (or `tovatech-theme/.env`)
2. Fill in your BigCommerce API credentials (already populated from config)
3. Install `dotenv` if needed: `npm install dotenv` (optional - env vars work without it)

## Usage

### Safety Guard: Channel Writes Locked

Any BigCommerce API write to `/v3/channels*` is blocked by default in `scripts/bc-service.js` to prevent accidental storefront exposure changes.

- Blocked by default: `POST`, `PUT`, `PATCH`, `DELETE` on `/v3/channels...`
- Allowed by default: read-only `GET` requests

Break-glass override (use only when intentionally changing channel state/site settings):

```bash
BC_ALLOW_CHANNEL_WRITES=true \
BC_CHANNEL_WRITE_CONFIRM=I_UNDERSTAND_CHANNEL_WRITE_IMPACT \
node your-script.js
```

### bc-service.js

General-purpose API helper with CLI interface.

**Get product by SKU:**

```bash
node scripts/bc-service.js get-sku TVT-025G
```

**Update product:**

```bash
node scripts/bc-service.js patch-product 428 '{"price": 5999}'
```

### updates/bulk-update-products.js

Bulk update products from a JSON file.

```bash
node scripts/updates/bulk-update-products.js --file ./exports/products-2026-02-12-sale-price-clear.upsert.json --dry-run
node scripts/updates/bulk-update-products.js --file ./exports/products-2026-02-12-sale-price-clear.upsert.json
```

### updates/bulk-update-variants.js

Bulk update product variants from a JSON file.

```bash
node scripts/updates/bulk-update-variants.js --file ./exports/products-2026-02-17-eplus-variant-sku-fix.upsert.json --dry-run
node scripts/updates/bulk-update-variants.js --file ./exports/products-2026-02-17-eplus-variant-sku-fix.upsert.json
```

### updates/bulk-delete-variants.js

Bulk delete product variants from a JSON file (useful when stale default variants conflict with product SKU updates).

```bash
node scripts/updates/bulk-delete-variants.js --file ./exports/products-2026-02-17-eplus-variant-sku-fix.upsert.json --dry-run
node scripts/updates/bulk-delete-variants.js --file ./exports/products-2026-02-17-eplus-variant-sku-fix.upsert.json
```

**Update category:**

```bash
node scripts/bc-service.js patch-category 127 '{"page_title": "New Title"}'
```

### check-pages-seo.js

Check BigCommerce pages for missing SEO fields (page title, meta title, meta description).

```bash
node scripts/seo/check-pages-seo.js
node scripts/seo/check-pages-seo.js --out ./exports/pages-missing-seo.json
node scripts/seo/check-pages-seo.js --include-hidden
node scripts/seo/check-pages-seo.js --require-page-title
node scripts/seo/check-pages-seo.js --types page,raw
node scripts/seo/check-pages-seo.js --include-non-page
node scripts/seo/check-pages-seo.js --source v3
node scripts/seo/check-pages-seo.js --source v2
node scripts/seo/check-pages-seo.js --channel 1785306
node scripts/seo/check-pages-seo.js --all --include-body
node scripts/seo/check-pages-seo.js --fail-on-missing
```

### seo/build-redirect-map.js

Builds migration redirect artifacts in prep mode only (no API writes):
- `exports/url-redirect-map-<date>.csv`
- `exports/url-retired-410-<date>.csv`
- `reports/launch/REDIRECT-COVERAGE-<date>.md`
- `exports/url-redirect-coverage-<date>.json`

Policy implemented:
- Redirects generated for changed slugs only
- No forced catch-all redirects
- No-replacement pages remain in retired 404/410 list

```bash
node scripts/seo/build-redirect-map.js
node scripts/seo/build-redirect-map.js --new-origin http://localhost:3000
node scripts/seo/build-redirect-map.js --min-match-score 0.5
node scripts/seo/build-redirect-map.js --out-redirect-csv ./exports/url-redirect-map-custom.csv
```

### products/generate-basket-unit-map.js

Generates a static compatibility map of basket SKUs to ultrasonic unit models/SKUs:
- `scripts/config/basket-unit-map.json`

```bash
node scripts/products/generate-basket-unit-map.js
node scripts/products/generate-basket-unit-map.js --catalog "exports/Tovatech Product Content.csv" --products exports/products-2026-02-25.csv --out scripts/config/basket-unit-map.json
```

### categories/sync-category-header-widgets.js

Syncs category header HTML widgets between local sandbox files and BigCommerce content widgets.
Batch mode (`--headers`) now auto-creates missing widget placements for mapped categories.

```bash
# Dry run: show unchanged/updated/created actions
node scripts/categories/sync-category-header-widgets.js --headers

# Apply: push all header updates and create missing placements
node scripts/categories/sync-category-header-widgets.js --headers --apply

# Optional explicit control
node scripts/categories/sync-category-header-widgets.js --headers --no-create-missing
node scripts/categories/sync-category-header-widgets.js --headers --create-missing
```

NPM shortcuts:

```bash
npm run category:headers:sync
npm run category:headers:sync:apply
```

### brands/sync-brand-header-widgets

The same sync script also supports brand header widgets in batch mode (`--brands`), using:
- local source directory: `sandbox-for-page-builder/brands`
- template: `pages/brand`
- region: `brand_below_header`

```bash
# Dry run: show unchanged/updated actions
node scripts/categories/sync-category-header-widgets.js --brands

# Apply: push all brand header updates
node scripts/categories/sync-category-header-widgets.js --brands --apply
```

NPM shortcuts:

```bash
npm run brand:headers:sync
npm run brand:headers:sync:apply
```

### categories/update-custom-pages.js

Syncs body-driven custom pages from local sandbox HTML into BigCommerce content pages, including URL/name/visibility/meta fields.

```bash
# Dry run: preview updates for mapped custom pages
node scripts/categories/update-custom-pages.js --dry-run

# Apply: push body + URL + name + visibility + SEO metadata
node scripts/categories/update-custom-pages.js --apply

# Master push custom section only
node scripts/automation/master-push.js --only custom --dry-run
node scripts/automation/master-push.js --only custom --apply
```

### seo/validate-redirect-map.js

Validates generated redirect CSV for loops/chains/conflicts and verifies destination 200 responses.

```bash
node scripts/seo/validate-redirect-map.js
node scripts/seo/validate-redirect-map.js --new-origin http://localhost:3000
node scripts/seo/validate-redirect-map.js --skip-destination-check
node scripts/seo/validate-redirect-map.js --fail-on-error
```

### seo/generate-launch-gate-report.js

Produces the hard launch gate decision report:
- `reports/launch/LAUNCH-GATE-<date>.md`
- `exports/launch-gate-<date>.json`

Checks:
- redirect coverage
- redirect loops/chains
- broken internal links
- money-page noindex/canonical checks
- blog slug/WP parity checks

```bash
node scripts/seo/generate-launch-gate-report.js --local-origin http://localhost:3000 --fail-on-gate
```

### seo/run-launch-gate.js

Orchestrates the full prep pipeline (still prep-only, no redirect apply):
- baseline compare/gate commands
- redirect map build + validation
- link crawl check
- launch gate report generation

```bash
node scripts/seo/run-launch-gate.js
node scripts/seo/run-launch-gate.js --skip-baseline
node scripts/seo/run-launch-gate.js --local-origin http://localhost:3000
```

### seo/scan-category-howto-opportunities.js

Scans router-bound category templates and classifies `HowTo` eligibility using strict signals:
- `Step n:` headings
- `flow-steps` ordered lists
- `xp-step` procedural cards

Outputs:
- `exports/category-howto-scan-<date>.json`
- `exports/category-howto-scan-<date>.csv`
- `reports/category/CATEGORY-HOWTO-SCAN-<date>.md`

```bash
node scripts/seo/scan-category-howto-opportunities.js
node scripts/seo/scan-category-howto-opportunities.js --router-template ./tovatech-theme/templates/pages/category.html
```

### seo/validate-category-howto-schema.js

Validates category `HowTo` rollout rules:
- strict templates have exactly 1 parseable `HowTo`
- non-strict templates do not emit `HowTo`
- each `HowTo` has 3+ steps with non-empty `name` and `text`
- checks duplicate `@id` collisions in page JSON-LD
- optionally validates rendered localhost URLs for strict pages

Outputs:
- `exports/category-howto-validation-<date>.json`
- `reports/category/CATEGORY-HOWTO-VALIDATION-<date>.md`

```bash
node scripts/seo/validate-category-howto-schema.js
node scripts/seo/validate-category-howto-schema.js --skip-url-check
node scripts/seo/validate-category-howto-schema.js --fail-on-error
```

### blogs/grade-blog-posts.js

Comprehensive blog grading pipeline for SEO, AEO, schema, and readability.

```bash
node scripts/blogs/grade-blog-posts.js
node scripts/blogs/grade-blog-posts.js --tag tovatech
node scripts/blogs/grade-blog-posts.js --no-tag-filter
node scripts/blogs/grade-blog-posts.js --origin http://localhost:3000
node scripts/blogs/grade-blog-posts.js --max-posts 25
node scripts/blogs/grade-blog-posts.js --include-unpublished
node scripts/blogs/grade-blog-posts.js --origin https://tovatech-1785306.mybigcommerce.com --cookie "SHOP_SESSION_TOKEN=...; STORESUITE_CP_TOKEN=..."
node scripts/blogs/grade-blog-posts.js --out-md ./reports/blogs/BLOG-GRADING-REPORT.md
```

### blogs/compare-live-vs-local-blogs.js

Read-only technical comparison of blog slugs across local and live (same-path comparisons only). This does not write or modify blog content.

```bash
node scripts/blogs/compare-live-vs-local-blogs.js
node scripts/blogs/compare-live-vs-local-blogs.js --tag tovatech
node scripts/blogs/compare-live-vs-local-blogs.js --no-tag-filter
node scripts/blogs/compare-live-vs-local-blogs.js --local-origin http://localhost:3000 --live-origin https://tovatech.com
node scripts/blogs/compare-live-vs-local-blogs.js --live-origin https://tovatech-1785306.mybigcommerce.com --live-cookie "SHOP_SESSION_TOKEN=...; STORESUITE_CP_TOKEN=..."
node scripts/blogs/compare-live-vs-local-blogs.js --max-posts 25
node scripts/blogs/compare-live-vs-local-blogs.js --fail-on-regression
node scripts/blogs/compare-live-vs-local-blogs.js --fail-on-lower-overall

# STG (recommended via env var, avoids shell history with raw cookies)
export STG_COOKIE='SHOP_SESSION_TOKEN=...; __HOST-SHOP_SESSION_TOKEN=...; STORESUITE_CP_TOKEN=...'
npm run blog:compare:stg
npm run blog:compare:stg:gate
```

### blogs/sync-wp-blog-repository.js

Fetch legacy WordPress blog posts via REST API and export them to a local HTML repository for migration/parity work.

```bash
node scripts/blogs/sync-wp-blog-repository.js --replace --out-dir ./sandbox-for-page-builder/blogs
node scripts/blogs/sync-wp-blog-repository.js --wp-origin https://tovatech.com --replace
node scripts/blogs/sync-wp-blog-repository.js --max-posts 20
node scripts/blogs/sync-wp-blog-repository.js --out-json ./reports/blogs/wp-blog-export-manifest.json --out-csv ./reports/blogs/wp-blog-export-manifest.csv
```

### blogs/sync-wp-manifest-to-bc-blogs.js

Enforce 1:1 WordPress-to-BigCommerce blog parity for URL and body content using the WP export manifest and local HTML files.
By default this is a dry run and only acts on posts tagged `tovatech` (excluding `iultrasonic`).

```bash
node scripts/blogs/sync-wp-manifest-to-bc-blogs.js
node scripts/blogs/sync-wp-manifest-to-bc-blogs.js --apply
node scripts/blogs/sync-wp-manifest-to-bc-blogs.js --manifest ./exports/wp-blog-export-manifest-2026-02-25.json
node scripts/blogs/sync-wp-manifest-to-bc-blogs.js --include-tag tovatech --exclude-tag iultrasonic
node scripts/blogs/sync-wp-manifest-to-bc-blogs.js --include-untagged
```

### blogs/compare-wp-vs-local-blogs.js

Compare WordPress blog body content against localhost blog pages on the same `/blog/...` paths. This is parity checking only (no content rewrites).

```bash
node scripts/blogs/compare-wp-vs-local-blogs.js
node scripts/blogs/compare-wp-vs-local-blogs.js --local-origin http://localhost:3000
node scripts/blogs/compare-wp-vs-local-blogs.js --threshold 0.98
node scripts/blogs/compare-wp-vs-local-blogs.js --max-posts 25
node scripts/blogs/compare-wp-vs-local-blogs.js --local-cookie "SHOP_SESSION_TOKEN=...; STORESUITE_CP_TOKEN=..."
node scripts/blogs/compare-wp-vs-local-blogs.js --fail-on-mismatch
```

### blogs/generate-category-related-links.js

Builds first-wave category `Related Articles` mappings using hybrid auto-scoring + manual overrides.

Outputs:
- `exports/category-related-links-<date>.json`
- `exports/category-related-links-<date>.csv`
- `reports/category/CATEGORY-RELATED-LINKS-<date>.md`
- `tovatech-theme/templates/components/category/related-articles-map.html` (render map partial)

Rules:
- Published posts only
- Must include `tovatech` tag
- Must exclude `iultrasonic` tag
- Grade must be `A` or `B` (from latest grading export)
- Top 2 links per category after overrides

```bash
node scripts/blogs/generate-category-related-links.js
node scripts/blogs/generate-category-related-links.js --grading-json ./exports/blog-grading-2026-02-26.json
node scripts/blogs/generate-category-related-links.js --categories-json ./exports/categories-channel-1785306-2026-02-25T16-14-28-046Z.json
node scripts/blogs/generate-category-related-links.js --overrides-json ./scripts/config/category-related-blog-overrides.json
```

Override config schema (`scripts/config/category-related-blog-overrides.json`):

```json
{
  "overrides": [
    {
      "category_url": "/ultrasonic-cleaners/",
      "force_include_paths": ["/blog/.../", "/blog/.../"],
      "force_exclude_paths": [],
      "force_order_paths": [],
      "notes": "Optional editorial notes"
    }
  ]
}
```

### blogs/validate-category-related-links.js

Validates first-wave category related-article mappings and template integration.

Checks:
- Required category URLs are mapped
- Exactly 2 links per mapped category
- Internal `/blog/...` links only
- `ItemList` schema exists in generated map template
- Category page includes `components/category/related-articles`
- No hardcoded absolute `https://tovatech.com/blog/...` links remain in first-wave modules

Outputs:
- `exports/category-related-links-validation-<date>.json`
- `reports/category/CATEGORY-RELATED-LINKS-VALIDATION-<date>.md`

```bash
node scripts/blogs/validate-category-related-links.js
node scripts/blogs/validate-category-related-links.js --map-json ./exports/category-related-links-2026-02-26.json
node scripts/blogs/validate-category-related-links.js --fail-on-error
```

### NPM shortcuts

```bash
npm run category:blogs:build
npm run category:blogs:validate
npm run category:blogs:refresh
```

### generate-pages-seo.js

Generate suggested `meta_title` and `meta_description` for pages missing SEO fields.

```bash
node scripts/pages/generate-pages-seo.js
node scripts/pages/generate-pages-seo.js --in ./exports/page_seo.json --out ./exports/page_seo.upsert.json
node scripts/pages/generate-pages-seo.js --channel 1785306
node scripts/pages/generate-pages-seo.js --include-hidden
```

### upsert-pages-seo.js

Apply generated SEO fields to v3 content pages.

```bash
node scripts/pages/upsert-pages-seo.js --dry-run
node scripts/pages/upsert-pages-seo.js --in ./exports/page_seo.upsert.json
```

### pages-cli.js

Basic CRUD for BigCommerce pages via API (v2 pages endpoint).

```bash
node scripts/pages/pages-cli.js list
node scripts/pages/pages-cli.js get 123
node scripts/pages/pages-cli.js create ./exports/page-create.json
node scripts/pages/pages-cli.js update 123 ./exports/page-update.json
node scripts/pages/pages-cli.js delete 123
```

### content-pages-cli.js

CRUD for BigCommerce v3 content pages (Page Builder pages).

```bash
node scripts/pages/content-pages-cli.js list
node scripts/pages/content-pages-cli.js get 34
node scripts/pages/content-pages-cli.js create ./exports/content-page-create.json
node scripts/pages/content-pages-cli.js update 34 ./exports/content-page-update.json
node scripts/pages/content-pages-cli.js delete 34
```

## Pro Audit Pipeline

### seo/run-pro-audit.js

Execution entrypoint for the full Pro Audit flow.

Outputs (under `audit-output/<date>/` by default):
- `01-seo-compare.csv`, `01-seo-compare.md`
- `03-redirect-map.csv`, `03-retired-410.csv`, `03-redirect-coverage.md`, `03-redirect-coverage.json`
- `04-findability-gate.md`
- `05-howto-scan.json`, `05-howto-scan.csv`, `05-howto-scan.md`
- Optional module outputs (06-17)
- `99-pro-audit-summary.md`, `99-pro-audit-summary.json`, `final-audit-<date>.zip`
- `audit-manifest.json` (step status contract)

```bash
node scripts/seo/run-pro-audit.js
node scripts/seo/run-pro-audit.js --max-pages 120 --sample-pages 8 --skip-external --skip-blog
node scripts/seo/run-pro-audit.js --out-dir ./audit-output/custom-run --fail-fast
```

Manifest step schema:
- `step`
- `required`
- `status` (`ok|failed|skipped`)
- `started_at`
- `ended_at`
- `duration_ms`
- `inputs`
- `outputs`
- `error` (when failed)

### seo/generate-pro-audit-summary.js

Builds consolidated summary JSON + markdown and zips the output folder.

```bash
node scripts/seo/generate-pro-audit-summary.js --out-dir ./audit-output/2026-03-12 --manifest ./audit-output/2026-03-12/audit-manifest.json
```

### seo/run-lighthouse-sample.js

Runs Lighthouse on top paths from compare CSV for both local/live targets.

```bash
node scripts/seo/run-lighthouse-sample.js --seo-csv ./audit-output/2026-03-12/01-seo-compare.csv --sample-pages 20 --out-dir ./audit-output/2026-03-12/06-lighthouse
```

### tooling/psi/fetch-psi-bulk.js

Bulk PSI fetch for sampled compare paths (local/live URLs).

Required env:
- `PSI_API_KEY`

```bash
node tooling/psi/fetch-psi-bulk.js --seo-csv ./audit-output/2026-03-12/01-seo-compare.csv --sample-pages 20
```

### tooling/crux/fetch-origin-crux.js

Fetches origin-level CrUX records for local/live origins.

Required env:
- `PSI_API_KEY`

```bash
node tooling/crux/fetch-origin-crux.js --local-origin http://localhost:3000 --live-origin https://tovatech.com
```

### accessibility/run-axe-report.js

Runs axe-core checks for sampled pages.

```bash
node scripts/accessibility/run-axe-report.js --seo-csv ./audit-output/2026-03-12/01-seo-compare.csv --origin http://localhost:3000
```

### security/check-headers-and-tls.js

Checks key security headers and TLS protocol snapshots.

```bash
node scripts/security/check-headers-and-tls.js --seo-csv ./audit-output/2026-03-12/01-seo-compare.csv
```

### seo/check-canonical-hreflang.js

Validates canonical and hreflang presence/shape for sampled paths.

```bash
node scripts/seo/check-canonical-hreflang.js --seo-csv ./audit-output/2026-03-12/01-seo-compare.csv
```

### seo/validate-product-variants-schema.js

Validates Product JSON-LD offer granularity for multi-variant products.

```bash
node scripts/seo/validate-product-variants-schema.js --origin http://localhost:3000
```

### analytics/validate-ecomm-instrumentation.js

Uses Puppeteer to detect common commerce event names from sampled PDP journeys.

```bash
node scripts/analytics/validate-ecomm-instrumentation.js --seo-csv ./audit-output/2026-03-12/01-seo-compare.csv
```

### gsc/fetch-gsc-performance.js

Pulls Search Console performance rows for page/query dimensions.

Required env:
- `GSC_CLIENT_EMAIL`
- `GSC_PRIVATE_KEY`
- `GSC_SITE_URL`

```bash
node scripts/gsc/fetch-gsc-performance.js --days 28 --sample-pages 200
```

### content/validate-pdfs.js

Validates PDF links discovered on sampled pages.

```bash
node scripts/content/validate-pdfs.js --seo-csv ./audit-output/2026-03-12/01-seo-compare.csv
```

### content/ai-content-heuristics.js

Runs heuristics for repeated/low-diversity content signals.

```bash
node scripts/content/ai-content-heuristics.js --seo-csv ./audit-output/2026-03-12/01-seo-compare.csv
```

### external/backlink-audit.js

Normalizes backlink source rows (CSV input mode available).

```bash
node scripts/external/backlink-audit.js --in-csv ./exports/backlinks.csv
```

### external/backlink-equity-preservation.js

Scores backlink equity preservation against local path continuity and redirect mapping.

```bash
node scripts/external/backlink-equity-preservation.js --backlink-json ./audit-output/2026-03-12/17-backlink-source.json --redirect-csv ./audit-output/2026-03-12/03-redirect-map.csv --seo-csv ./audit-output/2026-03-12/01-seo-compare.csv
```

### auth/audit-customer-auth-readiness.js

Read-only auth readiness audit for Tovatech channel `1785306`:
- checks channel customer settings (including `allow_global_logins`)
- checks storefront login/create-account page responses
- writes a run artifact under `reports/content/runs/`

```bash
node scripts/auth/audit-customer-auth-readiness.js
node scripts/auth/audit-customer-auth-readiness.js --origin https://tovatech-1785306.mybigcommerce.com --cookie "SHOP_SESSION_TOKEN=...; STORESUITE_CP_TOKEN=..."
```

### auth/smoke-test-auth-flows.js

Read-only auth smoke test for login/signup surfaces:
- validates `/login.php` reachability
- validates create-account page signals (form vs blocked message)
- performs a non-destructive customer API probe (invalid payload expects `422`)

```bash
node scripts/auth/smoke-test-auth-flows.js
node scripts/auth/smoke-test-auth-flows.js --fail-on-blocked-signup
```

### auth/set-channel-global-logins.js

Channel-scoped toggle for `allow_global_logins` on channel `1785306`.
Default mode is dry-run. Use `--apply` to write.

```bash
node scripts/auth/set-channel-global-logins.js --enable
node scripts/auth/set-channel-global-logins.js --enable --apply
node scripts/auth/set-channel-global-logins.js --disable --apply
```

### NPM shortcuts

```bash
npm run audit:pro
npm run audit:pro:fast
npm run audit:pro:no-external
npm run audit:pro:no-lh
npm run auth:audit
npm run auth:smoke
npm run auth:global-logins
npm run auth:global-logins:apply
npm run auth:global-logins:revert
```

## Security

- `.env` is gitignored and contains secrets - never commit it
- `bigcommerce-api-config.json` is also gitignored
- Use `.env.example` as a template for sharing config structure
