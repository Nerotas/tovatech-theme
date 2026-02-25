# New Site Launch Forecast Report

Date: 2026-02-25
Scope: Forecast for replacing current production site with the new site build
Model: Evidence-based operational forecast (crawl/index + visibility + traffic + conversion)

## Executive Summary
- Yes, Google will need time to process the launch. The first visible effects are usually indexing/visibility changes, then ranking stabilization, then traffic and conversion changes.
- Based on your current pre-launch quality deltas, the new site is likely to improve visibility first, with traffic lift following only after Google re-evaluates pages and users respond to new snippets/rank positions.
- Practical expectation window:
  - Initial discovery/re-crawl: `T+2` to `T+14` days
  - Meaningful indexing/ranking movement: `T+14` to `T+56` days
  - Stable traffic trend signal: `T+56` to `T+120` days
  - Full stabilization (including CWV field-data effects): `T+90` to `T+180` days

`T` = launch day.

## Baseline Inputs Used (Your Current Data)
- `reports/LIVE-VS-LOCAL-SEO-AEO-REPORT-2026-02-24.md`
  - Compared pages: 41
  - Avg total score delta: `+17.3` (91.5 vs 74.1)
  - Avg SEO delta: `+1.7`
  - Avg AEO/AI delta: `+15.6`
- `reports/FINDABILITY-GATE-2026-02-24.md`
  - Gate status: `5/6` on target
  - Remaining miss: one broken internal link (crawlability gate)
- `reports/PERFORMANCE-4-WAY-COMPARISON-2026-02-25.md`
  - New site is lighter but still has LCP/render-blocking improvement opportunity
- 4-way comparison reports
  - Strong technical + AI parse readiness on new site
  - Remaining gap is mostly transactional signaling depth (especially consistent Product/Offer clarity)

## Scientific Basis and Constraints
This forecast is bounded by official Google behavior documented for crawling/indexing and reporting latency:
- Crawl and re-crawl is not instant and can take days to weeks.
- Site moves/replacements can produce temporary ranking volatility.
- Search Console data is delayed and partially preliminary for newest days.
- Core Web Vitals field effects are slower because CrUX is a rolling 28-day window.

Therefore this report separates:
1. `Detection` (Google sees changes)
2. `Evaluation` (Google re-scores pages)
3. `Exposure` (impressions/positions move)
4. `Response` (users click/convert)

## What to Expect by Phase

### Phase 0: Launch Readiness (`T-14` to `T`)
Expected:
- Redirect mapping finalization, internal link hygiene, sitemap readiness, canonicals finalized.
- Any unresolved technical defects at this stage materially increase volatility post-launch.

Required minimums before go-live:
- `0` broken internal links on priority templates
- `0` unintended noindex on money pages
- canonical self-reference on indexable pages
- sitemap contains all indexable launch URLs

### Phase 1: Discovery and Crawl (`T` to `T+14`)
Expected:
- Googlebot starts re-crawl rapidly on high-importance URLs.
- Search Console may not show complete impact immediately due reporting lag.

Observed behavior to watch:
- URL Inspection moves from old cache states to live content snapshots.
- New sitemap URLs trend from discovered to crawled.

Forecast confidence: `High` for activity, `Low` for immediate ranking lift.

### Phase 2: Reindex and Early Volatility (`T+14` to `T+56`)
Expected:
- Most key pages transition to new indexed states.
- Ranking and impression volatility is normal.
- Visibility tends to move before clicks/revenue.

Practical forecast:
- Indexed key URL coverage: `85-95%` by end of phase (if no crawl blockers)
- Early impression movement: detectable by week 3-6
- Click trend: mixed/volatile; do not over-interpret week-to-week

Forecast confidence: `Medium`.

### Phase 3: Re-ranking and Quality Confirmation (`T+56` to `T+120`)
Expected:
- More reliable trend detection for non-branded impressions/clicks.
- Content/system quality reassessment catches up (especially on large sets like blogs/categories).
- Schema/commerce signal improvements begin compounding if deployed consistently.

Practical forecast:
- Visibility trend should be directionally clear by `T+90`
- Click trend becomes decision-grade by `T+90` to `T+120`
- Conversion signal stabilizes only after both ranking and on-page UX settle

Forecast confidence: `Medium` for visibility, `Low-Medium` for conversion.

### Phase 4: Stabilization and Compounding (`T+120` to `T+180`)
Expected:
- Most migration/replacement turbulence is past.
- Performance and UX improvements increasingly reflected in field-data systems.
- Competitive gains depend on sustained content quality + commercial intent clarity + technical consistency.

