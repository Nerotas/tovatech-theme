# BigCommerce Custom Fields Bulk Update

This repo includes a schema and sample mapping to update product custom fields en masse via the BigCommerce Catalog API.

## Files
- productData/custom_fields_schema.json — JSON Schema describing the expected input structure.
- productData/custom_fields_map.sample.json — Example mappings for products across Elmasonic lines.
- scripts/bc-upsert-custom-fields.js — Node.js script to upsert custom fields per product.

## Prerequisites
- Node.js 18+
- BigCommerce API credentials (V3):
  - BC_STORE_HASH (e.g., abcdefg)
  - BC_ACCESS_TOKEN (API token with Catalog Read/Write)

## Preparing Your JSON
- You can generate entries using data available in your Handlebars templates:
  - product_title: from {{product.title}}
  - sku: from {{product.sku}} (if present)
  - url_path: use known routes like those rendered in the product view partials.
- Fill `custom_fields` with URLs and properties:
  - manual_url, brochure_url, spec_sheet_url
  - tank_size (e.g., "1.7 gal"): derive from product title or route when consistent
  - model_label, tank_volume_gal, internal_dimensions_in, features_list, warranty_years

## Dry-Run and Apply

### Dry-Run
```bash
export BC_STORE_HASH="your_store_hash"
export BC_ACCESS_TOKEN="your_api_token"
node scripts/bc-upsert-custom-fields.js --file productData/custom_fields_map.sample.json --dry-run
```

### Apply Updates
```bash
export BC_STORE_HASH="your_store_hash"
export BC_ACCESS_TOKEN="your_api_token"
node scripts/bc-upsert-custom-fields.js --file productData/custom_fields_map.sample.json
```

## Notes
- Resolution order: product_id > sku > product_title (fallback). URL path is informational; BigCommerce V3 does not support direct lookup by URL.
- The script is idempotent: it creates missing fields, updates changed ones, and no-ops identical values.
- Consider maintaining your real mappings in `productData/custom_fields_map.json` and keep the sample as a reference.

## Future Enhancements
- Add title disambiguation for multiple matches.
- Optional mapping from URL path to product_id via a precomputed CSV.
- Batch request optimization.
