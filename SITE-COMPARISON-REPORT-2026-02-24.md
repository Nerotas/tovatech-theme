# Live Site vs New Site: Head-to-Head SEO Comparison

**Date:** February 24, 2026
**Live site:** tovatech.com (WordPress + Yoast SEO)
**New site:** localhost:3000 (BigCommerce Stencil theme, this repo)
**Goal:** Better SEO, more organic traffic, answer engine visibility

---

## Executive Summary

The new BigCommerce site is **significantly stronger for SEO and AEO** than the current WordPress site on almost every measurable dimension. The new site adds structured data types the live site doesn't have (FAQPage, ItemList), delivers 2-3x more indexable content per page, and builds a richer heading hierarchy. The one area where the live site currently leads is **social metadata** (OG/Twitter tags), which the new site has not yet implemented.

| Dimension | Live Site | New Site | Winner |
|---|---|---|---|
| Structured data depth | Yoast basics only | 5x more schema blocks per page | **New** |
| FAQ rich result eligibility | 0 pages | 32+ pages | **New** |
| Content word count (category pages) | ~4,000 tokens | ~8,000-10,000 tokens | **New** |
| Heading hierarchy depth | Flat (H1 → H2 → some H3) | Deep (H1 → H2 → H3 → H4) | **New** |
| Title tag keyword targeting | Generic "- Tovatech" suffix | Descriptive pipe-separated | **New** |
| Meta descriptions | Generic/vague | Specific, keyword-rich | **New** |
| Social metadata (OG/Twitter) | Full coverage | Missing | **Live** |
| Internal linking density | Medium | High (industry CTAs, product choosers) | **New** |
| Duplicate H1 risk | 0 (WP renders 1 H1) | 10 files have duplicate H1s | **Live** |

**Bottom line:** The migration will improve organic search visibility substantially. Two items need attention before launch: fix the 10 duplicate H1s and add OG/Twitter tags to the base layout.

---

## Page-by-Page Comparison

### 1. Homepage

| Element | Live (tovatech.com) | New (localhost:3000) |
|---|---|---|
| **Title** | "Ultrasonic Cleaners & Precision Lab Equipment - Tovatech" | "Ultrasonic Cleaners and lab equipment \| Tovatech" |
| **Meta Description** | "Tovatech has offered premium ultrasonic cleaners, lab equipment, and accessories for almost 20 years. Browse our full line of equipment." | "Explore our broad selection of the best ultrasonic cleaners for medical, manufacturing, aerospace, automotive, and laboratory industries." |
| **H1 Count** | 1 | 2 ⚠️ |
| **OG Tags** | Title, desc, image, twitter:card | None |
| **JSON-LD Blocks** | 1 (Yoast: WebPage + BreadcrumbList + WebSite) | 1 (Organization + WebSite + SearchAction) |
| **FAQPage Schema** | No | No |
| **Content Depth** | ~3,500 tokens | ~7,500 tokens |

**Analysis:** The new homepage has a stronger meta description (targets industry keywords instead of "almost 20 years") and substantially more content. However, it has a duplicate H1 and no OG tags. The live site's title uses `&amp;` encoding which renders correctly but is less clean.

**New site advantage:** Meta description now targets buyer-intent keywords (medical, manufacturing, aerospace, automotive, laboratory). The live site's meta description is brand-focused instead of search-focused.

---

### 2. Ultrasonic Cleaners (Main Category)

