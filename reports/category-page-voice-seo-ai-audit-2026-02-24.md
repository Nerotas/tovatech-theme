# Category Page Audit: Voice, SEO, and AI Parse Readiness

Date: 2026-02-24  
Scope: Open category component files only. No template or content updates were made in this audit.

## Scoring System Methodology (For Stakeholders)
This audit references the same scoring framework used in our findability gate and comparison reports.

### What the Score Is
1. A custom internal KPI used to prioritize SEO/AEO implementation work before launch.
2. A 100-point composite score: `SEO max 60 + AEO max 40`.
3. A repeatable engineering score, not a direct proxy for Google rank position.

### What Is Widely Accepted vs Custom
1. Widely accepted signals:
   - Title/meta quality and length control
   - Single-H1 integrity
   - Canonical and indexability checks
   - Internal linkability
   - Structured data presence/quality
   - Clear answer-oriented content blocks for extraction
2. Custom elements in our model:
   - Exact point weights (for example, FAQ schema weighting)
   - Composite threshold targets used in our gate
   - Business-priority page set (`money pages`) used for stricter checks

### Why This Method Is Defensible
1. Transparent: all signals and thresholds are explicit in code and reports.
2. Deterministic: same input yields same output, enabling stable before/after comparisons.
3. Actionable: each scoring gap maps to a specific page-level fix.
4. Business-aligned: balances foundational crawlability SEO with AI answer extractability.

### Known Limits
1. This score does not predict exact organic ranking positions.
2. It does not model external authority factors (backlinks, competitors, SERP volatility).
3. It should be paired with post-launch Search Console and analytics performance data.

## Files Reviewed
- `tovatech-theme/templates/components/category/ultrasonic-cleaners.html`
- `tovatech-theme/templates/components/category/steam-jet-dryers.html`
- `tovatech-theme/templates/components/category/flammable-solvents/sol-xp.html`
- `tovatech-theme/templates/components/category/flammable-solvents/elmasolvex.html`
- `tovatech-theme/templates/components/category/flammable-solvents/beaker-kit.html`

## Summary Chart
| Page | Voice Fit | SEO | AI Parse Ready | Alignment | Suggested Fixes |
|---|---|---|---|---|---|
| `tovatech-theme/templates/components/category/ultrasonic-cleaners.html` | Mostly aligned | Partial | Partial-High | Partial | Fix flammable-solvent link consistency (`:722-730`); fix ItemList URLs (`:881-907`) to match actual routes (`:507-570`); verify/remove xtra TT mentions if discontinued (`:565`, `:896`); replace `href="#"` chat fallback (`:917-918`). |
| `tovatech-theme/templates/components/category/steam-jet-dryers.html` | Mostly aligned | Needs work | Partial | Partial | Add FAQ + FAQ schema (none currently); add internal resources; replace unscoped claim "Industry-best" (`:52`); reduce heavy inline styling for cleaner machine parsing (`:1-146`). |
| `tovatech-theme/templates/components/category/flammable-solvents/sol-xp.html` | Strong | Strong (minor risks) | High | Mostly aligned | Remove duplicate-H1 risk (`sol-xp.html:46` + page H1 in `tovatech-theme/templates/pages/category.html:622`); remove emoji labels for cleaner parse (`sol-xp.html:65`, `sol-xp.html:117`); consolidate duplicate warning blocks (`sol-xp.html:48`, `sol-xp.html:64-68`). |
| `tovatech-theme/templates/components/category/flammable-solvents/elmasolvex.html` | Good | Good-Partial | High | Mostly aligned | Add concise keyworded hero/intro (content starts at `:45` and hero CSS appears unused at `:3-5`); add image + alt text; remove unused hero CSS for cleaner parsing. |
| `tovatech-theme/templates/components/category/flammable-solvents/beaker-kit.html` | Mostly aligned | Partial | Partial-High | Partial | Fix grammar typo in FAQ and schema (`:139-140`, `:163`): "an flammable-solvent-cleaning"; add stronger keyworded top intro/hero (content starts at `:44`); keep FAQ/schema wording in sync after correction. |

## Key Findings
1. Grammar typo appears in both visible FAQ and JSON-LD schema in `tovatech-theme/templates/components/category/flammable-solvents/beaker-kit.html:139`, `tovatech-theme/templates/components/category/flammable-solvents/beaker-kit.html:140`, and `tovatech-theme/templates/components/category/flammable-solvents/beaker-kit.html:163`.
2. ItemList JSON-LD URLs in `tovatech-theme/templates/components/category/ultrasonic-cleaners.html:881-907` do not align with linked category paths used in content cards (`:507-570`).
3. Potential duplicate-H1 condition for SOL XP from component heading in `tovatech-theme/templates/components/category/flammable-solvents/sol-xp.html:46` plus base category template heading in `tovatech-theme/templates/pages/category.html:622`.

## Notes
- Category-level JSON-LD and page-level H1 are rendered in `tovatech-theme/templates/pages/category.html:553-587` and `tovatech-theme/templates/pages/category.html:622`.
- This report evaluates on-page component content quality and parse readiness, not live indexation performance metrics.

## Status Update (Post-Fix)
The three original key findings above have been corrected in template code:
1. Grammar fix applied in `tovatech-theme/templates/components/category/flammable-solvents/beaker-kit.html` (`:139-140`, `:163`).
2. ItemList schema URLs aligned in `tovatech-theme/templates/components/category/ultrasonic-cleaners.html` (`:881-906`).
3. Duplicate-H1 risk removed in `tovatech-theme/templates/components/category/flammable-solvents/sol-xp.html` (component now uses `h2` in hero).

## Elmasonic Line SEO/AI Re-Evaluation (Direct Answer Standard)
Goal: prioritize extractable answers and practical SEO/AI pullability, not a strict question-heading format.

### Evaluation Standard Used
1. A clear line identifier near the top of the page.
2. A concise paragraph that explains what the line is, who it is for, and why it is used.
3. Claims and language that stay concrete and supportable.
4. Optional: visible Q/A + FAQ schema for additional answer-engine signals.

