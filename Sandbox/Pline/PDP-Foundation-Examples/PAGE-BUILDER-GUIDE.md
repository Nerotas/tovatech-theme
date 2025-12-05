# Page Builder Quick Start Guide

## Using PDP Content with BigCommerce Page Builder

This guide shows how to add custom accordion content to product pages using BigCommerce's Page Builder (visual editor).

## ⚠️ IMPORTANT: Remove Default Product Description First

**BigCommerce product descriptions must be removed/cleared before adding custom HTML.**

### Why Remove Default Descriptions?

- BigCommerce wraps descriptions in `<article class="productView-description">` with its own accordion
- This conflicts with our custom jQuery UI accordion
- Multiple accordions on the same page cause JavaScript conflicts
- Default description HTML often has inline tables and legacy markup that breaks Foundation styling

### How to Clear Default Description:

1. **Go to product**: Products > View > Edit Product
2. **Find Description field**: Main description editor at top of page
3. **Clear ALL content**:
   - Switch to HTML view
   - Delete everything inside `<article class="productView-description">...</article>`
   - Or delete the entire description field content
4. **Save the product**
5. **Then** add your custom HTML using Method 1 or Method 2 below

**Example of what to DELETE:**
```html
<article class="productView-description">
    <div id="accordion">
        <h3 class="product-description">...</h3>
        <div>...OLD DEFAULT CONTENT...</div>
    </div>
</article>
```

**Result:** Empty description field, ready for your custom Page Builder HTML.

---

## ✅ What You Need

- BigCommerce store with Page Builder enabled
- Product pages where you want custom content
- The HTML files from this folder (copy/paste ready)
- **Empty/cleared default product description**

## 🚀 Quick Steps

### Method 1: Add to Product Description (Recommended)

**Best for:** Adding content that appears for all variants of a product

1. **Go to your product**
   - Navigate to: **Products > View**
   - Click **Edit** on your product (e.g., P120H)

2. **Clear existing description**
   - Scroll to the **Description** section
   - Click **HTML** button (top-right of editor)
   - **Delete all existing content**
   - Leave the field empty

3. **Open HTML editor**
   - Click **HTML** button again if needed
   - Or switch to **Source Code** view

4. **Paste the content**
   - Copy the entire content from `P120H-accordion-content.html`
   - Paste into the empty HTML editor
   - Click **Save**

5. **Done!**
   - View the product page
   - Accordion will automatically work (jQuery UI is in your theme)

### Method 2: Using Page Builder Widgets

**Best for:** More flexibility with layout and positioning

1. **Edit product page**
   - Go to: **Products > View** > **Edit Product**
   - Click **Customize** or **Edit Layout** (Page Builder mode)

2. **Add HTML widget**
   - Drag an **HTML** widget to your desired location
   - Common locations:
     - Below product images
     - After "Add to Cart" button
     - In a custom tab section

3. **Paste content**
   - Click the HTML widget to edit
   - Paste your accordion HTML
   - Click **Save** or **Publish**

4. **Preview & publish**
   - Use preview mode to test
   - Click **Publish** when ready

## 📋 Content Structure

Each HTML file includes:

```html
<!-- Styles (included in file) -->
<style>
    /* Foundation-compatible CSS */
</style>

<!-- Accordion content -->
<div id="accordion">
    <h3>Section 1
        <svg class="accordion-icon">...</svg>
    </h3>
    <div>
        Content here...
    </div>

    <h3>Section 2
        <svg class="accordion-icon">...</svg>
    </h3>
    <div>
        More content...
    </div>
</div>
```

**Important:** Keep the `<div id="accordion">` wrapper - jQuery UI needs this!

## 🎨 Customizing Content

### Change Section Titles

Find the `<h3>` tags and update the text:

```html
<h3>Your New Title Here
    <svg class="accordion-icon">...</svg>
</h3>
```

### Add/Remove Sections

Each section is an `<h3>` + `<div>` pair:

```html
<!-- Add a new section -->
<h3>New Section
    <svg class="accordion-icon arrow down">
        <use xlink:href="#icon-v-down"></use>
    </svg>
</h3>
<div>
    Your content here
</div>
```

