# P-Line Product-Specific Information System

## Overview

The P-Line ultrasonic cleaner products use a **URL-based routing system** to display product-specific information without requiring custom fields in BigCommerce. This approach uses Handlebars `{{#contains}}` helpers to detect which product is being viewed based on the URL path, then conditionally renders the appropriate content.

## How It Works

### 1. Template Routing (`product.html`)

The main product template routes P-line products to a specialized template:

```handlebars
{{#contains product.url '-p'}}
  {{> pages/products/product-pline settings=settings product=product}}
{{else}}
  {{> pages/products/default-product settings=settings product=product}}
{{/contains}}
```

**Detection Logic**: If the product URL contains `-p` (e.g., `/elma-digital-ultrasonic-cleaner-p30h/`), it routes to the P-line template.

### 2. P-Line Template (`product-pline.html`)

This template uses the custom `p-line-product-view.html` partial:

```handlebars
{{> components/products/product-views/p-line-product-view settings=../settings schema=true}}
```

### 3. Product-Specific Information (`p-line-product-view.html`)

The partial contains URL-based conditionals for each model:

```handlebars
<div class="desc_table">
    {{#contains product.url 'p30h'}}
    <h3>Dual frequency, Variable Power, Maximum versatility</h3>
    <div class="table-container">
        <table>
            <caption>Selected model details</caption>
            <thead>
                <tr>
                    <th scope="col">Tank Volume (Gallons)</th>
                    <th scope="col">Internal Dimensions (L x W x H in.)</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>0.8</td>
                    <td>9.4 x 5.4 x 3.9</td>
                </tr>
            </tbody>
        </table>
    </div>
    <ul>
        <li>Our most popular and most advanced laboratory model</li>
        <li>Ultra-delicate cleaning at a nearly silent 80 kHz frequency</li>
        <li>Remarkably strong mixing and cleaning at 37 kHz frequency</li>
        <li>Custom programmable to the cleaning task</li>
        <li>Full-function digital display control panel</li>
        <li>Lid Included</li>
        <li>Basket sold separately</li>
    </ul>
    {{/contains}}

    {{#contains product.url 'p30se'}}
    <!-- P30SE specific content -->
    {{/contains}}

    <!-- Additional models... -->
</div>
```

## Implementation Pattern for New Product Lines

### Step 1: Identify URL Pattern

Determine a unique URL pattern that identifies all products in the line:
- **P-Line**: Contains `-p` in URL (e.g., `product-p30h`, `product-p60h`)
- **Example for S-Line**: Could use `-s` (e.g., `product-s30h`, `product-s60h`)
- **Example for TI-H**: Could use `-ti-h` (e.g., `product-ti-h-5`, `product-ti-h-10`)

### Step 2: Create Routing in `product.html`

Add conditional routing to the main product template:

```handlebars
{{#contains product.url '-YOUR-PATTERN'}}
  {{> pages/products/product-yourline settings=settings product=product}}
{{else if contains product.url '-p'}}
  {{> pages/products/product-pline settings=settings product=product}}
{{else}}
  {{> pages/products/default-product settings=settings product=product}}
{{/contains}}
```

### Step 3: Create Product Line Template

Create `templates/pages/products/product-yourline.html`:

```handlebars
{{> components/common/breadcrumbs breadcrumbs=breadcrumbs}}
{{#each product.shipping_messages}}
  {{> components/common/alert/alert-info message}}
{{/each}}

<div>
  {{> components/products/product-views/your-line-product-view settings=../settings schema=true}}

  <!-- Accordion sections, tabs, etc. -->
</div>
```

### Step 4: Create Custom Product View Partial

Create `templates/components/products/product-views/your-line-product-view.html`:

```handlebars
<div class="productView">
    <!-- Standard product view sections (title, images, price, etc.) -->

    <section class="productView-details">
        <dl class="productView-info">
            <!-- Product info fields -->
        </dl>

        <!-- Product-specific information -->
        <div class="desc_table">
            {{#contains product.url 'model1'}}
            <h3>Model 1 Title</h3>
            <div class="table-container">
                <table>
                    <!-- Model 1 specs -->
                </table>
            </div>
            <ul>
                <li>Model 1 feature 1</li>
                <li>Model 1 feature 2</li>
            </ul>
            {{/contains}}

            {{#contains product.url 'model2'}}
            <!-- Model 2 specific content -->
            {{/contains}}

            <!-- Additional models... -->
        </div>

        <!-- Model navigation buttons -->
        <h3 id="models-heading">Models:</h3>
        <div class="button-group">
            <a href="/product-model1/">Model 1</a>
            <a href="/product-model2/">Model 2</a>
        </div>

        <!-- Add to cart form -->
    </section>
</div>
```

### Step 5: Add Multiple Content Sections (Optional)

If you need the same routing logic in multiple places (e.g., specification tables in accordions):

```handlebars
<!-- In accordion specifications section -->
<h3>{{product.title}} Specifications</h3>
<div>
    <div class="table-container">
        <table>
            <tbody>
                {{#contains product.url 'model1'}}
                <tr>
                    <th scope="row">Specification A</th>
                    <td>Value for Model 1</td>
                </tr>
                {{/contains}}

                {{#contains product.url 'model2'}}
                <tr>
                    <th scope="row">Specification A</th>
                    <td>Value for Model 2</td>
                </tr>
                {{/contains}}

                <!-- Common specifications -->
                <tr>
                    <th scope="row">Common Spec</th>
                    <td>Value for all models</td>
                </tr>
            </tbody>
        </table>
    </div>
</div>
```