### Elmasonic Files Reviewed
- `tovatech-theme/templates/components/category/elmasonic-e-plus.html`
- `tovatech-theme/templates/components/category/elmasonic-select.html`
- `tovatech-theme/templates/components/category/elmasonic-pline.html`
- `tovatech-theme/templates/components/category/elmasonic-xtra-tt.html`
- `tovatech-theme/templates/components/category/elmasonic-xtra-st.html`
- `tovatech-theme/templates/components/category/elmasonic-xtra.html`
- `tovatech-theme/templates/components/category/elmasonic-sieve-cleaning.html`

### Elmasonic Summary Chart (Updated)
| Line Page | Direct Answer Paragraph | Voice Fit | SEO/AI Pullability | Suggested Fixes |
|---|---|---|---|---|
| `tovatech-theme/templates/components/category/elmasonic-e-plus.html` | Present (`:190`) | Mostly aligned | Good | Tighten paragraph length for cleaner extraction and remove filler claims; optional single visible Q/A + `FAQPage` schema. |
| `tovatech-theme/templates/components/category/elmasonic-select.html` | Present (`:182`) | Strong | High | No structural change required; optional visible Q/A + `FAQPage` schema for richer AI quoting. |
| `tovatech-theme/templates/components/category/elmasonic-pline.html` | Present (`:219`) | Partial | Good | Sharpen headline to line-specific keyword phrasing; optional visible Q/A + schema. |
| `tovatech-theme/templates/components/category/elmasonic-xtra-tt.html` | Present (`:185`) | Strong | High | No required structure change; optional visible Q/A + `FAQPage` schema. |
| `tovatech-theme/templates/components/category/elmasonic-xtra-st.html` | Present (`:185`) | Strong | High | No required structure change; optional visible Q/A + `FAQPage` schema. |
| `tovatech-theme/templates/components/category/elmasonic-xtra.html` | Present (`:189`) | Mostly aligned | Good | Consider removing time-sensitive phrasing like "new"; optional visible Q/A + `FAQPage` schema. |
| `tovatech-theme/templates/components/category/elmasonic-sieve-cleaning.html` | Present (`:187`) | Strong | Good-High | Shorten long summary into tighter 2-4 sentence block for easier extraction; optional visible Q/A + schema. |

### Cross-Line Findings (Elmasonic, Updated)
1. All 7 Elmasonic line pages already include a top-level descriptive paragraph in the hero area, which satisfies the core AI pullability requirement.
2. None of the 7 currently include `FAQPage` JSON-LD; this is optional but beneficial when paired with visible Q/A text.
3. Main quality gaps are editorial, not structure: overly long summaries in some pages (`elmasonic-e-plus.html:190`, `elmasonic-sieve-cleaning.html:187`), and occasional marketing-heavy phrasing.

### Practical Standard Going Forward (Elmasonic)
1. Keep the existing line heading format.
2. Keep one concise, concrete summary paragraph near the top (2-4 sentences).
3. If desired, place one short visible question directly above that paragraph and map it to `FAQPage` JSON-LD.

## Industries Page Re-Evaluation (Sandbox)
Date: 2026-02-24  
Scope: `sandbox-for-page-builder/industries/*.html` (excluding `DNU/`).

### Industries Summary Chart (Updated)
| Page | Voice Fit | SEO | AI Parse Ready | Alignment | Suggested Fixes |
|---|---|---|---|---|---|
| `sandbox-for-page-builder/industries/landing-page.html` | Strong | Partial | Good | Partial | Add `WebPage` or `ItemList` JSON-LD; optional one-sentence direct answer block under H1. |
| `sandbox-for-page-builder/industries/aerospace-defense.html` | Mostly aligned | Good | High | Mostly aligned | Scope/soften compliance-style claim language in lead copy (`aerospace-defense.html:15-16`). |
| `sandbox-for-page-builder/industries/automotive-powertrain.html` | Strong | Good | High | Mostly aligned | No structural change required. |
| `sandbox-for-page-builder/industries/electronics-pcb.html` | Strong | Good | High | Mostly aligned | Minor copy polish for clarity in top statement (`electronics-pcb.html:5`). |
| `sandbox-for-page-builder/industries/firearms.html` | Partial | Good | High | Partial | Rebalance audience language toward professional buyers (`firearms.html:316-321`). |
| `sandbox-for-page-builder/industries/industrial-mro.html` | Strong | Good | High | Mostly aligned | No structural change required. |
| `sandbox-for-page-builder/industries/laboratory-research.html` | Strong | Good | High | Mostly aligned | No structural change required. |
| `sandbox-for-page-builder/industries/medical-device-manufacturing.html` | Mostly aligned | Good | Good | Partial | Strengthen short lead with validation/process-control context (`medical-device-manufacturing.html:16`). |
| `sandbox-for-page-builder/industries/medical-instrument-cleaning.html` | Strong | Good | High | Mostly aligned | No structural change required. |
| `sandbox-for-page-builder/industries/optics-photonics.html` | Strong | Good | High | Mostly aligned | No structural change required. |
| `sandbox-for-page-builder/industries/pharmaceutical-biotech.html` | Strong | Partial | High | Partial | Fix likely broken xtra ST path (`pharmaceutical-biotech.html:48`); standardize phone format if desired (`:58`). |
| `sandbox-for-page-builder/industries/plastics-injection-molding.html` | Strong | Good | High | Mostly aligned | No structural change required. |
| `sandbox-for-page-builder/industries/precision-machining-tooling.html` | Strong | Good | High | Mostly aligned | No structural change required. |

### Industries Key Findings (Updated)
1. Under the direct-answer standard, the industry detail pages are generally strong: each starts with a clear industry statement plus lead paragraph near the top.
2. All 12 industry detail pages include visible FAQ content and `FAQPage` schema, which is already good answer-engine support.
3. Main remaining issues are page-specific quality fixes, not format issues:
   - `sandbox-for-page-builder/industries/pharmaceutical-biotech.html:48` likely path inconsistency.
   - `sandbox-for-page-builder/industries/firearms.html:316-321` audience voice drift.
   - `sandbox-for-page-builder/industries/landing-page.html` currently has no structured data block.

### FAQ/Schema Note for Current Strategy
If you add a short visible question directly above the existing descriptive paragraph, that can be treated as a valid FAQ entry when:
1. The same Q/A is visible to users on-page.
2. The `FAQPage` JSON-LD mirrors that visible Q/A.
3. The answer is direct and concise (not buried in long marketing copy).