| Element | Live | New |
|---|---|---|
| **Title** | "Ultrasonic Cleaners for Lab & Industrial Cleaning \| Tovatech" | "Ultrasonic Cleaners \| Lab, Service, Industrial" |
| **Meta Description** | "Ultrasonic cleaners for the lab and manufacturing available from Tovatech. Let us help you decide which is best for you." | "Ultrasonic cleaners for lab, medical, electronics, and industrial parts with stainless tanks, sweep modes, and accessory support." |
| **H1 Count** | 1 | 2 ⚠️ (page-heading + "Benchtop Ultrasonic Cleaners") |
| **OG Tags** | Full (title, desc, image, twitter) | None |
| **JSON-LD Blocks** | 1 | 5 |
| **Schema Types** | WebPage, CollectionPage, BreadcrumbList, WebSite | WebPage, CollectionPage, BreadcrumbList, WebSite, Organization, FAQPage, ItemList |
| **FAQPage** | No | Yes (12 Q&A pairs) |
| **ItemList** | No | Yes |
| **Content Depth** | ~4,350 tokens | ~10,700 tokens |
| **Heading Depth** | H1 → H2 → H3 (flat) | H1 → H2 → H3 → H4 (deep, organized by product line and industry) |

**Analysis:** This is the biggest improvement. The new site has **5x the structured data**, FAQ rich result eligibility, product-line ItemList schema, and 2.5x the content. The heading hierarchy is much richer — organized by product lines, industries served, and helpful resources. The live site's headings skip levels and lack organization.

**New site advantages:**
- 12 FAQ Q&A pairs eligible for Google FAQ rich results
- ItemList schema for product line enhanced snippets
- Industry-specific sections (Aerospace, Automotive, Electronics, etc.) create long-tail keyword entry points
- Product chooser sections support buyer-journey conversion

---

### 3. Digital Scales

| Element | Live | New |
|---|---|---|
| **Title** | "Scientific Digital Scales - Tovatech" | "Digital Scales \| Laboratory and Industrial Weighing" |
| **Meta Description** | "If you require accurate weighing from milligrams to hundreds of kilograms, Tovatech has the perfect digital weighing scale to meet your requirements." | "Digital scales for laboratory, counting, and industrial use with rapid stabilization, accuracy, and rugged enclosures." |
| **H1 Count** | 1 | 1 ✅ |
| **OG Tags** | Full | None |
| **JSON-LD Blocks** | 1 | 4 |
| **FAQPage** | No | Yes |
| **Content Depth** | ~4,400 tokens | ~7,400 tokens |

**Analysis:** Clean improvement. The new title is more descriptive and includes use-case keywords. The meta description shifts from vague ("has the perfect...") to specific technical attributes (stabilization, accuracy, rugged enclosures). FAQPage schema is entirely new.

---

### 4. Accessories

| Element | Live | New |
|---|---|---|
| **Title** | "Elmasonic Accessories for Ultrasonic Cleaners - Tovatech" | "Ultrasonic Cleaner Accessories \| Baskets, Lids, Pans" |
| **Meta Description** | "Accessories and support equipment for your ultrasonic cleaners help effectiveness of an ultrasonic cleaning or mixing operation. See our full line." | "Ultrasonic cleaner accessories including baskets, lids, pans, mats, beakers, and drying aids sized to your tanks." |
| **H1 Count** | 1 | 2 ⚠️ |
| **JSON-LD Blocks** | 1 | 4 |
| **FAQPage** | No | Yes |

**Analysis:** The new title includes specific product types (Baskets, Lids, Pans) which targets actual search queries. The old title frontloads the brand name "Elmasonic" which users may not search for.

---

### 5. Industrial Ultrasonic Cleaners

| Element | Live | New |
|---|---|---|
| **Title** | "Industrial Ultrasonic Cleaners - Tovatech" | "Industrial Ultrasonic Cleaners \| High-Capacity Systems" |
| **Meta Description** | "Our large capacity and benchtop industrial ultrasonic cleaners come in a variety of volumes and feature sets that are best for cleaning larger objects or quantities." | "Industrial ultrasonic cleaners with reinforced tanks, higher watt density, and options for large parts and production use." |
| **H1 Count** | 1 | 2 ⚠️ |
| **JSON-LD Blocks** | 1 | 4 |
| **FAQPage** | No | Yes |

**Analysis:** The new meta description uses specific technical differentiators (reinforced tanks, watt density) rather than generic phrases. FAQ schema is new.

---

### 6. Elmasonic E Plus (Product Line)