Forecast confidence: `Medium-High` for trend direction.

## Visibility vs Traffic: Direct Answer
- You should expect `visibility` (index coverage, impressions, average position improvements) to improve before traffic does.
- Traffic is a downstream outcome:
  - Traffic = impressions x CTR
  - Revenue/leads = traffic x conversion rate
- So improved visibility without immediate traffic lift is normal and not a failure signal.

## 90-Day Scenario Forecast (Relative, Not Absolute)
Because baseline clicks/conversions were not provided in this report set, projections are relative ranges.

| Scenario | Preconditions | Visibility (Impressions) by ~T+90 | Traffic (Clicks) by ~T+90 | Leads/Revenue by ~T+90 |
|---|---|---:|---:|---:|
| Conservative | Minor technical debt persists (links/schema/perf), slower recrawl on long-tail pages | `0% to +12%` | `-5% to +8%` | `-10% to +5%` |
| Base Case | Clean technical launch + sitemap + post-launch fixes within 2 weeks | `+10% to +30%` | `+5% to +20%` | `0% to +15%` |
| Upside | Base case + fast schema/transactional improvements + strong snippet CTR gains | `+25% to +60%` | `+15% to +40%` | `+10% to +35%` |

Interpretation:
- Base case is the most likely if launch hygiene is tight.
- Upside requires fast execution after launch, not just launch day quality.

## KPI Tracking Plan (What to Measure and When)
Daily (first 2 weeks):
- Crawlability and indexability defects (5xx, noindex, canonical, redirect errors)
- Top 50 revenue URLs via URL Inspection + log checks

Twice weekly (weeks 3-8):
- Indexed URL coverage trend (priority sets)
- Non-branded impression trend
- Position buckets for top commercial query sets

Weekly (weeks 4-16):
- CTR by landing page template
- Conversion rate by landing page template
- Revenue/session and lead rate

Monthly:
- Core Web Vitals field trend (remember rolling-window lag)
- Competitive SERP share for target commercial clusters

## Key Risks That Can Delay Gains
- Incomplete URL parity/redirect handling for legacy high-value pages
- Residual internal 404s or canonical inconsistencies
- Weak transactional clarity on pages expected to rank for buying intent
- Snippet mismatch (title/meta not aligned to user intent)
- LCP/render-blocking issues on key category/collection templates

## High-Impact Actions (First 30 Days)
1. Fix remaining crawlability misses (broken internal links, any template edge-case canonicals).
2. Submit and monitor launch sitemap immediately, then delta sitemaps for priority updates.
3. Push Product/Offer clarity where purchasable (and quote intent where quote-only).
4. Run weekly snippet CTR tuning for top landing pages (title/meta iteration with controlled change logs).
5. Execute performance fixes on LCP-critical templates (render-blocking CSS and hero media strategy).

## Decision Guidance
- At `T+14`: Judge technical correctness, not business outcome.
- At `T+42`: Judge visibility direction, not full revenue outcome.
- At `T+90`: Judge SEO program effectiveness.
- At `T+180`: Judge durable business impact.

## Sources
Official guidance used for timeline and uncertainty bounds:
- Ask Google to recrawl: https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl
- Site moves with URL changes: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
- Why page missing from Google Search: https://support.google.com/webmasters/answer/7474347
- Debug traffic drops (timing of effect): https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops
- Performance report (data lag/preliminary data): https://support.google.com/webmasters/answer/7576553
- About Search Console data: https://support.google.com/webmasters/answer/96568
- Page experience and ranking nuance: https://developers.google.com/search/docs/appearance/page-experience
- Core Web Vitals workflows (28-day CrUX window context): https://web.dev/articles/vitals-tools
- SEO Starter Guide (no automatic #1 guarantee): https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Crawling/indexing FAQ (no guarantees on timing): https://developers.google.com/search/help/crawling-index-faq
- Structured data guidelines (eligibility vs guarantee): https://developers.google.com/search/docs/appearance/structured-data/sd-policies

Internal evidence used:
- `reports/LIVE-VS-LOCAL-SEO-AEO-REPORT-2026-02-24.md`
- `reports/FINDABILITY-GATE-2026-02-24.md`
- `reports/PERFORMANCE-4-WAY-COMPARISON-2026-02-25.md`
- `reports/HIGH-TRAFFIC-4-WAY-COMPARISON-2026-02-25.md`
- `reports/LANDING-PAGES-4-WAY-COMPARISON-2026-02-25.md`
