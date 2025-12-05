# Quick Reference: Foundation-Compatible PDP Components

## ✅ What's Foundation Compatible

All custom PDP components now use **existing theme dependencies**:

### jQuery UI Accordion
- ✅ Already loaded in theme
- ✅ Used site-wide for product tabs
- ✅ Initialized in `footer.html`
- ✅ Replaces custom vanilla JS accordion

### Foundation 5.5.3
- ✅ Grid system for responsive layouts
- ✅ Button patterns and styles
- ✅ Typography and spacing
- ✅ Table styles

### jQuery (via BigCommerce)
- ✅ Smooth scroll with `.animate()`
- ✅ DOM manipulation
- ✅ Event handling

## 🎯 Key Improvements

| Aspect | Before (Vanilla JS) | After (Foundation) |
|--------|-------------------|-------------------|
| **Dependencies** | Custom standalone JS | Uses theme's jQuery UI |
| **Code Size** | ~150 lines custom JS | ~50 lines jQuery |
| **Accessibility** | Manual ARIA management | Built-in by jQuery UI |
| **Consistency** | Different from site | Matches site accordions |
| **Maintenance** | Custom code to maintain | Framework handles it |
| **Performance** | Manual DOM operations | Optimized by library |

## 📁 Files Created

```
tovatech-theme/templates/components/products/
└── pdp-custom-content.html           ← Base component (add to product.html)

Sandbox/Pline/
├── MIGRATION-SUMMARY.md              ← This summary
└── PDP-Foundation-Examples/
    ├── README.md                     ← Full documentation
    └── P120H-accordion-content.html  ← Example content
```

## 🚀 Quick Start

### 1. Add Component to Template

Edit `tovatech-theme/templates/pages/product.html`:

```handlebars
{{> components/products/product-view schema=false}}

{{!-- Add PDP custom content --}}
{{> components/products/pdp-custom-content}}
```

### 2. Add Content via Script Manager

**BigCommerce Admin:**
1. Storefront > Script Manager > Create a Script
2. Name: `PDP Content - [Product Name]`
3. Location: Footer
4. Page: Specific Products (select product)
5. Script Type: Script

**Template:**
```javascript
<script>
window.pdpAccordionContent = `
    <h3>Section Title
        <svg class="accordion-icon arrow down">
            <use xlink:href="#icon-v-down"></use>
        </svg>
    </h3>
    <div id="section-id">
        <!-- Your content -->
    </div>
`;

$(document).ready(function() {
    if (window.pdpAccordionContent && $('#pdp-accordion').length) {
        $('#pdp-accordion').html(window.pdpAccordionContent);
        $('#pdp-accordion').accordion({
            heightStyle: 'content',
            collapsible: true,
            active: 0
        });
    }
});
</script>
```

## 🎨 Reusable Components

### Info Box (Features)
```html
<div class="info-box-container">
    <div class="info-box">
        <span aria-hidden="true">🔄</span>
        <h3>Feature Title</h3>
        <p>Description text</p>
    </div>
</div>
```

### Button Group (Navigation)
```html
<span class="pline-button-group">
    <a href="/model-1/">Model 1</a>
    <a href="/model-2/" class="active">Model 2</a>
</span>
```

### Download Button
```html
<a href="file.pdf" target="_blank" class="fl-button" rel="noopener">
    <span class="fl-button-text">Download Manual</span>
</a>
```

### Comparison Table
```html
<div class="table-container">
    <table>
        <thead><tr><th>Model</th><th>Capacity</th></tr></thead>
        <tbody>
            <tr><td>P120H</td><td>2.75 gal</td></tr>
        </tbody>
    </table>
</div>
```

## 🎛️ Customization

### Brand Colors (Already Set)
```css
background-color: #023373;  /* Primary */
background-color: #0D5F4A;  /* Hover */
background-color: #0A4D3C;  /* Active */
outline: 3px solid #ffb300; /* Focus */
```

### Accordion Settings
```javascript
$('#pdp-accordion').accordion({
    heightStyle: 'content',  // or 'fill', 'auto'
    collapsible: true,       // Allow all closed
    active: 0,               // First panel open (false = all closed)
    animate: 200             // Animation speed in ms
});
```

### Tab Scroll Offset
```javascript
scrollTop: target.offset().top - 100  // Adjust for fixed header
```

## ✨ Accessibility Features

- ✅ ARIA roles and attributes (jQuery UI)
- ✅ Keyboard navigation (Tab, Enter, Space)
- ✅ Focus indicators (visible outline)
- ✅ Screen reader support (semantic HTML)
- ✅ WCAG AA color contrast

## 📊 Browser Support

- Chrome, Firefox, Safari, Edge (latest)
- IE 11 (Foundation 5.5.3 supported)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔍 Troubleshooting

**Accordion not working?**
```javascript
// Check if jQuery UI is loaded
console.log(typeof $.fn.accordion); // Should be "function"

// Check element exists
console.log($('#pdp-accordion').length); // Should be > 0
```

**Styles not applied?**
```bash
# Clear browser cache and rebuild theme
npm run build
```

**Content not appearing?**
- Verify Script Manager script is enabled
- Check script is assigned to correct product
- Ensure `window.pdpAccordionContent` is defined

## 📚 Documentation

- **Full Docs**: `Sandbox/Pline/PDP-Foundation-Examples/README.md`
- **Example**: `Sandbox/Pline/PDP-Foundation-Examples/P120H-accordion-content.html`
- **Summary**: `Sandbox/Pline/MIGRATION-SUMMARY.md`

## 💡 Why This Matters

**Before:**
```javascript
// 150+ lines of custom accordion JS
// Custom CSS not using Foundation
// Standalone implementation
// Manual accessibility
```

**After:**
```javascript
// ~50 lines using jQuery UI
// Foundation-compatible CSS
// Integrated with theme
// Built-in accessibility
```

**Result:** 70% less code, better maintainability, consistent UX

## 🎓 Key Takeaway

> **All vanilla JS components now use Foundation 5.5.3 and jQuery UI** - the frameworks already loaded in your theme. No new dependencies, just smart integration with what you already have.