## /ultrasonic-cleaners/ Migration Comparison (OLD SITE vs New Render)
Date: 2026-02-24  
Scope: Compare exported renders for `/ultrasonic-cleaners/` from old site vs new site.

### Files Compared
- `tovatech-theme/exports/Ultrasonic Cleaners for Lab & Industrial Cleaning _ Tovatech_OLD_SITE.html`
- `tovatech-theme/exports/Ultrasonic Cleaners _ Lab, Service, Industrial _ Tovatech.html`
- `tovatech-theme/templates/components/category/ultrasonic-cleaners.html`

### SEO/AEO/AI Scorecard
| Dimension | OLD SITE | New Render | Direction | Notes |
|---|---|---|---|---|
| Title + meta targeting | Good | Good-Strong | Better | New title/meta are tighter to current category intent (`..._OLD_SITE.html:11-13` vs `...Industrial _ Tovatech.html:543-545`). |
| Social metadata (OG/Twitter) | Strong | Partial/Unknown in render | Worse | Old render includes OG/Twitter tags (`..._OLD_SITE.html:14-27`); not present in this new export head snippet. |
| Core structured data | Good | Good (with issue) | Slightly Better | Both have WebPage/Collection/Breadcrumb; new adds richer schema but breadcrumb has duplicate "Home" node (`...Industrial _ Tovatech.html:567-569`). |
| FAQ extractability (visible Q/A) | Medium | High | Better | Old has long educational block (`..._OLD_SITE.html:885-922`); new has concise FAQ cards (`...Industrial _ Tovatech.html:4247-4306`). |
| FAQ schema (`FAQPage`) | Missing | Present | Better | Missing on old; present on new (`...Industrial _ Tovatech.html:4313-4417`). |
| Product-line schema (`ItemList`) | Missing | Present | Better | Missing on old; present on new (`...Industrial _ Tovatech.html:4418-4457`). |
| Internal navigation by use-case/line | Medium | High | Better | New has clearer line and industry card architecture for crawl paths (`tovatech-theme/templates/components/category/ultrasonic-cleaners.html:490-694`). |
| AI answer pullability | Medium | High | Better | New content is modular and answer-first vs old long-form mixed blocks (`..._OLD_SITE.html:885-922`). |
| Heading integrity | Better | Regressed | Worse | New render currently has duplicate H1: page H1 + benchtop hero H1 (`...Industrial _ Tovatech.html:2523`, `...Industrial _ Tovatech.html:2801`). |

### Key Findings
1. New page is materially better for AEO/AI extraction due visible FAQs + `FAQPage` + `ItemList` schema (`...Industrial _ Tovatech.html:4247-4457`).
2. There is a major regression in the new render: a Benchtop hero widget is injected on the root `/ultrasonic-cleaners/` page, creating duplicate H1 and mixed intent (`...Industrial _ Tovatech.html:2599-2801`).
3. New breadcrumb JSON-LD includes duplicate "Home" entries, which should be corrected for cleaner schema quality (`...Industrial _ Tovatech.html:567-569`).
4. Old page had richer OG/Twitter metadata in the exported head (`..._OLD_SITE.html:14-27`); verify parity on production BigCommerce output.

### Priority Fixes (Recommended)
1. Fix root category hero/widget mapping so `/ultrasonic-cleaners/` shows the ultrasonic-cleaners hero, not the benchtop hero (`...Industrial _ Tovatech.html:2599-2801`).
2. Enforce single-H1 on the rendered page: keep category page H1, convert hero heading to H2 or body copy on the widget.
3. Correct duplicated breadcrumb list item in JSON-LD (`...Industrial _ Tovatech.html:567-569`).
4. Verify/add OG and Twitter meta parity for social previews on live BigCommerce output.

### Bottom Line
The new `/ultrasonic-cleaners/` implementation is stronger than OLD SITE for SEO+AEO+AI overall, but it should be treated as **not fully production-clean** until the root hero/H1 regression and breadcrumb schema duplication are fixed.

### Post-Fix Status (2026-02-24)
1. Root `/ultrasonic-cleaners/` header widget was re-applied to the correct ultrasonic-cleaners widget UUID (`469cea49-1a8d-435e-a0ae-9bbd92b8dbe7`) from `sandbox-for-page-builder/category-hero-headers/ultrasonic-cleaners.html`.
2. Breadcrumb JSON-LD generation was patched to remove duplicate Home entries in `tovatech-theme/templates/pages/category.html`.

### Migration Fix Status Update (2026-02-24, Re-check)
| Priority Fix | Status | Verification |
|---|---|---|
| Fix root category hero/widget mapping on `/ultrasonic-cleaners/` | Completed | Dry-run header sync shows `header:ultrasonic-cleaners` unchanged on widget `469cea49-1a8d-435e-a0ae-9bbd92b8dbe7`, mapped to `sandbox-for-page-builder/category-hero-headers/ultrasonic-cleaners.html` (which uses `h2`, not `h1`). |
| Enforce single-H1 on rendered root page | Completed (source + widget level) | Root hero file uses `h2` (`sandbox-for-page-builder/category-hero-headers/ultrasonic-cleaners.html`), while page template provides canonical category `h1` in `tovatech-theme/templates/pages/category.html`. |
| Correct duplicated breadcrumb list item in JSON-LD | Completed | Breadcrumb JSON-LD now iterates `breadcrumbs` once in `tovatech-theme/templates/pages/category.html:572-579`; no hardcoded duplicate Home entry remains in template. |
| Verify/add OG and Twitter meta parity | Open (deferred) | Still deferred per social rollout decision. |

### Render Export Note
The file `tovatech-theme/exports/Ultrasonic Cleaners _ Lab, Service, Industrial _ Tovatech.html` still contains the old duplicate-H1 and duplicate Home breadcrumb evidence (`:2801`, `:567-568`), indicating it is a pre-fix export snapshot rather than current render output.  
Action: regenerate a fresh `/ultrasonic-cleaners/` export to confirm live-render parity.

## Additional Open File Evaluation (2026-02-24)
Scope: User-opened category component files not previously charted in this audit.

