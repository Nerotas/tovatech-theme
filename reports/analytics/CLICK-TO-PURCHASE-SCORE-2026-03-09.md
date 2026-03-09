# Click-to-Purchase Journey Score Report

Date: 2026-03-09
Input CSV: `exports/ga4-click-to-purchase.csv`
Detected input mode: **event_rows**

## Executive Summary
- Latest period: **2026-03-02**
- Previous period: **2026-02-23**
- Site Journey Score: **93.1 / 100** (Excellent) (WoW +4.6)
- Score status threshold: **75** -> **PASS**
- End-to-end conversion: **6.67%** (WoW +3.33 pp)

## Funnel Scorecard
| Metric | Weight | Target | Latest | Previous | WoW Delta | Points | Status |
|---|---:|---:|---:|---:|---:|---:|---|
| View Item -> Add to Cart Rate | 20 | 12.00% | 33.33% | 26.67% | +6.67 pp | 20.0 / 20 | Pass |
| Add to Cart -> Begin Checkout Rate | 20 | 50.00% | 60.00% | 50.00% | +10.00 pp | 20.0 / 20 | Pass |
| Begin Checkout -> Purchase Rate | 20 | 45.00% | 33.33% | 25.00% | +8.33 pp | 14.8 / 20 | Fail |
| View Item -> Purchase Rate | 20 | 2.00% | 6.67% | 3.33% | +3.33 pp | 20.0 / 20 | Pass |
| Cart Abandonment Rate | 10 | 50.00% | 40.00% | 50.00% | -10.00 pp | 10.0 / 10 | Pass |
| Checkout Abandonment Rate | 10 | 55.00% | 66.67% | 75.00% | -8.33 pp | 8.3 / 10 | Fail |
| **Total Score** | **100** | **>= 75** | **93.1** | **88.4** | **+4.6** | **93.1 / 100** | **Pass** |

## Volume & Progression
| Stage | Latest | Previous | WoW Delta |
|---|---:|---:|---:|
| View Item | 30 | 30 | 0 |
| Add to Cart | 10 | 8 | +2 |
| Begin Checkout | 6 | 4 | +2 |
| Purchase | 2 | 1 | +1 |
| Quote CTA Click | 7 | 6 | +1 |
| Session Start | 30 | 30 | 0 |

## Supporting Ratios
| Ratio | Latest | Previous | WoW Delta |
|---|---:|---:|---:|
| View Item -> Add to Cart | 33.33% | 26.67% | +6.67 pp |
| Add to Cart -> Begin Checkout | 60.00% | 50.00% | +10.00 pp |
| Begin Checkout -> Purchase | 33.33% | 25.00% | +8.33 pp |
| View Item -> Purchase | 6.67% | 3.33% | +3.33 pp |
| Cart Abandonment | 40.00% | 50.00% | -10.00 pp |
| Checkout Abandonment | 66.67% | 75.00% | -8.33 pp |
| Quote CTA -> Purchase | 28.57% | 16.67% | +11.90 pp |

## Score Definitions
### Site Journey Score (0-100)
- What it is: A composite ecommerce journey score from product interest to completed order.
- How it is scored: Weighted sum of six funnel metrics (see table above), each capped at its component weight.
- Why it is valuable: Gives one operational KPI for whether UX changes improve purchase completion.

### View Item -> Add to Cart Rate
- What it is: Share of product views that turn into add-to-cart actions.
- How it is scored: add_to_cart / view_item; weighted 20 points.
- Why it is valuable: Measures PDP/category persuasion quality before checkout.

### Add to Cart -> Begin Checkout Rate
- What it is: Share of carts that move into checkout.
- How it is scored: begin_checkout / add_to_cart; weighted 20 points.
- Why it is valuable: Shows how often users commit after adding products.

### Begin Checkout -> Purchase Rate
- What it is: Share of checkout starts that become completed orders.
- How it is scored: purchase / begin_checkout; weighted 20 points.
- Why it is valuable: Core checkout UX health indicator.

### View Item -> Purchase Rate
- What it is: End-to-end conversion from product view to order.
- How it is scored: purchase / view_item; weighted 20 points.
- Why it is valuable: Best single conversion proxy for product journey quality.

### Cart Abandonment Rate
- What it is: Share of add-to-cart sessions that do not begin checkout.
- How it is scored: 1 - (begin_checkout / add_to_cart); weighted 10 points.
- Why it is valuable: Captures friction between cart and checkout.

### Checkout Abandonment Rate
- What it is: Share of checkouts that do not complete purchase.
- How it is scored: 1 - (purchase / begin_checkout); weighted 10 points.
- Why it is valuable: Highlights payment/shipping/checkout blockers.

## Data Notes
- Parsed periods: 2 (2026-02-23, 2026-03-02)
- Input detection mode: event_rows
- Event name column: `event_name`
- Event count column: `event_count`
- Period column: `week`
- Missing or zero values usually mean either true volume gaps or unconfigured tracking events.
