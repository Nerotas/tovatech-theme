#!/usr/bin/env node
/**
 * Bulk delete BigCommerce variants from JSON.
 *
 * Supported input formats:
 * 1) { "variants": [ { "product_id": 221, "variant_id": 3125 } ] }
 * 2) [ { "product_id": 221, "variant_id": 3125 } ]
 *
 * Usage:
 *   node scripts/updates/bulk-delete-variants.js --file ./exports/eplus-variant-sku-fix.upsert.json --dry-run
 *   node scripts/updates/bulk-delete-variants.js --file ./exports/eplus-variant-sku-fix.upsert.json
 */

const fs = require("fs");
const path = require("path");
const { apiRequest, getProductBySku } = require("../bc-service");

function usage() {
  console.log(
    [
      "Usage:",
      "  node scripts/updates/bulk-delete-variants.js --file <jsonPath> [--dry-run] [--fail-fast] [--start N] [--limit N]",
      "",
      "Examples:",
      "  node scripts/updates/bulk-delete-variants.js --file ./exports/products-2026-02-17-eplus-variant-sku-fix.upsert.json --dry-run",
      "  node scripts/updates/bulk-delete-variants.js --file ./exports/products-2026-02-17-eplus-variant-sku-fix.upsert.json",
      "",
      "Entry shape:",
      "  - Identify product with one of: product_id, product_sku",
      "  - Identify variant with one of: variant_id, id",
    ].join("\n")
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
    if (arg === "--file" && argv[i + 1]) {
      args.file = argv[i + 1];
      i += 1;
      continue;
    }
    if (arg === "--dry-run") {
      args.dryRun = true;
      continue;
    }
    if (arg === "--fail-fast") {
      args.failFast = true;
      continue;
    }
    if (arg === "--start" && argv[i + 1]) {
      const n = Number(argv[i + 1]);
      if (Number.isFinite(n) && n >= 0) args.start = Math.floor(n);
      i += 1;
      continue;
    }
    if (arg === "--limit" && argv[i + 1]) {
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

  const raw = fs.readFileSync(resolved, "utf8");
  const parsed = JSON.parse(raw);
  const entries = Array.isArray(parsed)
    ? parsed
    : parsed && Array.isArray(parsed.variants)
      ? parsed.variants
      : null;

  if (!entries) {
    throw new Error('Input JSON must be an array or an object with a "variants" array');
  }

  return { entries, resolved };
}

function toPositiveInt(raw) {
  if (raw === undefined || raw === null) return null;
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) return null;
  return Math.floor(n);
}

function extractProductsArray(resp) {
  if (Array.isArray(resp?.data?.data)) return resp.data.data;
  if (Array.isArray(resp?.data)) return resp.data;
  if (Array.isArray(resp)) return resp;
  return [];
}

async function resolveProductId(entry) {
  const direct = toPositiveInt(entry?.product_id);
  if (direct) return direct;

  const sku = typeof entry?.product_sku === "string" ? entry.product_sku.trim() : "";
  if (!sku) return null;

  const resp = await getProductBySku(sku);
  const products = extractProductsArray(resp);
  if (!products.length) return null;
  return Number(products[0].id);
}

function resolveVariantId(entry) {
  return toPositiveInt(entry?.variant_id) || toPositiveInt(entry?.id);
}

function getApiStatus(err) {
  const m = /^API (\d+):/.exec(err && err.message ? err.message : "");
  return m ? Number(m[1]) : null;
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
    console.log("Mode: DRY-RUN (no API writes)\n");
  }

  let deleted = 0;
  let skipped = 0;
  let failed = 0;

  for (let i = 0; i < slice.length; i += 1) {
    const entry = slice[i];
    const label = `[${start + i + 1}/${entries.length}]`;

    try {
      const productId = await resolveProductId(entry);
      const variantId = resolveVariantId(entry);
      if (!productId || !variantId) {
        skipped += 1;
        console.log(`${label} Skipped: missing/invalid product_id or variant_id`);
        continue;
      }

      if (args.dryRun) {
        console.log(`${label} [DRY-RUN] delete product ${productId} variant ${variantId}`);
        deleted += 1;
        continue;
      }

      await apiRequest("DELETE", `/v3/catalog/products/${productId}/variants/${variantId}`);
      console.log(`${label} Deleted product ${productId} variant ${variantId}`);
      deleted += 1;
    } catch (err) {
      const status = getApiStatus(err);
      if (status === 404) {
        skipped += 1;
        console.log(`${label} Skipped: variant not found (likely already deleted)`);
        continue;
      }

      failed += 1;
      console.error(`${label} Failed: ${err.message}`);
      if (args.failFast) break;
    }
  }

  console.log("\nSummary");
  console.log(`Deleted: ${deleted}`);
  console.log(`Skipped: ${skipped}`);
  console.log(`Failed:  ${failed}`);

  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error("Fatal error:", err.message);
  process.exit(1);
});
