#!/usr/bin/env node
/**
 * Bulk update BigCommerce products from JSON.
 *
 * Supported input formats:
 * 1) { "products": [ { "product_id": 123, "sale_price": 0 } ] }
 * 2) [ { "id": 123, "sale_price": 0 } ]
 * 3) { "products": [ { "sku": "ABC-123", "patch": { "sale_price": 0 } } ] }
 *
 * Usage:
 *   node scripts/updates/bulk-update-products.js --file ./exports/products-sale-clear.upsert.json --dry-run
 *   node scripts/updates/bulk-update-products.js --file ./exports/products-sale-clear.upsert.json
 */

const fs = require('fs');
const path = require('path');
const { getProductBySku, updateProduct } = require('../bc-service');

function usage() {
  console.log(
    [
      'Usage:',
      '  node scripts/updates/bulk-update-products.js --file <jsonPath> [--dry-run] [--fail-fast] [--start N] [--limit N]',
      '',
      'Examples:',
      '  node scripts/updates/bulk-update-products.js --file ./exports/products-2026-02-12-sale-price-clear.upsert.json --dry-run',
      '  node scripts/updates/bulk-update-products.js --file ./exports/products-2026-02-12-sale-price-clear.upsert.json',
      '',
      'Entry shape:',
      '  - Identify product with one of: product_id, id, sku',
      '  - Patch fields can be either:',
      '      a) direct fields on the entry (everything except id/product_id/sku/name)',
      '      b) a nested "patch" object',
    ].join('\n')
  );
}

function parseArgs(argv) {
  const args = {
    file: null,
    dryRun: false,
    failFast: false,
    start: 0,
    limit: null,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--file' && argv[i + 1]) {
      args.file = argv[i + 1];
      i += 1;
      continue;
    }
    if (arg === '--dry-run') {
      args.dryRun = true;
      continue;
    }
    if (arg === '--fail-fast') {
      args.failFast = true;
      continue;
    }
    if (arg === '--start' && argv[i + 1]) {
      const n = Number(argv[i + 1]);
      if (Number.isFinite(n) && n >= 0) args.start = Math.floor(n);
      i += 1;
      continue;
    }
    if (arg === '--limit' && argv[i + 1]) {
      const n = Number(argv[i + 1]);
      if (Number.isFinite(n) && n > 0) args.limit = Math.floor(n);
      i += 1;
      continue;
    }
  }

  return args;
}

function loadEntries(filePath) {
  const resolved = path.isAbsolute(filePath) ? filePath : path.resolve(process.cwd(), filePath);
  if (!fs.existsSync(resolved)) {
    throw new Error(`File not found: ${resolved}`);
  }

  const raw = fs.readFileSync(resolved, 'utf8');
  const parsed = JSON.parse(raw);
  const entries = Array.isArray(parsed) ? parsed : parsed && Array.isArray(parsed.products) ? parsed.products : null;

  if (!entries) {
    throw new Error('Input JSON must be an array or an object with a "products" array');
  }

  return { entries, resolved };
}

function getPatchFromEntry(entry) {
  if (entry && typeof entry.patch === 'object' && !Array.isArray(entry.patch) && entry.patch !== null) {
    return entry.patch;
  }

  const skipKeys = new Set(['product_id', 'id', 'sku', 'name']);
  const patch = {};
  for (const [key, value] of Object.entries(entry || {})) {
    if (skipKeys.has(key)) continue;
    patch[key] = value;
  }

  return patch;
}

function getIdFromEntry(entry) {
  const raw = entry && entry.product_id !== undefined ? entry.product_id : entry && entry.id !== undefined ? entry.id : null;
  if (raw === null) return null;
  const id = Number(raw);
  if (!Number.isFinite(id) || id <= 0) return null;
  return Math.floor(id);
}

function extractProductsArray(resp) {
  if (Array.isArray(resp?.data?.data)) return resp.data.data;
  if (Array.isArray(resp?.data)) return resp.data;
  if (Array.isArray(resp)) return resp;
  return [];
}

async function resolveProductId(entry) {
  const directId = getIdFromEntry(entry);
  if (directId) return directId;

  const sku = entry && typeof entry.sku === 'string' ? entry.sku.trim() : '';
  if (!sku) return null;

  const resp = await getProductBySku(sku);
  const products = extractProductsArray(resp);
  if (!products.length) return null;
  return Number(products[0].id);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.file) {
    usage();
    process.exit(1);
  }

  const { entries, resolved } = loadEntries(args.file);
  const start = Math.min(args.start, entries.length);
  const end = args.limit ? Math.min(start + args.limit, entries.length) : entries.length;
  const slice = entries.slice(start, end);

  console.log(`Loaded ${entries.length} entries from ${resolved}`);
  console.log(`Processing ${slice.length} entries (start=${start}, end=${end})`);
  if (args.dryRun) {
    console.log('Mode: DRY-RUN (no API writes)\n');
  }

  let updated = 0;
  let skipped = 0;
  let failed = 0;

  for (let i = 0; i < slice.length; i += 1) {
    const entry = slice[i];
    const label = `[${start + i + 1}/${entries.length}]`;

    try {
      const productId = await resolveProductId(entry);
      if (!productId) {
        skipped += 1;
        console.log(`${label} Skipped: could not resolve product identifier`);
        continue;
      }

      const patch = getPatchFromEntry(entry);
      if (!patch || typeof patch !== 'object' || Object.keys(patch).length === 0) {
        skipped += 1;
        console.log(`${label} Skipped product ${productId}: empty patch`);
        continue;
      }

      if (args.dryRun) {
        console.log(`${label} [DRY-RUN] product ${productId} patch=${JSON.stringify(patch)}`);
        updated += 1;
        continue;
      }

      await updateProduct(productId, patch);
      console.log(`${label} Updated product ${productId}`);
      updated += 1;
    } catch (err) {
      failed += 1;
      console.error(`${label} Failed: ${err.message}`);
      if (args.failFast) break;
    }
  }

  console.log('\nSummary');
  console.log(`Updated: ${updated}`);
  console.log(`Skipped: ${skipped}`);
  console.log(`Failed:  ${failed}`);

  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error('Fatal error:', err.message);
  process.exit(1);
});
