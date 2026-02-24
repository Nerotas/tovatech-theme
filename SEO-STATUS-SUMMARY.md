# Tovatech Site: Current SEO / AEO / AI Readiness Assessment

**Date:** February 24, 2026
**Prepared for:** Leadership review
**Scope:** Independent fresh evaluation of the BigCommerce Stencil theme as it exists today — structured data, heading integrity, content quality, AI parseability, and answer-engine readiness across all templates

---

## Overall Grade: **B+**

The site is in strong shape for traditional SEO, with meaningful AEO capabilities already in place. There are specific, addressable gaps that would bring this to an A.

---

## 1. What's Working Well

### Structured Data Foundation — Strong

The site has **38 template files** containing JSON-LD structured data. This is comprehensive for a Stencil theme.

| Schema Type | Coverage | Status |
|---|---|---|
| Organization + WebSite + SearchAction | Sitewide (every page) | **Solid** — includes address, phone, logo, and site-search action |
| WebPage + CollectionPage | Every category page (via base template) | **Solid** — proper `@type` array |
| BreadcrumbList | Every category page | **Solid** — no duplicate entries, clean hierarchy |
| FAQPage | 32 template files (26 category components + 5 accessory PDPs + 1 custom page) | **Solid** — all 32 have unique `@id` values |
| Product | All PDPs (via shared schema partial) | **Solid** — standard BigCommerce product schema |
| ItemList | `/ultrasonic-cleaners/` page | **Solid** — lists product lines for enhanced snippets |

### Heading Integrity — Mostly Clean

The base category template renders exactly one `<h1>` per page using `{{category.name}}`. Core category components (digital scales, optical, SOL XP, flammable solvents, accessories, etc.) defer to this single H1 correctly.

### FAQ Content & AEO Readiness — Strong Where Present

32 pages have visible FAQ sections paired with FAQPage schema. This means those pages are eligible for:
- Google FAQ rich results (expandable answers directly in search)
- AI answer extraction (Google AI Overviews, ChatGPT search, Perplexity, Bing Copilot)

### Image Optimization — Good

The main `/ultrasonic-cleaners/` custom page has 18 images, all using `loading="lazy"` and all with `alt` attributes. This is correct practice.

### Internal Linking & Navigation — Strong

Category pages include product line choosers, industry-specific CTAs, and recommendation pathways. This supports both crawl discovery and buyer-journey conversion.

### Brand Voice — Aligned

Content follows the voice guide (confident, practical, technically clear, outcome-focused). The voice guide now explicitly states that product sales are the primary objective of every page.

---

## 2. What Needs Attention

### P1 — Duplicate H1 Tags (10 files)

**Impact:** Crawlers see two `<h1>` elements on these pages, which dilutes heading signals.

The base category template already renders `<h1>{{category.name}}</h1>`. These 10 component files add a second `<h1>`:

| File | Line | Content |
|---|---|---|
| `components/category/industrial.html` | 2 | `<h1>Industrial Ultrasonic Solutions</h1>` |
| `components/category/accessories/others.html` | 32 | `<h1>Other Accessories</h1>` |
| `components/category/accessories/lids.html` | 32 | `<h1>Ultrasonic Cleaner Lids</h1>` |
| `components/category/accessories/baskets-pins.html` | 32 | `<h1>Baskets, Pins, and Positioning</h1>` |
| `components/category/accessories/mats.html` | 32 | `<h1>Tank Mats & Cushions</h1>` |
| `components/category/accessories/acid-tubs.html` | 32 | `<h1>Acid-Resistant Tubs</h1>` |
| `components/category/accessories/beakers-and-supports.html` | 32 | `<h1>Beaker Holders & Supports</h1>` |
| `components/category/accessories/drying-units.html` | 32 | `<h1>Drying Units</h1>` |
| `components/category/accessories/beakers.html` | 32 | `<h1>Beakers for Ultrasonic Cleaning</h1>` |
| `components/category/accessories/mute-boxes.html` | 40 | `<h1>Mute Boxes</h1>` |

**Fix:** Change these from `<h1>` to `<h2>`. Quick, mechanical change.

### P2 — Missing FAQPage Schema (9 template files)

**Impact:** These pages cannot surface FAQ rich results or be extracted by AI answer engines for FAQ-type queries.

**7 Elmasonic product line pages** — zero FAQPage schema, zero FAQ content:
- `elmasonic-e-plus.html`, `elmasonic-select.html`, `elmasonic-pline.html`, `elmasonic-xtra.html`, `elmasonic-xtra-st.html`, `elmasonic-xtra-tt.html`, `elmasonic-sieve-cleaning.html`

**2 accessory PDP pages** — have templates but no FAQ section or schema:
- `product-acid-tubs.html`, `product-baskets.html`

**Fix:** Add FAQ sections and FAQPage schema to these files. The 5 other accessory PDPs already have this pattern and can serve as the template.

### P2 — Industry Sandbox Pages Missing `@id` on FAQPage (16 files)

**Impact:** When a page renders multiple JSON-LD blocks without unique identifiers, search engines may have trouble disambiguating them. All 16 industry vertical pages in `sandbox-for-page-builder/industries/` have FAQPage schema but lack `@id`.

**Note:** These are page-builder (HTML widget) files, not Handlebars templates, so they don't have access to `{{category.url}}`. Each `@id` would need to be a hard-coded URL.

### P2 — Unscoped "Industry-best" Claim

**Impact:** Per the brand voice guide, superlatives must be scoped with evidence.

