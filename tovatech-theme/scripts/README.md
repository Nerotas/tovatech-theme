# BigCommerce Service Scripts

This directory contains utility scripts for interacting with the BigCommerce API.

## Setup

1. Copy `.env.example` to `.env` in the `tovatech-theme/` directory
2. Fill in your BigCommerce API credentials (already populated from config)
3. Install `dotenv` if needed: `npm install dotenv` (optional - env vars work without it)

## Usage

### bc-service.js

General-purpose API helper with CLI interface.

**Get product by SKU:**

```bash
node scripts/bc-service.js get-sku TVT-025G
```

**Update product:**

```bash
node scripts/bc-service.js patch-product 428 '{"price": 5999}'
```

**Update category:**

```bash
node scripts/bc-service.js patch-category 127 '{"page_title": "New Title"}'
```

### check-pages-seo.js

Check BigCommerce pages for missing SEO fields (page title, meta title, meta description).

```bash
node scripts/check-pages-seo.js
node scripts/check-pages-seo.js --out ./exports/pages-missing-seo.json
node scripts/check-pages-seo.js --include-hidden
node scripts/check-pages-seo.js --all --include-body
node scripts/check-pages-seo.js --fail-on-missing
```

### pages-cli.js

Basic CRUD for BigCommerce pages via API (v2 pages endpoint).

```bash
node scripts/pages-cli.js list
node scripts/pages-cli.js get 123
node scripts/pages-cli.js create ./exports/page-create.json
node scripts/pages-cli.js update 123 ./exports/page-update.json
node scripts/pages-cli.js delete 123
```

## Security

- `.env` is gitignored and contains secrets - never commit it
- `bigcommerce-api-config.json` is also gitignored
- Use `.env.example` as a template for sharing config structure