### Files Reviewed
- `tovatech-theme/templates/components/category/accessories.html`
- `tovatech-theme/templates/components/category/cleaner-solutions.html`
- `tovatech-theme/templates/components/category/cta-section.html`
- `tovatech-theme/templates/components/category/digital-scales.html`
- `tovatech-theme/templates/components/category/shiraclean.html`

### Summary Chart
| File | Voice Fit | SEO | AI Parse Ready | Alignment | Suggested Fixes |
|---|---|---|---|---|---|
| `tovatech-theme/templates/components/category/accessories.html` | Strong | Good | Good-High | Mostly aligned | Add one concise top intro sentence before first section (`accessories.html:27-29`) so answer engines can extract category purpose faster. |
| `tovatech-theme/templates/components/category/cleaner-solutions.html` | Mostly aligned | Good-Partial | Good | Partial | Remove orphan asterisk in lead copy (`cleaner-solutions.html:309`); standardize `MSDS` to `SDS` (`cleaner-solutions.html:357`); consider replacing duplicated guidance block (`cleaner-solutions.html:333-341` vs `cleaner-solutions.html:347-374`) with tighter copy. |
| `tovatech-theme/templates/components/category/cta-section.html` | Neutral/Reusable | N/A (partial) | N/A (partial) | Aligned | Keep as utility partial; optional: add class-based styling and `:focus-visible` state for CTA link (`cta-section.html:1-4`) to improve accessibility consistency. |
| `tovatech-theme/templates/components/category/digital-scales.html` | Mostly aligned | Partial | Partial-Good | Partial | Replace component H1 with H2 to avoid duplicate-H1 with page template (`digital-scales.html:34`); replace `href="#"` chat links (`digital-scales.html:37`, `digital-scales.html:143`) with valid chat trigger/link. |
| `tovatech-theme/templates/components/category/shiraclean.html` | Strong | Good-Partial | Good | Mostly aligned | Add short FAQ block + `FAQPage` schema for extraction support (no FAQ currently); optional CTA section after model table (`shiraclean.html:82-130`) for conversion path. |

### Key Findings (Additional Files)
1. `tovatech-theme/templates/components/category/digital-scales.html:34` likely creates a duplicate H1 because category pages already render an H1 in `tovatech-theme/templates/pages/category.html:622`.
2. `tovatech-theme/templates/components/category/digital-scales.html:37` and `tovatech-theme/templates/components/category/digital-scales.html:143` use `href="#"` chat links, which weakens UX/SEO crawl quality and should be converted to a real chat action pattern.
3. `tovatech-theme/templates/components/category/cleaner-solutions.html:309` includes an orphan `*` with no corresponding note, reducing clarity for users and extraction systems.
4. `tovatech-theme/templates/components/category/cleaner-solutions.html:357` uses `MSDS` while the same file uses `SDS` terminology elsewhere (`cleaner-solutions.html:339`); standardize wording.

## Additional Open File Evaluation: Kits Pages (2026-02-24)
Scope: User-opened kit category component files.

### Files Reviewed
- `tovatech-theme/templates/components/category/ultrasonic-cleaners/gun-cleaning-kits.html`
- `tovatech-theme/templates/components/category/ultrasonic-cleaners/kits.html`
- `tovatech-theme/templates/components/category/ultrasonic-cleaners/liposomal-kits.html`

### Summary Chart
| File | Voice Fit | SEO | AI Parse Ready | Alignment | Suggested Fixes |
|---|---|---|---|---|---|
| `tovatech-theme/templates/components/category/ultrasonic-cleaners/gun-cleaning-kits.html` | Strong | Good-Partial | Good | Mostly aligned | Add short visible FAQ section + `FAQPage` schema (none currently); remove or re-enable commented hero block with heading strategy (`gun-cleaning-kits.html:31-37`). |
| `tovatech-theme/templates/components/category/ultrasonic-cleaners/kits.html` | Strong | Good-Partial | Good | Mostly aligned | Add lightweight FAQ + schema for extractable answers; remove unused commented hero markup/CSS if intentionally disabled (`kits.html:36-46`). |
| `tovatech-theme/templates/components/category/ultrasonic-cleaners/liposomal-kits.html` | Mostly aligned | Good-Partial | Good | Mostly aligned | Add concise FAQ + schema to improve AI pullability; remove unused commented hero block (`liposomal-kits.html:31-37`); normalize internal URL slash style for consistency (`liposomal-kits.html:81`). |

### Key Findings (Kits Pages)
1. None of the three kit pages currently include `FAQPage` or other page-level JSON-LD in-component, which is a missed AEO opportunity for direct answer extraction.
2. All three files retain commented-out hero blocks containing `<h1>` plus related CSS (`gun-cleaning-kits.html:31-37`, `kits.html:36-46`, `liposomal-kits.html:31-37`), adding dead markup/style complexity.
3. Minor URL consistency issue: at least one internal product URL omits trailing slash where neighboring links use it (`liposomal-kits.html:81`).

## PDP Accessory Templates Evaluation (2026-02-24)
Scope: User-opened accessory PDP templates and their paired product-view partials.

### Files Reviewed
- `tovatech-theme/templates/pages/products/accessories/product-mute-boxes.html`
- `tovatech-theme/templates/pages/products/accessories/product-mats.html`
- `tovatech-theme/templates/pages/products/accessories/product-drying-units.html`
- `tovatech-theme/templates/pages/products/accessories/product-covers.html`
- `tovatech-theme/templates/pages/products/accessories/product-beakers.html`
- `tovatech-theme/templates/components/products/product-view.html`
- `tovatech-theme/templates/components/products/product-views/mute-boxes-product-view.html`
- `tovatech-theme/templates/components/products/schema.html`

