# Kit Builder Plan (Sandbox)
Last updated: February 23, 2026

## 1. Objective
Build a sandbox page where users can configure a cleaning kit that includes:
1. One ultrasonic cleaner (required)
2. One compatible basket (required)
3. One cleaning solution (required)
4. Optional accessories (optional add-ons)

The page should let users filter recommendations by budget, internal dimensions, and/or tank volume so they can buy a complete, compatible setup in one flow.

## 2. Business Goals
1. Increase multi-item carts by packaging complete cleaning workflows.
2. Improve attach rate for baskets and cleaning solutions.
3. Provide a small discount that is only available through Kit Builder usage.
4. Keep recommendations technically correct and compatibility-safe.

## 3. Scope for Sandbox MVP
In scope:
1. New sandbox kit-builder page with form + recommendation results.
2. Deterministic recommendation logic (rules-first, not AI-first).
3. Compatibility matching for cleaner -> basket.
4. Required inclusion of cleaning solution.
5. Optional accessories list.
6. Add-all-to-cart action.
7. Builder-only discount proof of concept.
8. Tracking events for funnel performance.

Out of scope for MVP:
1. Full production-grade personalization.
2. Customer account-specific pricing logic.
3. Full natural-language query parsing.
4. Checkout UI customization beyond standard BigCommerce behavior.

## 4. User Experience Flow
1. User opens Kit Builder page.
2. User enters one or more limiters:
   - Budget (min/max or range bucket)
   - Dimensions (L/W/H)
   - Volume (gallons/liters)
3. User optionally selects use case/soil type/material.
4. System returns one recommended kit and up to two alternatives.
5. Each kit displays:
   - Cleaner
   - Matched basket
   - Recommended cleaning solution
   - Optional accessories
   - Kit subtotal and estimated savings
6. User clicks `Add Kit to Cart`.
7. Builder flow applies discount token/coupon and routes user to cart.

## 5. Recommendation Rules (MVP)
Priority order:
1. Compatibility is mandatory.
2. Budget match.
3. Size/volume fit.
4. Availability and in-stock preference.
5. Brand and strategic weighting (Elma can receive positive weighting while preserving best-fit).

Rule examples:
1. If cleaner is selected, basket must be in its compatibility map.
2. If both dimensions and volume are provided, use dimensions as hard limit and volume as secondary check.
3. If user provides only budget, show best technical fit within budget plus one above and one below when available.
4. If no complete kit exists under budget, show nearest valid kit and explain constraint.

## 6. Required Product Data Additions
To avoid fuzzy matching, add explicit machine-readable fields for kit logic.

Cleaner product fields:
1. `kit_role=cleaner`
2. `tank_volume_gal`
3. `internal_dimensions_in`
4. `compatible_basket_ids` (comma-separated IDs)
5. `recommended_solution_ids` (comma-separated IDs)
6. `optional_accessory_ids` (comma-separated IDs)
7. `kit_priority` (numeric ranking tie-breaker)

Basket product fields:
1. `kit_role=basket`
2. `fits_cleaner_ids` (comma-separated IDs)

Solution product fields:
1. `kit_role=solution`
2. `solution_use_cases` (comma-separated)
3. `solution_material_compatibility` (comma-separated)
4. `solution_soil_targets` (comma-separated)

Accessory product fields:
1. `kit_role=accessory`
2. `fits_cleaner_ids` (comma-separated IDs)

## 7. Discount Strategy (Builder-Only)
Requirement: discount should only be available through Kit Builder usage.

Recommended approach:
1. Build a small backend service endpoint for kit checkout actions.
2. Endpoint validates kit composition and requested items.
3. Endpoint mints or retrieves a short-lived, single-use coupon code for that kit/cart context.
4. Endpoint applies coupon server-side to the cart and returns cart URL.
5. Coupon expires quickly and is usage-limited to reduce sharing risk.

