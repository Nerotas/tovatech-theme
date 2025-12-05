# PDP Custom Content - Foundation Compatible

This implementation uses **Foundation 5.5.3** and **jQuery UI** components that are already included in the Tovatech Custom Theme, ensuring compatibility and consistency with the existing theme.

## Overview

The custom PDP (Product Detail Page) content system consists of:

1. **Base Component** (`pdp-custom-content.html`) - Provides the tab navigation and accordion structure
2. **Product-Specific Content** - Added via BigCommerce Script Manager for each product
3. **Foundation Integration** - Uses existing jQuery UI accordion and Foundation styles

## Why This Approach?

✅ **Uses Existing Foundation Framework** - No new dependencies  
✅ **jQuery UI Accordion** - Already initialized in theme (`footer.html`)  
✅ **Accessible** - Proper ARIA attributes and keyboard navigation  
✅ **Responsive** - Foundation grid system for info boxes  
✅ **SEO-Friendly** - Semantic HTML with proper heading structure  
✅ **Maintainable** - Content managed through BigCommerce admin  

## Components Used

### Foundation 5.5.3 Features
- Grid system for responsive layouts
- Button styles (customized for brand colors)
- Typography and spacing utilities
- Responsive utilities

### jQuery UI (Already in Theme)
- Accordion widget
- Smooth animations
- Collapsible panels

### Custom Styles
- Tab navigation (Foundation-compatible)
- Button groups (following Foundation button patterns)
- Info boxes (using Foundation grid)
- Tables (Foundation-compatible)

## Installation

### Step 1: Add Base Component to Product Template

Edit `/templates/pages/product.html` and add the component after the product description:

```handlebars
{{> components/products/product-view schema=false}}

{{!-- Add custom PDP content here --}}
{{> components/products/pdp-custom-content}}

{{#if theme_settings.show_product_description_tabs '===' false}}
    {{#if product.description}}
```

### Step 2: Add Product-Specific Content

For each product that needs custom content:

1. Go to **Storefront > Script Manager**
2. Click **Create a Script**
3. Configure:
   - **Script Name**: `PDP Content - [Product Name]`
   - **Location**: `Footer`
   - **Select pages**: `Specific Pages > Products` (select the product)
   - **Script Category**: `Essential`
   - **Script Type**: `Script`

4. Add the content wrapped in a snippet script:

```javascript
<script>
    // Define the snippet content
    window.pdpAccordionContent = `
        <h3 class="product-line-description">
            <span class="tab-title">Product Line Description</span>
            <svg class="accordion-icon arrow down"><use xlink:href="#icon-v-down"></use></svg>
        </h3>
        <div id="product-line-description">
            <!-- Your content here -->
        </div>
        
        <!-- Add more accordion sections as needed -->
    `;
    
    // Inject content when DOM is ready
    $(document).ready(function() {
        if (window.pdpAccordionContent && $('#pdp-accordion').length) {
            $('#pdp-accordion').html(window.pdpAccordionContent);
            // Re-initialize accordion
            $('#pdp-accordion').accordion('destroy').accordion({
                heightStyle: 'content',
                collapsible: true,
                active: 0
            });
        }
    });
</script>
```

## Content Structure

### Accordion Sections

Each accordion section follows this structure:

```html
<h3 class="section-name">
    <span class="tab-title">Section Title</span>
    <svg class="accordion-icon arrow down"><use xlink:href="#icon-v-down"></use></svg>
</h3>
<div id="section-id">
    <!-- Section content -->
</div>
```

**Required Elements:**
- `<h3>` tag for accordion headers (jQuery UI convention)
- Unique `id` on the content `<div>`
- `accordion-icon` SVG for expand/collapse indicator

### Info Boxes

Use for feature highlights:

```html
<div class="info-box-container">
    <div class="info-box">
        <span aria-hidden="true">🔄</span>
        <h3>Feature Title</h3>
        <p>Feature description text...</p>
    </div>
    <!-- Add more info boxes as needed -->
</div>
```

### Tables

Use for specifications and comparisons:

```html
<div class="table-container">
    <table>
        <thead>
            <tr>
                <th>Column 1</th>
                <th>Column 2</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Data 1</td>
                <td>Data 2</td>
            </tr>
        </tbody>
    </table>
</div>
```