### Template Pair Mapping
| PDP page template | Product-view partial used | Notes |
|---|---|---|
| `tovatech-theme/templates/pages/products/accessories/product-mute-boxes.html:411` | `tovatech-theme/templates/components/products/product-views/mute-boxes-product-view.html` | Custom mute-box PDP view with line-specific highlights/fits data. |
| `tovatech-theme/templates/pages/products/accessories/product-mats.html:412` | `tovatech-theme/templates/components/products/product-view.html` | Uses shared/default product view partial. |
| `tovatech-theme/templates/pages/products/accessories/product-drying-units.html:411` | `tovatech-theme/templates/components/products/product-view.html` | Uses shared/default product view partial. |
| `tovatech-theme/templates/pages/products/accessories/product-covers.html:410` | `tovatech-theme/templates/components/products/product-view.html` | Uses shared/default product view partial. |
| `tovatech-theme/templates/pages/products/accessories/product-beakers.html:410` | `tovatech-theme/templates/components/products/product-view.html` | Uses shared/default product view partial. |

### Summary Chart
| File | Voice Fit | SEO | AI Parse Ready | Alignment | Suggested Fixes |
|---|---|---|---|---|---|
| `tovatech-theme/templates/pages/products/accessories/product-mute-boxes.html` | Strong | Good | Good-Partial | Mostly aligned | Add one concise visible Q/A above features and mirror it in FAQ schema to improve answer extraction (`product-mute-boxes.html:433-465`). |
| `tovatech-theme/templates/pages/products/accessories/product-mats.html` | Mostly aligned | Good | Partial-Good | Partial | Add direct-answer block for line intent and optional FAQ schema (`product-mats.html:434-466`); keep fallback copy from becoming primary content if product descriptions are missing (`product-mats.html:483-487`). |
| `tovatech-theme/templates/pages/products/accessories/product-drying-units.html` | Mostly aligned | Good | Partial-Good | Partial | Add direct-answer block and optional FAQ schema (`product-drying-units.html:433-465`); tighten feature language to application outcomes. |
| `tovatech-theme/templates/pages/products/accessories/product-covers.html` | Mostly aligned | Partial-Good | Partial-Good | Partial | Align docs/download behavior with other accessory PDP templates (`product-covers.html:410-420` vs `product-mats.html:414-427`). |
| `tovatech-theme/templates/pages/products/accessories/product-beakers.html` | Mostly aligned | Good | Partial-Good | Partial | Add direct-answer block and optional FAQ schema (`product-beakers.html:432-464`); ensure product descriptions are populated so fallback text is not shown (`product-beakers.html:481-485`). |

### Key Findings (Accessory PDP Batch)
1. None of these five PDP templates provide a visible direct-answer Q/A block or `FAQPage` schema; current schema include is product-only (`tovatech-theme/templates/components/products/schema.html:1-61`), which is valid but leaves AEO extraction opportunity on the table.
2. `tovatech-theme/templates/pages/products/accessories/product-covers.html` is inconsistent with the other four templates by omitting `{{> components/products/has-docs}}` and a conditional downloads tab/section (`product-covers.html:410-420`), while comparable templates include this pattern (`product-mats.html:414-427`, `product-mats.html:513-517`).
3. Shared inline CSS/JS is duplicated across all five PDP page templates (for example `product-mute-boxes.html:1-407`, `product-mats.html:1-408`, `product-drying-units.html:1-407`, `product-covers.html:1-406`, `product-beakers.html:1-406`), increasing maintenance risk and making consistency updates error-prone.

## Prioritized Fix Backlog (Working List)
Use this as the active implementation queue. Status should be updated in-place as fixes are completed.

| Priority | Status | Recommended Fix | Primary Files |
|---|---|---|---|
| P1 | Completed | Fix likely broken internal path for xtra ST link on pharma/biotech industry page. | `sandbox-for-page-builder/industries/pharmaceutical-biotech.html` |
| P1 | Completed | Remove duplicate-H1 risk on digital scales category component. | `tovatech-theme/templates/components/category/digital-scales.html`, `tovatech-theme/templates/pages/category.html` |
| P1 | Completed | Replace `href="#"` placeholder chat links with valid chat trigger/link pattern. | `tovatech-theme/templates/components/category/digital-scales.html`, `tovatech-theme/templates/components/category/ultrasonic-cleaners.html` |
| P2 | Completed | Add concise direct-answer Q/A block + matching `FAQPage` schema to accessory PDP batch. | `tovatech-theme/templates/pages/products/accessories/product-mute-boxes.html`, `tovatech-theme/templates/pages/products/accessories/product-mats.html`, `tovatech-theme/templates/pages/products/accessories/product-drying-units.html`, `tovatech-theme/templates/pages/products/accessories/product-covers.html`, `tovatech-theme/templates/pages/products/accessories/product-beakers.html` |
| P2 | Completed | Align covers PDP docs/download behavior with other accessory PDPs (`has-docs` + conditional downloads tab/section). | `tovatech-theme/templates/pages/products/accessories/product-covers.html` |
| P2 | Completed | Add lightweight FAQ + `FAQPage` schema to kits pages for extractable answers. | `tovatech-theme/templates/components/category/ultrasonic-cleaners/gun-cleaning-kits.html`, `tovatech-theme/templates/components/category/ultrasonic-cleaners/kits.html`, `tovatech-theme/templates/components/category/ultrasonic-cleaners/liposomal-kits.html` |
| P2 | Completed | Add structured data (`WebPage`/`ItemList`) to industries landing page. | `sandbox-for-page-builder/industries/landing-page.html` |
| P2 | Completed | Add FAQ + schema support on pages flagged as weaker for AEO pullability. | `tovatech-theme/templates/components/category/steam-jet-dryers.html`, `tovatech-theme/templates/components/category/shiraclean.html` |
| P2 | Completed | Raise `/blog/` SEO score by setting an optimized blog index title + meta description and adding `CollectionPage`/`ItemList` JSON-LD. | `tovatech-theme/templates/layout/base.html`, `tovatech-theme/templates/pages/blog.html` |
| P3 | Completed | Standardize terminology and copy quality in cleaner solutions (`MSDS` vs `SDS`, orphan `*`). | `tovatech-theme/templates/components/category/cleaner-solutions.html` |
| P3 | Completed | Remove dead/commented hero blocks and normalize trailing slash URL consistency in kits templates. | `tovatech-theme/templates/components/category/ultrasonic-cleaners/gun-cleaning-kits.html`, `tovatech-theme/templates/components/category/ultrasonic-cleaners/kits.html`, `tovatech-theme/templates/components/category/ultrasonic-cleaners/liposomal-kits.html` |
| P4 | Open | Verify/restore OG + Twitter metadata parity for live `/ultrasonic-cleaners/` render (deferred: social profiles not active yet). | `tovatech-theme/templates/pages/category.html` (and active head/meta partials) |
| P4 | Completed | Refactor duplicated accessory PDP inline CSS/JS into shared partial/asset to reduce drift risk. | `tovatech-theme/templates/components/products/accessory-pdp-shared.html`, `tovatech-theme/templates/pages/products/accessories/product-mute-boxes.html`, `tovatech-theme/templates/pages/products/accessories/product-mats.html`, `tovatech-theme/templates/pages/products/accessories/product-drying-units.html`, `tovatech-theme/templates/pages/products/accessories/product-covers.html`, `tovatech-theme/templates/pages/products/accessories/product-beakers.html` |