## P-Line Current Implementation

### Models Supported
1. **P30H** - 0.8 gal, 9.4 x 5.4 x 3.9 in (Most popular model with drain)
2. **P30SE** - 0.8 gal, 9.4 x 5.4 x 3.9 in (Economy version without drain)
3. **P60H** - 1.5 gal, 11.8 x 5.9 x 5.9 in (Larger capacity)
4. **P70H** - 1.8 gal, 19.9 x 5.4 x 3.9 in (Extended length)
5. **P120H** - 3.5 gal, 11.8 x 9.4 x 7.9 in (Large capacity)
6. **P180H** - 5.0 gal, 12.9 x 11.8 x 7.9 in (Extra-large capacity)
7. **P300H** - 7.5 gal, 19.9 x 11.8 x 7.9 in (Largest model)

### Content Locations

**Product-specific information appears in TWO places:**

1. **Product View Section** (`p-line-product-view.html`, line ~385)
   - Displays above the "Models:" navigation buttons
   - Shows tank volume table and feature bullets
   - Unique content for each model

2. **Accordion Specifications Section** (`product-pline.html`, line ~408)
   - Inside the "Model Specifications" accordion
   - Shows technical specifications table
   - Tank capacity, dimensions, drain status
   - Common specs (voltage, frequency, heating)

## Advantages of URL-Based Routing

1. **No Custom Fields Required**: Avoids BigCommerce custom field limitations and complexity
2. **Easy to Maintain**: All content in template files, version controlled
3. **Consistent Structure**: Same pattern for all products in a line
4. **SEO Friendly**: Each product has unique URL and content
5. **Scalable**: Easy to add new models by copying the pattern
6. **Performance**: No additional API calls or database queries

## Best Practices

### 1. Use Specific URL Patterns
Choose URL patterns that are:
- **Unique**: Won't accidentally match other products
- **Consistent**: Same pattern across all models in the line
- **Short**: Easy to detect (e.g., `p30h`, `p60h`, not `p-30-h-model`)

### 2. Keep Content DRY (Don't Repeat Yourself)
- Put common content OUTSIDE the `{{#contains}}` blocks
- Only put model-specific content inside conditionals
- Example:
  ```handlebars
  {{#contains product.url 'p30h'}}
  <td>0.8 gal</td>  <!-- Model specific -->
  {{/contains}}

  <tr>
    <th>Voltage</th>
    <td>115-120, 220-240</td>  <!-- Common to all models -->
  </tr>
  ```

### 3. Organize by Sections
Group related conditional content together:
- Product highlights (table + bullets)
- Specifications
- Features
- Accessories/Related products

### 4. Document Model URLs
Keep a reference list of all model URLs and their detection patterns:
```
P30H:  /elma-digital-ultrasonic-cleaner-p30h/  → 'p30h'
P30SE: /elma-digital-ultrasonic-cleaner-p30se/ → 'p30se'
P60H:  /elma-ultrasonic-cleaner-p60h/          → 'p60h'
```

### 5. Test All Models
After implementing routing, verify:
- [ ] Each model displays correct information
- [ ] Common content appears for all models
- [ ] No content appears for non-matching products
- [ ] Active state highlights correct model in navigation

## Troubleshooting

### Content Not Appearing
- Check product URL matches the `{{#contains}}` pattern exactly
- Verify product is being routed to correct template
- Check for typos in URL pattern (case-sensitive)

### Wrong Content Showing
- URL pattern may be too broad (e.g., `'p'` matches too many)
- Make pattern more specific (e.g., `'p30h'` instead of `'p30'`)

### Content Showing for Wrong Products
- Main routing pattern too broad (e.g., `-p` matching `example-product`)
- Refine routing pattern in `product.html`

### Multiple Models Matching
- URL patterns overlap (e.g., `'p30'` matches both `p30h` and `p30se`)
- Use more specific patterns (full model name)

## Future Enhancements

Consider these additions for other product lines:

1. **Image Galleries**: Model-specific product images
2. **Video Embeds**: Model-specific demonstration videos
3. **Downloads**: Model-specific manuals, spec sheets, CAD files
4. **Accessories**: Model-specific recommended accessories
5. **Comparison Tables**: Compare current model vs others in line
6. **Application Examples**: Model-specific use cases

## Files to Reference

- **Main Router**: `templates/pages/product.html`
- **P-Line Template**: `templates/pages/products/product-pline.html`
- **P-Line Product View**: `templates/components/products/product-views/p-line-product-view.html`
- **Default Product Template**: `templates/pages/products/default-product.html`

## Quick Start Checklist for New Product Line

- [ ] Identify unique URL pattern for product line
- [ ] Create `product-yourline.html` template
- [ ] Create `your-line-product-view.html` partial
- [ ] Add routing logic to `product.html`
- [ ] Implement `{{#contains}}` blocks for each model
- [ ] Add model-specific content (specs, features, images)
- [ ] Add model navigation buttons
- [ ] Style with Foundation-compatible CSS
- [ ] Test all models for correct content display
- [ ] Verify non-matching products use default template
- [ ] Document model URL patterns
- [ ] Commit to version control with descriptive message

---

**Last Updated**: December 8, 2025
**Product Lines Using This Pattern**: P-Line (7 models)
**Template Version**: Cornerstone/Stencil
