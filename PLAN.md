# Post-Content-Humanization Launch Plan (Redirect-First, Hard Gate)

## Summary
After human copy cleanup, the next workstream is **migration integrity**, not more copy edits.  
Your repo already has strong grading/comparison scripts, but it does **not** yet have a real redirect pipeline (only a placeholder [`scripts/redirects.json`](/home/rerotas/projects/BigCommerceStencil/scripts/redirects.json)).

This plan locks your selected policies:
1. Redirect scope: **only changed slugs**
2. No replacement pages: **keep 404/410 (no forced redirect)**
3. Release standard: **hard launch gate**

## Important Interfaces / Artifacts To Add
1. `exports/url-redirect-map-<date>.csv`  
Columns: `from_path,to_path,status_code,reason,source`
2. `exports/url-retired-410-<date>.csv`  
Columns: `path,reason,source,internal_links_found`
3. `reports/REDIRECT-COVERAGE-<date>.md`  
Metrics: total changed URLs, mapped %, unmapped count, chain/loop count, failures
4. `reports/LAUNCH-GATE-<date>.md`  
Single pass/fail status across all required checks

## Execution Plan

## Phase 1: Freeze and Baseline (same day)
1. Freeze content edits for one pass window (e.g., 24h) so URLs/metadata stop moving.
2. Re-run baseline comparisons:
   - `npm run seo:compare`
   - `npm run seo:gate`
   - `npm run blog:compare`
   - `npm run blog:compare:wp:gate`
3. Capture artifacts as pre-redirect baseline in `exports/` + `reports/`.

## Phase 2: Build URL Inventory (same day)
1. Build “old URLs” set from:
   - live sitemap crawl
   - [`exports/live-vs-local-seo-aeo-comparison-2026-02-24.csv`](/home/rerotas/projects/BigCommerceStencil/exports/live-vs-local-seo-aeo-comparison-2026-02-24.csv)
   - blog manifest/sync artifacts (WP parity files)
2. Build “new URLs” set from local/stg crawl.
3. Classify each old URL:
   - `unchanged` (same path exists)
   - `changed` (new destination exists)
   - `retired` (no valid destination; must remain 404/410)

## Phase 3: Redirect Map (changed slugs only)
1. Generate redirect rows only for `changed` URLs:
   - one source URL -> one best destination URL
   - status code `301`
   - no homepage catch-alls
2. Exclude all `unchanged` URLs (no redirect needed).
3. Exclude all `retired` URLs into 410 list.
4. Deduplicate and normalize trailing slash/case rules.

## Phase 4: Validation Before Apply (hard gate)
1. Redirect integrity checks:
   - no loops
   - no chains longer than 1 hop
   - destination returns 200
2. Crawlability checks:
   - 0 unintended `noindex` on money pages
   - canonical self-reference on indexable pages
   - 0 broken internal links to retired URLs
3. Blog parity checks:
   - 100% slug integrity for `tovatech` tag set
   - WP-vs-local gate passes for in-scope posts
4. If any fail: block launch.

## Phase 5: Apply and Verify in STG, then Production
1. Apply redirects in STG first.
2. Re-run the same gate suite against STG URLs.
3. Promote to production only if STG gate is green.
4. Immediately after production launch:
   - submit sitemap
   - sample-check top revenue URLs via inspection/curl
   - verify changed URLs resolve exactly as mapped

## Phase 6: Post-Launch Monitoring (first 30 days)
1. Day 1/3/7:
   - crawl errors
   - redirect failures
   - canonical/noindex drift
2. Week 2/3/4:
   - impressions and index coverage trend
   - click trend by key template groups
3. Keep a rollback-ready redirect versioned export in case of regressions.

## Test Cases and Scenarios
1. Old changed URL returns exactly one 301 then 200 destination.
2. Old retired URL returns 404/410 and is not internally linked.
3. Old unchanged URL remains direct 200 (no redirect hop introduced).
4. Blog in-scope (`tovatech`) URL parity remains exact.
5. Priority category/product pages maintain canonical + indexability.
6. Internal links never point to staging domains or retired URLs.

## Acceptance Criteria (Hard Gate)
1. Redirect coverage for changed URLs: **100%**
2. Redirect loops: **0**
3. Redirect chains >1 hop: **0**
4. Broken internal links on launch templates: **0**
5. Money-page unintended noindex: **0**
6. Canonical missing on indexable launch templates: **0**
7. In-scope blog parity gate: **pass**

## Assumptions and Defaults Locked
1. Scope is migration safety after humanized copy, not new content writing.
2. Redirect policy is **changed slugs only**.
3. No-match URLs are intentionally **404/410**, not force-redirected.
4. Launch standard is **hard gate** (no “ship with known critical defects”).
5. Existing scripts remain source-of-truth for technical grading:
   - [`scripts/seo/compare-live-vs-local-seo.js`](/home/rerotas/projects/BigCommerceStencil/scripts/seo/compare-live-vs-local-seo.js)
   - [`scripts/seo/generate-findability-gate-report.js`](/home/rerotas/projects/BigCommerceStencil/scripts/seo/generate-findability-gate-report.js)
   - [`scripts/seo/check-site-links.js`](/home/rerotas/projects/BigCommerceStencil/scripts/seo/check-site-links.js)
   - [`scripts/blogs/compare-live-vs-local-blogs.js`](/home/rerotas/projects/BigCommerceStencil/scripts/blogs/compare-live-vs-local-blogs.js)
   - [`scripts/blogs/compare-wp-vs-local-blogs.js`](/home/rerotas/projects/BigCommerceStencil/scripts/blogs/compare-wp-vs-local-blogs.js)