### Button Groups

Use for model navigation:

```html
<h4>Compare Models <span class="pline-button-group">
    <a href="/product-1/">Model 1</a>
    <a href="/product-2/" class="active">Model 2</a>
    <a href="/product-3/">Model 3</a>
</span></h4>
```

### Download Buttons

Use for PDFs and resources:

```html
<a href="https://example.com/manual.pdf" 
   target="_blank" 
   class="fl-button" 
   rel="noopener">
    <span class="fl-button-text">Download Manual</span>
</a>
```

## Tab Navigation

The component automatically creates tab navigation for:
- Related Products (if present)
- All accordion sections (based on their `id` attributes)

**To add a new tab:**
1. Add the accordion section with a unique `id`
2. Update the tab navigation in `pdp-custom-content.html`:

```html
<div class="tab-navigation" role="navigation" aria-label="Product sections">
    <ul>
        <li><a href="#tab-related" class="js-scroll-to">Related Products</a></li>
        <li><a href="#your-section-id" class="js-scroll-to">Your Section Title</a></li>
    </ul>
</div>
```

## Customization

### Brand Colors

Current theme colors (update in CSS if needed):
- **Primary**: `#023373` (Dark Blue)
- **Hover**: `#0D5F4A` (Dark Green)
- **Active**: `#0A4D3C` (Darker Green)
- **Focus**: `#ffb300` (Gold)

### Accordion Behavior

Modify accordion settings in the JavaScript:

```javascript
$('#pdp-accordion').accordion({
    heightStyle: 'content',    // 'content', 'fill', or 'auto'
    collapsible: true,         // Allow all panels to be closed
    active: 0,                 // Initially open panel (0 = first, false = all closed)
    animate: 200               // Animation speed in ms
});
```

### Tab Navigation Scroll Offset

Adjust scroll position to account for fixed headers:

```javascript
scrollTop: target.offset().top - 100  // Change 100 to desired offset
```

## Accessibility Features

✅ **Keyboard Navigation** - Tab, Enter, Space keys supported  
✅ **ARIA Attributes** - Proper roles and labels  
✅ **Focus Management** - Visual focus indicators  
✅ **Screen Reader Support** - Semantic HTML and descriptive text  
✅ **Color Contrast** - WCAG AA compliant colors  

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- IE 11 (Foundation 5.5.3 support)

## Performance Considerations

- **Lazy Loading**: Images in accordion panels load only when visible
- **Throttled Scroll**: Tab highlighting updates are throttled to 100ms
- **jQuery UI**: Lightweight accordion implementation
- **CSS Transitions**: Hardware-accelerated animations

## Troubleshooting

### Accordion Not Working
- Check that jQuery UI is loaded (`#accordion` should work on other pages)
- Verify `#pdp-accordion` element exists in DOM
- Check browser console for JavaScript errors

### Tab Navigation Not Scrolling
- Ensure target sections have matching `id` attributes
- Check that jQuery is loaded before the script
- Verify scroll offset doesn't push content off-screen

### Styles Not Applied
- Clear browser cache
- Verify Foundation CSS is loaded
- Check for CSS conflicts with `!important` rules

### Content Not Appearing
- Check Script Manager script is enabled
- Verify script is assigned to correct product
- Ensure script location is set to "Footer"
- Check that `window.pdpAccordionContent` is defined

## Example Products

See `/Sandbox/Pline/PDP-Foundation-Examples/` for complete product examples:
- P30H, P30SE, P60H, P70H
- P120H, P180H, P300H

Each example includes:
- Product line description with info boxes
- Model specifications table
- Comparison table with all models
- Download buttons and navigation

## Related Files

- `/templates/components/products/pdp-custom-content.html` - Base component
- `/templates/components/products/description-accordion-tabs.html` - Standard accordion
- `/templates/components/common/footer.html` - jQuery UI initialization
- `/assets/scss/components/foundation/accordion/` - Foundation accordion styles

## Support

For questions or issues, refer to:
- [Foundation 5.5.3 Documentation](https://foundation.zurb.com/sites/docs/v/5.5.3/)
- [jQuery UI Accordion Documentation](https://jqueryui.com/accordion/)
- BigCommerce Stencil Documentation