Why this is preferred:
1. More control than hardcoding a public coupon in front-end code.
2. Cleaner audit trail for `builder used` events.
3. Better enforcement for sandbox-to-production transition.

Fallback approach for earliest sandbox demo:
1. Hidden static coupon applied only when user clicks `Add Kit to Cart` from builder.
2. Accept lower enforcement (code can be shared) during sandbox validation.

## 8. Technical Architecture (Sandbox)
Frontend:
1. New page file in `sandbox-for-page-builder/kit-builder/` with:
   - Input form
   - Results cards
   - Add-kit CTA
2. Optional migration into theme template later:
   - `tovatech-theme/templates/pages/custom/kit-builder.html`
   - JS module under `tovatech-theme/assets/js/theme/common/kit-builder.js`

Data source:
1. Use exported product JSON for sandbox logic.
2. Optionally move to Make/webhook or API-backed lookup for live data.

Backend (recommended for discount enforcement):
1. Minimal service endpoint:
   - `POST /kit-builder/create-cart`
2. Responsibilities:
   - Validate item compatibility
   - Create/update cart with kit items
   - Apply builder-only coupon
   - Return cart redirect URL

## 9. Voice and Copy Requirements
Follow `OurVoice.md`:
1. Outcome-led and technically clear.
2. No hype language.
3. Explain why each selected item matters:
   - Cleaner: throughput/fit
   - Basket: safe part handling and cavitation exposure
   - Solution: soil chemistry match
4. Reinforce operational value:
   - Repeatable cleaning
   - Reduced rework
   - Better uptime

## 10. Analytics and KPIs
Track events:
1. `kit_builder_view`
2. `kit_builder_filter_change`
3. `kit_builder_results_shown`
4. `kit_builder_add_kit_click`
5. `kit_builder_discount_applied`
6. `kit_builder_checkout_start`
7. `kit_builder_order_complete` (if available)

Primary KPIs:
1. Attach rate: baskets per cleaner order.
2. Attach rate: solution per cleaner order.
3. Average items per order from builder sessions.
4. Conversion rate from builder sessions.
5. AOV lift for builder sessions vs baseline cleaner PDP traffic.

## 11. QA Checklist
1. Every cleaner recommendation has exactly one compatible basket.
2. Every kit includes at least one solution.
3. Optional accessories are compatible with cleaner.
4. Budget filters behave predictably at edge values.
5. Dimension + volume inputs do not produce invalid combinations.
6. Discount is not auto-available outside builder flow.
7. Cart line items and totals match displayed kit summary.

## 12. Delivery Phases
Phase 1: Planning and data prep
1. Finalize kit rules and required custom fields.
2. Build compatibility maps for top cleaner lines first (Elma priority).

Phase 2: Sandbox page MVP
1. Implement form + deterministic recommender.
2. Render kit cards and add-to-cart payload.
3. Instrument analytics events.

Phase 3: Discount proof of concept
1. Implement builder-only discount path.
2. Validate coupon leakage risk and mitigation.

Phase 4: Pilot rollout
1. Soft launch in sandbox/internal audience.
2. Compare KPI performance against baseline.
3. Iterate recommendation rules and merchandising weights.

## 13. Open Decisions
1. Discount type: fixed amount vs percent.
2. Discount guardrail: minimum kit subtotal threshold.
3. Whether to require all three core item types before discount applies.
4. Priority line for launch: Elmasonic Xtra/Xtra ST first vs all cleaners.
5. Where to host builder backend endpoint for sandbox and production.

## 14. Immediate Next Tasks
1. Create a starter compatibility map for:
   - Cleaner -> basket
   - Cleaner -> default solution
   - Cleaner -> optional accessories
2. Define discount test rule for sandbox.
3. Build first HTML prototype at:
   - `sandbox-for-page-builder/kit-builder/kit-builder.html`
4. Connect prototype to exported product data and show first recommendation set.
