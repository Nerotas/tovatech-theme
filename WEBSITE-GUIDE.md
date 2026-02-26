# iUltrasonic Website Guide & Feedback

**Created:** February 2, 2026
**Last Updated:** February 20, 2026
**Source Document:** [Google Doc](https://docs.google.com/document/d/1Wz-zRnW_DN7dgSi0_ESgI89x-bB5GLuuIHk6WrsLwjo/edit?tab=t.0#heading=h.s7kng8uo742w)

> **📝 Instructions:** When adding notes to this document, always include the date and time (e.g., "02/02/26 4:30 PM").
>
> **🗂️ Scope Note (02/20/26 10:59 AM):** Industrial page work is now tracked separately in `WEBSITE-GUIDE-Industrial.md` with feedback source `ProductFeedback/Industrial.txt`. Treat Industrial as complete in this main guide unless a new task explicitly reopens it.

---

## Table of Contents

1. [Industry Pages](#industry-pages)
2. [Elma Brand Page](#elma-brand-page)
3. [Categories](#categories)
4. [Sub-Categories](#sub-categories)
5. [Learning Center](#learning-center)
6. [Landing Page](#landing-page)
7. [About Us](#about-us)
8. [Product Pages](#product-pages)
9. [Cleaning Solutions Reference](#cleaning-solutions-reference)
10. [Product Reference Quick Guide](#product-reference-quick-guide)
11. [SEO Analysis & Content Gaps](#seo-analysis--content-gaps)

---

# Industry Pages

## Overall Fixes (Apply Across All Pages)

| Issue                         | Description                                            | Action Required                                         |
| ----------------------------- | ------------------------------------------------------ | ------------------------------------------------------- |
| ✅ Manufacturing vs. Maintenance | Pages conflate manufacturing and maintenance use cases | ✅ Done where applicable; spot-check remaining mixed-use pages |
| ✅ Cleaner Suggestions          | Product recommendations need review (can prioritize what we want to sell) | ✅ DONE - Updated with specific products per industry   |
| ✅ Cleaning Solvents            | Missing ideal cleaning solvent per industry            | ✅ DONE - Added industry-specific solvent links         |
| ✅ Elma Solution Sizes          | Elma solutions are 2.5L / 10L / 25L only (no 5L)       | ✅ Done for industry pages (02/09/26 6:25 PM). Remaining checks: Learning Center + blogs if needed. |
| ✅ Solution Size Order          | Size chips were out of order after 5L ? 25L updates     | ✅ Reordered chips to 2.5L → 10L → 25L across industry pages (verified 02/11/26 10:15 AM) |
| ✅ Tiering Structure            | Tiered product suggestions are repetitive              | ✅ DONE - Remove tiers, keep suggestion tables only     |
| ✅ H1 vs H2 Titles              | BigCommerce auto-renders an H1 for pages               | ✅ Resolved H1 strategy in template/content (02/11/26 10:40 AM) |
| ✅ SEO Metas                    | Need complete meta tags                                 | ✅ Meta titles/descriptions audited in BigCommerce (02/11/26 10:40 AM) |
| ✅ JSON-LD                      | Need complete JSON-LD for all pages                     | ✅ JSON-LD QA complete; manual-review banners removed (02/11/26 10:40 AM) |
| ✅ Manual-review banners        | Warning banners still embedded in several industry pages | ✅ Removed from active industry pages                  |

**Terminology note (02/05/26):** “Perfect For” feels odd. Consider renaming to something like: Best Uses, Best Applications, Recommended Uses, Primary Uses, Typical Applications, Key Applications, Use Cases, Application Scenarios, Target Applications, Ideal For, Where It Excels, Designed For, Perfect For, Optimized For, Best Suited For, Optimal Applications, Preferred Applications, Recommended Application Areas, Application Fit.
Current usage varies by page (e.g., "Perfect For", "Best Fit Settings"). Pick one label and apply consistently. Status: ✅ Complete - standardized to "Perfect For" (02/06/26 3:20 PM).

> **📋 Resource Available:** A complete cleaning solution reference table exists in
> `tovatech-theme/templates/components/category/cleaner-solutions.html`
> This table maps products → parts → contaminants → dilution ratios.

- ✅ Move Suggested Ultrasonic Systems section under hero (02/13/26 11:40 AM) (Applied 02/13/26 12:35 PM)
- ✅ Increase hero/top image size (Applied 02/13/26 12:35 PM)
- ✅ Evaluate moving "Perfect For" directly below key H2 (Applied 02/13/26 12:35 PM)

---

## Industry Pages Updates Log

### 02/20/26 10:59 AM - Industrial Tracking Split Out
Industrial feedback and implementation tracking were moved to a dedicated guide/file pair.

- **Guide file:** `WEBSITE-GUIDE-Industrial.md`
- **Feedback source:** `ProductFeedback/Industrial.txt`
- **Status in main guide:** Industrial is considered complete; future Industrial changes should be logged in the dedicated Industrial guide.

### 02/20/26 10:55 AM - Voice + Pricing Positioning Sync (Elma-Forward, Brand-Balanced)
Captured approved positioning for premium-vs-value merchandising and copy tone so the storefront can lead with Elma without suppressing other brands.

- **Strategic direction:** Elma should be prominently featured because it is the highest-revenue and highest-quality partner.
- **Commercial guardrail:** Do not dismiss price-first buyers; keep credible value alternatives visible when they can meet requirements.
- **Pricing guardrail:** Reduce sticker shock by pairing premium pricing with outcome/value framing (durability, repeatability, support, warranty, and lower rework/downtime).
- **Merchandising pattern:** Use Good / Better / Best where useful, with Elma as quality-first default for mission-critical workflows.
- **Copy tone rule:** No "cheap/knock-off" phrasing in public copy; steer with professional language and application-fit guidance.
- **Reference update:** `OurVoice.md` now includes a dedicated `Pricing and Recommendation Strategy` section and approved steering language.

### 02/20/26 9:40 AM - About Us "Our Story" Expanded From Feedback Copy
Expanded the About Us page `Our Story` section using the latest approved long-form company background text.

- **Source file updated:** `sandbox-for-page-builder/AboutUs/our-story.html`
- **Scope of copy update:** Replaced short two-paragraph story block with expanded content covering founding background, technical expertise, premium product positioning, and industry expansion.
- **Founders retained in copy:** Dr. Rachel Kohn and Dr. Robert Sandor (founded July 2005).
- **Guide sync:** Logged to keep About Us history/biography direction aligned with the current approved narrative.

### 02/19/26 3:40 PM - Accessories Feedback Sync + Brochure Gap Report
Synced the latest accessory-specific notes from `ProductFeedback/Feedback_CopyPaste.txt` and completed a brochure-vs-export SKU gap audit.

- **Feedback captured:**
  - Need accessories videos from: https://tovatech.com/ultrasonic-cleaners/accessories
  - Add missing accessories by comparing current catalog vs brochure.
- **Comparison sources:**
  - Brochure: `gitignorethis/productData/Accessories/Elmasonic_Accessories_2026.pdf` (pricing tables on pages 54-57)
  - Product export: `tovatech-theme/exports/products-2026-02-19.csv`
- **Generated outputs:**
  - `tovatech-theme/exports/accessories-brochure-2026.rows.csv` (79 brochure rows parsed)
  - `tovatech-theme/exports/accessories-brochure-2026.missing-from-products-export.csv` (42 items missing from product export)
- **Action state:** Gap list generated and ready for accessory upsert/import planning.

### 02/19/26 2:34 PM - Ultrasonic Cleaning Solutions Hero Switched to CDN Image Banner
Updated the Ultrasonic Cleaning Solutions category hero header to use the provided chemistry image instead of a flat gradient so it aligns visually with other category headers.

- **Updated source file:** `sandbox-for-page-builder/category-hero-headers/ultrasonic-cleaning-solutions.html`
- **File alignment:** Renamed from `chemicals.html` to match the updated category naming/slug.
- **Change:** Replaced gradient-only hero background with image banner:
  - `https://cdn11.bigcommerce.com/s-ladgb845w3/images/stencil/original/image-manager/chemistry-elc-n10-s10-s20-a10-a20sf-a25.jpg?t=1771533127`
  - Kept a dark overlay gradient for text legibility.
- **Copy alignment:** Updated hero H1 to `Ultrasonic Cleaning Solutions` (from `Ultrasonic Cleaner Solutions`) to match the category rename.
- **Live publish:** Pushed to widget `7dbeaa8f-29b7-481e-8fbb-5f0db505bb02` via `sync-category-header-widgets.js` (`--push --apply`).

### 02/19/26 2:30 PM - E Plus Full Metafield Rollout + Legacy Field Cleanup
Completed full rollout of single-field Tovatech product descriptions for the entire E Plus line.

- **Scope:** All 12 E Plus SKUs in category `Elmasonic E Plus` (channel `1785306`).
- **Metafield upsert:** Populated `tovatech.description_html` (`permission_set=read_and_sf_access`) for all 12 E Plus products.
- **Legacy field removal:** Deleted all `tovatech_description` + `tovatech_description_*` custom fields from those products.
- **Delete totals:** 216 custom fields removed (18 per product x 12 products).
- **Verification:** All 12 SKUs now return:
  - `metafield=yes` for `tovatech.description_html`
  - `legacy_fields=0` for `tovatech_description*`
- **Scripts used/added:**
  - `scripts/updates/upsert-metafields-by-sku.js`
  - `scripts/updates/delete-custom-fields-by-sku-prefix.js`
  - Payload file generated and applied: `exports/products-2026-02-19-eplus-descriptions.metafields.upsert.json`

### 02/19/26 2:31 PM - E Plus Template Simplified (Metafield-Only Description Path)
Removed legacy E Plus custom-field branching from PDP description rendering after the E Plus line migration.

- **Updated file:** `templates/pages/products/product-e-plus.html`
- **Removed:** `tovatech_description`, `tovatech_description_01...20`, and `ep_product_description` conditional rendering logic.
- **Current behavior:** Single description container (`#ep-tovatech-description`) is populated from metafield `tovatech.description_html` via storefront GraphQL; generic static fallback text remains in markup if metafield is unavailable.
- **Result:** E Plus PDP description path is now metafield-first and no longer coupled to legacy custom fields.

### 02/19/26 2:16 PM - E Plus EP10 Description Pilot (Single-Field via Metafield)
Completed a pilot for EP10 to support rich Tovatech-only PDP description content in a single editable field without splitting into many custom fields.

- **Theme update:** `templates/pages/product.html` now injects `graphQLToken` for product pages.
- **E Plus rendering update:** `templates/pages/products/product-e-plus.html` now prioritizes a single source (`tovatech` metafield `description_html`) and keeps legacy split custom fields only as fallback.
- **API script added:** `scripts/updates/upsert-metafields-by-sku.js` (channel guard enforced for Tovatech channel `1785306`).
- **Pilot payload:** `exports/products-2026-02-19-ep10-tovatech-description.metafields.upsert.json`.
- **EP10 result:** Created metafield `tovatech.description_html` on SKU `111 8880-101` (EP10) with full rich HTML description.
- **Constraint confirmed:** BigCommerce product custom field values are limited to 250 characters, so a full single-field rich description is not viable as a custom field; metafields are the correct path.

### 02/19/26 - Contact Form Prefill Simplified (Removed Internal Tracking Lines)
Refined quote-prefill content so internal metadata is no longer written into the customer-facing message body.

- **Updated file:** `assets/js/theme/contact-us.js`
- **Removed from textarea prefill:** Product ID, product path, source, and tracking reference lines.
- **Kept in textarea prefill:** Friendly quote request text + optional SKU line.
- **Note:** Attribution still exists via URL params and quote CTA tracking; it is just no longer shown to customers in the form text.

### 02/19/26 - Contact Form Quote Prefill Copy Made Human-Friendly
Updated quote-prefill messaging on Contact Us to be customer-friendly while preserving attribution metadata.

- **Updated file:** `assets/js/theme/contact-us.js`
- **Before:** Robotic "Quote request details" block with raw field labels.
- **After:** Friendly opening request ("Hi Tovatech team...") plus a concise "Reference details for your team" bullet list.
- **Attribution retained:** Product name/SKU/ID/page + source/tracking reference are still captured in the prefilled message.

### 02/19/26 - Hidden-Price Label Removed From Product Tiles
Removed the visible `Price available by quote`/hidden-price text from product card and list tile layouts so quote-only products show no price text placeholder.

- **Card tiles:** `components/products/card.html` no longer renders hidden-price label text in quote-only state.
- **List tiles:** `components/products/list-item.html` no longer renders hidden-price label text in quote-only state.
- **Result:** Price area remains blank for quote-only products (while quote CTA behavior remains where enabled).

### 02/19/26 - Related/Similar Carousel Cleanup (No Body Quote Button)
Removed the extra card-body quote CTA from product carousels used on PDP tabs so no stray button appears under Related/Similar items.

- **Card behavior update:** `components/products/card.html` now supports `hide_body_quote_cta=true` to suppress the card-body quote button while keeping quote price text.
- **Carousel passthrough:** `components/products/carousel.html` passes `hide_body_quote_cta` through to card partials.
- **Applied to PDP tabs:** `components/products/tabs.html` now sets `hide_body_quote_cta=true` for both **Related Products** and **Customers Also Viewed** carousels.
- **Applied to legacy related list partial:** `components/products/related.html` also sets `hide_body_quote_cta=true`.

### 02/19/26 - Quote CTA Placement Update (PDP)
Adjusted quote CTA placement for quote-only/non-purchasable products so the button appears directly under SKU on PDPs.

- **Placement:** Added inline `Get a Quote` CTA right below SKU in:
  - `components/products/product-view.html`
  - `components/products/product-views/shira-clean-product-view.html`
- **Button styling:** Uses `button button--primary` so it inherits store theme colors.
- **Duplicate prevention:** `components/products/add-to-cart.html` now supports `quote_cta_inline=true` to suppress the duplicate quote button in the add-to-cart block when inline CTA is rendered.

### 02/19/26 - Quote CTA Fallback Added for Non-Purchasable Products
Fixed a gap where products set to native BC non-purchasable (`can_purchase=false`) did not always show a quote CTA.

- **PDP CTA behavior:** `components/products/add-to-cart.html` now shows **Get a Quote** when either `product.is_price_hidden=true` **or** `product.can_purchase=false`.
- **Category/Search/List behavior:** Later updated on **02/19/26 2:42 PM** to remove quote CTAs from listing tiles entirely (PDP quote CTA retained).
- **Cart protection:** Non-purchasable/no-price products do not expose purchase actions.

### 02/19/26 1:20 PM - Hidden-Price Quote CTA + Attribution Added (Theme)
Implemented theme-level default quote behavior for products with hidden prices:

- **PDP:** `components/products/add-to-cart.html` now shows **Get a Quote** when `product.is_price_hidden=true` (instead of purchase CTA).
- **Category/Search cards:** Initial quote CTA behavior was later revised on **02/19/26 2:42 PM** to show no tile-level quote button.
- **List view:** Initial quote CTA behavior was later revised on **02/19/26 2:42 PM** to show no tile-level quote button.
- **Tracking on click:** Added `assets/js/theme/global/quote-click-tracking.js` and wired in `assets/js/theme/global.js` (fires `gtag` event `quote_cta_click`, or `dataLayer` fallback).
- **Lead attribution on Contact Us:** Updated `assets/js/theme/contact-us.js` to prefill the message from query params (`quote_source`, `quote_product_id`, `quote_product_sku`, `quote_product_path`, `utm_content`).
- **Link tagging:** Quote links include UTM + quote context params so source/product attribution persists to form submission.

### 02/19/26 2:42 PM - Quote CTA Scope Tightened (PDP Only)
Removed quote CTA rendering from product listing tiles to prevent hidden/incorrect card-level quote buttons on normal priced products.

- **Updated files:** `components/products/card.html`, `components/products/list-item.html`
- **Tile behavior now:** If `is_price_hidden=true`, tile price area stays blank and no quote button renders.
- **PDP behavior unchanged:** Quote CTA remains directly under SKU, with add-to-cart fallback logic for hidden-price/non-purchasable products.

### 02/19/26 1:12 PM - Shiraclean Native No-Purchase + Hidden Price Applied
Applied native BigCommerce purchasability and price-hiding settings to all Shiraclean SKUs by matching the manually configured `TVT-110G` settings:

- **Applied settings:** `availability=disabled`, `is_price_hidden=true`, `price_hidden_label="Contact us at (908) 965-8677"`
- **SKUs updated:** `TVT-025G`, `TVT-033G`, `TVT-045G`, `TVT-086G`, `TVU-135`, `TVU-204`
- **Reference baseline:** `TVT-110G` (already set manually before batch apply)
- **Note:** Native BC setting is now in place; theme-level "Get a Quote" CTA + source attribution was completed at 02/19/26 1:20 PM.

### 02/19/26 1:00 PM - Founders Patents/Publications Added
Added the original linked patents/publications lists from legacy founder bio pages to the new combined founders page:

- **Page:** `/about-us/founders/` (page ID `66`, channel `1785306`)
- **Change:** Added both "Some Of My Patents and Publications" sections (Dr. Rachel Kohn and Dr. Robert Sandor), preserving legacy link text and URLs.
- **Source updated:** `sandbox-for-page-builder/AboutUs/founders.html`
- **Republish payload:** `tovatech-theme/exports/content-pages/2026-02-19-founders.update.json`

### 02/19/26 12:57 PM - Founders Photo Size Adjustment
Adjusted founder image presentation on the Founders page to reduce visual size for lower-resolution source photos:

- **Page:** `/about-us/founders/` (page ID `66`, channel `1785306`)
- **Change:** Constrained founder photo display to max width with no forced crop/upscale.
- **Source updated:** `sandbox-for-page-builder/AboutUs/founders.html`

### 02/19/26 12:51 PM - About Us Founder Card Links Added
Added navigation links from the two founder cards on About Us to the combined founders page:

- **Target URL:** `/about-us/founders/`
- **Updated source:** `sandbox-for-page-builder/AboutUs/our-story.html`
- **Implementation:** Converted both founder cards to anchor cards with hover/focus states.
- **Live publish:** Pushed to Tovatech Page Builder widget `8e2cfff0-ef33-4743-9b05-741fe40ccb88` on page entity `19` (About Tovatech).

### 02/19/26 12:53 PM - Founders Page Created
Created a single combined Founders page in BigCommerce using existing About-page styling and founder bio text sources:

- **Page:** `Founders` (`/about-us/founders/`, page ID `66`)
- **Local source HTML:** `sandbox-for-page-builder/AboutUs/founders.html`
- **Create payload:** `tovatech-theme/exports/content-pages/2026-02-19-founders.create.json`
- **Bio text sources:** `https://tovatech.com/about/dr-rachel-kohn` and `https://tovatech.com/about/dr-robert-sandor`
- **Copy correction (02/19/26 1:00 PM):** Replaced founder bios with exact legacy-site text from both source pages and republished page `66` in channel `1785306`.

### 02/19/26 12:43 PM - Feedback + P Line Sync (Guide)
Synced additional open items from `ProductFeedback/Feedback_CopyPaste.txt` and `ProductFeedback/Pline.txt`:

- **P Line:** Added pending copy/tasks for digital display clarity, variable power increments visibility, and separating safety shutoff copy from timer copy.
- **Sieve Cleaners:** Added pending note to include/verify sieve rotation holders in line content.
- **Shiraclean:** Added pending note to hide prices and use ask-for-quote behavior on line page/listing where applicable.
- **About Us:** Added missing biographies task with source links for Dr. Rachel Kohn and Dr. Robert Sandor.

### 02/18/26 2:16 PM - ProductFeedback Folder Sync (Guide)
Synced notes from `ProductFeedback/` into this guide:

- **E Plus (line + product detail):** Added approved messaging requirements (Easy/Economical/Effective framing, Dynamic + Eco, 37 kHz sweep, 30-80C heating, timer behavior, and "lid included / basket sold separately" positioning).
- **P Line:** Added ordering/content guidance to present 80 kHz before 37 kHz where both frequencies are shown and reinforce power-over-volume positioning.
- **Benchtop category:** Added line-by-line copy tasks for E Plus, P, Select, and Sieve Cleaners.
- **Shiraclean:** Updated missing-model note from "200" to "135 and 204."
- **SOL XP:** Added pending tasks to validate brochure/spec accuracy and include remote-generator details.

### 02/17/26 9:40 AM - Learning Center Glossary Anchors Applied
Applied term-level anchor IDs in:

- `sandbox-for-page-builder/LearningCenter/glossary.html`

Completed:
- Added direct-link IDs on glossary terms (for deep links from other pages).
- Added compatibility anchor for existing legacy link `#normal-mix`.

Blocked:
- Bob video replacements are still pending because replacement videos do not exist yet.

### 02/17/26 9:37 AM - Feedback_CopyPaste Delta (Learning Center)
Started the next update cycle based on the latest `Feedback_CopyPaste.txt` changes:

- **Glossary:** No major issues flagged in feedback.
- **Glossary follow-up:** Add term-level IDs so glossary terms can be linked directly where possible.
- **Video Tutorials:** Reconfirmed title-to-description matching as the source of truth.
- **Video Tutorials follow-up:** Replace outdated videos featuring Bob.

### 02/13/26 12:35 PM - Industry Hero/Layout Pass Applied
Applied layout refinements across active industry pages:

- Moved the **Suggested Ultrasonic Systems** section directly below each hero block.
- Moved **Perfect For** into the hero-copy column directly below the key hero heading.
- Increased top hero media emphasis via larger hero image sizing in shared industry styling.
- Confirmed structure updates in 12 active industry pages plus firearms page-specific styling parity.

### 02/13/26 11:47 AM - FAQ gTag Tracking Started
Implemented baseline FAQ click tracking in theme JS:

- Added `tovatech-theme/assets/js/theme/global/faq-click-tracking.js`
- Wired into global init via `tovatech-theme/assets/js/theme/global.js`
- Tracks clicks on FAQ `<summary>` items when inside FAQ-marked sections/classes.
- Sends `faq_click` event to `gtag` when available; falls back to `dataLayer.push`.
- Captured payload fields: `faq_question`, `faq_section`, `faq_action` (open/close), `page_path`.

Validation:
- Local bundle build passed: `npm run buildDev` (02/13/26 11:47 AM).

### 02/13/26 11:40 AM - Feedback_CopyPaste Delta (Categories + Sub-Categories + Landing)
Captured new/updated feedback items from `Feedback_CopyPaste.txt` and started the next update cycle:

- **Global UX/layout:** Move Suggested Ultrasonic Systems under hero where applicable; increase image size; evaluate moving "Perfect For" below H2 sections.
- **Category UX:** Benefits sections need redesign (current centered layout feels weak), improve text presentation, and address sitewide image gaps.
- **Popups:** Remove storefront "Compare" popup and "Add To Cart" popup behavior.
- **Categories updates queued:** Chemicals positioning/rename, Digital Scales products, HPLC as service note, Optical as low-priority maintenance page.
- **Sub-categories updates queued:** image fixes + SKU/spec/name cleanup across E Plus, P, Select, Sieve Cleaners, Xtra/xtra ST/xtra TT, Shiraclean, L&R, Crest, and Accessories cluster.
- **Landing page tracking:** Add gTag event tracking for FAQ click interactions.

### 02/13/26 9:33 AM - Learning Center Video Re-Mapping Applied
Applied simple video tutorial fixes in:

- `sandbox-for-page-builder/LearningCenter/video-tutorials.html`

Completed:
- Audited all embedded Learning Center videos against actual YouTube titles.
- Reattached videos to the correct descriptive paragraph cards using video title as source of truth.
- Kept descriptive paragraph text unchanged.

Notes:
- This pass intentionally did **not** replace/remove outdated videos (manual decision step still pending).
- Outdated/replacement candidates remain tracked below (Benchtop + Accessories).

### 02/13/26 9:27 AM - Learning Center Video Review Delta (Feedback)
Started the next update cycle based on latest feedback review notes:

- **Learning Center review status:** Complete except **Video Tutorials** section.
- **Video QA issue:** Many videos are attached to the wrong descriptive paragraph.
- **Required fix:** Match each embedded video to the paragraph/title that describes that video (use video title as source of truth).
- **Potential removals/replacements:**
  - Review whether to keep **"Commercial Benchtop Ultrasonic Cleaners"** video (models covered are largely discontinued).
  - Replace or retire the **accessories** video (outdated; missing newer accessories).
- **Outdated content signal:** Videos featuring Bob are most likely outdated; videos featuring Raffi are still valid.
- **Constraint:** Do **not** edit descriptive paragraph copy; only correct video mapping and outdated video selections.

### 02/12/26 3:14 PM - Learning Center Basket Section Applied
Applied the new basket-guidance copy in:

- `sandbox-for-page-builder/LearningCenter/how-do-ultrasonic-cleaners-work.html`

Completed updates:
- Added/refined the **Why You Need an Ultrasonic Cleaner Basket** section.
- Clarified that parts should be suspended (not resting on tank floor) for full cavitation access.
- Updated basket guidance to include perforated stainless and mesh options.
- Added note for large-capacity industrial units that use bottom racks.
- Clarified wear risk from part contact with vibrating tank bottom.
- Updated working-depth guidance to emphasize full submersion when sizing a unit.

### 02/12/26 3:08 PM - Feedback_CopyPaste Git Delta
Captured new/updated feedback by diffing `Feedback_CopyPaste.txt`:

- **Learning Center (How do Ultrasonic Cleaners Work?):** New copy block added: **"Why You Need an Ultrasonic Cleaner Basket"** (suspension for cavitation access, basket protection against tank-bottom contact, and working-depth sizing guidance).
- **Completion note:** Reviewer added **"ALL OF THEM!!!!"** under Finished notes (after "Automotive is ready to be completed"), indicating completion confirmation for that review pass.
- **Guide action:** Added pending Learning Center tasks for the new basket section in this guide.

### 02/11/26 10:15 AM - Feedback_CopyPaste Sync (Sandbox + Guide)
Applied the latest feedback updates:

- **Firearms:** Moved Gun Cleaning Kits directly below the Suggested Ultrasonic Systems table.
- **Precision Machining:** Removed the manual-review warning banner.
- **Learning Center FAQ:** Updated the “Need help choosing a system?” CTA; updated Dynamic Mode description + supported lines (E Plus, Select, Xtra, xtra TT, xtra ST); removed the oscillation section (not offered in the USA); updated cleaning effectiveness factors + solution-change guidance (including daily changes for used medical instruments).
- **Global:** Verified solution size chips ordered 2.5L → 10L → 25L on active industry pages.

### 02/11/26 10:40 AM - Status Closeout
- **Overall Fixes:** H1 strategy, SEO metas, and JSON-LD QA marked complete.
- **Semiconductor & Cleanroom:** Production page removal confirmed.

### 02/11/26 10:25 AM - Naming Decision
- **Medical & Dental Instrument Cleaning:** Confirmed solution naming remains **MedClean C7** across sites.

### 02/09/26 4:55 PM - Feedback_CopyPaste Updates
Added new pending fixes from the latest feedback:

- **Global:** Remove any 5L references for Elma solutions (sizes are 2.5L / 10L / 25L).
- **Medical Device Manufacturing:** Add new intro + Perfect For list + Why section + Suggested Systems; fix Lab Clean N10 size references (no 5L).
- **Medical & Dental Instrument Cleaning:** Add benefits list + FAQ solution guidance; decide MedClean C7 vs Chem-Crest 14EZ naming. ✅ Decision: keep MedClean C7 (02/11/26 10:25 AM).
- **Precision Machining:** Replace 5L A4 references with 25L; add rust inhibitor note in rinse guidance if needed.
- **Optics:** Add Common Parts + Process Priorities lists (confirm wording aligns with new guidance).
- **Semiconductor & Cleanroom:** Leave out/remove section (needs confirmation on what to omit). ✅ Removed (02/11/26 10:40 AM).

### 02/09/26 6:25 PM - Applied Sandbox Updates
Applied the latest Feedback_CopyPaste changes to sandbox industry pages:

- ✅ Removed 5L Elma solution references from active industry pages (Aerospace, Electronics, Industrial MRO, Lab, Pharma, Medical Device, Optics, Precision Machining, Semiconductor).
- ✅ Medical Device Manufacturing: updated hero copy, expanded Perfect For, updated Why bullets, Elmasonic P row, and Lab Clean N10 sizes.
- ✅ Medical & Dental Instrument Cleaning: added “Safe handling of sharps” benefit; updated FAQ + JSON-LD solution guidance (enzymatic vs non-enzymatic for ophthalmic).
- ✅ Precision Machining: updated A4 size to 25L; updated FAQ + JSON-LD rinse guidance (add rust inhibitor if needed).
- ✅ Optics: updated Perfect For list, Common Parts, and Process Priorities; replaced A1 5L with 25L.
- ✅ Semiconductor & Cleanroom: Removed (production confirmed 02/11/26 10:40 AM).

### 02/10/26 10:15 AM - Feedback_CopyPaste Delta
Captured additional feedback additions from the latest diff:

- **Aerospace:** Move last "Perfect For" bullet to "Ultrasonic Cleaning Benefits" and shorten to "Reduces manual labor; saves cost."
- **Automotive:** Add new opening sentence + add "Ultrasonic Cleaning Benefits" list; update Elmasonic Xtra row copy.
- **Electronics:** Remove "repeatable rinse and dry" language (line-based cleaning concept); consider adding Elmasolvex VA for micro-mechanical parts; add board-repair context; confirm with Justin/Jay.
- **Firearms:** Add new hero line + benefits list; place gun kits right below suggested systems; add FAQ for firearm types.
- **Laboratory:** Fix layout issue where degassing lines fall outside the text box.
- **Blog:** Marked visual improvements + CTA + broken image fixes as completed; product links still pending.

### 02/10/26 11:25 AM - Electronics Applied
Applied Electronics & PCB updates in sandbox:

- ✅ Removed "repeatable rinse and dry" language.
- ✅ Added Elmasolvex VA for micro‑mechanical parts.
- ✅ Added board repair workflow context.

### 02/10/26 11:40 AM - Firearms Applied
Applied Firearms updates in sandbox:

- ✅ Hero line updated to include tank + basket + chemistry.
- ✅ Added "Reduced manual labor" to benefits list.
- ✅ Gun kits confirmed directly below Suggested Ultrasonic Systems.
- ✅ Added firearm types FAQ (handguns, rifles, shotguns, suppressors + measure longest part).

### 02/10/26 11:55 AM - Laboratory Applied
Applied Laboratory layout fix in sandbox:

- ✅ Moved degassing lines into the Application 3 card so the text stays inside the box.

### 02/10/26 12:20 PM - Feedback_CopyPaste Delta
New delta notes captured:

- **Global:** Reorder solution size chips to 2.5L → 10L → 25L (currently out of order after 5L swaps).
- **Electronics:** New preferred copy block (hero, lead, benefits, why, bullets, suggested systems) supersedes prior edits.
- **Laboratory:** Remove redundant degassing lines (standalone lines after Application 3).
- **Semiconductor & Cleanroom:** Remove the page (per feedback). ✅ Removed (02/11/26 10:40 AM).

### 02/10/26 2:30 PM - Applied 12:20 PM Delta
Applied remaining pending updates:

- ? **Global:** Reordered solution size chips to 2.5L ? 10L ? 25L across industry pages.
- ? **Electronics:** Applied new preferred copy block (hero, lead, benefits, why, bullets, suggested systems).
- ? **Laboratory:** Removed redundant degassing lines after Application 3.
- ✅ **Semiconductor & Cleanroom:** Removed sandbox page file; production removal completed (02/11/26 10:40 AM).

### 02/06/26 2:20 PM - Feedback_CopyPaste Additions
Added new pending copy blocks and terminology standardization tasks:

- **Automotive:** Add "Perfect For" list, "Why Ultrasonic Cleaning" copy, and a "Suggested Ultrasonic Systems" table
- **Optics:** Rename "Best Fit Programs" to the standard label (currently "Perfect For")

### 02/05/26 2:45 PM - Industry Feedback Sync (Aerospace → Optics)
Integrated latest reviewer notes into the industry guidance:

**Key Updates:**
- **Aerospace:** Add clearer “why ultrasonics” rationale and parts examples; emphasize controllable, repeatable cleaning and labor savings
- **Automotive:** Add maintenance/restoration sentence + parts list; reference maintenance ops example (Omega Sonics)
- **Electronics:** Confirm Shiraclean for throughput; remove ESD + segregated chemistry mentions
- **Firearms:** Clarify accessories (only Crest pans for lubrication); confirm kit focus + naming consistency
- **Industrial & MRO:** Add recommended solution guidance to FAQs (A4 / clean 260 / S1)
- **Laboratory:** Remove “NOT cleaning” phrasing; tighten sample prep + degassing copy
- **Pharma & Biotech:** Replace intro + section copy; add systems + FAQs
- **Optics:** Add Elmasolvex VA + change “low-damage” wording to “gentle/damage-free”

### 02/05/26 11:30 AM - Industry Status Audit (Guide Only)
Verified sandbox industry files against the latest notes (no page edits made).

**Key Findings:**
- **Aerospace:** "Why aviation depends on ultrasonics" block + labor savings verified in file
- **Industrial & MRO:** Shiraclean + A4/260/S1 solutions confirmed in file
- **Laboratory:** Applications section exists; degassing note present
- **Plastics:** Accessories cleanup still pending (beakers/solid pans/drying/mats still listed)
- **Firearms:** Naming inconsistency remains (GunClean L6 vs L&R Gun Cleaning Solution)
- **Pharma:** New copy not yet applied
- **FAQ/JSON-LD warnings:** Manual-review banners still present on multiple pages
- **Medical Device:** Manufacturing file is `medical-device-manufacturing.html` (not `-new`)

### 02/05/26 12:00 PM - Next Steps Decisions
Captured go-forward decisions for pending industry updates:

- **Firearms:** Use GunClean L6 / GunLube L5 naming consistently
- **Plastics:** Proceed with accessories cleanup
- **Pharma & Biotech:** Proceed with new copy block + FAQ updates
- **FAQ/JSON-LD banners:** Remove once updated
- **Images:** Optics + Semiconductor images marked as done (verify)
- **Terminology:** "Perfect For" label should be standardized; verify across pages
- **H1/SEO/JSON-LD:** Defer to next session (✅ completed 02/11/26 10:40 AM)

### 02/05/26 12:10 PM - Industry Updates Applied (Sandbox)
Updates completed in sandbox (no API pushes):

- **Firearms:** FAQ + JSON-LD now reference GunClean L6 (no L&R naming)
- **Plastics:** Removed beakers/solid pans/tubs/drying units/mats from accessories
- **Pharma & Biotech:** New intro, Where to Use list, Common Parts, Process Priorities, Why section, and FAQ updates applied
- **FAQ/JSON-LD banners:** Removed from all active industry pages
- **Terminology:** Medical Instrument page hero label aligned to "Perfect For"
- **Industries landing:** Medical Instrument link updated to `/medical-instrument-cleaning/`

### 02/05/26 12:20 PM - JSON-LD Audit (Industry Pages)
Audit results for sandbox industry pages:

- ✅ JSON-LD blocks parse cleanly (no syntax errors)
- ✅ FAQ questions and answers match visible FAQ content across all industry pages
- ✅ No missing FAQ items detected
Next: expand JSON-LD audit to categories/other templates when requested

### 02/05/26 12:35 PM - JSON-LD Audit (Learning Center + Categories + Products + Blogs)
Audit results:

- ✅ Learning Center FAQ JSON-LD matches visible content (ultrasonic-cleaners-faq.html)
- ✅ Category template FAQs now align with JSON-LD (accessories + subpages, ultrasonic-cleaners custom page, flammable solvents pages)
- ✅ No JSON-LD found in blog templates or sandbox blog HTML
- ✅ Product JSON-LD and global schema verified via rendered storefront/API output (02/06/26 3:20 PM)
✅ Completed 02/06/26 3:20 PM: audited rendered product schema output + sitewide schema in production
### 02/04/26 - Industry Pages Clarifications & New Details
Received additional clarifications on naming, process priorities, and product positioning:

**Key Updates:**
- **Aerospace:** Simplify spec-driven language; emphasize labor savings and repeatability
- **Firearms:** Resolve naming inconsistency between iUltrasonic (GunClean L6/GunLube L5) vs L&R branding
- **Industrial MRO:** Updated soils list and process priorities; emphasize Shiraclean for oil/grease
- **Laboratory:** Refined three-application model wording (remove "NOT cleaning" phrasing)
- **Pharmaceutical:** Confirmed removal of CIP references; recommend xtra ST for production

### 02/03/26 1:15 PM - Comprehensive Industry Pages Review V2
Received detailed feedback on all industry pages with specific product, accessibility, and content corrections:

**Updates Required (Priority Order):**

1. **Additive Manufacturing** (Low Priority - Jay says no calls)
   - ✅ Decide: Include or remove this page?
   - Page removed. Keeping notes in case we change our mind.
  - Note: Most resin parts require flammable solvents (IPA/ethanol). You can’t put IPA directly in the ultrasonic tank—use a secondary container (plastic bag or beaker kit) for very small parts: https://siraya.tech/blogs/news/how-to-safely-use-solvent-ipa-ethanol-with-ultrasonic-cleaner
  - Note: Larger parts: TPM (high flash point solvent) in an acid-resistant tub inside a P300H (legacy kit discontinued due to lack of sales)
  - Current "Tec Clean A4" would only remove loose powder, not dissolve most support materials
  - xtra ST not applicable unless customer has a special non-flammable cleaning solution we don’t offer

2. **Aerospace** (Content Enhancement)
   - ✅ Add labor cost savings angle: "Using an ultrasonic cleaner substantially reduces manual labor, which saves cost."
   - ✅ Simplify spec-driven language to: "Because aerospace processes are spec-driven, ultrasonic cleaning helps lock in cycle time, temperature, and chemistry for repeatable, inspection-ready results."
   - ✅ Alternative wording: "Ultrasonic cleaning is aerospace compliant because it produces validated, repeatable, auditable cleaning results"
   - ✅ Update Process Priorities:
     - Repeatable controllable cleaning (was: Repeatable cavitation and heat control)
     - Safe cleaning for alloys and coatings
     - Spec-driven, documented results
     - Fast turnaround for AOG needs
   - ✅ NASA PRC-5001 reference is linked on the page (standards.nasa.gov). Keep PDF link for blog/resource: https://www.nasa.gov/wp-content/uploads/2023/03/prc-5001-current.pdf
   - ✅ Current page content is good; clarity suggestions above are optional

3. **Automotive** (Critical Updates)
   - ✅ Separate or clearly label Manufacturing vs Maintenance contexts
   - ✅ Add intro sentence for maintenance: "Restore used engine components to like-new condition for OEM and aftermarket service"
   - ✅ Common parts to clean (Maintenance): Carburetors, Fuel Injectors, Cylinder Heads
   - ✅ Recommended Products (Maintenance): E Plus (small parts/small shops) + Shiraclean (oil removal, large parts)
   - ✅ Remove solid pans and mats from accessories; ADD drying units
   - ✅ All Elma lines have heat—remove "heat" as differentiator

4. **Electronics** (Content Refinement)
   - ✅ DONE: Replaced xtra with Shiraclean for throughput
   - ✅ DONE: Removed ESD-sensitive workflow mentions (we don't support this)
   - ✅ DONE: Removed segregated chemistry options (multi-tank systems we don't offer)
   - ✅ DONE: Removed solid pans and tubs from accessories
   - PCB FAQ wording is improved; keep current version

5. **Firearms** (Critical Updates)
   - ✅ Suggest kits using iUltrasonic gun kits (no Elma kits exist)
   - ✅ Add target audience: Gun clubs, individual gun owners (not just manufacturers)
   - ✅ Clarify "Noise and Splash Control" section → Now says "Post-Cleaning Lubrication"
   - ✅ Remove "Generated Content" sections that don't make sense
   - ✅ **NAMING DECISION REQUIRED:** GunClean L6 vs L&R Weapons Cleaning Solution
     - Currently using two different names on iUltrasonic vs new page
     - Need to pick ONE name and use consistently across both sites
     - Same applies to lubricating solution (GunLube L5 vs L&R name)
   - ✅ Offer E Plus + non-Elma units/kits designed for guns
   - ✅ Solid pans OK for lubrication, but NOT Elma tubs (updated accessories section)
   - ✅ Factory bluing OK to clean, but NOT DIY bluing (added to FAQ + JSON-LD)
   - ✅ Best seller: L&R HCS 200 kit listed first
   - ✅ Recommended Accessories: Cleaned up to only show solid pans (for lubrication)
   - ✅ Update Post-Cleaning Lubrication section: "Use GunLube L5 full strength in either a solid pan or a separate tank for lubricating firearms after cleaning"
   - ✅ Gun Cleaning Kits description: "Complete ultrasonic gun cleaning systems with tank, basket, lubricating pan, cleaning solution, and lubricating solution—ready to use out of the box."

6. **Industrial & MRO** (Content Update)
   - ✅ DONE: Updated Shiraclean description: "Spray bar and weir remove oil"
   - ✅ DONE: No P line on page (already uses E Plus)
   - ✅ DONE: Updated Soils Removed:
     - Grease, oil, and varnish
     - Carbon and soot
     - Process residue and debris
     - Rust and mineral deposits
   - ✅ DONE: Updated Process Priorities:
     - Rapid, thorough cleaning
     - Easy to use equipment
     - Non-toxic cleaning solutions
     - Rugged tanks for heavy parts
   - ✅ DONE: Updated all 3 FAQs with new wording and matching JSON-LD schema

7. **Laboratory** (Complete Rewrite - 3 Applications)
   - ✅ Rewrite intro to: "Laboratory ultrasonic systems serve three distinct purposes:"
     1. **Cleaning** — "Cleaning with ultrasonic cavitation uses cleaning solution to remove residues, films, and particulates from glassware, holders, and tools."
     2. **Sample Preparation** — "Sample Preparation uses ultrasonic energy for mixing, dispersing, dissolving, deagglomerating, emulsifying, or homogenizing samples before analysis." (Remove "NOT cleaning" statement; start directly with uses)
     3. **Degassing** — "Degassing removes dissolved or entrained gas from samples, solvents, or cleaning solutions. Note: Gas inhibits cavitation, therefore, before the unit can begin to clean or mix, the liquid must first be degassed."
   - ✅ Application 3 details:
     - Samples may require degassing before analysis, e.g. carbonated liquids
     - HPLC solvents must be degassed before use
     - Cleaning solution must be degassed before cleaning can proceed
   - ✅ DONE: Removed "for cleaning only" from solution descriptions (see Lab page-by-page)
   - ✅ DONE: Added mention of Elma's broad range of accessories for different sample types
   - ✅ DONE: Researched Easy 50R sieve cleaner (lab + food lab use, all 3 functions)

8. **Medical Device Manufacturing** (Major Restructuring)
   - ✅ DONE: Split into two pages (medical-device-manufacturing.html & medical-instrument-cleaning.html)
   - ✅ DONE: Separated Manufacturing vs Used Instrument cleaning contexts
   - ✅ DONE: Added CDC reprocessing steps
   - ✅ DONE: Correct product recommendations (Lab Clean N10 for new devices, MedClean C7 for used instruments)
   - See Medical Device page-by-page section for details

9. **Pharmaceutical & Biotech** (Clarity & Product Update)
   - ✅ DONE: Removed CIP (Cleaning In Place) mentions
   - ✅ DONE: Recommend xtra ST line (higher capacity than benchtop)
   - ✅ Rethink text clarity (some sentences don't convey meaning clearly)

10. **Plastics Injection Molding** (Critical Product Updates)
    - 🟡 Product updates mostly complete; accessories cleanup still pending
    - ✅ DONE: Removed P line, Added Shiraclean
    - ✅ DONE: Updated to "Mold Release" (highly alkaline, water-based)
    - 🟡 Pending: Remove irrelevant accessories (beakers, pans, tubs, drying units, mats)
    - ✅ DONE: Updated FAQ wording for burnt-on plastic residues
    - See Plastics page-by-page section for details

11. **Precision Machining & Tooling** (Minor Cleanup)
    - ✅ DONE: Updated common parts
    - ✅ DONE: Removed "Rust Inhibitors" from soils

12. **Optics** (Product Addition)
    - ✅ DONE: Added Elmasolvex VA (cleans small optical lenses with volatile solvents that leave no residue)

13. **Semiconductor & Cleanroom**
    - ?? Remove page (per feedback 02/10/26); sandbox file removed 02/10/26

### 02/03/26 10:42 AM - Sonifiers Rename
Updated category naming to **Sonifiers** (not Sonicators), while keeping the "sonicator" keyword strategy via a /sonifiers page and a /sonicators redirect.

### 02/03/26 10:35 AM - Automotive, Pharma, Precision Machining Updates
Applied content updates:

1. ✅ **Automotive:** Added maintenance/restoration sentence to the lead.
2. ✅ **Pharma:** Tightened workflow sentence in the “Why” section.
3. ✅ **Precision Machining:** Updated common parts to emphasize parts, and removed rust inhibitors from soils.

### 02/03/26 10:32 AM - Medical Device Updates
Applied medical device fixes:

1. ✅ **Medical Device Manufacturing:** Removed solid pans/tubs and mats from accessories.
2. ✅ **Medical Instrument Cleaning:** Removed solid pans/tubs and mats from accessories; CDC reprocessing steps remain in place.

### 02/03/26 10:30 AM - Electronics, Plastics, Pharma, Lab Updates
Applied latest fixes to the industry pages:

1. ✅ **Electronics:** Replaced Elmasonic xtra with Shiraclean for throughput, removed ESD/segregated chemistry mentions, cleaned accessories, and updated PCB FAQ + JSON-LD wording.
2. ✅ **Plastics:** Updated FAQ solution guidance to Mold Release (highly alkaline, water-based) with matching JSON-LD.
3. ✅ **Pharma:** Removed CIP mentions, moved production system to xtra ST, and removed solid pans/tubs + mats from accessories.
4. ✅ **Laboratory:** Removed “NOT cleaning” phrasing, updated degassing copy, and added accessory range note.

### 02/03/26 9:36 AM - Consolidated Industry Feedback (V2)
Latest review notes to incorporate into ongoing work and future edits:

1. **Overall:** Keep manufacturing vs maintenance clear; avoid tiering if it creates repetition.
2. **H1 Strategy:** BigCommerce produces an H1; consider theme logic (e.g., in `page.html`) to use the first meaningful H2 as the “visual” title when needed.
3. **FAQs:** Ensure each industry FAQ includes (a) common parts/items to clean and (b) a reminder to measure the largest part to select the right tank/basket.
4. **Electronics:** Update recommendations for higher throughput; remove claims we don’t support (ESD/segregated chemistry); tighten PCB FAQ wording.
5. **Plastics:** Correct solution guidance for steel tooling (Mold Release is highly alkaline, water-based).

### 02/02/26 ~5:30 PM - AI Industries Feedback Implementation
Based on feedback from `Ai-Industries.md`, implemented the following across ALL industry pages:

1. ✅ **Top CTA Block:** Added "Ready to talk?" CTA with phone (1-877-868-2832) and quote link after hero section
2. ✅ **Why Tovatech Section:** Added trust differentiators before bottom CTA:
   - Expert Guidance (PhD-level support)
   - 10,000+ Customers
   - In-Stock & Ready (same/next day shipping)
   - Warranty Included (2-year Elmasonic warranty)
3. ✅ **CSS Styling:** Added `.industry-cta-top`, `.why-tovatech`, `.trust-grid`, `.trust-item` to page.html
4. ✅ **Heading Structure:** Verified - each page has single H1 (already correct)
5. ✅ **Standardized Contact:** Phone number 1-877-868-2832 now on every page

**Remaining from AI Feedback (Future Tasks):**
- ✅ Create /sonicators page (Sonicators = product type; Sonifiers = Branson brand)
- [ ] Add FAQ blocks to category pages
- ✅ Add more internal links between industry pages

### 01/29/26 ~3:30 PM
1. Remove Tiered setup and only keep the tables. It is too repetitive.
2. Remove Basket and Cleaning Solution from tables. Instead, add to recommended products. Add note to bottom of table that baskets are sold separately.
3. Update Lines used in industries based on new line info md. `sandbox-for-page-builder/Ultrasonic-Cleaner-Lines.md`
4. Added Firearms note: Factory bluing is okay to clean, but not DIY bluing
5. Updated Laboratory degassing note: Gas inhibits cavitation
6. Added Laboratory task: Remove "for cleaning only" from solution descriptions
7. Added Precision Machining tasks: Clean parts themselves, update common parts, remove rust inhibitors

---

## Page-by-Page Feedback

### ❌ Additive Manufacturing

- **Status:** 🔴 REMOVED (manually)

> **Decision:** No customer calls for this application. Page removed manually.

**Notes:**
- Resin post-processing is typically done with flammable solvents (IPA/ethanol). These cannot be put directly into a standard ultrasonic cleaner tank; they require secondary containment (bag/beaker kit) and are practical only for very small parts.
- A4 would mainly remove loose powder; it will not dissolve many support materials.
- The xtra ST line is generally not applicable unless the customer has a non-flammable specialty solution (not currently offered).
- Historical option: TPM in an acid resistant tub in a P300H (kit discontinued due to lack of sales).
- ✅ Reconfirm whether to keep this page for SEO despite low demand (02/09/26 4:55 PM)

---

### ✅ Aerospace & Defense

- **Status:** ✅ Updated
- ✅ Add cost-saving benefit: "Ultrasonic cleaning substantially reduces manual labor, saving cost"
- ✅ Note: MRO (maintenance) content is already included
- ✅ If the spec-driven language feels dense, simplify to: "Because aerospace processes are spec-driven, ultrasonic cleaning helps lock in cycle time, temperature, and chemistry for repeatable, inspection-ready results."
- ✅ Update Process Priorities:
  - Repeatable controllable cleaning
  - Safe cleaning for alloys and coatings
  - Spec-driven, documented results
  - Fast turnaround for AOG needs
- ✅ Add a clear "Why aviation depends on ultrasonics" block:
  - **Modern aircraft parts have:** Blind holes, micro-orifices, capillaries, internal passages, fragile coatings
  - **Hard to clean manually:** Fuel nozzles, hydraulic spool valves, bearing races
  - **Ultrasonics delivers:** Non-abrasive cleaning, micron-level particle removal, access to internal geometries, repeatable controllable results
- ✅ Reference idea (blog post): NASA PRC-5001 mentions ultrasonic cleaning
  - https://www.nasa.gov/wp-content/uploads/2023/03/prc-5001-current.pdf

**Updates Applied (02/10/26 10:45 AM):**
- ✅ Moved the last "Perfect For" bullet into "Ultrasonic Cleaning Benefits" as: "Reduces manual labor; saves cost."

---

### ✅ Automotive & Powertrain

- **Status:** ✅ Updated; copy blocks applied (02/06/26 3:05 PM)

**Maintenance Applications - Add specific parts:**

- ✅ Carburetors
- ✅ Fuel injectors
- ✅ Cylinder heads

**Product Recommendations:**

- ✅ E Plus → for small parts, small shops
- ✅ Shiraclean → for removal of oil from large parts

**Accessories to Remove:**

- ✅ Solid pans
- ✅ Mats

**Accessories to Add:**

- ✅ Dryers

**Content Fix:**

- ✅ Remove mentions of "heat" as differentiator for specific Elma models (all Elma lines have heat)
- ✅ If keeping both manufacturing + maintenance on this page, add a second intro sentence acknowledging maintenance/restoration (used engine components restored to like-new condition)
- ✅ Reference maintenance operations example (context only): https://www.omegasonics.com/industry-specialties/engine-valves/

**Additional Copy Blocks (02/06/26 2:20 PM):**

- ✅ Add "Perfect For" list: Fuel system and injector lines; Transmission and brake components; Prototype and R&D labs; Auto maintenance shops, service centers; Remanufacturing operations. (Applied 02/06/26 3:05 PM)
- ✅ Add "Why Ultrasonic Cleaning for Automotive and Powertrain" copy: Automotive components often carry a mix of cutting oils, carbon deposits, and fine debris that can be difficult to remove consistently—especially in internal passages and tight tolerances. Ultrasonic cavitation lifts contamination from complex parts with repeatable results across batches; small engine repair shops get professional results with minimal labor. With controlled time, temperature, and chemistry, ultrasonic cleaning supports production-ready workflows and reduces rework before assembly, coating, or inspection. Benefits to include: replaces toxic solvents with water-based biodegradable solutions; improves consistency on carburetors, injectors, valve bodies, and precision housings; reduces manual cleaning labor and variability; supports higher throughput with standardized cycle control. (Applied 02/06/26 3:05 PM)
- ✅ Add "Suggested Ultrasonic Systems" table (copy below). (Applied 02/06/26 3:05 PM)

**Updates Applied (02/10/26 11:05 AM):**
- ✅ Opening sentence updated: "Support manufacturing, OEM, and Tier suppliers with consistent, production-ready cleaning for injectors, valves, and precision components."
- ✅ Added "Ultrasonic Cleaning Benefits" list:
  - Repeatable cycle control
  - Reduced manual labor
  - High throughput performance
  - No toxic solvents
  - Surface prep for coating
  - Low rework and rejects
- ✅ Elmasonic Xtra row copy updated to: "Prototype runs and maintenance for mid-size batches."

| Ultrasonic Cleaner | Best Fit | Why It Works |
| --- | --- | --- |
| Shiraclean | Large industrial parts with grease and oil (manufacturing) | Spray bar and weir remove oil; filtration removes particulates |
| Elmasonic xtra | Maintenance for mid-size batches and prototype runs | Heavy-duty tanks designed to run 8 hours/day |
| Elmasonic E Plus | Maintenance for carburetors, injectors, small parts | Powerful cleaning and simple operation |

---

### ✅ Electronics & PCB

- **Status:** ✅ Updated (verified in sandbox)
- ✅ Apply overall fixes - Reviewed: correct solution (A1), appropriate products (P, Select, Shiraclean for throughput), relevant accessories (beakers, mats, baskets, drying)
- ✅ For higher throughput workflows, replace Elmasonic xtra with Shiraclean
- ✅ Remove mention of ESD sensitive workflows (not a specific supported feature)
- ✅ Remove mention of segregated chemistry options (generally multi-tank systems)
- ✅ Accessories: remove solid pans and tubs (if present)

**FAQ wording (preferred):**
- ✅ "Can ultrasonic cleaning be used for PCBs?" → Include reminder to measure the largest board so it fits the tank and basket selected.
- ✅ "What solutions are recommended for PCB cleaning?" → Recommend a mild ultrasonic solution that leaves no residue after rinsing (e.g., Elma tec clean A1). Warn: never put a flammable solvent (IPA) directly in the tank unless it has an explosion-proof rating.

**Updates Applied (02/10/26 11:25 AM):**
- ✅ Removed "repeatable rinse and dry" language (line-based cleaning concept).
- ✅ Added Elmasolvex VA for micro‑mechanical parts (solvent cleaning).
- ✅ Added board repair workflow context (cleaning as part of PCB repair process).

**Updates Applied (02/10/26 2:30 PM):**
- ? Replace hero + lead with:
  - Hero: "Electronics-safe ultrasonic cleaning for assemblies and PCBs reduces residue risk."
  - Lead: "Precision cleaning to remove flux residues, water damage, and other contaminants on delicate assemblies with controlled cavitation."
- ? Update "Ultrasonic Cleaning Benefits" to:
  - Gentle yet thorough cleaning
  - Reproducible cleaning results
  - Eliminates toxic, flammable solvents
  - Reduces manual labor
- ? Replace "Why Ultrasonic Cleaning for Electronics and PCB" body + bullets:
  - Keep existing paragraph about controlled energy + chemistry (flux residues, ionic films, particulates; cavitation reaches under components).
  - Follow with: "With the right frequency, temperature control, and process safeguards, ultrasonic cleaning supports repeatable results for assembly, rework, and production workflows."
  - Bullets: Reaches tight geometries; Supports repeatable results across batches; Environmentally friendly.
- ? Update suggested systems copy:
  - Elmasonic P: Dual frequency and adjustable power for precise cleaning control.
  - Elmasonic Select: Digital programmable for repeatable cleaning. Wide range of tank sizes.
  - Shiraclean: Industrial capacity for larger batches and higher volumes.

---

### ✅ Armory & Gunsmithing (Firearms)

- **Status:** ✅ Updated (naming resolved; accessories decision completed 02/06/26 3:20 PM)

**Target Audience:**

- ✅ Add suitability for gun clubs and individual gun owners

**Products:**

- ✅ Suggest cleaning kits
- ✅ Offer E Plus units
- ✅ Offer non-Elma units and kits designed specifically for guns
- ✅ Units with solid pans are good for lubrication (but NOT Elma tubs)

Gun cleaning kits:
- /benchtop-ultrasonic-gun-cleaning-kit-l-r-hcs-200/
- /sharpertek-handgun-gun-cleaning-system/
- /sharpertek-professional-ultrasonic-gun-cleaning-system/
- /rifle-cleaner-lg-3606-ultrasonic-firearm-cleaning-and-lubricating-system/

**Solutions to Highlight:**

- ✅ Gun cleaning solution (GunClean L6)
- ✅ Gun lubricating solution (GunLube L5)

**Content to Remove/Fix:**

- ✅ "Noise and splash control" - removed, replaced with "Post-cleaning lubrication"
- ✅ Review for other generated content that lacks meaning

**Additional Notes:**

- Factory bluing is okay to clean, but not DIY bluing
- Only kit we have sold successfully is L&R HCS 200 (lots of US competition)
- ✅ Accessories decision completed: keep accessories section with solid pans for lubrication + compatibility note (02/06/26 3:20 PM)
- ✅ Naming decision: Use GunClean L6 / GunLube L5 consistently (FAQ + JSON-LD updated)

**Updates Applied (02/10/26 11:40 AM):**
- ✅ Hero line updated to include "tank, basket, and chemistry."
- ✅ Added "Reduced manual labor" to the Ultrasonic Cleaning Benefits list.
- ✅ Gun kits are placed directly below the Suggested Ultrasonic Systems table.
- ✅ FAQ added: firearm types + measure longest part guidance.

---

### ✅ Industrial & MRO

- **Status:** ✅ Updated

**Product Changes:**

- ✅ Add/mention Shiraclean prominently (image shown but not mentioned)
- ✅ Position Shiraclean as best choice for parts with heavy grease and oil
- ✅ Replace P line recommendations with E Plus

**FAQ Solution Guidance (add to FAQ + JSON-LD):**
- ✅ Alkaline detergents such as **Elma tec clean A4** for oil and grease
- ✅ Neutral solutions such as **Elma clean 260 d&s** for aluminum and laser-machined parts
- ✅ Mildly acidic solutions such as **Elma tec clean S1** for rust/corrosion removal

---

### ✅ Laboratory & Research

- **Status:** ✅ Major restructure complete (banner removed)

**Application Separation (3 distinct uses):**

1. **Cleaning** - Uses cleaning solution ✅
2. **Sample Preparation** - Uses ultrasonic energy for mixing, dispersing, dissolving, deagglomerating, emulsifying, or homogenizing samples ✅
3. **Degassing** - Removes dissolved or entrained gas from samples, solvents, or cleaning solutions ✅
   - Can be standalone OR a prerequisite step before cleaning/sample prep

> **⚠️ Important:** Gas inhibits cavitation. Before the unit can begin to clean or mix, the liquid must first be degassed.

**Product Positioning:**
| Application | Entry Level | Advanced |
|-------------|-------------|----------|
| All three | E Plus | Select, P line |

**Content Fixes:**

- ✅ Separate sample prep content from cleaning content
- ✅ Fix "Process Priorities" - replaced with 3 application cards
- ✅ Applications section is now its own section header
- ✅ "Common parts" and "soils removed" → restructured into application-specific sections
- ✅ Remove or clarify "fast dry" reference - removed
- ✅ Review for other generated content that lacks meaning
- ✅ Remove "for cleaning only" from cleaning solution descriptions (obvious, need not be stated)
- ✅ Manual-review banner removed

**Wording Refinements (verify applied):**
- ✅ Application 2 (Sample Prep): Remove "NOT cleaning" statement - start with "Uses ultrasonic energy for:"
- ✅ Application 3 (Degassing): Update to: "Removes dissolved or entrained gas from samples, solvents, or cleaning solutions."
  - Samples may require degassing before analysis (e.g., carbonated liquids)
  - HPLC solvents must be degassed before use
  - Cleaning solution must be degassed before cleaning can proceed
- ✅ Fix layout issue: degassing text spills outside the text box (last two lines) (Applied 02/10/26 10:30 AM)
- ? Remove redundant degassing lines (standalone "Degassing can be a standalone step..." + warning) (Applied 02/10/26 2:30 PM)

**Products to Add:**

- ✅ Easy 50R sieve cleaner - designed for laboratories
  - Performs: cleaning, sample prep, degassing
  - Especially designed for food laboratories

**Accessories:**

- ✅ Mention Elma's broad range of accessories for different sample types

---

### ✅ Medical Device → Split Complete

- **Status:** ✅ Split into two pages; title wording confirmed (02/06/26 3:20 PM)

> **Decision:** Split into two pages:
> 1. **Medical Device Manufacturing** → `medical-device-manufacturing.html`
> 2. **Medical & Dental Instrument Cleaning** → `medical-instrument-cleaning.html`

| Page | File | Use Case | Products | Solution |
|------|------|----------|----------|----------|
| **Manufacturing** | `medical-device-manufacturing.html` | Newly made devices | P line, xtra ST | Lab Clean N10 |
| **Instrument Cleaning** | `medical-instrument-cleaning.html` | Pre-sterilization (doctor/dental office) | E Plus, Select | MedClean C7 |

**Completed:**
- ✅ Created separate manufacturing page with Lab Clean N10
- ✅ Created instrument cleaning page with MedClean C7
- ✅ Added CDC reprocessing steps to instrument cleaning page
- ✅ Corrected product recommendations (E Plus/Select for used instruments)
- ✅ Removed irrelevant accessories (solid pans, mats)
- ✅ Manual-review banner removed on both pages

**Updates Applied (02/09/26 6:25 PM):**
- ✅ **Medical Device Manufacturing:** Updated intro line to “Ultrasonic cleaning for medical devices—thorough, repeatable cleanliness.”
- ✅ **Medical Device Manufacturing:** Updated "Perfect For" list (pilot/prototype production; surgical instruments; implant/orthopedic; precision assemblies; final cleaning).
- ✅ **Medical Device Manufacturing:** Updated "Why" bullets (fine features/complex assemblies; validated methods; drying for production flow).
- ✅ **Medical Device Manufacturing:** Updated Elmasonic P row to include dual frequency + variable power.
- ✅ **Medical Device Manufacturing:** Removed Lab Clean N10 5L reference; now 2.5L / 10L / 25L only.
- ✅ **Medical & Dental Instrument Cleaning:** Added “Safe handling of sharps” benefit.
- ✅ **Medical & Dental Instrument Cleaning:** Updated FAQ + JSON-LD solution guidance (enzymatic vs non-enzymatic for ophthalmic).

**Decision:**
- ✅ **Medical & Dental Instrument Cleaning:** Keep solution name as **MedClean C7** consistently across sites (02/11/26 10:25 AM).

**Use Cases to Add:**

- ✅ Cleaning of used medical instruments before sterilization
- ✅ Dental instrument cleaning
- ✅ Doctor office tool cleaning

**Content Issues:**

- ✅ "Why" section only discusses manufacturing, not used instrument cleaning
- ✅ Product recommendations wrong for used instruments (should be E Plus or Select)
- ✅ Cleaning solution listed (MedClean) is only for used instruments, not newly manufactured

**CDC Compliance:**

- ✅ Add reference to CDC cleaning steps for instrument reprocessing

**Image:**

- ✅ Replace with higher resolution image
- ✅ Confirm page title wording: **Medical Device Manufacturing** + **Medical & Dental Instrument Cleaning** (02/06/26 3:20 PM)

---

### ✅ Pharmaceutical & Biotech

- **Status:** ✅ Updated (copy + FAQ applied)

**Replace Intro With:**
> Ultrasonic cleaners remove contaminants from complex, critical pharmaceutical and biotech components that cannot be cleaned any other way.
> They are incorporated in validated, repeatable, controlled cleaning processes in GMP environments. Their effectiveness is directly measured by residue testing.

**Where to Use:**
- R&D labs
- Process development and scale-up
- QC and analytical labs
- GMP support operations

**Common Parts:**
- Stainless and brass fixtures and fittings
- Pumps, valves, and manifolds
- Sieves, filters, filter housings and hardware
- Lab glassware, plasticware, and tools

**Process Priorities:**
- Rapid, thorough, gentle cleaning
- Validatable cleaning performance
- Reproducible results
- Easy to use

**Why Ultrasonic Cleaning for Pharmaceutical & Biotech:**
- Supports repeatable cleaning outcomes for critical parts and fixtures
- Cleans complex parts that are impossible to clean by hand or with spray washers
- Fits changeover, QC, and scale-up support operations

**Suggested Ultrasonic Systems:**
- **Elmasonic Select** — Flexible process development; programmable digital control for repeatable cycles
- **Elmasonic P** — Sensitive components; dual frequency, variable power for controlled cleaning
- **Elmasonic xtra ST** — Daily production support; large capacity tanks for large parts or batches

**Frequently Asked Questions (add to FAQ + JSON-LD):**
- **What pharmaceutical equipment can be cleaned ultrasonically?** Mixing blades, tools, glassware, and metal, ceramic, or plastic components are commonly cleaned. Always measure your largest item to ensure you select a tank that fits.
- **Is ultrasonic cleaning validated for GMP environments?** Yes, ultrasonic cleaning is often part of validated cleaning protocols. Always document and verify your process for compliance.
- **What solutions are recommended for pharma cleaning?** Use neutral pH or laboratory-grade detergents. Avoid strong acids or bases unless compatible with your equipment.

**Notes:**
- Remove or clarify any “validation documentation not available” claims
- Keep CIP removed (unless we have supporting documentation)

---

### ✅ Plastics & Injection Molding

- **Status:** ✅ Updated

**Context:** Parts are almost always large and heavy

**Product Changes:**

- ✅ Remove P line recommendations
- ✅ Add Shiraclean

**Terminology:**

- ✅ Cleaning solution should be called "Mold Release"

**FAQ correction (important):**

- ✅ Update solution guidance to: "What solutions are recommended for steel tooling for plastics molding? Burnt-on plastic residues are effectively removed with highly alkaline water-based cleaning solutions such as Mold Release."

**Accessories to Remove:**

- ✅ Beakers and supports
- ✅ Solid pans
- ✅ Tubs
- ✅ Drying units
- ✅ Mats

**Accessories to Keep:**

- ✅ Lids (apply only to xtra ST, so they can stay)

---

### ✅ Precision Machining & Tooling

- **Status:** ✅ Updated (banner removed)
- ✅ Apply overall fixes
- ✅ Removed solid pans from Tier 2 accessories (not needed for machining)
- ✅ Removed mats from Tier 2 and recommended accessories

**Content Updates Needed:**
- ✅ Clarify: Clean the parts themselves (not just tooling)
- ✅ Update "common parts" section
- ✅ Remove "Rust inhibitors" reference
- ✅ Remove any Elma tec clean A4 5L references; use 25L instead (Applied 02/09/26 6:25 PM)
- ✅ FAQ/rinse guidance: "Add rust inhibitor to rinse if needed" (Applied 02/09/26 6:25 PM)

---

### ✅ Optics & Photonics

- **Status:** ✅ Updated; image verified + label standardized (02/06/26 3:20 PM)

**Products to Add:**

- ✅ Elmasolvex VA - Used to clean small optical lenses with volatile solvents that leave no residue

**Wording Update:**
- ✅ Change "low-damage" to "gentle" or "damage-free"

- ✅ 02/06/26 2:20 PM - Rename "Best Fit Programs" heading to the standard label (now "Perfect For") (Applied 02/06/26 3:20 PM)

**Perfect For:**
- Optical shops
- Production of small or micro lenses
- Optical components of lab equipment
- Pilot scale lens and prism production

**Additions Applied (02/09/26 6:25 PM):**
- ✅ **Common Parts:** Eyeglasses, lenses, prisms, mirrors; optical mounts/housings; fiber & photonics components; precision glass parts
- ✅ **Process Priorities:** Protect sensitive surfaces; uniform cleaning distribution; residue-free results; quiet operation

**Image:**

- ✅ Verified updated image in page builder (02/06/26 3:20 PM)
- ✅ Manual-review banner removed

---

### ✅ Semiconductor & Cleanroom

- **Status:** ✅ Removed
- ✅ Removed Semiconductor & Cleanroom page from sandbox (file deleted) (02/10/26 2:30 PM)
- ✅ Removed Semiconductor & Cleanroom page from production (BigCommerce) (02/11/26 10:40 AM)

---

## Industry Pages Priority Matrix

| Priority | Pages |
| -------- | ----- |
| ✅ Completed | Aerospace, Automotive, Electronics, Firearms, Industrial MRO, Laboratory, Plastics, Pharma & Biotech, Medical Device (Manufacturing + Instrument Cleaning), Precision Machining, Optics, JSON-LD QA pass (rendered product + sitewide schema) |
| ?? Minor Updates | ? |
| ✅ Removed | **Additive Mfg** (manual removal), **Semiconductor & Cleanroom** (production removal completed 02/11/26) |
---

# Elma Brand Page

## Content Strategy

**User Journey:** New to product. They will need guidance.

**Page Structure:**
- ✅ Product line cards (visual grid)
- ✅ Text and images from current Elma page (already good)
- ✅ Benefits of Elma section (include top-of-page selling points/benefits) (02/06/26 2:20 PM)
- ✅ Guidance for new customers (selection help)
- ✅ Verify top-of-page selling points/benefits are present in final layout (02/09/26 4:55 PM)

**Product Lines to Feature:**
- E Plus
- Select
- P Line
- Xtra
- xtra ST
- Accessories

---

# Categories

## Overall Category Fixes

- ✅ Benefits over features approach
- ✅ Refresh header images where noted (need current images) (02/09/26 4:55 PM)
- [ ] Sitewide category image refresh: Justin to gather updated images/videos for Raffi (02/13/26 11:40 AM)
- ✅ Redesign "Benefits" layout on top categories (current center-aligned presentation is weak/boring)
- ✅ Remove "Compare" popup behavior
- ✅ Remove "Add To Cart" popup behavior
- ✅ Set all channel category default product sort to `featured` (44/44 categories updated in BigCommerce, Applied 02/19/26 11:57 AM)

### Ultrasonic Cleaners
- ✅ Align Product line cards, consistent image size (Applied 02/13/26 12:35 PM)
- ✅ Improve copy presentation/tone where content feels flat (Applied 02/13/26 12:35 PM)
- ✅ Remove gray overlay under text from hero (Applied 02/13/26 12:35 PM)
- ✅ Fix broken internal product-line links to channel-valid URLs (Applied 02/19/26 11:51 AM)


### Benchtop
- ✅ Add/verify line copy: "Elmasonic E Plus - Easy, economical, and effective for everyday shop, lab, or clinic cleaning."
- ✅ Add/verify line copy: "Elmasonic P - Extremely powerful with advanced process control; dual frequency and variable power."
- ✅ Add/verify line copy: "Elmasonic Select - Powerful, programmable cleaning and mixing; 11 models from 0.8 to 24 gal."
- ✅ Add/verify line copy: "Elmasonic Sieve Cleaners - Gentle yet thorough cleaning of sieves and mesh tooling."
- ✅ Fix broken line-card/accessory links (E Plus, Select, P, xtra TT, Drying Units) to channel-valid category paths (Applied 02/19/26 11:51 AM)
- ✅ Move approved line copy from lower Benchtop cards into category-level line overview; remove duplicate one-line card descriptions (Applied 02/19/26 12:13 PM)
- ✅ Replace Benchtop card bullets with each line page’s "Key Features & Benefits" bullets (E Plus, Select, P, Sieve, xtra TT) (Applied 02/19/26 12:23 PM)

### Industrial
- [ ] Fix images
- ✅ Fix broken line-card links (xtra TT, xtra ST, xtra, Shiraclean, SOL XP) and replace dead custom-options link with Contact Us CTA (Applied 02/19/26 11:51 AM)

### Accessories
- [ ] Fix images
- [ ] Add/replace accessories videos with current assets from https://tovatech.com/ultrasonic-cleaners/accessories
- [ ] Add missing brochure accessories using `tovatech-theme/exports/accessories-brochure-2026.missing-from-products-export.csv` (42 items flagged on 02/19/26 3:40 PM)

### Kits
- [ ] *To be documented*

### Ultrasonic Cleaning Solutions
- ✅ Fix header (02/06/26 2:20 PM) (Header present in sandbox collection)
- ✅ Move into top-level category nav/placement (not sub-category)
- ✅ Renamed via BigCommerce API to **Ultrasonic Cleaning Solutions** and updated category URL to `/ultrasonic-cleaners/ultrasonic-cleaning-solutions/` (Applied 02/19/26 12:23 PM)

### Flammable Solvent Cleaning
- ✅ Fix header (02/06/26 2:20 PM) (Header present in sandbox collection)

### Digital Scales
- [ ] Add products to page/category listing

### HPLC Flow Meters
- [ ] Add explicit note that this is a service

### Moisture Analyzers
- ✅ Fix header (02/06/26 2:20 PM)

### Ultrasonic Cell Disruptors (Sonifiers)
- ✅ Fix header to align with "Sonicators" naming (02/06/26 2:20 PM)

### Steam Jet Cleaners
- ✅ Fix header (02/06/26 2:20 PM)

### Optical
- ✅ Non-priority page: keep presence/basic maintenance only

---

# Sub-Categories

## Overall Sub-Category Fixes

- ✅ Benefits over features approach
- ✅ Refresh header images where noted (need current images) (02/09/26 4:55 PM)
- ✅ Fix images across sub-categories (E Plus, P, Select, Sieve Cleaners, Xtra/xtra ST/xtra TT, Shiraclean, L&R, Crest, Accessories)
- ✅ Ensure naming consistency for xtra lines and Shiraclean capitalization

### E Plus
- ✅ Fix images
- ✅ Remove "Digital" from timer language (timer is analog)
- ✅ Add missing EP10 and EP10H to product table and chip links
- ✅ Remove "Heater" feature from non-heating units (units missing trailing "H")
- ✅ Remove "Drain" feature from units smaller than 60
- ✅ Update all SKUs
- ✅ Apply headline/message set: "Easy, Economical, Effective."
- ✅ Align line-page bullets to approved set: easy to operate; rapid cleaning/mixing; Dynamic mode for stubborn soils; Eco mode for gentle/quiet cleaning; tanks up to 7.5 gal; made in Germany.
- ✅ Product detail pages: keep shared bullets + add model-specific bullet(s); include "Lid included" and "Basket sold separately."
- ✅ Timer copy standardization: "microprocessor-controlled timer from 1-30 minutes or continuous operation up to 6 hours."

### P Line
- ✅ Fix images
- ✅ Remove "Drain" feature from P30SE
- [ ] Add approved P30SE replacement copy: "No drain ensures uniform ultrasonic power distribution."
- ✅ Emphasize dual-frequency selling point
- [ ] Present frequency order as 80 kHz then 37 kHz where both are listed.
- [ ] Emphasize power-over-volume positioning in buyer-facing copy.
- [ ] Clarify digital display copy: all key controls/info visible together (power, frequency, mode, time, temperature), including Hold/resume behavior.
- [ ] Clarify variable power adjustment detail and increments in buyer-facing copy.
- [ ] Keep safety shutoff copy separate from timer copy (auto-off protection messaging).

### Select
- ✅ Fix images
- ✅ Add missing Select 500 and Select 900 to product table and chip links
- ✅ Repair broken feature cards
- ✅ Update all SKUs

### Sieve Cleaners
- [ ] Fix images
- [ ] Add/verify sieve rotation holder coverage in line content.

### L&R
- [ ] Fix images
- ✅ Resolve duplicate/default double product-page render on category page (default PDL fallback removed, Applied 02/19/26 12:00 PM)

### Crest
- [ ] Fix images
- ✅ Resolve duplicate/default double product-page render on category page (default PDL fallback removed, Applied 02/19/26 12:00 PM)

### SharperTEK
- [ ] Fix images
- [ ] Enforce naming consistency: `SharperTEK` (not `SharperTek`)
- ✅ Resolve duplicate/default double product-page render on category page (default PDL fallback removed, Applied 02/19/26 12:00 PM)

### Xtra
- [ ] Fix images
- ✅ Add "Industrial Grade" feature card (carried from xtra ST messaging) (Applied 02/17/26)

### xtra ST
- [ ] Fix images
- ✅ Enforce naming: always "xtra ST" (not "Xtra ST")
- [ ] Update feature text: digital LED countdown (not generic timer)

### xtra TT
- [ ] Fix images
- ✅ Keep listed until sold out
- ✅ Enforce naming: always "xtra TT" (not "Xtra TT")

### Shiraclean
- [ ] Fix images
- ✅ Replace all "ShiraClean" with "Shiraclean"
- [ ] Expand specs content - Awaiting spec sheet (TVU-135/TVU-204 tank volume + inside dimensions added from legacy page on 02/19/26)
- ✅ Repair broken feature cards (Applied 02/17/26)
- ✅ Add missing 135 and 204 models
- ✅ Rename display names from "25Gal" format to SKU-style names (example: "Shiraclean TVT-025G")
- ✅ Hide prices and disable online purchasing natively in BC for Shiraclean SKUs (matched to TVT-110G settings on 02/19/26 1:12 PM).
- ✅ Add theme-level "Get a Quote" CTA behavior and contact attribution tracking for hidden-price products (initially line/listing/PDP on 02/19/26 1:20 PM; later constrained to PDP-only CTA on 02/19/26 2:42 PM).
- ✅ Add non-purchasable fallback so quote CTA appears when `can_purchase=false` (PDP behavior). (02/19/26)
- ✅ Move PDP quote CTA directly under SKU and keep primary/store-color styling. (02/19/26)
- ✅ Remove card-body quote CTA from Related/Similar carousels to avoid extra button below carousel items. (02/19/26)
- ✅ Remove `Price available by quote` text from product card/list tiles so quote-only products keep a blank price area. (02/19/26)
- ✅ Remove tile-level quote CTA from category/search/list cards; keep quote CTA on PDP only. (02/19/26 2:42 PM)

### Baskets
- [ ] *To be documented*

### Mute Boxes
- [ ] *To be documented*

### Drying Units
- [ ] *To be documented*

### Pans & Tubs
- [ ] *To be documented*

### Acid Tubs
- ✅ Fix header (02/06/26 2:20 PM) (Header present in sandbox collection)

### Beakers
- [ ] *To be documented*

### Lids
- ✅ Fix header (02/06/26 2:20 PM) (Header present in sandbox collection)

### Gun Cleaning Kits
- [ ] *To be documented*

### Liposomal
- [ ] *To be documented*

### SOL XP
- [ ] Fix header and use a more recent image (02/06/26 2:20 PM)
- [ ] Validate page copy/specs against latest brochure (current information flagged as inaccurate).
- [ ] Add/verify remote-generator detail in feature/spec content.
- [ ] Ensure brochure link/resource is available on-page.

### Beaker Kits
- ✅ Fix header (02/06/26 2:20 PM) (Header present in sandbox collection)

### Elmasolvex
- ✅ Fix header (02/06/26 2:20 PM) (Header present in sandbox collection)

---

# Learning Center

### How do Ultrasonic Cleaners Work?
- ✅ Add section: **Why You Need an Ultrasonic Cleaner Basket** (02/12/26 3:14 PM)
- ✅ Explain that parts should be suspended in solution (not resting on the tank floor) so cavitation can access all surfaces. (02/12/26 3:14 PM)
- ✅ Add guidance on basket types/usage (perforated mesh, fine mesh for small parts, overhead suspension for very large parts, industrial bottom rack note). (02/12/26 3:14 PM)
- ✅ Add warning: part contact with vibrating tank bottom can wear/damage both parts and tank. (02/12/26 3:14 PM)
- ✅ Add sizing guidance: include **working depth** (basket bottom to solution surface) so parts can be fully submerged. (02/12/26 3:14 PM)

### FAQ
- ✅ Update “Need help choosing a system?” CTA copy (02/11/26 10:15 AM)
- ✅ Update “What is Dynamic Mode?” to list E Plus, Select, Xtra, xtra TT, xtra ST (02/11/26 10:15 AM)
- ✅ Remove “What is oscillation?” section (not offered in USA) (02/11/26 10:15 AM)
- ✅ Update “What factors affect ultrasonic cleaning effectiveness?” to include prep steps, validation, and rinsing guidance (02/11/26 10:15 AM)
- ✅ Update “How often should I change the cleaning solution?” to include oily contaminants and daily changes for used medical instruments (02/11/26 10:15 AM)

### Glossary
- ✅ No major issues found in latest feedback pass (02/17/26 9:37 AM)
- ✅ Add term-level IDs to support direct links to specific glossary words where possible (Applied 02/17/26 9:40 AM)

### Video Tutorials
- ✅ Audit all Learning Center videos for title-to-paragraph match (02/13/26 9:33 AM)
- ✅ Reattach each video to the correct descriptive paragraph using the video title as source of truth. (02/13/26 9:33 AM)
- ✅ Keep descriptive paragraph text unchanged while fixing video mappings and selections. (02/13/26 9:33 AM)
- [ ] Replace outdated videos featuring Bob (Blocked: replacement videos do not exist yet, noted 02/17/26 9:40 AM)
- [ ] Evaluate/removal candidate: **Commercial Benchtop Ultrasonic Cleaners** (many referenced models discontinued).
- [ ] Evaluate/removal candidate: **Accessories** video (outdated lineup; missing newer accessories).

---

# Landing Page

- [ ] Update images (02/09/26 4:55 PM)
- ✅ Add gTag event tracking for FAQ clicks (baseline implemented in theme JS, 02/13/26 11:47 AM)

---

# About Us

### Contact Us
- [ ] *To be documented*

### History
- ✅ Expanded `Our Story` narrative on About Us with approved long-form company history (02/20/26 9:40 AM).
  - Source: `sandbox-for-page-builder/AboutUs/our-story.html`
  - Coverage: founding (July 2005), founders' lab experience, premium equipment focus, and expansion from chemistry/pharma into broader industrial sectors.

### Biographies
- ✅ Add/update biographies from current site source content on one combined founders page:
  - Page created: `/about-us/founders/` (BigCommerce page ID `66`)
  - Sources: https://tovatech.com/about/dr-rachel-kohn and https://tovatech.com/about/dr-robert-sandor
- ✅ Link founder cards on About Us to `/about-us/founders/` (source: `sandbox-for-page-builder/AboutUs/our-story.html`; live widget published on page entity `19`).
- ✅ Reduced founder photo display size on `/about-us/founders/` for lower-resolution source images.
- ✅ Added founders' legacy "Some Of My Patents and Publications" linked lists to `/about-us/founders/`.

### Blog
- ✅ Build major blog landing pages (02/06/26 2:20 PM)
- ✅ Improve visual appeal of blog landing pages/templates (02/10/26 10:15 AM)
- ✅ Add CTA blocks on blog pages (02/10/26 10:15 AM)
- [ ] Add links to relevant products from blog pages (02/06/26 2:20 PM)
- ✅ Fix broken images in blog content/templates (02/10/26 10:15 AM)
- Source of truth: `sandbox-for-page-builder/blogs` (tracked in git)
- Generate latest HTML: `node tovatech-theme/scripts/blogs/prepare-blog-import.js --no-copy`
- Migration outputs: `gitignorethis/blogs/migration` (content-pages.json + manifest)
- Upload flow:
  - Update existing blog content only (no slug/title changes): `node tovatech-theme/scripts/blogs/upload-blog-posts.js --update-existing --apply`
  - Dry run: add `--dry-run` (default)

---

# Product Pages

> **Note:** Written as they come up. We have 200+ products.

| Date | Product | Feedback |
|------|---------|----------|
| *To be added* | | |

---

# Cleaning Solutions Reference

| Solution               | Use For                                         | Removes                                         | Dilution      | Links                                                                                                                                       |
| ---------------------- | ----------------------------------------------- | ----------------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **Elma tec clean A4**  | Engine parts, metals, glass, ceramics, plastics | Oil, grease, carbon, soot, combustion residues  | 2-5%          | [2.5L](/elma-tec-clean-a4-degreaser-02-5l/) &#124; [10L](/elma-tec-clean-a4-degreaser-10l/) &#124; [25L](/elma-tec-clean-a4-degreaser-25l/) |
| **Elma tec clean A1**  | Electronics, PCBs, fine optics                  | Flux, polishing compounds, grease, fingerprints | 3-10%         | [2.5L](/elma-tec-clean-a1-solution-02-5l/) &#124; [10L](/elma-tec-clean-a1-solution-10l/) &#124; [25L](/elma-tec-clean-a1-solution-25l/)    |
| **Elma tec clean A2**  | Ferrous/non-ferrous metals, brass, copper       | Oil, grease, oxides, buffing compounds          | 3-5%          | [2.5L](/elma-tec-clean-a2-ultrasonic-solution-02-5l/)                                                                                       |
| **Elma tec clean S1**  | Non-ferrous metals, PCBs, stainless             | Oxide layers, rust, lime, mineral deposits      | 1-5%          | [2.5L](/elma-tec-s1-corrosion-remover-02-5l/) &#124; [10L](/elma-tec-s1-corrosion-remover-10l/)                                             |
| **Elma tec clean N1**  | Metals, plastics, ceramics, jewelry             | Oils, polishing residues, fingerprints          | 5%            | [2.5L](/elma-tec-clean-n1-neutral-cleaner-02-5l/)                                                                                           |
| **Elma tec clean KS**  | Steel, cast iron, hard metals                   | Corrosion prevention during/after cleaning      | 0.05-0.5%     | [1.0L](/elma-ks-ultrasonic-solution-1-0l/) &#124; [2.5L](/elma-tec-clean-ks-ultrasonic-solution-02-5l/)                                     |
| **Elma Lab Clean N10** | Medical/lab instruments, glass, plastics        | Emulsions, labels, light oils, fingerprints     | 1-2%          | [2.5L](/elma-lab-clean-n10-02-5l/) &#124; [10L](/elma-lab-clean-n10-10l/) &#124; [25L](/elma-lab-clean-n10-25l/)                            |
| **Elma clean 260**     | Aluminum, laser-machined, light alloys          | Cooling emulsions, oils, fingerprints           | 2%            | [2.5L](/elma-tec-clean-260-ultrasonic-solution-02-5l/) &#124; [10L](/elma-clean-260-ultrasonic-solution-10l/)                               |
| **Shellac Buster**     | Carburetors, engine parts, heavy soils          | Carbon, varnish, shellac, rust, paints          | Full strength | [1Gal](/shellac-buster-cln-sh-rs75-cleaner-1g/) &#124; [5Gal](/shellac-buster-cln-sh-rs75-cleaner-5g/)                                      |
| **GunClean L6**        | Firearms, rifles, aluminum                      | Carbon, oil, grease, dirt                       | 10%           | [1Gal](/gunclean-l6-firearm-ultrasonic-cleaner-concentrate-1gal/)                                                                           |
| **GunLube L5**         | Firearms lubrication                            | Post-cleaning lubrication                       | Full strength | [1Gal](/gunlube-l5-ultrasonic-firearm-lubricating-solution-1gal/)                                                                           |
| **Medclean C7**        | Medical/dental instruments                      | Blood, tissue, bodily fluids                    | 1-3%          | [4x1Gal](/medclean-c7-medical-and-surgical-instrument-cleaner-4x1gal/)                                                                      |
| **Mold Release**       | Steel molds, injection molding                  | Burnt-on plastic and rubber                     | 50-100%       | [5Gal](/mold-cleaning-concentrate-5-gallon/)                                                                                                |
| **CLN-SC75**           | Spray guns, tools                               | Polyurea, epoxies, resins, paints               | 50-100%       | [1Gal](/cln-sc75-1-gallon/) &#124; [5Gal](/cln-sc75-5-gallon/)                                                                              |
| **NTB-100**            | Carbon steel, aluminum, spray guns              | Epoxy resins, lacquer, polyurea coatings        | 50-100%       | [1Gal](/tovatech-ntb-100-1-gallon/) &#124; [5Gal](/tovatech-ntb-100-5-gallon/)                                                              |
| **Hydro-Sonic**        | Heavy soiled metals, printing plates            | Ink, dyes, grease, varnish                      | 8:1 dilution  | [1Gal](/hydro-sonic-non-ammoniated-cleaning-concentrate-1g/)                                                                                |
| **JewelryClean S8**    | Silver, platinum, gems                          | Dirt, buffing compounds, oxides                 | 2-5%          | [2Qt](/jewelryclean-s8-precious-metals-gems-cleaner-2qt/)                                                                                   |

---

# Product Reference Quick Guide

| Use Case                       | Recommended Products                      |
| ------------------------------ | ----------------------------------------- |
| Small parts, small shops       | E Plus                                    |
| Heavy grease/oil, large parts  | Shiraclean                                |
| Lab (entry level)              | E Plus                                    |
| Lab (advanced)                 | Select, P line                            |
| Lab sieve cleaning / food labs | Easy 50R                                  |
| Optics                         | Elmasolvex VA                             |
| Firearms                       | E Plus, non-Elma kits, gun-specific units |
| Production / high capacity     | Elmasonic xtra ST                         |

---

# SEO Analysis & Content Gaps

> **📅 Added:** 02/02/26 5:00 PM
> **Source:** Google Search Console traffic analysis & AI recommendations

## High-Impression Queries (Low CTR Opportunities)

These queries have significant search impressions but low click-through rates, indicating content gaps or optimization opportunities:

| Query | Impressions | Clicks | CTR | Current Status | Action Required |
|-------|-------------|--------|-----|----------------|-----------------|
| **sonicator** | 43,000 | 77 | 0.18% | ✅ Page exists | 🟡 Expand content, add FAQ block |
| **moisture analyzer** | 47,000 | 400+ | ~0.9% | ✅ Page exists | 🟡 Add FAQs, expand content |
| **ultrasonic cleaner** | 32,000 | varies | low | ✅ Page exists | 🟡 Add FAQ block, schema markup |
| **digital scale** | 15,000+ | varies | low | ✅ Page exists | 🟡 Add comparison guide |
| **calibration weights** | 8,000+ | low | low | ❌ No dedicated page | 🟡 Create page if products exist |

---

## Content Gap Analysis

### 🔴 Priority 10: Missing Pages (High Traffic Potential)

#### Sonicators Page
- **Search Volume:** 43,000 impressions/month
- **Current State:** ✅ `/sonicators` page exists (`live-sonicators.html`)
- **Terminology:**
  - "Sonicators" = product type/category (generic term for probe-style ultrasonic homogenizers)
  - "Sonifiers" = Branson's brand name for their sonicator products
- **Action:**
  - ✅ Create `/sonicators` landing page
  - ✅ Include "sonicator bath", "ultrasonic sonicator", "probe sonicator", "ultrasonic homogenizer" terminology
  - ✅ Add product grid, selection guide, applications
  - ✅ Add FAQ section with JSON-LD schema

#### Ultrasonic Cleaning Solutions Hub
- **Search Volume:** High (cleaning solution queries)
- **Current State:** `cleaner-solutions.html` exists but is reference table only
- **Issue:** No SEO-optimized hub page for cleaning solutions
- **Action:**
  - ✅ Create dedicated `/ultrasonic-cleaning-solutions` category hub
  - ✅ Add buying guide content
  - ✅ Industry-specific solution recommendations
  - [ ] FAQ section for solution selection

---

### 🟡 Priority 11: Existing Pages Needing Optimization

#### Moisture Analyzers (`moisture-analyzers.html`)
- **Current State:** ✅ Good content with industry sections
- **Improvements Needed:**
  - [ ] Add FAQ block (common questions about moisture analysis)
  - ✅ Add structured data/schema markup
  - ✅ Expand "how to choose" section
  - ✅ Add comparison table by model

#### Digital Scales (`digital-scales.html`)
- **Current State:** ✅ Detailed content with scale types
- **Improvements Needed:**
  - [ ] Add FAQ block
  - [ ] Add capacity/readability comparison chart
  - [ ] Industry application guide
  - [ ] Calibration weight pairing recommendations

#### Sonicators (`live-sonicators.html`)
- **Current State:** ✅ Page exists
- **Terminology:** Sonicators = product category; Sonifiers = Branson brand
- **Improvements Needed:**
  - [ ] Expand content with applications
  - [ ] Add "probe sonicator", "ultrasonic homogenizer", "cell disrupter" keywords
  - [ ] Add applications grid
  - [ ] Product selection guide
  - [ ] FAQ section with JSON-LD

#### HPLC Flow Meters (`hplc-flow-meters.html`)
- **Current State:** Basic template exists
- **Improvements Needed:**
  - [ ] Add technical specifications guide
  - [ ] Compatibility information
  - [ ] FAQ block
  - [ ] Application examples

---

### ⚪ Priority 3: Future Considerations

#### Calibration Weights Page
- **Consideration:** Create if sufficient product inventory exists
- **Content Needed:**
  - Weight classes (E1, E2, F1, F2, M1, etc.)
  - Calibration standards explanation
  - Pairing guide with scales
- **Action:** [ ] Verify product catalog before creating

#### Ultrasonic Cleaner Subcategory Hubs
- **Opportunity:** Create optimized landing pages for each cleaner line
- **Examples:**
  - `/ultrasonic-cleaners/benchtop` - entry-level buyers
  - `/ultrasonic-cleaners/industrial` - high-capacity needs
  - `/ultrasonic-cleaners/laboratory` - research applications
- **Action:** [ ] Evaluate search volume before prioritizing

---

## Existing Category Templates Inventory

> **Reference:** Templates found in `tovatech-theme/templates/components/category/`

| Template | Status | Notes |
|----------|--------|-------|
| `ultrasonic-cleaners.html` | ✅ Exists | Main category hub |
| `moisture-analyzers.html` | ✅ Good | Has industry sections |
| `digital-scales.html` | ✅ Good | Has scale type breakdown |
| `hplc-flow-meters.html` | ✅ Exists | Needs expansion |
| `sonifiers.html` | 🟡 Basic | Branson brand page (Sonifiers = Branson's brand name) |
| `cleaner-solutions.html` | 🟡 Reference only | Needs SEO hub page |
| `benchtop-cleaners.html` | ✅ Exists | Subcategory page |
| `industrial-cleaners.html` | ✅ Exists | Subcategory page |
| `accessories.html` | ✅ Exists | General accessories |
| `baskets.html` | ✅ Exists | Accessory subcategory |
| `beakers.html` | ✅ Exists | Accessory subcategory |
| `steam-cleaners.html` | ✅ Exists | Product category |

---

## SEO Quick Wins (Implement First)

### 1. FAQ Blocks on Top 5 Category Pages
Add FAQ schema markup to these pages for rich snippet potential:

| Page | Suggested FAQs |
|------|----------------|
| Ultrasonic Cleaners | How do ultrasonic cleaners work? What size do I need? What solution should I use? |
| Moisture Analyzers | How accurate are moisture analyzers? Halogen vs infrared? Calibration frequency? |
| Digital Scales | What readability do I need? How often to calibrate? Legal for trade requirements? |
| Sonicators | Sonicator vs ultrasonic bath? What wattage do I need? Sample volume limits? |
| Cleaning Solutions | How to choose cleaning solution? Dilution ratios? Solution compatibility? |

### 2. Terminology Optimization
- ✅ "Sonicator" is the category name (Sonifiers = Branson brand)
- [ ] Add "ultrasonic bath" variations to cleaner pages
- [ ] Include "laboratory ultrasonic cleaner" in relevant pages

---

# Learning Center

## Updates (02/03/26 1:15 PM)

| Page | Current Status | Action Required |
|---|---|---|
| **How do Ultrasonic Cleaners Work** | ✅ Exists | ✅ Basket-guidance section applied (02/12/26 3:14 PM) |
| **FAQ** | ✅ Exists | Covered by ultrasonic-cleaners.html FAQ blocks |
| **Glossary** | ✅ Updated 02/03 | Meta title + description added |
| **Video Tutorials** | 🟡 Partial complete | ✅ Video-to-paragraph remap done without paragraph edits (02/13/26 9:33 AM); pending manual outdated video replacement decisions (Benchtop + Accessories). |

---

# Landing Page & Navigation

## Updates (02/03/26 1:15 PM)

- [ ] Update homepage hero images (current images may be outdated)
- [ ] Review top navigation structure
- [ ] Verify product line cards display correctly on main category pages
- [ ] Check breadcrumb schema on all category/product pages

---

# About Us & Contact

## Updates (02/03/26 1:15 PM)

| Section | Current Status | Action Required |
|---|---|---|
| **About Us** | ⚠️ Review needed | Verify content is current |
| **Contact Us** | ✅ Updated 02/03 | Meta title + description added (id: 57) |
| **History** | ⚠️ Check if needed | Verify in navigation |
---

# Product Pages (200+ SKUs)

## Overall Strategy

**Pattern:** Review and update as they come up. Each product page should have:
- ✅ Product JSON-LD with absolute URLs (FIXED 02/03/26)
- ✅ Correct GTIN (if available) or empty (FIXED 02/03/26)
- ✅ Meta title and description
- ✅ Brand schema
- ✅ Availability/pricing
- ✅ Canonical URL (production domain)

---



### 3. Internal Linking
- [ ] Cross-link cleaning solutions from every industry page
- [ ] Link accessories from product pages
- [ ] Create "related products" sections

---

## Implementation Priority Order

| Priority | Task | Estimated Impact | Effort |
|----------|------|------------------|--------|
| 1 | Expand `/sonicators` page with FAQ + schema | 🔥 High (43k impressions) | Low |
| 2 | Add FAQ blocks to top 5 categories | 🔥 High (rich snippets) | Low |
| 3 | Expand `sonifiers.html` with sonicator keywords | High | Low |
| 4 | Create ultrasonic cleaning solutions hub | Medium | Medium |
| 5 | Add structured data to category pages | Medium | Low |
| 6 | Expand moisture analyzer FAQs | Medium | Low |
| 7 | Create calibration weights page | Low | Medium |

---

## Notes

- **Generated Content Warning:** Several pages contain AI-generated content that doesn't make sense in context. Review all pages for clarity and remove meaningless phrases.
- **Heat Claims:** All Elma product lines have heat - do not use heat as a differentiator for specific models.
- **Accessory Alignment:** Each industry has specific accessory needs; don't show irrelevant accessories.
- **Elma Solution Sizes (02/09/26 4:55 PM):** Elma solutions are 2.5L / 10L / 25L only. Remove any 5L references in copy (check Salesforce for stocked sizes).

---

# AI Industries Feedback (Added 02/02/26)

**Source: Ai-Industries.md**

1. **Pillar + Industry Pages Model:**
   - Keep the broad /ultrasonic-cleaners/ hub for general commercial intent.
   - Industry pages should target specific verticals (e.g., "ultrasonic cleaning for laboratories").
   - Avoid keyword cannibalization between hub and industry pages.

2. **Strong CTA on Every Industry Page:**
   - Add a clear CTA block near the top and bottom of every industry page.
   - Examples: "Talk to an ultrasonic specialist", "Request a recommendation / quote", "Send us your part + soil + throughput".
   - Use consistent styling (e.g., industry-cta section).

3. ✅ **Heading Structure:**
   - Each industry page should have only one H1 (prefer "Ultrasonic Cleaning for [Industry]").
   - Use H2 for secondary titles or breadcrumbs.

4. **Trust Differentiators:**
   - Add a "Why buy from Tovatech?" section to each industry page.
   - Include proof points: PhD advice, 4,500 customers, in-stock, warranty, etc.
   - Proven history

5. ✅**Consistent Contact Details:**
   - Standardize phone/email contact info across all pages.
   - Avoid confusion by using a single, correct contact number/email.

6. ✅ **Schema parity** *(Completed 02/04/26, Updated 02/05/26)*
    - Audit found home.html and category.html already had full @graph structures
    - **Fixed:** page.html now uses absolute URLs (`{{settings.secure_base_url}}{{page.url}}`)
    - **Fixed:** base.html now includes sitewide Organization + WebSite schema
    - **Fixed (02/05/26):** Created reusable partial `components/common/schema-sitewide.html`
    - **Fixed (02/05/26):** product.html now includes sitewide schema (was missing—PDPs use separate layout)
    - **Fixed (02/05/26):** BreadcrumbList JSON-LD added to `components/common/breadcrumbs.html` (sitewide)
    - All FAQPage schemas validated across category components and industry pages
    - All 19 PDP templates include `{{> components/products/schema}}`
    - ✅ BreadcrumbList *(Now sitewide via breadcrumbs.html)*
    - ✅ CollectionPage *(Already in category.html)*
    - ✅ WebSite/Organization *(Now sitewide via schema-sitewide.html partial)*

**Schema Coverage (02/05/26):**

| Page Type | Organization | WebSite | WebPage | BreadcrumbList | CollectionPage | FAQPage | Product |
|-----------|:------------:|:-------:|:-------:|:--------------:|:--------------:|:-------:|:-------:|
| Home | ✅ | ✅ | ✅ | — | — | — | — |
| Category | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | — |
| Product | ✅ | ✅ | — | ✅ | — | — | ✅ |
| Generic Pages | ✅ | ✅ | ✅ | ✅ | — | ❓ | — |
| Industry Pages | ✅ | ✅ | ✅ | ✅ | — | ✅ | — |

**Bottom Line:**
- The new hub + industry page approach is correct.
- Each industry page should have: a clear CTA, clean heading hierarchy, strong internal linking, and Tovatech differentiators.

---

_Last updated: February 20, 2026 10:59 AM CST_

Legacy brainstorming lines removed. Use `OurVoice.md` as the source of truth for brand voice, pricing-positioning language, and recommendation policy.
