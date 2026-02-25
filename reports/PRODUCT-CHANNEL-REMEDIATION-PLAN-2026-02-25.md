# Product Channel Remediation Plan

Date: 2026-02-25
Source audit: `tovatech-theme/exports/product-channel-audit-2026-02-25.json`

## Prioritized Summary
- Products audited: **234**
- Products needing remediation: **216**
- P0 (broken pages): **2**
- P1 (meta description length): **166**
- P2 (title length + schema linkage): **48**

## Issue Mix
- Title too long (>65): **153**
- Title too short (<35): **1**
- Meta too long (>160): **88**
- Meta too short (<120): **80**

## P0 Fix First
| SKU | Path | HTTP | Required Action |
|---|---|---:|---|
| `100 9030` | `/stainless-steel-basket-for-elmasonic-s450h/` | 404 | Restore product URL (200) and ensure canonical + Product/Offer schema render. |
| `100 7156` | `/elma-ultrasonic-cleaner-s180h/` | 404 | Restore product URL (200) and ensure canonical + Product/Offer schema render. |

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
1. Fix P0 broken paths.
2. Apply P1 meta description rewrites in bulk.
3. Apply P2 title rewrites in bulk.
4. Rerun channel product audit and confirm pass-rate lift.
