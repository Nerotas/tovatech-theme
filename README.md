# tovatech-theme

Custom BigCommerce Stencil theme for Tovatech, built on the Vault framework by Lone Star Templates.

## Overview

This theme has been customized specifically for Tovatech with enhanced product displays, custom color schemes, and optimized navigation for industrial and scientific equipment.

## Tech Stack

### BigCommerce Stencil
- **Stencil CLI**: Theme development framework for BigCommerce
- **Handlebars**: Templating engine for dynamic content
- **Front Matter**: YAML configuration for page-level data fetching
- **Custom Helpers**: BigCommerce-specific helpers like `{{region}}`, `{{lang}}`, `{{inject}}`

### Foundation Framework 5.5.3
The theme uses Foundation as its CSS framework, providing:

**Grid System:**
```html
<div class="row">
  <div class="small-12 medium-6 large-4 columns">
    <!-- Responsive columns -->
  </div>
</div>
```

**Available Components:**
- **Buttons**: `.button`, `.button--primary`, `.button--secondary`
- **Forms**: Styled inputs, selects, checkboxes, validation
- **Navigation**: Top bar, dropdowns, breadcrumbs, pagination
- **Modals/Reveals**: Popup dialogs
- **Tabs**: Tabbed content (used for related products)
- **Accordions**: Collapsible sections
- **Alerts**: Notification boxes
- **Tooltips**: Hover tips
- **Panels**: Card-like containers
- **Utilities**: Visibility classes, floats, text alignment

**Documentation:** [Foundation 5 Docs](https://get.foundation/sites/docs-v5/)

## Theme Variations

1. **Bright** - Original Vault bright color scheme
2. **Cool** - Original Vault cool color scheme
3. **Tovatech Colors** - Custom branded colors for Tovatech
4. **Natural** - Original Vault natural color scheme

## Key Customizations

- Increased related products limit to 20 items
- Lazy loading on product carousels for better performance
- Related products section moved above user-inserted content
- Custom Tovatech color palette based on brand guidelines
- Optimized for industrial/scientific equipment display

## Development

### Prerequisites
- Node.js v20+
- BigCommerce Stencil CLI: `npm install -g @bigcommerce/stencil-cli`

### Setup
```bash
cd tovatech-theme
npm install
stencil init  # Configure store credentials
```

### Local Development
```bash
stencil start  # Runs on http://localhost:3000
```

### Building
```bash
npm run build  # Production build
npm run buildDev  # Development build
```

### Deployment
```bash
stencil push  # Upload to BigCommerce (saved as inactive theme)
```

## Project Structure

```
tovatech-theme/
├── assets/
│   ├── scss/        # Stylesheets (SCSS)
│   ├── js/          # JavaScript
│   ├── fonts/       # Custom fonts
│   └── icons/       # SVG icons
├── templates/
│   ├── components/  # Reusable template partials
│   ├── layout/      # Page layouts
│   └── pages/       # Page templates
├── lang/            # Translation files
├── config.json      # Theme configuration & variations
└── schema.json      # Theme settings schema
```

## Important Files

- **config.json**: Theme metadata, variations, and default settings
- **schema.json**: Customizable theme settings for store admin
- **stencil.conf.cjs**: Webpack configuration for builds
- **templates/pages/product.html**: Product page template with related products

## Safe Development Workflow

1. `stencil start` - 100% safe, local preview only
2. `stencil push` - Uploads as inactive theme (doesn't affect live store)
3. Preview in BigCommerce admin before applying
4. Apply theme when ready to go live

## Notes

- `.stencil` and `secrets.stencil.json` contain store credentials (gitignored)
- Theme uses webpack for bundling
- Foundation 5.5.3 is the base CSS framework (do not add Bootstrap without removing Foundation)
- Related products data is fetched via front matter limits in page templates