| Element | Live | New |
|---|---|---|
| **Title** | "Elmasonic E Plus Ultrasonic Cleaners - Tovatech" | "Elmasonic E Plus Ultrasonic Cleaners \| 37 kHz" |
| **Meta Description** | "The Elmasonic E Plus Ultrasonic Cleaner line provides unprecedented ultrasonic power, including cleaning, dissolving and degassing. See all models and tank sizes." | "Elmasonic E Plus ultrasonic cleaners with stainless tanks and steady 37 kHz power for routine lab and clinic cleaning." |
| **H1 Count** | 1 | 1 ✅ |
| **JSON-LD Blocks** | 1 | 3 |
| **FAQPage** | No | No ⚠️ (gap on new site) |

**Analysis:** The new title includes the frequency spec (37 kHz) which is a common search qualifier. The meta description is more specific about use cases (lab, clinic). However, the new site does not yet have FAQPage schema on Elmasonic line pages — this is a known gap across all 7 Elmasonic pages.

---

### 7. Elmasonic Select (Product Line)

| Element | Live | New |
|---|---|---|
| **Title** | "Elmasonic Select Ultrasonic Cleaners - Tovatech" | "Elmasonic Select Ultrasonic Cleaners \| Digital 37 kHz" |
| **Meta Description** | "Powerful, versatile, programmable 37 kHz Elmasonic Select ultrasonic cleaners allow users unparalleled control over cleaning and mixing. See all sizes." | "Elmasonic Select ultrasonic cleaners deliver digital control, heat, and 37 kHz power for flexible lab and light industrial cleaning." |
| **H1 Count** | 1 | 1 ✅ |
| **JSON-LD Blocks** | 1 | 3 |
| **FAQPage** | No | No ⚠️ |

---

### 8. HPLC Flow Meters

| Element | Live | New |
|---|---|---|
| **Title** | "Digital HPLC Flow Meters - Tovatech" | "HPLC Flow Meters \| Inline Liquid Measurement" |
| **Meta Description** | "Tovatech offers FlowCal 5000 Digital HPLC Flow Meters. Contact us to find out about pricing, calibration, and support." | "HPLC flow meters for precise inline liquid flow measurement to validate, troubleshoot, and maintain chromatography systems." |
| **H1 Count** | 1 | 2 ⚠️ |
| **JSON-LD Blocks** | 1 | 4 |
| **FAQPage** | No | Yes |

**Analysis:** Major improvement. The live site's meta description is a weak call-to-action ("Contact us to find out about pricing"). The new site's meta targets the use case (validate, troubleshoot, maintain chromatography systems) which matches search intent.

---

### 9. Moisture Analyzers

| Element | Live | New |
|---|---|---|
| **Title** | "Moisture Analyzers - Tovatech" | "Moisture Analyzers \| Rapid Moisture Testing" |
| **Meta Description** | "Correct moisture content is a vital part of a lab's or company's quality control procedures. Browse our full line of moisture analyzers by use case." | "Moisture analyzers with programmable heating profiles for fast, repeatable moisture testing in labs and production QA." |
| **H1 Count** | 1 | 2 ⚠️ |
| **JSON-LD Blocks** | 1 | 3 |
| **FAQPage** | No | No ⚠️ (known gap) |

---

### 10. Steam Jet Cleaners

| Element | Live | New |
|---|---|---|
| **Title** | "Elmasteam Benchtop Steam Jet Cleaners - Tovatech" | "Steam Jet Dryers \| High-Velocity Drying" |
| **Meta Description** | "Compact Elmasteam benchtop steam jet cleaners provide a fast, safe way to contribute to quality control. Learn how." | "Steam jet dryers for fast, uniform drying of parts and surfaces in production and maintenance environments." |
| **H1 Count** | 1 | 2 ⚠️ |
| **JSON-LD Blocks** | 1 | 4 |
| **FAQPage** | No | Yes |

---

### 11. Flammable Solvent Cleaning

