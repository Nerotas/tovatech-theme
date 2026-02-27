# WP to BC Blog 1:1 Sync Report

Date: 2026-02-27
Mode: **dry-run**
Manifest: `exports/wp-blog-export-manifest-2026-02-27-product-links-subset.json`

## Summary
- Manifest rows loaded: **13**
- In-scope rows evaluated: **13**
- Skipped out-of-scope/untagged: **0**
- Updates required: **13**
- Creates required: **0**
- No change: **0**
- Errors: **0**

## Update Breakdown
- URL updates: **0**
- Body updates: **13**
- Publish updates: **0**
- Title updates: **0**
- Tag updates: **0**

## URL Remaps
| WP ID | Slug | BC Post ID | URL Before | URL Target | Changes |
|---:|---|---:|---|---|---|

## Creates
- None.

## Scope Filter
- Include tag: `tovatech`
- Exclude tag: `iultrasonic`
- Include untagged posts: **no**

## Skipped Scope
- None.

## Notes
- This sync uses WordPress export HTML files as body source of truth.
- URL parity targets exact WordPress path segments.
- Publish parity sets `is_published=true` by default (unless `--no-publish`).
