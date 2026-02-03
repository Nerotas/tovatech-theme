# iUltrasonic Website Guide & Feedback

**Created:** February 2, 2026
**Last Updated:** February 3, 2026 10:42 AM
**Source Document:** [Google Doc](https://docs.google.com/document/d/1Wz-zRnW_DN7dgSi0_ESgI89x-bB5GLuuIHk6WrsLwjo/edit?tab=t.0#heading=h.s7kng8uo742w)

> **📝 Instructions:** When adding notes to this document, always include the date and time (e.g., "02/02/26 4:30 PM").

---

## Table of Contents

1. [Industry Pages](#industry-pages)
2. [Categories](#categories)
3. [Sub-Categories](#sub-categories)
4. [Learning Center](#learning-center)
5. [Landing Page](#landing-page)
6. [About Us](#about-us)
7. [Product Pages](#product-pages)
8. [Cleaning Solutions Reference](#cleaning-solutions-reference)
9. [Product Reference Quick Guide](#product-reference-quick-guide)
10. [SEO Analysis & Content Gaps](#seo-analysis--content-gaps)

---

# Industry Pages

## Overall Fixes (Apply Across All Pages)

| Issue                         | Description                                            | Action Required                                         |
| ----------------------------- | ------------------------------------------------------ | ------------------------------------------------------- |
| Manufacturing vs. Maintenance | Pages conflate manufacturing and maintenance use cases | Separate content sections or clarify context for each   |
| Cleaner Suggestions           | Product recommendations need review                    | ✅ DONE - Updated with specific products per industry   |
| Cleaning Solvents             | Missing ideal cleaning solvent per industry            | ✅ DONE - Added industry-specific solvent links         |
| Tiering Structure             | Tiered product suggestions are repetitive              | ✅ DONE - Remove tiers, keep suggestion tables only     |
| H1 vs H2 Titles               | BigCommerce auto-renders an H1 for pages               | Decide on H1 strategy (template logic vs content edit) |

> **📋 Resource Available:** A complete cleaning solution reference table exists in
> `tovatech-theme/templates/components/category/cleaner-solutions.html`
> This table maps products → parts → contaminants → dilution ratios.

---

## Industry Pages Updates Log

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
   - 4,500+ Customers
   - In-Stock & Ready (same/next day shipping)
   - Warranty Included (2-year Elmasonic warranty)
3. ✅ **CSS Styling:** Added `.industry-cta-top`, `.why-tovatech`, `.trust-grid`, `.trust-item` to page.html
4. ✅ **Heading Structure:** Verified - each page has single H1 (already correct)
5. ✅ **Standardized Contact:** Phone number 1-877-868-2832 now on every page

**Remaining from AI Feedback (Future Tasks):**
- [ ] Create /sonifiers page (SEO hub for "sonicator" keyword) and redirect /sonicators
- [ ] Add FAQ blocks to category pages
- [ ] Add more internal links between industry pages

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

---

### ✅ Aerospace & Defense

- **Status:** ✅ Updated
- [x] Add cost-saving benefit: "Ultrasonic cleaning substantially reduces manual labor, saving cost"
- [x] Note: MRO (maintenance) content is already included
- [ ] If the spec-driven language feels dense, simplify to: "Because aerospace processes are spec-driven, ultrasonic cleaning helps lock in cycle time, temperature, and chemistry for repeatable, inspection-ready results."
- [ ] Reference idea (blog post): NASA PRC-5001 mentions ultrasonic cleaning
  - https://www.nasa.gov/wp-content/uploads/2023/03/prc-5001-current.pdf

---

### ✅ Automotive & Powertrain

- **Status:** ✅ Updated

**Maintenance Applications - Add specific parts:**

- [x] Carburetors
- [x] Fuel injectors
- [x] Cylinder heads

**Product Recommendations:**

- [x] E Plus → for small parts, small shops
- [x] Shiraclean → for removal of oil from large parts

**Accessories to Remove:**

- [x] Solid pans
- [x] Mats

**Accessories to Add:**

- [x] Dryers

**Content Fix:**

- [x] Remove mentions of "heat" as differentiator for specific Elma models (all Elma lines have heat)
- [x] If keeping both manufacturing + maintenance on this page, add a second intro sentence acknowledging maintenance/restoration (used engine components restored to like-new condition)

---

### ✅ Electronics & PCB

- **Status:** ✅ Reviewed - Minor update needed
- [x] Apply overall fixes - Reviewed: correct solution (A1), appropriate products (P, Select, xtra), relevant accessories (beakers, mats, baskets, drying)
- [x] For higher throughput workflows, replace Elmasonic xtra with Shiraclean
- [x] Remove mention of ESD sensitive workflows (not a specific supported feature)
- [x] Remove mention of segregated chemistry options (generally multi-tank systems)
- [x] Accessories: remove solid pans and tubs (if present)

**FAQ wording (preferred):**
- [x] "Can ultrasonic cleaning be used for PCBs?" → Include reminder to measure the largest board so it fits the tank and basket selected.
- [x] "What solutions are recommended for PCB cleaning?" → Recommend a mild ultrasonic solution that leaves no residue after rinsing (e.g., Elma tec clean A1). Warn: never put a flammable solvent (IPA) directly in the tank unless it has an explosion-proof rating.

---

### ✅ Armory & Gunsmithing (Firearms)

- **Status:** ✅ Updated

**Target Audience:**

- [x] Add suitability for gun clubs and individual gun owners

**Products:**

- [x] Suggest cleaning kits
- [x] Offer E Plus units
- [x] Offer non-Elma units and kits designed specifically for guns
- [x] Units with solid pans are good for lubrication (but NOT Elma tubs)

Gun cleaning kits:
- /benchtop-ultrasonic-gun-cleaning-kit-l-r-hcs-200/
- /sharpertek-handgun-gun-cleaning-system/
- /sharpertek-professional-ultrasonic-gun-cleaning-system/
- /rifle-cleaner-lg-3606-ultrasonic-firearm-cleaning-and-lubricating-system/

**Solutions to Highlight:**

- [x] Gun cleaning solution (GunClean L6)
- [x] Gun lubricating solution (GunLube L5)

**Content to Remove/Fix:**

- [x] "Noise and splash control" - removed, replaced with "Post-cleaning lubrication"
- [x] Review for other generated content that lacks meaning

**Additional Notes:**

- Factory bluing is okay to clean, but not DIY bluing
- Only kit we have sold successfully is L&R HCS 200 (lots of US competition)

---

### ✅ Industrial & MRO

- **Status:** ✅ Updated

**Product Changes:**

- [x] Add/mention Shiraclean prominently (image shown but not mentioned)
- [x] Position Shiraclean as best choice for parts with heavy grease and oil
- [x] Replace P line recommendations with E Plus

---

### ✅ Laboratory & Research

- **Status:** ✅ Major restructure complete

**Application Separation (3 distinct uses):**

1. **Cleaning** - Uses cleaning solution ✅
2. **Sample Preparation** - NOT cleaning, no cleaning solution ✅
   - Mixing, dispersing, dissolving, deagglomerating, emulsifying, homogenizing samples
3. **Degassing** - Removing dissolved/entrained gas from samples or solvents ✅
   - Can be standalone OR a prerequisite step before cleaning/sample prep

> **⚠️ Important:** Gas inhibits cavitation. Before the unit can begin to clean or mix, the liquid must first be degassed.

**Product Positioning:**
| Application | Entry Level | Advanced |
|-------------|-------------|----------|
| All three | E Plus | Select, P line |

**Content Fixes:**

- [x] Separate sample prep content from cleaning content
- [x] Fix "Process Priorities" - replaced with 3 application cards
- [x] "Common parts" and "soils removed" → restructured into application-specific sections
- [x] Remove or clarify "fast dry" reference - removed
- [x] Review for other generated content that lacks meaning
- [ ] Remove "for cleaning only" from cleaning solution descriptions (obvious, need not be stated)

**Wording Refinements (verify applied):**
- [x] Application 2 (Sample Prep): Remove "NOT cleaning" statement - start with "Uses ultrasonic energy for:"
- [x] Application 3 (Degassing): Update to: "Removes dissolved or entrained gas from samples, solvents, or cleaning solutions."
  - Samples may require degassing before analysis (e.g., carbonated liquids)
  - HPLC solvents must be degassed before use
  - Cleaning solution must be degassed before cleaning can proceed

**Products to Add:**

- [x] Easy 50R sieve cleaner - designed for laboratories
  - Performs: cleaning, sample prep, degassing
  - Especially designed for food laboratories

**Accessories:**

- [x] Mention Elma's broad range of accessories for different sample types

---

### ✅ Medical Device → SPLIT COMPLETE

- **Status:** ✅ Split into two pages

> **Decision:** Split into two pages:
> 1. **Medical Device Manufacturing** → `medical-device-manufacturing-new.html`
> 2. **Medical & Dental Instrument Cleaning** → `medical-instrument-cleaning.html`

| Page | File | Use Case | Products | Solution |
|------|------|----------|----------|----------|
| **Manufacturing** | `medical-device-manufacturing-new.html` | Newly made devices | P line, xtra ST | Lab Clean N10 |
| **Instrument Cleaning** | `medical-instrument-cleaning.html` | Pre-sterilization (doctor/dental office) | E Plus, Select | MedClean C7 |

**Completed:**
- [x] Created separate manufacturing page with Lab Clean N10
- [x] Created instrument cleaning page with MedClean C7
- [x] Added CDC reprocessing steps to instrument cleaning page
- [x] Corrected product recommendations (E Plus/Select for used instruments)
- [x] Removed irrelevant accessories (solid pans, mats)

**Use Cases to Add:**

- [x] Cleaning of used medical instruments before sterilization
- [x] Dental instrument cleaning
- [x] Doctor office tool cleaning

**Content Issues:**

- [x] "Why" section only discusses manufacturing, not used instrument cleaning
- [x] Product recommendations wrong for used instruments (should be E Plus or Select)
- [x] Cleaning solution listed (MedClean) is only for used instruments, not newly manufactured

**CDC Compliance:**

- [x] Add reference to CDC cleaning steps for instrument reprocessing

**Image:**

- [x] Replace with higher resolution image

---

### 🔧 Pharmaceutical & Biotech

- **Status:** 🟡 Needs Review
- [x] Apply overall fixes
- [x] Removed mats from Tier 2 accessories (not needed for pharma)
- [x] Removed solid pans from recommended accessories
- [x] Added beakers to Tier 2 and recommended accessories

**New Issues Identified:**
- [ ] **Validation Documentation:** "We do not have validation ready documentation" - remove or clarify this claim
- [x] **CIP Concerns:** Clean In Place (CIP) typically doesn't use ultrasonic tanks - consider removing CIP references unless we have supporting documentation
- [x] **Production Equipment:** For production, recommend Elmasonic xtra ST line (higher capacity than benchtop)
- [x] **Content Review:** "I want to rethink some of the text on this page" - general content needs review for clarity

---

### ✅ Plastics & Injection Molding

- **Status:** ✅ Updated

**Context:** Parts are almost always large and heavy

**Product Changes:**

- [x] Remove P line recommendations
- [x] Add Shiraclean

**Terminology:**

- [x] Cleaning solution should be called "Mold Release"

**FAQ correction (important):**

- [x] Update solution guidance to: "What solutions are recommended for steel tooling for plastics molding? Burnt-on plastic residues are effectively removed with highly alkaline water-based cleaning solutions such as Mold Release."

**Accessories to Remove:**

- [x] Solid pans
- [x] Tubs
- [x] Drying units
- [x] Mats

**Accessories to Keep:**

- [x] Lids (apply only to xtra ST, so they can stay)

---

### ✅ Precision Machining & Tooling

- **Status:** ✅ Updated
- [x] Apply overall fixes
- [x] Removed solid pans from Tier 2 accessories (not needed for machining)
- [x] Removed mats from Tier 2 and recommended accessories

**Content Updates Needed:**
- [x] Clarify: Clean the parts themselves (not just tooling)
- [x] Update "common parts" section
- [x] Remove "Rust inhibitors" reference

---

### ✅ Optics & Photonics

- **Status:** ✅ Updated (image still needs replacement)

**Products to Add:**

- [x] Elmasolvex VA - Used to clean small optical lenses with volatile solvents that leave no residue

**Image:**

- [x] 🔴 Replace with higher resolution image

---

### 🔧 Semiconductor & Cleanroom

- **Status:** Needs new image

**Image:**

- [x] 🔴 Replace with new image (current one not suitable)

---

## Industry Pages Priority Matrix

| Priority | Pages |
| -------- | ----- |
| ✅ Completed | Automotive, Firearms, Industrial MRO, Plastics, Aerospace, Medical Device (split), Precision Machining |
| 🟡 Minor Updates | **Electronics** (add Shiraclean for high throughput), **Laboratory** (wording refinements) |
| 🟡 Needs Review | **Pharma** (validation claims, CIP references, content review) |
| 🔴 Remove | **Additive Mfg** (manual removal) |
---

# Categories

## Overall Category Fixes

- [ ] Benefits over features approach

### Ultrasonic Cleaners
- [ ] *To be documented*

### Benchtop
- [ ] *To be documented*

### Industrial
- [ ] *To be documented*

### Accessories
- [ ] *To be documented*

### Kits
- [ ] *To be documented*

### Chemicals
- [ ] *To be documented*

### Flammable Solvent Cleaning
- [ ] *To be documented*

### Digital Scales
- [ ] *To be documented*

### HPLC Flow Meters
- [ ] *To be documented*

### Moisture Analyzers
- [ ] *To be documented*

### Sonifiers
- [ ] *To be documented*

### Steam Jet Cleaners
- [ ] *To be documented*

### Optical
- [ ] *To be documented*

---

# Sub-Categories

## Overall Sub-Category Fixes

- [ ] Benefits over features approach

### E Plus
- [ ] *To be documented*

### P Line
- [ ] *To be documented*

### Select
- [ ] *To be documented*

### Sieve Cleaners
- [ ] *To be documented*

### L&R
- [ ] *To be documented*

### Crest
- [ ] *To be documented*

### Xtra
- [ ] *To be documented*

### Xtra ST
- [ ] *To be documented*

### Xtra TT
- [ ] *To be documented*

### Shiraclean
- [ ] *To be documented*

### Baskets
- [ ] *To be documented*

### Mute Boxes
- [ ] *To be documented*

### Drying Units
- [ ] *To be documented*

### Pans & Tubs
- [ ] *To be documented*

### Beakers
- [ ] *To be documented*

### Lids
- [ ] *To be documented*

### Gun Cleaning Kits
- [ ] *To be documented*

### Liposomal
- [ ] *To be documented*

### SOL XP
- [ ] More recent image needed

### Beaker Kits
- [ ] *To be documented*

### Elmasolvex
- [ ] *To be documented*

---

# Learning Center

### How do Ultrasonic Cleaners Work?
- [ ] *To be documented*

### FAQ
- [ ] *To be documented*

### Glossary
- [ ] *To be documented*

### Video Tutorials
- [ ] *To be documented*

---

# Landing Page

- [ ] Update images

---

# About Us

### Contact Us
- [ ] *To be documented*

### History
- [ ] *To be documented*

### Blog
- [ ] *To be documented*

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
| **sonicator** | 43,000 | 77 | 0.18% | ❌ No dedicated page | 🔴 Create `/sonifiers` page + redirect `/sonicators` |
| **moisture analyzer** | 47,000 | 400+ | ~0.9% | ✅ Page exists | 🟡 Add FAQs, expand content |
| **ultrasonic cleaner** | 32,000 | varies | low | ✅ Page exists | 🟡 Add FAQ block, schema markup |
| **digital scale** | 15,000+ | varies | low | ✅ Page exists | 🟡 Add comparison guide |
| **calibration weights** | 8,000+ | low | low | ❌ No dedicated page | 🟡 Create page if products exist |

---

## Content Gap Analysis

### 🔴 Priority 1: Missing Pages (High Traffic Potential)

#### Sonifiers Page
- **Search Volume:** 43,000 impressions/month
- **Current State:** No `/sonifiers` page exists
- **Existing Content:** `sonifiers.html` uses different terminology
- **Issue:** "Sonicator" is a common search term; use Sonifiers as the category name but keep the keyword in content
- **Action:**
  - [ ] Create `/sonifiers` landing page and add a `/sonicators` redirect
  - [ ] Include "sonicator bath", "ultrasonic sonicator" terminology
  - [ ] Cross-link to existing sonifiers.html
  - [ ] Add product grid, selection guide, applications

#### Ultrasonic Cleaning Solutions Hub
- **Search Volume:** High (cleaning solution queries)
- **Current State:** `cleaner-solutions.html` exists but is reference table only
- **Issue:** No SEO-optimized hub page for cleaning solutions
- **Action:**
  - [ ] Create dedicated `/ultrasonic-cleaning-solutions` category hub
  - [ ] Add buying guide content
  - [ ] Industry-specific solution recommendations
  - [ ] FAQ section for solution selection

---

### 🟡 Priority 2: Existing Pages Needing Optimization

#### Moisture Analyzers (`moisture-analyzers.html`)
- **Current State:** ✅ Good content with industry sections
- **Improvements Needed:**
  - [ ] Add FAQ block (common questions about moisture analysis)
  - [ ] Add structured data/schema markup
  - [ ] Expand "how to choose" section
  - [ ] Add comparison table by model

#### Digital Scales (`digital-scales.html`)
- **Current State:** ✅ Detailed content with scale types
- **Improvements Needed:**
  - [ ] Add FAQ block
  - [ ] Add capacity/readability comparison chart
  - [ ] Industry application guide
  - [ ] Calibration weight pairing recommendations

#### Sonifiers (`sonifiers.html`)
- **Current State:** Basic 62-line template
- **Improvements Needed:**
  - [ ] Expand content significantly
  - [ ] Add "sonicator" terminology throughout (SEO)
  - [ ] Add applications grid
  - [ ] Product selection guide
  - [ ] FAQ section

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
| `sonifiers.html` | 🟡 Basic | 62 lines, needs significant expansion |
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
| Sonifiers (Sonicator keyword) | Sonicator vs ultrasonic bath? What wattage do I need? Sample volume limits? |
| Cleaning Solutions | How to choose cleaning solution? Dilution ratios? Solution compatibility? |

### 2. Terminology Optimization
- [ ] Add "sonicator" keyword to sonifiers page title, H1, and content
- [ ] Add "ultrasonic bath" variations to cleaner pages
- [ ] Include "laboratory ultrasonic cleaner" in relevant pages

### 3. Internal Linking
- [ ] Cross-link cleaning solutions from every industry page
- [ ] Link accessories from product pages
- [ ] Create "related products" sections

---

## Implementation Priority Order

| Priority | Task | Estimated Impact | Effort |
|----------|------|------------------|--------|
| 1 | Create `/sonifiers` landing page + redirect `/sonicators` | 🔥 High (43k impressions) | Medium |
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

3. **Heading Structure:**
   - Each industry page should have only one H1 (prefer "Ultrasonic Cleaning for [Industry]").
   - Use H2 for secondary titles or breadcrumbs.

4. **Trust Differentiators:**
   - Add a "Why buy from Tovatech?" section to each industry page.
   - Include proof points: PhD advice, 4,500 customers, in-stock, warranty, etc.

5. **Consistent Contact Details:**
   - Standardize phone/email contact info across all pages.
   - Avoid confusion by using a single, correct contact number/email.

**Bottom Line:**
- The new hub + industry page approach is correct.
- Each industry page should have: a clear CTA, clean heading hierarchy, strong internal linking, and Tovatech differentiators.

---

_Last updated: February 2, 2026 5:00 PM_