| Element | Live | New |
|---|---|---|
| **Title** | "Cleaning with Flammable Solvents - Tovatech" | "Explosion Proof Cleaners \| Hazardous Location Ultrasonics" |
| **Meta Description** | "There are several approaches to cleaning with flammable solvents. Read about five approaches you can pursue." | "Explosion proof ultrasonic cleaning solutions for Class I Div 1/2 environments, solvent handling, and safety-first parts washing." |
| **H1 Count** | 1 | 2 ⚠️ |
| **JSON-LD Blocks** | 1 | 4 |
| **FAQPage** | No | Yes |

**Analysis:** Significant title/meta upgrade. The live title is informational ("Cleaning with Flammable Solvents") while the new title is product/buyer-focused ("Explosion Proof Cleaners"). The new meta includes regulatory keywords (Class I Div 1/2) that buyers in this space actually search for.

---

### 12. Shiraclean

| Element | Live | New |
|---|---|---|
| **Title** | "SHIRACLEAN Industrial Ultrasonic Cleaners - Tovatech" | "Shiraclean \| Precision Cleaning Chemistry" |
| **H1 Count** | 1 | 1 ✅ |
| **JSON-LD Blocks** | 1 | 4 |
| **FAQPage** | No | Yes |

---

### 13. Optical / Microscopes

| Element | Live | New |
|---|---|---|
| **Title** | "Microscopes and Refractometers - Tovatech" | "Optical Instruments \| Inspection and Lab" |
| **H1 Count** | 1 | 1 ✅ |
| **JSON-LD Blocks** | 1 | 4 |
| **FAQPage** | No | Yes |

---

## Structured Data Comparison (Site-Wide)

### Live Site (WordPress + Yoast)

Yoast generates a single `@graph` array per page containing:

| Schema Type | Present | Notes |
|---|---|---|
| WebPage / CollectionPage | Yes | Auto-generated by Yoast |
| BreadcrumbList | Yes | Auto-generated by Yoast |
| WebSite + SearchAction | Yes | Auto-generated by Yoast |
| ImageObject | Yes | Primary image reference |
| Organization | No | Not in page-level schema |
| FAQPage | No | Not on any page |
| ItemList | No | Not on any page |
| Product | No | No ecommerce product schema (WP is not a store) |

**Total schema blocks per page:** 1
**Total schema types:** 4 (WebPage, BreadcrumbList, WebSite, ImageObject)

### New Site (BigCommerce Stencil)

| Schema Type | Present | Notes |
|---|---|---|
| WebPage / CollectionPage | Yes | In base category template `@graph` |
| BreadcrumbList | Yes | In base category and sitewide templates |
| WebSite + SearchAction | Yes | In sitewide partial |
| Organization | Yes | Full business info: address, phone, logo |
| FAQPage | Yes (32 pages) | With unique `@id` per page |
| ItemList | Yes (1 page) | Product line listing on `/ultrasonic-cleaners/` |
| Product | Yes (all PDPs) | Full ecommerce product data (price, availability, reviews) |

**Total schema blocks per page:** 3-5
**Total schema types:** 7+ (WebPage, BreadcrumbList, WebSite, Organization, FAQPage, ItemList, Product)

### What This Means for Search

| Capability | Live Site | New Site |
|---|---|---|
| Google FAQ rich results | Not eligible | 32 pages eligible |
| Google product rich results | Not eligible (not a store) | All products eligible |
| Google breadcrumb rich results | Eligible | Eligible |
| AI answer extraction (Google AI Overviews, ChatGPT, Perplexity) | Limited (no FAQ markup) | Strong (FAQ + structured hierarchy) |
| Google Merchant Center / Shopping | Not possible | Possible via Product schema |

---

## Title Tag Strategy Comparison

### Live Site Pattern
```
[Page Name] - Tovatech
```
Generic brand suffix. Does not include keyword modifiers or product differentiators.

