#!/usr/bin/env node
/**
 * Upsert product metafields by SKU.
 *
 * Input format:
 * {
 *   "namespace": "tovatech",
 *   "permission_set": "read_and_sf_access",
 *   "products": [
 *     {
 *       "sku": "EP10",
 *       "metafields": {
 *         "description_html": "<p>...</p>"
 *       }
 *     }
 *   ]
 * }
 *
 * Usage:
 *   node scripts/updates/upsert-metafields-by-sku.js --file ./exports/ep10.metafields.upsert.json --dry-run
 *   node scripts/updates/upsert-metafields-by-sku.js --file ./exports/ep10.metafields.upsert.json
 */

const fs = require('fs');
const path = require('path');
const { apiRequest, getProductBySku } = require('../bc-service');

const TOVATECH_CHANNEL_ID = 1785306;

try {
  require('dotenv').config({ path: path.join(__dirname, '../../.env') });
} catch (err) {
  // Continue with environment variables already present in the shell.
}

function usage() {
  console.log(
    [
      'Usage:',
      '  node scripts/updates/upsert-metafields-by-sku.js --file <jsonPath> [--dry-run] [--start N] [--limit N]',
      '',
      'Notes:',
      `  - Safety check enforces BC_CHANNEL_ID=${TOVATECH_CHANNEL_ID}`,
      '  - Defaults: namespace="tovatech", permission_set="read_and_sf_access"',
    ].join('\n')
  );
}