### Re-Evaluation Readiness
When the backlog is complete, run a full second-pass audit against all previously reviewed pages and compare:
1. Voice alignment against `OurVoice.md`.
2. SEO/AEO parseability (visible answer blocks, schema parity, heading integrity, internal links).
3. Render consistency between template intent and exported output.

### Inputs Needed for Second Evaluation
1. Fresh exported rendered HTML for each high-priority page group (category pages, industries pages, and accessory PDPs) after fixes are applied.
2. Confirmation of any active widget UUID changes for category headers/heroes so render mismatches are interpreted correctly.
3. Confirmation of preferred chat-link implementation pattern (`href` URL vs JS trigger selector) to validate placeholder-link fixes consistently.

## Second-Pass Re-Evaluation (Post P1-P4)
Date: 2026-02-24  
Scope: Re-check implemented P1-P4 items in template code and sandbox page-builder sources.

### Re-Evaluation Summary
| Area | Result | Notes |
|---|---|---|
| Core key findings (original top 3) | Verified fixed | Beaker grammar/schema sync, ultrasonic ItemList path alignment, SOL XP component heading level all remain corrected. |
| P1 items | Verified fixed | Pharma xtra ST link corrected, digital-scales heading/chat updates present, ultrasonic cleaner chat fallback no longer `href="#"`. |
| P2 items | Verified fixed | FAQ + `FAQPage` added to kits and accessory PDP templates; covers PDP now aligned to docs/download behavior; industries landing includes `WebPage` + `ItemList` + FAQ schema. |
| P3 items | Verified fixed | Cleaner solutions terminology now standardized (`SDS`, `SDS formerly MSDS`), orphan `*` removed, kits dead/commented hero blocks removed in active templates. |
| P4 refactor item | Verified fixed | Shared accessory PDP partial in use across all five accessory PDP page templates. |
| P4 social metadata item | Still open (deferred) | OG/Twitter parity remains deferred by business decision (social not active). |

### Evidence Spot-Checks
1. Digital scales now uses component `h2` and valid Olark-aware chat links in `tovatech-theme/templates/components/category/digital-scales.html:34` and `tovatech-theme/templates/components/category/digital-scales.html:37`.
2. Ultrasonic cleaner ItemList URLs match visible card routes in `tovatech-theme/templates/components/category/ultrasonic-cleaners.html:507` and `tovatech-theme/templates/components/category/ultrasonic-cleaners.html:881`.
3. Ultrasonic cleaner CTA chat path now uses `/contact-us/` with Olark expand in `tovatech-theme/templates/components/category/ultrasonic-cleaners.html:917`.
4. Beaker grammar and FAQ schema text remain aligned in `tovatech-theme/templates/components/category/flammable-solvents/beaker-kit.html:139` and `tovatech-theme/templates/components/category/flammable-solvents/beaker-kit.html:163`.
5. SOL XP heading remains non-H1 in component (no duplicate-H1 trigger from component) at `tovatech-theme/templates/components/category/flammable-solvents/sol-xp.html:48`.
6. Breadcrumb JSON-LD no longer hardcodes a duplicate home node and now iterates breadcrumb list cleanly in `tovatech-theme/templates/pages/category.html:572`.
7. Industries landing now includes intro + structured data blocks in `sandbox-for-page-builder/industries/landing-page.html:196` and `sandbox-for-page-builder/industries/landing-page.html:326`.
8. Pharma page xtra ST path is corrected in `sandbox-for-page-builder/industries/pharmaceutical-biotech.html:48`.
9. Kits pages now include visible FAQ + `FAQPage` schema in `tovatech-theme/templates/components/category/ultrasonic-cleaners/kits.html:136`, `tovatech-theme/templates/components/category/ultrasonic-cleaners/kits.html:150`, `tovatech-theme/templates/components/category/ultrasonic-cleaners/gun-cleaning-kits.html:116`, and `tovatech-theme/templates/components/category/ultrasonic-cleaners/liposomal-kits.html:127`.
10. Accessory PDP quick-answer + FAQ schema pattern is present (example mute boxes) in `tovatech-theme/templates/pages/products/accessories/product-mute-boxes.html:33` and `tovatech-theme/templates/pages/products/accessories/product-mute-boxes.html:155`.
11. Accessory PDP shared partial refactor is active in `tovatech-theme/templates/pages/products/accessories/product-mute-boxes.html:6` and defined in `tovatech-theme/templates/components/products/accessory-pdp-shared.html:1`.

### Remaining / New Low-Priority Items
1. Keep deferred: OG/Twitter parity check on live `/ultrasonic-cleaners/` render (business-deferred).
2. SOL XP still contains an emoji marker in safety copy (`⚠️`) at `tovatech-theme/templates/components/category/flammable-solvents/sol-xp.html:67`; if strict machine-parsing simplicity is preferred, convert to plain text.

### Re-Evaluation Outcome
Template-level P1-P4 work is successfully implemented and stable in code.  
Next validation step should be a render/export pass from the live theme to confirm widget placement and final head/meta output on production-rendered pages.

## Missed File Addendum: Optical Category (2026-02-24)
Scope: Late-added check for `tovatech-theme/templates/components/category/optical.html`.

### Summary Chart
| File | Voice Fit | SEO | AI Parse Ready | Alignment | Suggested Fixes |
|---|---|---|---|---|---|
| `tovatech-theme/templates/components/category/optical.html` | Mostly aligned | Partial | Good-Partial | Partial | Replace duplicate component H1s with H2/H3 structure (`optical.html:51`, `optical.html:59`); replace `href="#"` chat placeholders with Olark/contact pattern (`optical.html:54`, `optical.html:187`); keep FAQ/schema pair as-is (`optical.html:134`, `optical.html:151`). |

