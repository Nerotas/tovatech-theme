# BigCommerceStencil

Monorepo for Tovatech's BigCommerce store: custom Stencil theme, Page Builder content management, SEO/AEO auditing, product catalog scripts, and automation workflows.

## Repository Structure

```
BigCommerceStencil/
├── tovatech-theme/          # Stencil theme (Vault by Lone Star Templates)
├── sandbox-for-page-builder/ # Page Builder HTML widgets & content
│   ├── brands/              # Brand page headers
│   ├── category-hero-headers/ # Category hero widgets
│   ├── blogs/               # Blog post HTML
│   ├── industries/          # Industry landing pages
│   ├── LearningCenter/      # Learning center pages
│   ├── AboutUs/             # About Us page content
│   └── custom-units.html    # Custom page body content
├── scripts/                 # Automation & API scripts
│   ├── automation/          # Orchestration (master-push)
│   ├── seo/                 # SEO audits & gate reports
│   ├── blogs/               # Blog sync, grading, comparison
│   ├── categories/          # Widget sync, category exports
│   ├── products/            # Product exports, audits
│   ├── updates/             # Bulk update scripts
│   └── bc-service.js        # BigCommerce API helper
├── reports/                 # Generated reports
│   ├── seo/                 # SEO scores, findability gates
│   ├── blogs/               # Blog grading reports
│   ├── launch/              # Launch gates, redirects
│   └── products/            # Product audits
├── exports/                 # Data exports (products, categories)
└── tooling/                 # Dev tools (Lighthouse, etc.)
```

## Quick Start

### Prerequisites
- Node.js v20+
- BigCommerce Stencil CLI: `npm install -g @bigcommerce/stencil-cli`

### Setup
```bash
# Install repo-level dependencies
npm install

# Install theme dependencies
cd tovatech-theme && npm install

# Configure Stencil credentials (see STENCIL-SETUP.md)
stencil login --store=https://tovatech-1785306.mybigcommerce.com
```

### Local Development (Theme)
```bash
cd tovatech-theme
stencil start          # Runs at http://localhost:3000
```

### Theme Push
```bash
cd tovatech-theme
npm run push           # Upload theme (inactive, safe)
```

---

## Content Push Workflow (Page Builder)

Push HTML widgets from `sandbox-for-page-builder/` to BigCommerce Page Builder widgets.

### Master Push (All Content)
```bash
# Dry run - preview changes without pushing
npm run master:push

# Apply - push all content to store
npm run master:push:apply
```

**What it pushes:**
- Home page widgets
- Category hero headers
- Brand page headers
- About Us page
- Industry pages
- Learning Center pages
- Custom pages

### Individual Pushes
```bash
# Category headers only
npm run category:headers:sync          # dry-run
npm run category:headers:sync:apply    # apply

# Brand headers only
npm run brand:headers:sync             # dry-run
npm run brand:headers:sync:apply       # apply
```

---

## SEO & Quality Audits

### SEO Grade Pipeline
```bash
npm run seo:grade    # Full SEO audit (requires local Stencil running)
```

This runs:
1. `seo:require-local` - Ensures local dev server is running
2. `seo:compare` - Compares live vs local SEO
3. `seo:gate` - Generates findability gate report
4. `seo:lowest` - Exports lowest-scored pages

### Individual SEO Commands
```bash
npm run seo:compare              # Live vs local comparison
npm run seo:gate                 # Findability gate report
npm run seo:lowest               # Export problem pages
npm run seo:howto:scan           # Scan HowTo schema opportunities
npm run seo:howto:validate       # Validate HowTo implementations
```

### Launch Gate
```bash
npm run launch:gate              # Full launch readiness check
npm run launch:gate:fast         # Skip baseline (faster)
```

---

## Blog Management

### Blog Grading & Comparison
```bash
npm run blog:grade               # Grade blog posts (tovatech tag)
npm run blog:grade:all           # Grade all posts
npm run blog:compare             # Live vs local blog comparison
npm run blog:compare:gate        # Comparison with regression check
npm run blog:compare:stg         # Compare against staging
```