function parseArgs(argv) {
  const args = {
    file: null,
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
  const raw = process.env.BC_CHANNEL_ID;
  const id = Number(raw);
  if (!Number.isFinite(id)) {
    throw new Error(
      `Safety check failed: BC_CHANNEL_ID is missing or invalid. Expected ${TOVATECH_CHANNEL_ID}.`
    );
  }
  if (id !== TOVATECH_CHANNEL_ID) {
    throw new Error(
      `Safety check failed: BC_CHANNEL_ID=${id}. This script is restricted to Tovatech channel ${TOVATECH_CHANNEL_ID}.`
    );
  }
}

function readJson(filePath) {
  const resolved = path.isAbsolute(filePath) ? filePath : path.resolve(process.cwd(), filePath);
  if (!fs.existsSync(resolved)) {
    throw new Error(`File not found: ${resolved}`);
  }
  const raw = fs.readFileSync(resolved, 'utf8');
  return { data: JSON.parse(raw), resolved };
}

function asProductsArray(parsed) {
  if (Array.isArray(parsed)) return parsed;
  if (parsed && Array.isArray(parsed.products)) return parsed.products;
  return null;
}

function stringifyMetafieldValue(value) {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  return JSON.stringify(value);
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

async function listProductMetafields(productId) {
  let page = 1;
  const limit = 250;
  const all = [];

  while (true) {
    const resp = await apiRequest(
      'GET',
      `/v3/catalog/products/${productId}/metafields?page=${page}&limit=${limit}`
    );
    const chunk = Array.isArray(resp?.data) ? resp.data : [];
    if (!chunk.length) break;
    all.push(...chunk);
    if (chunk.length < limit) break;
    page += 1;
  }

  return all;
}

function findExistingMetafield(existing, namespace, key) {
  return (
    existing.find((m) => m && m.namespace === namespace && m.key === key) || null
  );
}

async function upsertMetafield({
  productId,
  namespace,
  key,
  value,
  permissionSet,
  existingMetafields,
  dryRun,
}) {
  const existing = findExistingMetafield(existingMetafields, namespace, key);

  if (!existing) {
    const payload = {
      namespace,
      key,
      value,
      permission_set: permissionSet,
    };
    if (dryRun) {
      return { op: 'create', payload };
    }
    await apiRequest('POST', `/v3/catalog/products/${productId}/metafields`, payload);
    return { op: 'create', payload };
  }

  const isSameValue = String(existing.value || '') === value;
  const isSamePermission = String(existing.permission_set || '') === String(permissionSet);
  if (isSameValue && isSamePermission) {
    return { op: 'noop', id: existing.id };
  }

  const payload = {
    namespace,
    key,
    value,
    permission_set: permissionSet,
  };
  if (dryRun) {
    return { op: 'update', id: existing.id, payload };
  }
  await apiRequest('PUT', `/v3/catalog/products/${productId}/metafields/${existing.id}`, payload);
  return { op: 'update', id: existing.id, payload };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.file) {
    usage();
    process.exit(1);
  }

  assertTovatechChannelGuard();

  const { data: parsed, resolved } = readJson(args.file);
  const products = asProductsArray(parsed);
  if (!products) {
    throw new Error('Input JSON must be an array or an object with a "products" array.');
  }

  const globalNamespace =
    parsed && typeof parsed.namespace === 'string' && parsed.namespace.trim()
      ? parsed.namespace.trim()
      : 'tovatech';
  const globalPermissionSet =
    parsed && typeof parsed.permission_set === 'string' && parsed.permission_set.trim()
      ? parsed.permission_set.trim()
      : 'read_and_sf_access';

  const start = Math.min(args.start, products.length);
  const end = args.limit ? Math.min(start + args.limit, products.length) : products.length;
  const slice = products.slice(start, end);

  console.log(`Loaded ${products.length} product entries from ${resolved}`);
  console.log(`Processing ${slice.length} entries (start=${start}, end=${end})`);
  if (args.dryRun) {
    console.log('Mode: DRY-RUN (no API writes)\n');
  }

  let created = 0;
  let updated = 0;
  let noops = 0;
  let skipped = 0;
  let failed = 0;

  for (let i = 0; i < slice.length; i += 1) {
    const entry = slice[i] || {};
    const label = `[${start + i + 1}/${products.length}]`;
    const sku = typeof entry.sku === 'string' ? entry.sku.trim() : '';
    const namespace =
      typeof entry.namespace === 'string' && entry.namespace.trim()
        ? entry.namespace.trim()
        : globalNamespace;
    const permissionSet =
      typeof entry.permission_set === 'string' && entry.permission_set.trim()
        ? entry.permission_set.trim()
        : globalPermissionSet;
    const metafields = entry.metafields && typeof entry.metafields === 'object' ? entry.metafields : {};

    if (!sku) {
      skipped += 1;
      console.log(`${label} Skipped: missing sku`);
      continue;
    }

    if (!Object.keys(metafields).length) {
      skipped += 1;
      console.log(`${label} Skipped: no metafields for ${sku}`);
      continue;
    }

    try {
      const productId = await resolveProductIdBySku(sku);
      if (!productId) {
        skipped += 1;
        console.log(`${label} Skipped: product not found for sku ${sku}`);
        continue;
      }

      const existingMetafields = await listProductMetafields(productId);
      const keys = Object.keys(metafields);

      for (let k = 0; k < keys.length; k += 1) {
        const key = keys[k];
        const value = stringifyMetafieldValue(metafields[key]);
        const result = await upsertMetafield({
          productId,
          namespace,
          key,
          value,
          permissionSet,
          existingMetafields,
          dryRun: args.dryRun,
        });

        if (result.op === 'create') {
          created += 1;
        } else if (result.op === 'update') {
          updated += 1;
        } else {
          noops += 1;
        }

        console.log(
          `${label} ${sku} :: ${namespace}.${key} -> ${result.op.toUpperCase()}`
        );
      }
    } catch (err) {
      failed += 1;
      console.error(`${label} Failed for ${sku}: ${err.message}`);
    }
  }

  console.log('\nSummary');
  console.log(`Created: ${created}`);
  console.log(`Updated: ${updated}`);
  console.log(`No-op:   ${noops}`);
  console.log(`Skipped: ${skipped}`);
  console.log(`Failed:  ${failed}`);

  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error(`Fatal: ${err.message}`);
  process.exit(1);
});