### Key Findings
1. Duplicate heading risk is high: the component currently includes two `h1` elements in `tovatech-theme/templates/components/category/optical.html:51` and `tovatech-theme/templates/components/category/optical.html:59`, while category pages already render a page `h1` in `tovatech-theme/templates/pages/category.html`.
2. Chat CTA links use non-functional placeholders (`href="#"`) at `tovatech-theme/templates/components/category/optical.html:54` and `tovatech-theme/templates/components/category/optical.html:187`.
3. FAQ implementation is structurally good: visible FAQ content and matching `FAQPage` JSON-LD are present at `tovatech-theme/templates/components/category/optical.html:134` and `tovatech-theme/templates/components/category/optical.html:151`.

### Backlog Additions
| Priority | Status | Recommended Fix | Primary Files |
|---|---|---|---|
| P1 | Completed | Remove duplicate-H1 risk on optical category component (convert component headings to non-H1 levels). | `tovatech-theme/templates/components/category/optical.html`, `tovatech-theme/templates/pages/category.html` |
| P1 | Completed | Replace optical `href=\"#\"` chat placeholders with valid chat trigger/link pattern. | `tovatech-theme/templates/components/category/optical.html` |

### Optical Post-Fix Status (2026-02-24)
1. Component heading levels were changed from `h1` to `h2` in `tovatech-theme/templates/components/category/optical.html:51` and `tovatech-theme/templates/components/category/optical.html:59`.
2. Chat links were updated from placeholder `#` links to `/contact-us/` + Olark expand fallback in `tovatech-theme/templates/components/category/optical.html:54` and `tovatech-theme/templates/components/category/optical.html:187`.

## Voice-Only Re-Audit (Conversion-First Standard, 2026-02-24)
Scope: Voice-only pass using the updated `OurVoice.md` primary objective (every page should help users find, evaluate, and purchase the right product).

### Voice Evaluation Standard
1. Buyer intent first: content quickly helps users choose a product path.
2. Technical detail supports a purchase decision, not stand-alone education.
3. Conversion path is explicit (shop links, quote/contact, or model recommendation).
4. Language stays practical, outcome-led, and technically credible.

### Voice Summary Chart
| File | Voice Alignment | Conversion Readiness | Voice Notes | Suggested Fixes |
|---|---|---|---|---|
| `tovatech-theme/templates/components/category/flammable-solvents/sol-xp.html` | Strong | High | Clear risk-scoped positioning, application fit, and repeated specialist CTA are aligned with consultative conversion voice. | Keep current structure; optional: add one short value frame tying premium system cost to reduced compliance risk and downtime near hero (`sol-xp.html:48-55`). |
| `tovatech-theme/templates/components/category/optical.html` | Mostly aligned | High (consultative) | Conversion path now uses use-case selector + contact-led recommendation CTAs, which fits current no-live-optics-products state. | Keep consultative CTA model; avoid product search links until optics products are live on-site (`optical.html:73-135`). |
| `tovatech-theme/templates/components/category/cleaner-solutions.html` | Mostly aligned | High | Strong conversion-first chooser now precedes educational detail, improving ecommerce flow. | Keep chooser cards synchronized with active best-selling/priority chemistries (`cleaner-solutions.html:216-241`). |
| `tovatech-theme/templates/pages/products/accessories/product-mute-boxes.html` | Strong | High | Direct-answer + specs + conversion-aware fallback now align with storefront objective. | No immediate voice changes required. |
| `tovatech-theme/templates/pages/products/accessories/product-drying-units.html` | Strong | High | Conversion-aware fallback now keeps buyer momentum when catalog descriptions are missing. | No immediate voice changes required. |

### Voice Findings (Priority)
1. `P1` completed: `tovatech-theme/templates/components/category/optical.html` now includes a use-case selector and explicit recommendation CTAs, implemented as contact-led conversion paths because optics products are not currently live on-site (`optical.html:73-135`).
2. `P1` completed: `tovatech-theme/templates/components/category/cleaner-solutions.html` now starts with a conversion-first chooser before long educational guidance (`cleaner-solutions.html:216-241`).
3. `P2` completed: conversion-forward fallback description copy was added to `tovatech-theme/templates/pages/products/accessories/product-mute-boxes.html:103` and `tovatech-theme/templates/pages/products/accessories/product-drying-units.html:103`.

### Voice Backlog Additions
| Priority | Status | Recommended Fix | Primary Files |
|---|---|---|---|
| P1 | Completed | Add conversion-first “best-fit” selector and recommendation CTAs on optics category page (contact-led because optics products are not live on-site). | `tovatech-theme/templates/components/category/optical.html` |
| P1 | Completed | Add conversion-first “solution chooser” block above long educational guidance. | `tovatech-theme/templates/components/category/cleaner-solutions.html` |
| P2 | Completed | Replace generic missing-description fallback text with conversion-supporting copy on accessory PDPs. | `tovatech-theme/templates/pages/products/accessories/product-mute-boxes.html`, `tovatech-theme/templates/pages/products/accessories/product-drying-units.html` |

## SEO Regressed Pages Tracker (From Live vs New Comparison)
Source snapshot: `tovatech-theme/exports/live-vs-local-seo-aeo-comparison-2026-02-24.csv`  
Filter: rows where `local_seo_score - live_seo_score < 0` (13 rows)

