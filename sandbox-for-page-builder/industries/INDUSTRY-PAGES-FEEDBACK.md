# Industry Pages Feedback & Next Steps

**Created:** January 26, 2026
**Status:** ✅ Updates Applied - January 26, 2026
**Purpose:** Document feedback for industry landing pages to be addressed in future updates

---

## Overall Fixes (Apply Across All Pages)

| Issue                         | Description                                            | Action Required                                         |
| ----------------------------- | ------------------------------------------------------ | ------------------------------------------------------- |
| Manufacturing vs. Maintenance | Pages conflate manufacturing and maintenance use cases | Separate content sections or clarify context for each   |
| Cleaner Suggestions           | Product recommendations need review                    | ✅ DONE - Updated with specific products per industry   |
| Cleaning Solvents             | Missing ideal cleaning solvent per industry            | ✅ DONE - Added industry-specific solvent links         |
| Tiering Structure             | Current tiering may be confusing                       | Consider removing tiering; separate Mfg vs. Maintenance |

> **📋 Resource Available:** A complete cleaning solution reference table exists in
> `tovatech-theme/templates/components/category/cleaner-solutions.html`
> This table maps products → parts → contaminants → dilution ratios.

---

## Cleaning Solutions Quick Reference (with links)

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

## Page-by-Page Feedback

### ❌ Additive Manufacturing

- **Status:** 🔴 PAGE TO BE REMOVED (manually)

> **Decision:** No customer calls for this application. Page will be removed manually.

**Technical Complexity:**
- Most resin-based parts require flammable solvents (IPA) for cleaning
- IPA cannot go directly in an ultrasonic cleaner - requires secondary container (plastic bag or beaker kit)
- This only works for very small parts
- Larger parts require TPM (high flash point solvent) in acid-resistant tub inserted in P300H
- We used to offer this kit but stopped due to zero sales

**Current Issues:**
- [ ] Page shows tec clean A4 as cleaning solution - this only removes loose powder, NOT support materials
- [ ] xtra ST units shown are not applicable unless customer has special non-flammable solution (Tovatech doesn't offer)

**Options:**
1. Remove page entirely (recommended if no demand)
2. Keep with heavy disclaimers about solvent requirements
3. Reframe for powder-based additive manufacturing only

---

### ✅ Aerospace & Defense

- **Status:** ✅ Updated
- [x] Add cost-saving benefit: "Ultrasonic cleaning substantially reduces manual labor, saving cost"
- [x] Note: MRO (maintenance) content is already included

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

---

### ✅ Electronics & PCB

- **Status:** ✅ Reviewed - No changes needed
- [x] Apply overall fixes - Reviewed: correct solution (A1), appropriate products (P, Select, xtra), relevant accessories (beakers, mats, baskets, drying)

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
/benchtop-ultrasonic-gun-cleaning-kit-l-r-hcs-200/
/sharpertek-handgun-gun-cleaning-system/
/sharpertek-professional-ultrasonic-gun-cleaning-system/
/rifle-cleaner-lg-3606-ultrasonic-firearm-cleaning-and-lubricating-system/

**Solutions to Highlight:**

- [x] Gun cleaning solution (GunClean L6)
- [x] Gun lubricating solution (GunLube L5)

**Content to Remove/Fix:**

- [x] "Noise and splash control" - removed, replaced with "Post-cleaning lubrication"
- [x] Review for other generated content that lacks meaning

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

> **⚠️ Important:** Before the unit can begin to clean or mix, the liquid must first be degassed. Degassing is a prerequisite step.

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

- [ ] "Why" section only discusses manufacturing, not used instrument cleaning
- [ ] Product recommendations wrong for used instruments (should be E Plus or Select)
- [ ] Cleaning solution listed (MedClean) is only for used instruments, not newly manufactured

**CDC Compliance:**

- [ ] Add reference to CDC cleaning steps for instrument reprocessing

**Image:**

- [ ] 🔴 Replace with higher resolution image

---

### ✅ Pharmaceutical & Biotech

- **Status:** ✅ Updated
- [x] Apply overall fixes
- [x] Removed mats from Tier 2 accessories (not needed for pharma)
- [x] Removed solid pans from recommended accessories
- [x] Added beakers to Tier 2 and recommended accessories

---

### ✅ Plastics & Injection Molding

- **Status:** ✅ Updated

**Context:** Parts are almost always large and heavy

**Product Changes:**

- [x] Remove P line recommendations
- [x] Add Shiraclean

**Terminology:**

- [x] Cleaning solution should be called "Mold Release"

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

---

### ✅ Optics & Photonics

- **Status:** ✅ Updated (image still needs replacement)

**Products to Add:**

- [x] Elmasolvex VA

**Image:**

- [ ] 🔴 Replace with higher resolution image

---

### 🔧 Semiconductor & Cleanroom

- **Status:** Needs new image

**Image:**

- [ ] 🔴 Replace with new image (current one not suitable)

---

## Priority Matrix

| Priority | Pages |
| -------- | ----- |
| ✅ Completed | Laboratory, Automotive, Firearms, Industrial MRO, Plastics, Optics, Aerospace, Medical Device (split), **Electronics, Pharma, Precision Machining** |
| 🔴 Remove | **Additive Mfg** (manual removal) |
| 🔴 Images | Medical Device, Optics, Semiconductor |

---

## Product Reference Quick Guide

| Use Case                       | Recommended Products                      |
| ------------------------------ | ----------------------------------------- |
| Small parts, small shops       | E Plus                                    |
| Heavy grease/oil, large parts  | Shiraclean                                |
| Lab (entry level)              | E Plus                                    |
| Lab (advanced)                 | Select, P line                            |
| Lab sieve cleaning / food labs | Easy 50R                                  |
| Optics                         | Elmasolvex VA                             |
| Firearms                       | E Plus, non-Elma kits, gun-specific units |

---

## Notes

- **Generated Content Warning:** Several pages contain AI-generated content that doesn't make sense in context. Review all pages for clarity and remove meaningless phrases.
- **Heat Claims:** All Elma product lines have heat - do not use heat as a differentiator for specific models.
- **Accessory Alignment:** Each industry has specific accessory needs; don't show irrelevant accessories.

---

## Remaining Tasks

### ✅ Decisions Made

1. **Additive Manufacturing** - ❌ Remove page (manual removal)
2. **Medical Device** - ✅ Split complete:
   - `medical-device-manufacturing-new.html` (Lab Clean N10, P line/xtra ST)
   - `medical-instrument-cleaning.html` (MedClean C7, E Plus/Select)

### 🔴 Image Replacements Needed

These pages require new/higher resolution images:

1. **Medical Device Manufacturing** - current image too low resolution
2. **Optics & Photonics** - current image too low resolution
3. **Semiconductor & Cleanroom** - current image not suitable

### ⚪ All Pages Reviewed

All industry pages have been reviewed and updated. Remaining manual tasks:

1. **Additive Manufacturing** - Remove page manually
2. **Image Replacements** - Medical Device, Optics, Semiconductor need higher resolution images

---

_Last updated: January 28, 2026_
