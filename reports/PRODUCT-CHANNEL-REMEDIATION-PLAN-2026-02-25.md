# Product Channel Remediation Plan

Date: 2026-02-25
Source audit: `tovatech-theme/exports/product-channel-audit-2026-02-25.json`

## Prioritized Summary
- Products audited: **234**
- Products needing remediation: **214**
- Expected 404 retirements (excluded from remediation): **2**
- P0 (broken pages): **0**
- P1 (meta description length): **166**
- P2 (title length + schema linkage): **48**

## Issue Mix
- Title too long (>65): **152**
- Title too short (<35): **1**
- Meta too long (>160): **87**
- Meta too short (<120): **79**

## P0 Fix First
- None.

## Expected 404 Retired Products (No Restore Needed)
| SKU | Path | HTTP | Reason |
|---|---|---:|---|
| `100 9030` | `/stainless-steel-basket-for-elmasonic-s450h/` | 404 | Retired legacy product; URL should remain inaccessible. |
| `100 7156` | `/elma-ultrasonic-cleaner-s180h/` | 404 | Retired legacy product; URL should remain inaccessible. |

## P1 Remediation Batch Rules
- Rewrite meta descriptions to 120-160 characters.
- Include model identifier + use-case + one differentiator.
- Avoid duplicate phrasing across accessory families.

## P2 Remediation Batch Rules
- Rewrite page titles to 35-65 characters.
- Keep brand/model token near the front.
- Avoid repeated suffix padding.

## Artifacts
- Backlog CSV: `tovatech-theme/exports/product-channel-remediation-backlog-2026-02-25.csv`

## Execution Sequence
1. Keep expected retired URLs at 404 and remove them from channel listings/sitemaps.
2. Fix any remaining P0 broken paths.
3. Apply P1 meta description rewrites in bulk.
4. Apply P2 title rewrites in bulk.
5. Rerun channel product audit and confirm pass-rate lift.
