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

## Security

- `.env` is gitignored and contains secrets - never commit it
- `bigcommerce-api-config.json` is also gitignored
- Use `.env.example` as a template for sharing config structure