| Path | SEO Delta | Primary Signal | Likely Source | Tracker Status |
|---|---:|---|---|---|
| `/learning-center/how-do-ultrasonic-cleaners-work/` | -5 | Title too short (`titleLen=31`) | Page SEO title/content settings for Learning Center page | Open |
| `/` | -4 | Duplicate H1 (`h1=2`) | Home logo/hero heading structure | Patched in source, pending re-grade |
| `/ultrasonic-cleaners/` | -4 | Duplicate H1 (`h1=2`) | Rendered hero/header widget showing Benchtop H1 | Open |
| `/ultrasonic-cleaners/accessories/` | -4 | Duplicate H1 (`h1=2`) | Rendered hero/header widget (`Accessories for Ultrasonic Cleaners`) | Open |
| `/ultrasonic-cleaners/accessories/beakers-and-supports/` | -4 | Duplicate H1 (`h1=2`) | Accessory subcategory component/widget heading | Patched in source, pending re-grade |
| `/ultrasonic-cleaners/accessories/drying-units/` | -4 | Duplicate H1 (`h1=2`) | Accessory subcategory component/widget heading | Patched in source, pending re-grade |
| `/ultrasonic-cleaners/accessories/lids/` | -4 | Duplicate H1 (`h1=2`) | Accessory subcategory component/widget heading | Patched in source, pending re-grade |
| `/ultrasonic-cleaners/accessories/mats/` | -4 | Duplicate H1 (`h1=2`) | Accessory subcategory component/widget heading | Patched in source, pending re-grade |
| `/ultrasonic-cleaners/accessories/mute-boxes/` | -4 | Duplicate H1 (`h1=2`) | Accessory subcategory component/widget heading | Patched in source, pending re-grade |
| `/ultrasonic-cleaners/accessories/other/` | -4 | Duplicate H1 (`h1=2`) | Accessory subcategory component/widget heading | Patched in source, pending re-grade |
| `/ultrasonic-cleaners/accessories/solid-pans-and-tubs/` | -4 | Duplicate H1 (`h1=2`) | Accessory subcategory component/widget heading | Patched in source, pending re-grade |
| `/ultrasonic-cleaners/accessories/stainless-steel-baskets/` | -4 | Duplicate H1 (`h1=2`) | Accessory subcategory component/widget heading | Patched in source, pending re-grade |
| `/ultrasonic-cleaners/benchtop/` | -4 | Duplicate H1 (`h1=2`) | Benchtop hero/header widget | Patched in source, pending re-grade |

### Batch Actions Applied (Source)
1. Converted homepage and accessory subcategory in-content headings from `h1` to `h2` in:
`tovatech-theme/templates/pages/home.html`,
`tovatech-theme/templates/components/category/accessories/acid-tubs.html`,
`tovatech-theme/templates/components/category/accessories/baskets-pins.html`,
`tovatech-theme/templates/components/category/accessories/beakers.html`,
`tovatech-theme/templates/components/category/accessories/beakers-and-supports.html`,
`tovatech-theme/templates/components/category/accessories/drying-units.html`,
`tovatech-theme/templates/components/category/accessories/lids.html`,
`tovatech-theme/templates/components/category/accessories/mats.html`,
`tovatech-theme/templates/components/category/accessories/mute-boxes.html`,
`tovatech-theme/templates/components/category/accessories/others.html`.
2. Normalized category hero/header sandbox blocks from `h1` to `h2` in:
`sandbox-for-page-builder/category-hero-headers/beaker-kits.html`,
`sandbox-for-page-builder/category-hero-headers/cleaning-with-flammable-solvents.html`,
`sandbox-for-page-builder/category-hero-headers/elmasolvex.html`,
`sandbox-for-page-builder/category-hero-headers/lids.html`,
`sandbox-for-page-builder/category-hero-headers/moisture-analyzers.html`,
`sandbox-for-page-builder/category-hero-headers/solid-pans-and-tubs.html`,
`sandbox-for-page-builder/category-hero-headers/sonicator.html`,
`sandbox-for-page-builder/category-hero-headers/steam-jet-cleaners.html`,
`sandbox-for-page-builder/category-hero-headers/ultrasonic-cleaning-solutions.html`,
`sandbox-for-page-builder/category-hero-headers/ultrasonic-cleaners/benchtop.html`,
`sandbox-for-page-builder/category-hero-headers/ultrasonic-cleaners/accessories/other.html`.

### Next Validation Steps
1. Re-sync updated category header widgets from sandbox into BigCommerce.
2. Re-run `node tovatech-theme/scripts/compare-live-vs-local-seo.js ...` and refresh the regression table.
3. Update the Learning Center page SEO title for `/learning-center/how-do-ultrasonic-cleaners-work/` to remove the short-title penalty.

## Full H1 Audit and Remediation (2026-02-24)
Scope: all current H1 exceptions found in the rendered comparison set and related unmatched high-traffic pages.

### Findings
1. Total H1 exceptions identified: 11 pages (`h1_count=2`).
2. Compared-set H1 exceptions affecting gate score: 7 pages.
3. Money-page exception: `/ultrasonic-cleaners/industrial/`.

### Systematic Fix Method
1. Template-level fixes where duplicate heading lived in theme templates (`/contact-us/`).
2. Widget-level fixes where duplicate heading lived in `category_below_header` or page builder widgets (HPLC, industrial, accessory subcategory pages, about-us hero).
3. Content-page body update for `/about-us/founders/` and `/industries/` from sandbox source files.

### Tracking Artifact
- `tovatech-theme/exports/h1-remediation-audit-2026-02-24.csv`

### Outcome
1. Recheck on all 11 remediated URLs: each now renders exactly one H1.
2. Gate result moved to pass condition for H1:
`G3 H1 Compliance | overall 100.0%, money-page 100%=yes | PASS`

## Blog SEO Fix Addendum (2026-02-24)
Scope: Improve `/blog/` where new-site score lagged live in the comparison report.

### What Was Changed
1. Added a blog-page-specific SEO title in `tovatech-theme/templates/layout/base.html` so `/blog/` lands in the optimal title length band.
2. Added a blog-page-specific meta description in `tovatech-theme/templates/layout/base.html` at optimal length (154 chars).
3. Added `CollectionPage` + `ItemList` JSON-LD in `tovatech-theme/templates/pages/blog.html` for stronger list-page machine parsing.

### Why This Fix
1. `/blog/` was previously missing full points on title/meta length in the scoring model.
2. Blog listing pages perform better in AI extraction when they expose explicit collection/list structured data.

### Validation Snapshot
1. Local `/blog/` now renders:
`<title>Blog - Tovatech | Ultrasonic Cleaning Guides and Lab Tips</title>`
2. First meta description on `/blog/` now renders at 154 characters.
3. Rendered `/blog/` includes `CollectionPage` and `ItemList` schema types.
