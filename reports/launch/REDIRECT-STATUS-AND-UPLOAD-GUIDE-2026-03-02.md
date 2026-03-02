# Redirect Status And Upload Guide

Date: 2026-03-02

## Current Redirect Status

Source artifacts:
- `exports/url-redirect-map-2026-03-02.csv`
- `exports/url-retired-410-2026-03-02.csv`
- `reports/launch/REDIRECT-COVERAGE-2026-03-02.md`
- `reports/launch/REDIRECT-VALIDATION-2026-03-02.md`
- `exports/url-redirect-upload-2026-03-02.csv` (upload-friendly subset)

Snapshot:
- Changed URL candidates: **21**
- Redirect rows mapped: **21**
- Redirect coverage: **100%**
- Redirect loops: **0**
- Redirect chains >1 hop: **0**
- Redirect conflicts: **0**
- Destination failures (validation): **0**
- Retired URLs (no replacement): **30**
- Retired URLs still internally linked: **0**

Status: **Ready for launch-window import**

## Important Launch Timing Rule

Do **not** import these redirects into the live production BC store before launch cutover.

Use this guide:
1. For staging rehearsal now (safe).
2. For production import only during launch window.

## Which File To Upload

Primary upload file:
- `exports/url-redirect-upload-2026-03-02.csv`

Source-of-truth file:
- `exports/url-redirect-map-2026-03-02.csv`

Do not upload:
- `exports/url-retired-410-2026-03-02.csv` (this list is intentional no-replacement URLs that should remain 404/410).

## BigCommerce Upload Steps (Launch Window)

1. In BigCommerce Admin, open URL redirects management (`Settings` or `Storefront` area, depending on UI version).
2. Export existing redirects first as a backup/template.
3. Confirm CSV columns expected by your BC import UI.
4. Import `exports/url-redirect-upload-2026-03-02.csv`.
5. Confirm import summary shows ~21 created/updated redirects with no parsing errors.
6. Re-export redirects and keep a timestamped backup.

## If Column Headers Differ In Your BC UI

Map fields as:
- `from_path` -> old URL/path
- `to_path` -> destination URL/path
- `status_code` -> `301`

If your BC importer does not support field mapping, align headers to BC export-template headers before upload.

## Post-Import Verification (Immediately At Launch)

1. Test random sample old URLs from the redirect map and confirm one 301 hop to the expected destination.
2. Confirm no redirect loops/chains are introduced.
3. Test retired URLs from `url-retired-410` and confirm they stay non-200 (404/410), not redirected to homepage.
4. Re-run validation checks after launch.

## Suggested Quick Smoke Test Commands

```bash
# Example: check a few launch-critical redirects
curl -I https://tovatech.com/contact/
curl -I https://tovatech.com/ultrasonic-cleaners/elmasonic-e-plus-line-cleaners/
curl -I https://tovatech.com/ultrasonic-cleaners/xtra-st-ulrasonic-cleaners/
```

Expected result:
- HTTP 301 to the mapped destination, then destination returns 200.

