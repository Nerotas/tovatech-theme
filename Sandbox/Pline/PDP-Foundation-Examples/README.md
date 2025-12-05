# PDP Custom Content - Foundation Compatible

This implementation uses **Foundation 5.5.3** and **jQuery UI** components that are already included in the Tovatech Custom Theme, ensuring compatibility and consistency with the existing theme.

## ⚠️ CRITICAL: Remove Default Product Descriptions

**You MUST clear/remove BigCommerce's default product description before adding custom HTML.**

### Why Remove Default Descriptions?

BigCommerce automatically wraps product descriptions in:
```html
<article class="productView-description">
    <div id="accordion">
        <!-- Default content with conflicting structure -->
    </div>
</article>
```

**Problems this causes:**
- ❌ Conflicts with our custom jQuery UI accordion
- ❌ Duplicate `#accordion` IDs break JavaScript
- ❌ Legacy inline table markup breaks Foundation styling
- ❌ Multiple accordion initializations cause errors

### How to Remove Default Description:

1. **Navigate**: Products > View > Edit Product
2. **Find**: Main Description editor (top of product edit page)
3. **Clear**:
   - Switch to HTML view (`</>` button)
   - Delete ALL existing content
   - Leave field completely empty
4. **Save** the product

**After clearing**, you can add custom HTML using Page Builder methods below.

---

## Overview

The custom PDP (Product Detail Page) content system consists of:

1. **Foundation-Compatible HTML Widgets** - Copy/paste ready HTML for Page Builder
2. **Product-Specific Content** - Added via BigCommerce Page Builder (drag-and-drop)
3. **Foundation Integration** - Uses existing jQuery UI accordion and Foundation styles
4. **Empty Default Descriptions** - Required to avoid conflicts

## Why This Approach?

✅ **Uses Existing Foundation Framework** - No new dependencies
✅ **jQuery UI Accordion** - Already initialized in theme (`footer.html`)
✅ **Page Builder Compatible** - Copy/paste HTML directly into widgets
✅ **No Code Required** - Merchants can add content via visual editor
✅ **Accessible** - Proper ARIA attributes and keyboard navigation
✅ **Responsive** - Foundation grid system for info boxes
✅ **SEO-Friendly** - Semantic HTML with proper heading structure
✅ **No Conflicts** - Custom HTML replaces default descriptions entirely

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

### Step 0: REMOVE Default Product Description (REQUIRED)

**Do this FIRST for every product:**

1. Go to **Products > View** > Find product > **Edit**
2. Scroll to **Description** field (main editor at top)
3. Click **HTML** view button (`</>`)
4. **Delete everything** in the editor
5. **Save** the product (leave description empty)

Without this step, the custom accordion will not work correctly.

### Step 1: Verify Accordion Initialization

The accordion JavaScript is already initialized in `/templates/components/common/footer.html`. Verify this code exists:

```javascript
$("#accordion").accordion({
  heightStyle: "content",
  collapsible: true,
});
```

### Step 2: Add Content via Page Builder

For each product that needs custom content:

1. Go to **Products > View** (find your product)
2. Click **Edit** on the product
3. **Ensure Description field is empty** (see Step 0)
4. Scroll to the **Description** section or use Page Builder
5. Click **Switch to HTML Editor** (or use Page Builder's HTML widget)
6. Paste your custom HTML content (see examples below)
7. Click **Save**

**Important:** The HTML must use the jQuery UI accordion structure with `#accordion` ID:

```html
<div id="accordion">
    <h3>Section Title
        <svg class="accordion-icon arrow down">
            <use xlink:href="#icon-v-down"></use>
        </svg>
    </h3>
    <div>
        <!-- Your content here -->
    </div>

    <!-- Add more sections as needed -->
</div>
```

### Alternative: Using Page Builder Widgets

If your product page uses Page Builder (Layout Mode):

1. Go to **Products > View** > **Edit Product**
2. **Clear default description first** (Step 0)
3. Click **Customize** or **Edit in Page Builder**
4. Drag an **HTML** widget to your desired location
5. Paste your accordion HTML into the widget
6. Click **Publish** or **Save**

## Content Structure

### Accordion Sections

Each accordion section follows this structure for jQuery UI:

```html
<div id="accordion">
    <h3>Section Title
        <svg class="accordion-icon arrow down">
            <use xlink:href="#icon-v-down"></use>
        </svg>
    </h3>
    <div>
        <!-- Section content goes here -->
    </div>

    <h3>Another Section
        <svg class="accordion-icon arrow down">
            <use xlink:href="#icon-v-down"></use>
        </svg>
    </h3>
    <div>
        <!-- More content -->
    </div>
</div>
```

**Required Elements:**
- Wrapper `<div id="accordion">` - jQuery UI targets this ID
- `<h3>` tags for accordion headers (jQuery UI convention)
- `<div>` immediately following each `<h3>` for content panels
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

If you want tab navigation (optional), add this HTML **above** your accordion:

```html
<div class="tab-navigation" role="navigation" aria-label="Product sections">
    <ul>
        <li><a href="#section-1" class="js-scroll-to">Section 1</a></li>
        <li><a href="#section-2" class="js-scroll-to">Section 2</a></li>
    </ul>
</div>

<script>
(function($) {
    $('.js-scroll-to').on('click', function(e) {
        e.preventDefault();
        var targetId = $(this).attr('href').substring(1);
        var $target = $('#accordion h3:contains("' + targetId.replace(/-/g, ' ') + '")');

        if ($target.length) {
            $('html, body').animate({
                scrollTop: $target.offset().top - 100
            }, 600);

            if (!$target.hasClass('ui-accordion-header-active')) {
                $target.trigger('click');
            }
        }
    });
})(jQuery);
</script>
```

**Note:** Tab navigation is optional. Most users prefer the accordion-only approach for simplicity.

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
