#!/usr/bin/env node
/**
 * Delete product custom fields by SKU and name prefix.
 *
 * Usage:
 *   node scripts/updates/delete-custom-fields-by-sku-prefix.js \
 *     --file exports/products-2026-02-19-eplus-descriptions.metafields.upsert.json \
 *     --prefix tovatech_description \
 *     --dry-run
 */

const fs = require('fs');
const path = require('path');
const { apiRequest, getProductBySku } = require('../bc-service');

const TOVATECH_CHANNEL_ID = 1785306;

try {
  require('dotenv').config({ path: path.join(__dirname, '../../.env') });
} catch (err) {
  // Continue with shell-provided env vars.
}

function usage() {
  console.log(
    [
      'Usage:',
      '  node scripts/updates/delete-custom-fields-by-sku-prefix.js --file <jsonPath> [--prefix tovatech_description] [--dry-run]',
      '',
      'Input file:',
      '  - Array of entries with `sku`',
      '  - OR object with `products` array containing `sku`',
      '',
      'Behavior:',
      '  - Deletes custom field names matching exactly <prefix> OR starting with <prefix>_',
      `  - Safety check requires BC_CHANNEL_ID=${TOVATECH_CHANNEL_ID}`,
    ].join('\n')
  );
}

function parseArgs(argv) {
  const args = {
    file: null,
    prefix: 'tovatech_description',
    dryRun: false,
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
    if (arg === '--prefix' && argv[i + 1]) {
      args.prefix = String(argv[i + 1]).trim();
      i += 1;
      continue;
    }
    if (arg === '--dry-run') {
      args.dryRun = true;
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

function assertTovatechChannelGuard() {
  const id = Number(process.env.BC_CHANNEL_ID);
  if (!Number.isFinite(id)) {
    throw new Error(
      `Safety check failed: BC_CHANNEL_ID is missing/invalid. Expected ${TOVATECH_CHANNEL_ID}.`
    );
  }
  if (id !== TOVATECH_CHANNEL_ID) {
    throw new Error(
      `Safety check failed: BC_CHANNEL_ID=${id}. Restricted to Tovatech channel ${TOVATECH_CHANNEL_ID}.`
    );
  }
}

function readJson(filePath) {
  const resolved = path.isAbsolute(filePath) ? filePath : path.resolve(process.cwd(), filePath);
  if (!fs.existsSync(resolved)) {
    throw new Error(`File not found: ${resolved}`);
  }
  const parsed = JSON.parse(fs.readFileSync(resolved, 'utf8'));
  const entries = Array.isArray(parsed) ? parsed : Array.isArray(parsed.products) ? parsed.products : null;
  if (!entries) {
    throw new Error('Input JSON must be an array or an object with a "products" array.');
  }
  return { resolved, entries };
}

function extractProductsArray(resp) {
  if (Array.isArray(resp?.data?.data)) return resp.data.data;
  if (Array.isArray(resp?.data)) return resp.data;
  if (Array.isArray(resp)) return resp;
  return [];
}

async function resolveProductIdBySku(sku) {
  const resp = await getProductBySku(sku);
  const products = extractProductsArray(resp);
  if (!products.length) return null;
  return Number(products[0].id);
}

async function listCustomFields(productId) {
  let page = 1;
  const limit = 250;
  const rows = [];

  while (true) {
    const resp = await apiRequest(
      'GET',
      `/v3/catalog/products/${productId}/custom-fields?page=${page}&limit=${limit}`
    );
    const chunk = Array.isArray(resp?.data) ? resp.data : [];
    if (!chunk.length) break;
    rows.push(...chunk);
    if (chunk.length < limit) break;
    page += 1;
  }

  return rows;
}

function shouldDeleteField(name, prefix) {
  if (name === prefix) return true;
  if (name.startsWith(`${prefix}_`)) return true;
  return false;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.file) {
    usage();
    process.exit(1);
  }
  if (!args.prefix) {
    throw new Error('Prefix cannot be empty.');
  }

  assertTovatechChannelGuard();

  const { resolved, entries } = readJson(args.file);
  const start = Math.min(args.start, entries.length);
  const end = args.limit ? Math.min(start + args.limit, entries.length) : entries.length;
  const slice = entries.slice(start, end);

  console.log(`Loaded ${entries.length} entries from ${resolved}`);
  console.log(`Processing ${slice.length} entries (start=${start}, end=${end})`);
  console.log(`Prefix: ${args.prefix}`);
  if (args.dryRun) {
    console.log('Mode: DRY-RUN (no API deletes)\n');
  }

  let deleted = 0;
  let matched = 0;
  let skipped = 0;
  let failed = 0;

  for (let i = 0; i < slice.length; i += 1) {
    const entry = slice[i] || {};
    const label = `[${start + i + 1}/${entries.length}]`;
    const sku = typeof entry.sku === 'string' ? entry.sku.trim() : '';

    if (!sku) {
      skipped += 1;
      console.log(`${label} Skipped: missing sku`);
      continue;
    }

    try {
      const productId = await resolveProductIdBySku(sku);
      if (!productId) {
        skipped += 1;
        console.log(`${label} Skipped: product not found for sku ${sku}`);
        continue;
      }

      const customFields = await listCustomFields(productId);
      const targets = customFields.filter((f) => shouldDeleteField(String(f.name || ''), args.prefix));
      matched += targets.length;

      if (!targets.length) {
        console.log(`${label} ${sku} :: no matching custom fields`);
        continue;
      }

      for (const f of targets) {
        if (args.dryRun) {
          console.log(`${label} ${sku} :: DELETE ${f.name} (id=${f.id})`);
          continue;
        }
        await apiRequest('DELETE', `/v3/catalog/products/${productId}/custom-fields/${f.id}`);
        deleted += 1;
        console.log(`${label} ${sku} :: deleted ${f.name} (id=${f.id})`);
      }
    } catch (err) {
      failed += 1;
      console.error(`${label} Failed for ${sku}: ${err.message}`);
    }
  }

  console.log('\nSummary');
  console.log(`Matched: ${matched}`);
  console.log(`Deleted: ${deleted}`);
  console.log(`Skipped: ${skipped}`);
  console.log(`Failed:  ${failed}`);
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error(`Fatal: ${err.message}`);
  process.exit(1);
});