### WordPress Sync
```bash
npm run blog:sync:wp             # Sync WP posts to sandbox
npm run blog:sync:wp:bc          # Sync WP manifest to BC (dry)
npm run blog:sync:wp:bc:apply    # Apply sync
npm run blog:compare:wp          # WP vs local comparison
npm run blog:compare:wp:gate     # WP comparison with fail-on-mismatch
```

### Category-Related Blog Links
```bash
npm run category:blogs:build     # Generate category link mapping
npm run category:blogs:validate  # Validate mappings
npm run category:blogs:refresh   # Build + validate
```

---

## Product Management

### Exports
```bash
npm run export:products          # Export products to JSON/CSV
npm run export:categories        # Export categories
npm run export:catalog           # Export both
```

### Merchandising
```bash
npm run products:merch:propose   # Generate sort order proposal
npm run products:merch:sync      # Sync sort order (dry-run)
npm run products:merch:sync:apply # Apply sort order
```

### Product Audits
```bash
npm run products:stock:visibility # Sync stock visibility
npm run products:volume:sync      # Sync volume fields (dry-run)
npm run products:volume:sync:apply # Apply volume sync
npm run products:baskets:map     # Generate basket unit mapping
npm run products:duplicate       # Duplicate product by SKU
```

---

## Performance Testing

```bash
npm run perf:chrome:install      # Install Chrome for Lighthouse
npm run perf:landing:compare     # 4-way Lighthouse comparison
```

Compares landing page performance across:
- tovatech.com (live)
- localhost:3000 (local)
- iultrasonic.com
- sonicsonline.com

---

## Redirects

```bash
npm run redirect:build           # Build redirect map
npm run redirect:validate        # Validate redirect map
```

---

## Feedback Apply Workflow (Site-wide Copy Updates)

Use this when `ProductFeedback/Feedback_CopyPaste.txt` is the source-of-truth for repo-wide copy/content updates.

### Chat-style command contract

Paste one of these in Codex chat:

```text
FEEDBACK_UPDATE MODE=PROPOSE RUN_LABEL="2026-03-17 batch-1"
```

```text
FEEDBACK_UPDATE MODE=APPLY RUN_LABEL="2026-03-17 batch-1"
```

### Terminal equivalent

```bash
npm run feedback:update -- 'FEEDBACK_UPDATE MODE=PROPOSE RUN_LABEL="2026-03-17 batch-1"'
npm run feedback:update -- 'FEEDBACK_UPDATE MODE=APPLY RUN_LABEL="2026-03-17 batch-1"'
```

You can still run shortcuts:

```bash
npm run feedback:propose
npm run feedback:apply
```

### Feedback block format (`Feedback_CopyPaste.txt`)

Use fenced `feedback-op` blocks:

````text
```feedback-op
id: p-line-display-001
status: ready
description: Add display bullet to P line benefits
op: insert_after
target_mode: repo
target_glob: tovatech-theme/templates/components/**/*.html
page_url: /ultrasonic-cleaners/benchtop/elmasonic-p/
anchor: * Variable power control
content: |
  * Convenient Digital Display
count: 1
```
````

Supported `op` values:
- `replace` (`find`, `replace`, optional `count`)
- `insert_after` / `insert_before` (`anchor`, `content`, optional `count`)
- `delete_text` (`find`, optional `count`)
- `delete_between` (`start_anchor`, `end_anchor`, optional `count`)

Defaults and safety:
- `MODE=PROPOSE` is dry-run and reports proposals only.
- `MODE=APPLY` writes file changes.
- Exact matching only (deterministic, no fuzzy matching).
- Repo scan excludes `.git/`, `node_modules/`, `reports/raw/`, `reports/content/`, `tovatech-theme/assets/dist/`, and `audit-output/`.

Each execution appends:
- Markdown log: `reports/content/FEEDBACK-APPLY-LOG.md`
- JSON run artifact: `reports/content/runs/feedback-run-*.json`

Dry/propose runs include a **Proposed Changes** section with before/after diff snippets and line numbers.

---

## Reports Directory

Reports are auto-organized by type:

| Directory | Contents |
|-----------|----------|
| `reports/seo/` | SEO scores, findability gates, structured data |
| `reports/blogs/` | Blog grading, live-vs-local, WP parity |
| `reports/launch/` | Launch gates, redirect coverage |
| `reports/products/` | Product audits, remediation plans |
| `reports/category/` | Category HowTo, related articles |
| `reports/content/` | Feedback apply execution log + per-run JSON artifacts |
| `reports/comparisons/` | Cross-site comparisons |
| `reports/raw/` | Raw JSON/lighthouse outputs |

---

## Sandbox Content Structure

### Brand Headers (`sandbox-for-page-builder/brands/`)
Each brand page has an HTML widget with:
- Brand header card (logo, chips, CTAs)
- Product line cards (for Elmasonic)
- Widget UUID mapping in `widget-uuid-map.json`

### Category Headers (`sandbox-for-page-builder/category-hero-headers/`)
Category hero widgets with:
- Hero images
- Category descriptions
- Navigation chips

### Blogs (`sandbox-for-page-builder/blogs/`)
HTML blog post content synced from WordPress.

---

## Theme Details

### Tech Stack
- **Stencil CLI**: BigCommerce theme framework
- **Handlebars**: Templating engine
- **Foundation 5.5.3**: CSS framework ([docs](https://get.foundation/sites/docs-v5/))
- **Webpack**: Asset bundling

### Theme Variations
1. **Tovatech Colors** - Custom branded (default)
2. **Bright** - Original Vault bright
3. **Cool** - Original Vault cool
4. **Natural** - Original Vault natural

### Theme Structure
```
tovatech-theme/
├── assets/
│   ├── scss/        # Stylesheets
│   ├── js/          # JavaScript
│   └── icons/       # SVG icons
├── templates/
│   ├── components/  # Reusable partials
│   ├── layout/      # Page layouts
│   └── pages/       # Page templates
├── lang/            # Translation files
├── config.json      # Theme config & variations
└── schema.json      # Admin settings schema
```

### Key Customizations
- Related products limit increased to 20
- Lazy loading on product carousels
- Custom Tovatech color palette
- Optimized for industrial/scientific equipment

---

## Scripts Reference

### bc-service.js CLI
```bash
# Get product by SKU
node scripts/bc-service.js get-sku TVT-025G

# Update product
node scripts/bc-service.js patch-product 428 '{"price": 5999}'

# Update category
node scripts/bc-service.js patch-category 127 '{"page_title": "New Title"}'
```

### Bulk Updates
```bash
# Bulk update products from JSON
node scripts/updates/bulk-update-products.js --file ./exports/file.json --dry-run
node scripts/updates/bulk-update-products.js --file ./exports/file.json

# Bulk update variants
node scripts/updates/bulk-update-variants.js --file ./exports/file.json --dry-run
```

---

## Environment Variables

Copy `.env.example` to `.env` in the repo root:

```env
BC_STORE_HASH=your_store_hash
BC_ACCESS_TOKEN=your_access_token
BC_CLIENT_ID=your_client_id
BC_CLIENT_SECRET=your_client_secret
```

For theme credentials, see [STENCIL-SETUP.md](./STENCIL-SETUP.md).

---

## Safe Development Workflow

1. **Theme changes**: `stencil start` → local preview only
2. **Theme push**: `stencil push` → uploads as inactive theme
3. **Content push**: `npm run master:push` → dry-run first
4. **Apply changes**: Preview in admin before going live

---

## Key Files

| File | Purpose |
|------|---------|
| `package.json` | Repo-level scripts & dependencies |
| `tovatech-theme/package.json` | Theme dependencies |
| `STENCIL-SETUP.md` | Store credential configuration |
| `OurVoice.md` | Brand voice guidelines |
| `scripts/README.md` | Scripts documentation |

---

## Notes

- `.stencil` and `secrets.stencil.json` contain credentials (gitignored)
- Widget sync uses normalized string comparison (no checksums)
- Brand widget UUIDs are cached in `widget-uuid-map.json`
- Foundation 5.5.3 is the CSS framework (don't mix with Bootstrap)