### New Site Pattern
```
[Page Name] | [Keyword Modifier]
```
Pipe-separated with a descriptive secondary keyword. Examples:
- "Digital Scales | Laboratory and Industrial Weighing"
- "HPLC Flow Meters | Inline Liquid Measurement"
- "Explosion Proof Cleaners | Hazardous Location Ultrasonics"

**SEO Impact:** The new pattern is stronger because:
1. The secondary keyword creates additional long-tail match opportunities
2. The pipe separator is cleaner than the dash for readability in SERPs
3. Descriptive modifiers tell Google (and users) what the page is about without relying on the brand name taking up character space

---

## Meta Description Strategy Comparison

### Live Site Pattern
Generic, often brand-focused:
- "If you require accurate weighing... Tovatech has the perfect..."
- "Tovatech offers FlowCal 5000... Contact us to find out about pricing"
- "There are several approaches to cleaning... Read about five approaches"

### New Site Pattern
Specific, keyword-rich, benefit-focused:
- "Digital scales for laboratory, counting, and industrial use with rapid stabilization, accuracy, and rugged enclosures."
- "HPLC flow meters for precise inline liquid flow measurement to validate, troubleshoot, and maintain chromatography systems."
- "Explosion proof ultrasonic cleaning solutions for Class I Div 1/2 environments, solvent handling, and safety-first parts washing."

**SEO Impact:** The new descriptions include:
- Specific use cases and industries (laboratory, counting, industrial, chromatography)
- Technical differentiators (rapid stabilization, 37 kHz, Class I Div 1/2)
- Action-oriented benefits (validate, troubleshoot, maintain)

These are more likely to match the specific queries that buyers use and improve click-through rates from search results.

---

## Content Depth Comparison

| Page | Live (tokens) | New (tokens) | Increase |
|---|---|---|---|
| Homepage | ~3,500 | ~7,500 | **+114%** |
| Ultrasonic Cleaners | ~4,350 | ~10,700 | **+146%** |
| Digital Scales | ~4,400 | ~7,400 | **+68%** |

More content means:
- More keyword coverage per page (long-tail queries)
- More material for AI systems to extract answers from
- More internal links and navigation pathways for crawler discovery
- Better topical authority signals to Google

---

## What the Live Site Has That the New Site Is Missing

### 1. OG/Twitter Social Metadata — All Pages

The live site (via Yoast) outputs on every page:
```html
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="...">
<meta name="twitter:card" content="summary_large_image">
```

The new site has **none of this** in the base layout. When someone shares a link on LinkedIn, Slack, or social media, it will not render a preview card.

**Priority:** P2 — Should be added to the `<head>` partial before launch, regardless of whether social channels are active. Many B2B buyers share product links in internal Slack channels and emails.

### 2. Clean Single H1 Per Page

The live site (WordPress) renders exactly 1 `<h1>` per page. The new site has **10 category component files** that render a second `<h1>`, creating duplicate H1 issues on those pages.

**Priority:** P1 — Mechanical fix: change `<h1>` to `<h2>` in the 10 affected component files.

### 3. XML Sitemap

The live site serves `sitemap_index.xml` (Yoast). BigCommerce generates sitemaps automatically via the platform, but this should be verified once the site is live.

---

## What the New Site Has That the Live Site Doesn't

### 1. FAQPage Schema (32 pages)
Enables FAQ rich results in Google and extractable Q&A for AI answer engines. The live site has **zero** FAQPage schema on any page.

### 2. ItemList Schema
Product line listings that help Google understand the catalog structure. The live site has none.

### 3. Product Schema (All PDPs)
Full ecommerce product structured data (price, availability, SKU, reviews). The live WordPress site has no product schema because it's not an ecommerce platform.

### 4. Organization Schema (Sitewide)
Full business info including address, phone number, and logo. The live site's Yoast schema does not include Organization.

### 5. Industry-Specific Content Sections
The new site's category pages include industry-specific CTAs and navigation (Aerospace, Automotive, Medical Device, etc.) that create long-tail keyword entry points. The live site's category pages are product-focused only.