### Update Links

Change product links in button groups and tables:

```html
<a href="/your-product-url/">Your Product</a>
```

### Modify Info Boxes

Edit the emoji, title, or description:

```html
<div class="info-box">
    <span aria-hidden="true">🔧</span>  <!-- Change emoji -->
    <h3>Your Feature</h3>               <!-- Change title -->
    <p>Your description</p>             <!-- Change text -->
</div>
```

### Update Tables

Modify specifications or comparison data:

```html
<tr>
    <td>Your Spec</td>
    <td>Your Value</td>
</tr>
```

## 🎯 Available Components

### Download Button

```html
<a href="your-file.pdf" target="_blank" class="fl-button" rel="noopener">
    <span class="fl-button-text">Download Manual</span>
</a>
```

### Info Boxes (Features Grid)

```html
<div class="info-box-container">
    <div class="info-box">
        <span aria-hidden="true">🔄</span>
        <h3>Feature Title</h3>
        <p>Feature description</p>
    </div>
    <!-- Add more boxes as needed -->
</div>
```

### Model Navigation Buttons

```html
<span class="pline-button-group">
    <a href="/model-1/">Model 1</a>
    <a href="/model-2/" class="active">Model 2</a>
    <a href="/model-3/">Model 3</a>
</span>
```

### Specification Table

```html
<div class="table-container">
    <table>
        <thead>
            <tr>
                <th>Specification</th>
                <th>Value</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Model</td>
                <td>P120H</td>
            </tr>
        </tbody>
    </table>
</div>
```

## 💡 Tips & Best Practices

### ✅ DO:
- Copy the entire HTML file (includes styles)
- Keep the `<div id="accordion">` wrapper
- Use the HTML editor, not visual mode
- Test on staging/preview before publishing
- Keep content organized in sections

### ❌ DON'T:
- Remove the `<style>` block (needed for formatting)
- Change the `id="accordion"` attribute
- Remove SVG icons from headers
- Edit in visual mode (can break structure)
- Nest accordions inside accordions

## 🔧 Troubleshooting

### Accordion not expanding/collapsing?

**Check:**
1. Is `<div id="accordion">` present?
2. Are you using `<h3>` tags for headers?
3. Is each `<h3>` followed by a `<div>`?

**Fix:** Make sure jQuery UI is loaded. Add this at the end:

```html
<script>
jQuery(document).ready(function($) {
    $('#accordion').accordion({
        heightStyle: 'content',
        collapsible: true,
        active: 0
    });
});
</script>
```

### Styles not showing?

**Check:**
1. Did you paste the `<style>` block?
2. Is it at the top of your HTML?

**Fix:** Copy the entire HTML file, including styles.

### Links not working?

**Check:**
1. Are your product URLs correct?
2. Do the products exist in your store?

**Fix:** Update URLs to match your actual product paths.

## 📁 Example Files

This folder contains complete examples:

- `P120H-accordion-content.html` - Full P120H product content
- `README.md` - Detailed documentation
- `QUICK-REFERENCE.md` - Component snippets

## 🎓 Need More Help?

### Common Scenarios

**"I want to add this to multiple products"**
- Copy/paste the HTML to each product's description
- Update product-specific content (model numbers, specs, links)

**"I want to use Page Builder widgets instead"**
- Use Method 2 (HTML widgets)
- Allows more layout flexibility
- Can combine with other Page Builder elements

**"I want to customize the colors"**
- Edit the CSS in the `<style>` block
- Brand colors are already set:
  - Primary: `#023373`
  - Hover: `#0D5F4A`
  - Active: `#0A4D3C`

**"The accordion doesn't match my theme"**
- The styles are Foundation-compatible
- jQuery UI accordion matches your theme's existing accordions
- No additional styling needed

## 📚 Additional Resources

- [jQuery UI Accordion Docs](https://jqueryui.com/accordion/)
- [Foundation 5.5.3 Docs](https://foundation.zurb.com/sites/docs/v/5.5.3/)
- BigCommerce Page Builder Guide (in your admin help)

---

**Questions?** Check the main README.md for more technical details.
