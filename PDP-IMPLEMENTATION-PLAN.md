# Plan of Action: Server-Side Template Implementation for PDP Content

## Phase 1: YOU - Prepare Product Mapping (15 minutes)

### Step 1: Create Product Line Mapping
Create a JSON file with your product-to-line mapping. Use this format:

```json
{
  "elma-digital-ultrasonic-cleaner-p30h": "pline",
  "elma-digital-ultrasonic-cleaner-p30se": "pline",
  "elma-ultrasonic-cleaner-p60h": "pline",
  "elma-digital-ultrasonic-cleaner-p70h": "pline",
  "elma-ultrasonic-cleaner-p120h": "pline",
  "elma-ultrasonic-cleaner-p180h": "pline",
  "elma-ultrasonic-cleaner-p300h": "pline",
  "other-product-url-slug": "sline"
}
```

**What I need:**
- Product URL slug (the part after `tovatech.com/`)
- Product line identifier (`pline`, `sline`, `xline`, etc.)
- All ~300+ products mapped

**Where to get URL slugs:**
- Export products from BigCommerce admin
- Or provide me access to API and I'll fetch them

---

## Phase 2: ME - Create Template Infrastructure (30 minutes)

### Step 2: Create Handlebars Helper for Product Line Detection
- Add custom Handlebars helper to detect product line from custom field
- Register helper in theme's JavaScript

### Step 3: Create Product Line Component Templates
- `/templates/components/products/pdp-pline-content.html` (P-line template)
- `/templates/components/products/pdp-sline-content.html` (S-line template, if needed)
- Convert existing P30H content to reusable Handlebars template
- Use product context variables for dynamic data

### Step 4: Modify Product Page Template
- Edit `/templates/pages/product.html`
- Add conditional logic to load appropriate component based on custom field
- Remove default description wrapper if present
- Add accordion initialization script

### Step 5: Test Locally
- Use `stencil start` to preview
- Verify templates render correctly
- Check accordion functionality
- Validate responsive design

---

## Phase 3: YOU - Set Up BigCommerce API Access (10 minutes)

### Step 6: Create API Credentials
1. Go to **BigCommerce Admin** → **Settings** → **API Accounts**
2. Click **Create API Account**
3. Name: "Product Line Bulk Update"
4. OAuth Scopes needed:
   - **Products**: `modify`
5. Save credentials:
   - Client ID
   - Access Token
   - Store Hash

**Provide me:**
- Store Hash (from URL: `store-{hash}.mybigcommerce.com`)
- Access Token
- Client ID (optional, token is sufficient)

---

## Phase 4: ME - Bulk Assign Custom Fields via API (20 minutes)

### Step 7: Create API Script
- Node.js script to bulk-assign `product_line` custom field
- Uses your mapping JSON + BigCommerce API
- Handles rate limiting (2 requests/second)
- Includes error handling and progress logging

### Step 8: Run Bulk Update Script
```bash
node scripts/assign-product-lines.js
```
- Script will process all 300+ products
- Adds custom field: `product_line` with value `pline`, `sline`, etc.
- Takes ~5-10 minutes for 300 products (rate limiting)

### Step 9: Verify Custom Fields Applied
- Check sample products in BigCommerce admin
- Ensure custom field appears in product details

---

## Phase 5: ME - Deploy Theme (10 minutes)

### Step 10: Commit and Push Theme
```bash
cd tovatech-theme
git add .
git commit -m "Add server-side PDP content templates with product line detection"
git push origin feature/products-template
```

### Step 11: Deploy to BigCommerce
```bash
stencil push -a
```
- Apply to your Tovatech channel
- Set as active theme (or test on inactive variation first)

---

## Phase 6: YOU - Test and Validate (15 minutes)

### Step 12: Test Product Pages
Visit these product types:
- ✅ P-line product (e.g., P30H)
- ✅ S-line product (if applicable)
- ✅ Product without custom field (should show default description)

**Check for:**
- Content loads immediately (not via AJAX)
- Accordion expands/collapses
- Foundation styles applied
- Mobile responsive
- No JavaScript errors in console

### Step 13: SEO Validation
1. View page source (Ctrl+U / Cmd+U)
2. Verify accordion HTML is in initial response
3. Run Google PageSpeed Insights
4. Check Core Web Vitals scores

---

## Phase 7: Ongoing Maintenance

### Adding New Products:
**Option A - Manual (for few products):**
1. Add product in BigCommerce admin
2. Add custom field: `product_line` = `pline` (or appropriate line)
3. Content automatically renders using template

**Option B - Bulk (for many products):**
1. Update mapping JSON with new products
2. Re-run bulk assignment script
3. Done

### Updating Content:
1. Edit template file: `/templates/components/products/pdp-pline-content.html`
2. Commit changes to git
3. Run `stencil push`
4. All P-line products updated instantly

---

## Summary Timeline:

| Phase | Who | Time | Status |
|-------|-----|------|--------|
| 1. Product Mapping | YOU | 15 min | ⏳ Pending |
| 2. Template Infrastructure | ME | 30 min | ⏳ Waiting on Phase 1 |
| 3. API Access | YOU | 10 min | ⏳ Waiting on Phase 2 |
| 4. Bulk Custom Fields | ME | 20 min | ⏳ Waiting on Phase 3 |
| 5. Deploy Theme | ME | 10 min | ⏳ Waiting on Phase 4 |
| 6. Test & Validate | YOU | 15 min | ⏳ Waiting on Phase 5 |

**Total Time: ~1.5 hours**

---

## What to Do Now:

**Share with me:**
1. Product-to-line mapping JSON (all 300+ products)
2. BigCommerce API credentials (store hash + access token)

Once I have those, I'll execute Phases 2, 4, and 5. You'll handle Phases 1, 3, and 6.

---

## Technical Architecture

### How It Works:

1. **Custom Field Storage**: Each product has a `product_line` custom field with value like `pline`, `sline`
2. **Template Detection**: Product page template checks custom field value
3. **Component Loading**: Loads appropriate Handlebars partial based on product line
4. **Server-Side Rendering**: Content is in initial HTML (SEO-optimized, fast)
5. **Accordion Enhancement**: jQuery UI accordion initialized on page load

### File Structure:
```
tovatech-theme/
├── templates/
│   ├── pages/
│   │   └── product.html (modified with conditional logic)
│   └── components/
│       └── products/
│           ├── pdp-pline-content.html (P-line template)
│           └── pdp-sline-content.html (S-line template)
├── assets/
│   └── js/
│       └── theme/
│           └── product.js (accordion initialization)
└── scripts/
    └── assign-product-lines.js (bulk API script)
```

### Benefits:
- ✅ **SEO-Optimized**: Content in initial HTML, crawlable by all search engines
- ✅ **Fast**: No AJAX delays, server-side rendering
- ✅ **Scalable**: One template = 300+ products
- ✅ **Maintainable**: Update template → all products updated
- ✅ **Channel-Safe**: Custom fields won't affect other storefronts (use template conditionals)

---

## Questions?

Contact the development team with any questions about implementation.
