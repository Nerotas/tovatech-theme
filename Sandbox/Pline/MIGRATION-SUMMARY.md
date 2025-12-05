# PDP Components - Foundation Migration Summary

## What Changed

### ❌ Original Approach (Vanilla JS)
The original PDP files used custom vanilla JavaScript for:
- Custom accordion implementation with manual DOM manipulation
- Custom smooth scroll with `scrollIntoView`
- Standalone CSS with no framework integration

### ✅ New Approach (Foundation Compatible)

**Now uses existing theme components:**

1. **jQuery UI Accordion** (already in theme)
   - Initialized in `/templates/components/common/footer.html`
   - Same accordion used throughout the site
   - Consistent behavior and styling

2. **Foundation 5.5.3 Integration**
   - Uses Foundation grid system for responsive layouts
   - Button styles follow Foundation patterns
   - Typography and spacing use Foundation utilities
   - Table styles compatible with Foundation tables

3. **jQuery for DOM Manipulation**
   - Already loaded in theme (jQuery 3.x via BigCommerce)
   - Smooth scroll using jQuery `.animate()`
   - Event handling with jQuery selectors

## Key Benefits

✅ **No New Dependencies** - Uses libraries already in theme  
✅ **Consistent UI** - Matches existing accordion behavior  
✅ **Maintainable** - Standard Foundation/jQuery UI patterns  
✅ **Accessible** - Proper ARIA attributes and keyboard support  
✅ **SEO-Friendly** - Semantic HTML structure  
✅ **Responsive** - Foundation grid handles all screen sizes  

## File Structure

```
tovatech-theme/
├── templates/
│   └── components/
│       └── products/
│           ├── pdp-custom-content.html       ← New base component
│           └── description-accordion-tabs.html ← Existing accordion reference
│
Sandbox/Pline/
├── PDP/                                        ← Original vanilla JS files
│   ├── P120H/
│   ├── P180H/
│   └── ...
│
└── PDP-Foundation-Examples/                    ← New Foundation examples
    ├── README.md                               ← Complete documentation
    └── P120H-accordion-content.html            ← Example content
```

## Implementation Comparison

### Original Vanilla JS Accordion

```javascript
document.addEventListener("DOMContentLoaded", () => {
    const accordionHeaders = document.querySelectorAll(".accordion-header");
    
    accordionHeaders.forEach(header => {
        const toggle = () => {
            const isOpen = header.getAttribute('aria-expanded') === 'true';
            if (isOpen) {
                header.classList.remove('open');
                content.style.display = 'none';
            } else {
                header.classList.add('open');
                content.style.display = 'block';
            }
        };
        
        header.addEventListener('click', toggle);
    });
});
```

### New Foundation/jQuery UI Approach

```javascript
$(document).ready(function() {
    // jQuery UI handles all accordion logic
    $('#pdp-accordion').accordion({
        heightStyle: 'content',
        collapsible: true,
        active: 0
    });
});
```

**Advantages:**
- ✅ 90% less code
- ✅ Built-in animations
- ✅ Accessibility features included
- ✅ Cross-browser tested
- ✅ Memory management handled

## CSS Framework Integration

### Original Custom CSS

```css
.accordion {
    border: 1px solid #ddd;
    border-radius: 5px;
    /* ... custom styles ... */
}

.accordion-header {
    background-color: #f4f4f4;
    cursor: pointer;
    /* ... custom styles ... */
}
```

### New Foundation-Compatible CSS

```css
/* Uses Foundation variables and patterns */
.info-box-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem; /* Foundation spacing */
}

/* Extends existing theme accordion styles */
#pdp-accordion .accordion-icon {
    /* Works with theme's SVG icons */
}
```

**Advantages:**
- ✅ Inherits theme colors and spacing
- ✅ Responsive by default (Foundation grid)
- ✅ Consistent with site-wide styles
- ✅ Easier to maintain and update

## Integration Points

### 1. Product Template
Add component to `/templates/pages/product.html`:

```handlebars
{{> components/products/product-view}}

{{!-- Add custom PDP content --}}
{{> components/products/pdp-custom-content}}
```

### 2. Content via Script Manager
Each product's custom content added via BigCommerce admin:

```javascript
<script>
window.pdpAccordionContent = `
    <h3>Section Title
        <svg class="accordion-icon"><use xlink:href="#icon-v-down"></use></svg>
    </h3>
    <div id="section-id">
        Content here...
    </div>
`;
</script>
```

### 3. Accordion Initialization
Already exists in `/templates/components/common/footer.html`:

```javascript
$("#accordion").accordion({
    heightStyle: "content",
    collapsible: true,
});
```

## Component Reusability

The new components are designed for reuse:

### Info Boxes
```html
<div class="info-box-container">
    <div class="info-box">
        <span aria-hidden="true">🔄</span>
        <h3>Feature</h3>
        <p>Description</p>
    </div>
</div>
```
✅ Used for: Features, benefits, specifications  
✅ Responsive: Auto-fits columns based on screen size  
✅ Accessible: Proper heading hierarchy

### Button Groups
```html
<span class="pline-button-group">
    <a href="/model-1/">Model 1</a>
    <a href="/model-2/" class="active">Model 2</a>
</span>
```
✅ Used for: Product navigation, model selection  
✅ Brand colors: Matches Tovatech palette  
✅ Keyboard accessible: Full keyboard navigation

### Tables
```html
<div class="table-container">
    <table>
        <thead>...</thead>
        <tbody>...</tbody>
    </table>
</div>
```
✅ Used for: Specifications, comparisons  
✅ Responsive: Horizontal scroll on mobile  
✅ Foundation compatible: Uses theme table styles

## Migration Checklist

- [x] Create Foundation-compatible base component
- [x] Use jQuery UI accordion (already in theme)
- [x] Implement smooth scroll with jQuery
- [x] Use Foundation grid for responsive layouts
- [x] Match existing theme button styles
- [x] Ensure accessibility (ARIA, keyboard navigation)
- [x] Create documentation and examples
- [ ] Test on all browsers
- [ ] Add to product.html template
- [ ] Create content via Script Manager for each product
- [ ] Deploy to staging environment

## Next Steps

1. **Review the component**: Check `/templates/components/products/pdp-custom-content.html`
2. **Read documentation**: See `/Sandbox/Pline/PDP-Foundation-Examples/README.md`
3. **Test example**: Review `/Sandbox/Pline/PDP-Foundation-Examples/P120H-accordion-content.html`
4. **Add to template**: Include in `product.html`
5. **Create content**: Use Script Manager to add product-specific content

## Questions?

- **Why jQuery UI instead of Foundation accordion?** Foundation 5.5.3 doesn't have a built-in accordion component. jQuery UI is already in the theme and provides a robust, accessible solution.

- **Why not use the vanilla JS files as-is?** They work, but don't integrate with the theme's existing components, making maintenance harder and creating inconsistent UX.

- **Can I still use custom JavaScript?** Yes! The new approach is extensible. You can add custom JS that works alongside jQuery UI.

- **What about performance?** jQuery UI is lightweight (~30KB) and already loaded. The new approach is actually faster due to less custom code.
