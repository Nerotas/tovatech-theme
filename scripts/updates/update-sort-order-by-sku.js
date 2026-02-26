#!/usr/bin/env node
/**
 * Update product sort_order by SKU using BigCommerce API.
 *
 * Usage:
 *   node scripts/update-sort-order-by-sku.js --file scripts/data/sort-order-preview.json --dry-run
 *   node scripts/update-sort-order-by-sku.js --file scripts/data/sort-order-preview.json
 */

const fs = require('fs');
const path = require('path');
const { getProductBySku, updateProduct } = require('../bc-service');

function readJson(filePath) {
  const abs = path.resolve(filePath);
  const raw = fs.readFileSync(abs, 'utf-8');
  return JSON.parse(raw);
}

function parseArgs(argv) {
  const args = { file: 'scripts/data/sort-order-preview.json', dryRun: false };
  argv.forEach((arg, idx) => {
    if (arg === '--file' && argv[idx + 1]) args.file = argv[idx + 1];
    if (arg === '--dry-run') args.dryRun = true;
  });
  return args;
}

async function resolveProduct(sku) {
  const resp = await getProductBySku(sku);
  const data = Array.isArray(resp?.data?.data)
    ? resp.data.data
    : Array.isArray(resp?.data)
      ? resp.data
      : [];
  if (!data.length) return null;
  if (data.length > 1) {
    console.warn(`SKU ${sku} matched multiple products; using first (id ${data[0].id}).`);
  }
  return data[0];
}

async function main() {
  const { file, dryRun } = parseArgs(process.argv.slice(2));
  const entries = readJson(file);

  let updated = 0;
  let skipped = 0;
  let missing = 0;

  for (const entry of entries) {
    const sku = entry && entry.sku;
    const sortOrder = entry && Number(entry.sort_order);
    if (!sku || !Number.isFinite(sortOrder)) {
      console.error('Invalid entry (needs sku and sort_order):', entry);
      missing++;
      continue;
    }

    try {
      const product = await resolveProduct(sku);
      if (!product) {
        console.error(`No product found for SKU ${sku}`);
        missing++;
        continue;
      }

      const current = Number(product.sort_order);
      if (current === sortOrder) {
        skipped++;
        console.log(`SKU ${sku} (${product.id}) already at sort_order ${sortOrder}`);
        continue;
      }

      if (dryRun) {
        console.log(`[DRY-RUN] SKU ${sku} (${product.id}): ${current} -> ${sortOrder}`);
        updated++;
        continue;
      }

      await updateProduct(product.id, { sort_order: sortOrder });
      updated++;
      console.log(`Updated SKU ${sku} (${product.id}): ${current} -> ${sortOrder}`);
    } catch (err) {
      missing++;
      console.error(`Error processing SKU ${sku}: ${err.message}`);
    }
  }

  console.log(`Done. Updated: ${updated}, Skipped (already set): ${skipped}, Missing/Errors: ${missing}`);
}

main().catch((err) => {
  console.error('Fatal error:', err.message);
  process.exit(1);
});