**File:** `components/category/steam-jet-dryers.html`, line 52
**Current:** "Industry-best 3-year warranty protects your investment"
**Recommended:** "3-year warranty — longer than most in this class — protects your investment"

### P3 — Missing Structured Data (2 category components)

| File | Issue |
|---|---|
| `components/category/cleaner-solutions.html` | Zero JSON-LD (no FAQPage, no WebPage beyond base) |
| `components/category/moisture-analyzers.html` | Zero JSON-LD (no FAQPage, no WebPage beyond base) |

These pages still get the base category schema (WebPage, BreadcrumbList), but have no FAQPage or additional structured data of their own.

### P3 — Remaining `href="#"` Link

**File:** `pages/custom/category/ultrasonic-cleaners.html`, line 953
**Current:** `<a href="#" onclick="olark(...)">Chat with us now</a>`
**Fix:** Change to `href="javascript:void(0)"` or `<button>` to avoid crawl noise.

### P4 — No OG/Twitter Meta Tags in Base Layout

The base layout template (`layout/base.html`) has no Open Graph or Twitter Card meta tags. Product pages get `og:id` from their own template, but category and content pages have zero social metadata.

**Status:** Intentionally deferred — social channels are not yet active. When they launch, add `og:title`, `og:description`, `og:image`, and `twitter:card` to the `<head>` partial.

### P4 — No Canonical Tags in Templates

No `<link rel="canonical">` tags were found in any template. BigCommerce likely injects these at the platform level, but this should be verified on the live rendered pages.

---

## 3. Coverage Scorecard

| Area | Pages | FAQPage | `@id` | Dup H1 | Overall |
|---|---|---|---|---|---|
| Core category components | 19 | 19/19 ✅ | 19/19 ✅ | 0 issues | **A** |
| Accessory subcategory components | 9 | 9/9 ✅ | 9/9 ✅ | 9 dup H1s ⚠️ | **B** |
| Accessory PDPs | 7 | 5/7 ⚠️ | 5/5 ✅ | N/A | **B** |
| Elmasonic line pages | 7 | 0/7 ❌ | N/A | 0 issues | **C** |
| Kits subcategory pages | 3 | 3/3 ✅ | 3/3 ✅ | 0 issues | **A** |
| Industry sandbox pages | 16 | 16/16 ✅ | 0/16 ❌ | N/A | **B−** |
| Sitewide schema | 1 | N/A | ✅ | N/A | **A** |
| Base category template | 1 | N/A | N/A | 0 issues | **A** |
| Product schema partial | 1 | N/A | N/A | N/A | **A** |

---

## 4. SEO vs AEO vs AI Readiness — Where We Stand

| Dimension | Rating | Notes |
|---|---|---|
| **Traditional SEO** (headings, meta, crawlability, internal links) | **A−** | Strong. 10 duplicate H1s are the main gap. |
| **Structured Data** (JSON-LD completeness and validity) | **B+** | 38 files with schema. 9 FAQPage gaps + 16 missing `@id`. |
| **Answer Engine Optimization** (FAQ extractability for Google AI, ChatGPT, Perplexity) | **B** | 32 pages ready. 9 category pages and 2 PDPs are not AEO-ready. |
| **AI Parseability** (clean HTML, semantic structure, minimal style noise) | **B+** | Generally clean. Steam-jet-dryers has heavy inline styling. |
| **Social/Sharing** (OG, Twitter Cards) | **D** | Intentionally deferred. No impact until social channels launch. |
| **Mobile/Performance** (lazy loading, image optimization) | **A−** | Lazy loading in place. No above-fold `loading="eager"` detected (minor). |

---

## 5. Recommended Next Actions (Priority Order)

1. **Fix 10 duplicate H1 tags** → Change `<h1>` to `<h2>` in the 10 files listed above. ~15 minutes of work. Immediate SEO benefit.
2. **Add FAQPage schema to 7 Elmasonic pages** → Requires writing FAQ Q&A content for each product line. Moderate effort, significant AEO gain.
3. **Add FAQPage to acid-tubs and baskets PDPs** → Copy pattern from existing accessory PDPs. ~30 minutes.
4. **Add `@id` to 16 industry sandbox FAQPage blocks** → Mechanical change, but requires hard-coded URLs since these aren't Handlebars templates.
5. **Scope the "Industry-best" claim** → One-line editorial change.
6. **Fix remaining `href="#"`** → One-line change on ultrasonic-cleaners.html line 953.
7. **Verify canonical tags on rendered pages** → Check in browser dev tools or Search Console.
8. **Add OG/Twitter tags to base layout** → When social channels go live.

---

## Glossary

| Term | Meaning |
|---|---|
| **SEO** | Search engine optimization — headings, meta tags, internal links, crawlability |
| **AEO** | Answer engine optimization — making content extractable by AI answer systems |
| **FAQPage schema** | Structured data that enables Google to show expandable FAQ results directly in search |
| **JSON-LD** | The code format used to embed structured data in page source |
| **`@id`** | A unique identifier in structured data that prevents conflicts between multiple schema blocks on one page |
| **OG / Twitter Cards** | Social media metadata that controls how links appear when shared |
| **Canonical tag** | Tells search engines which URL is the "official" version of a page |

---

*Independent assessment of the Tovatech BigCommerce Stencil theme, February 24, 2026. Based on direct code inspection of all template files in `tovatech-theme/templates/`. The detailed technical audit with line-level references is available in `tovatech-theme/exports/category-page-voice-seo-ai-audit-2026-02-24.md`.*