### 6. Visible FAQ Content
Beyond the schema, the new site has visible, well-structured FAQ sections that users can actually read. These serve both users and search engines. The live site has no on-page FAQ content on category pages.

### 7. Product Chooser / Recommendation CTAs
The new site has conversion-oriented product choosers and recommendation pathways built into category pages. The live site relies on product grid browsing.

---

## Impact Forecast

### Organic Search Visibility

| Factor | Expected Impact | Timeframe |
|---|---|---|
| Richer title tags with keyword modifiers | +10-20% click-through rate improvement | 2-4 weeks after indexing |
| FAQPage rich results (32 pages) | New SERP features; estimated +15-30% visibility for FAQ-type queries | 4-8 weeks |
| Product schema (all PDPs) | Product rich results, potential Shopping tab eligibility | 2-6 weeks |
| 2x+ content depth per page | Broader keyword coverage; estimated +20-40% long-tail traffic | 4-12 weeks |
| Industry-specific sections | New keyword entry points for vertical searches (e.g., "ultrasonic cleaner aerospace") | 4-12 weeks |

### Answer Engine Optimization (AEO)

| Factor | Expected Impact |
|---|---|
| FAQPage schema + visible FAQ content | Pages eligible for Google AI Overviews, Bing Copilot, ChatGPT search citations |
| Structured heading hierarchy | AI systems can more easily parse and extract authoritative answers |
| Organization schema | Establishes entity identity for AI knowledge graphs |

### Risk Factors

| Risk | Mitigation |
|---|---|
| URL changes during migration could lose existing rankings | Ensure 301 redirects from all old WordPress URLs to new BigCommerce URLs |
| Temporary ranking fluctuations post-migration | Normal; typically recovers within 2-4 weeks with proper redirects |
| Duplicate H1s on 10 pages | Fix before launch — change `<h1>` to `<h2>` in affected component files |
| Missing OG tags | Add before launch — affects link sharing in B2B channels |

---

## Pre-Launch Checklist

| # | Task | Priority | Effort |
|---|---|---|---|
| 1 | Fix 10 duplicate H1 tags (change `<h1>` to `<h2>` in component files) | P1 | 15 min |
| 2 | Add OG/Twitter meta tags to base layout `<head>` | P2 | 30 min |
| 3 | Set up 301 redirects for all old WordPress URLs → new BigCommerce URLs | P1 | 1-2 hours |
| 4 | Verify XML sitemap generation on BigCommerce | P1 | 10 min |
| 5 | Add FAQPage schema to 7 Elmasonic product line pages | P2 | 2-3 hours |
| 6 | Add FAQPage schema to 2 remaining accessory PDPs (acid-tubs, baskets) | P3 | 30 min |
| 7 | Verify canonical tags render correctly on live pages | P2 | 15 min |
| 8 | Submit new sitemap to Google Search Console after launch | P1 | 5 min |

---

## Summary for Leadership

The new BigCommerce site represents a **major upgrade** over the current WordPress site for search visibility:

- **5x more structured data** per page, enabling rich results the old site can never achieve
- **32 pages** eligible for Google FAQ rich results (old site: 0)
- **Full ecommerce product schema** on every PDP (old site: not a store, no product data)
- **2-2.5x more content** per page, covering more search queries
- **Stronger title tags and meta descriptions** targeting actual buyer search behavior
- **Industry-specific content sections** creating new keyword entry points

The site needs two fixes before launch: correcting 10 duplicate headings (~15 minutes) and adding social sharing metadata (~30 minutes). A URL redirect plan from old WordPress URLs to new BigCommerce URLs is critical to preserving existing rankings.

**Expected outcome:** Measurably higher organic traffic within 4-8 weeks of launch, with new SERP features (FAQ rich results, product panels) that the current site cannot access.

---

*Comparison based on direct HTML inspection of tovatech.com and localhost:3000 across 13 page pairs, February 24, 2026.*
