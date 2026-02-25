# Performance 4-Way Comparison (2026-02-25)

## Scope
- sonicsonline: `https://www.sonicsonline.com/collections/ultrasonic-cleaners`
- Tovatech live: `https://tovatech.com/ultrasonic-cleaners`
- iUltrasonic: `https://iultrasonic.com/ultrasonic-cleaners/`
- New site local: `http://localhost:3000/ultrasonic-cleaners/`

Method: Lighthouse mobile profile (`performance` category only), single run per URL.
Note: single-run Lighthouse can vary; use median of 3 runs for release gates.

## Scoreboard

| Site | Perf Score | FCP | LCP | TBT | Speed Index | CLS | Requests | Page Weight |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Tovatech live | 65 | 2.0s | 3.5s | 850ms | 5.5s | 0.051 | 151 | 3,045 KiB |
| New site (local) | 61 | 3.8s | 5.9s | 130ms | 9.3s | 0.000 | 49 | 1,035 KiB |
| sonicsonline | 56 | 2.4s | 5.6s | 500ms | 8.1s | 0.000 | 167 | 2,989 KiB |
| iUltrasonic | 50 | 3.2s | 3.3s | 1,110ms | 14.5s | 0.122 | 171 | 2,740 KiB |

## What This Means
- New site is materially leaner (far fewer requests/bytes) and still has the best TBT/CLS profile.
- Main weakness on the new site is still LCP (~5.9s) plus local server response overhead.
- tovatech.com is strongest in this specific run on aggregate performance score.

## New Site: Priority Fixes

### P0: Reduce render-blocking on category page
Largest blockers in local audit:
- `theme-*.css`
- `vault-*.css`
- `custom-*.css`
- `https://fonts.googleapis.com/icon?family=Material+Icons`
- `https://fonts.googleapis.com/css?family=Poppins:400,700&display=swap`

Actions:
1. Inline only critical above-fold CSS for this page template.
2. Defer non-critical CSS where possible.
3. Remove/limit Material Icons on this template if not needed above fold.
4. Keep one primary font path for first paint; defer secondary typefaces.

### P1: Trim unused CSS/JS
Local Lighthouse shows high waste on:
- Unused CSS: ~1260ms opportunity (~100KB+ in `theme.css`)
- Unused JS: ~900ms opportunity (`theme-bundle.main.js`, `jquery-ui`)

Actions:
1. Template-level CSS split for `/ultrasonic-cleaners/`.
2. Load `jquery-ui` only on pages that need it.
3. Prune legacy utility blocks not used on this route.

### P1: Improve LCP image delivery (easy win)
- Next-gen image savings identified: ~76KB
- Offscreen image savings identified: ~25KB

Actions:
1. Convert hero/feature assets to WebP/AVIF variants.
2. Keep LCP hero eager/high-priority, but force below-fold cards to lazy.
3. Validate all product card images are using responsive image helper with lazy mode.

### P2: Server/document response checks
- Local run flagged ~2.9s server response time.

Actions:
1. Re-run same audit on staging/prod to remove local server bias.
2. If confirmed in staging, reduce HTML payload and cache expensive fragments.

## Specific Answer: WebP + Lazy Load
- Yes, there is still measurable WebP/next-gen upside on the new page (~76KB in this run).
- Lazy loading is mostly in place; remaining offscreen gain is smaller (~25KB), so this is secondary to render-blocking CSS and LCP image handling.

## Raw Audit Files
- `reports/lighthouse-raw/sonicsonline-2026-02-25.json`
- `reports/lighthouse-raw/tovatech-live-2026-02-25.json`
- `reports/lighthouse-raw/iultrasonic-2026-02-25.json`
- `reports/lighthouse-raw/tovatech-local-2026-02-25.json`
