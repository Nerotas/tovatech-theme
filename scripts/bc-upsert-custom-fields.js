#!/usr/bin/env node
/**
 * BigCommerce Custom Fields Upserter (Dry-run friendly)
 *
 * Reads productData/custom_fields_map.sample.json and upserts custom fields for each product.
 * Identify products by product_id if present; otherwise, try SKU; otherwise, match by URL path or product title.
 *
 * Env vars required:
 *   BC_STORE_HASH
 *   BC_ACCESS_TOKEN
 *   BC_API_BASE (optional, default https://api.bigcommerce.com)
 *
 * Usage:
 *   node scripts/bc-upsert-custom-fields.js --file productData/custom_fields_map.sample.json --dry-run
 *   node scripts/bc-upsert-custom-fields.js --file productData/custom_fields_map.json
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

const BASE = process.env.BC_API_BASE || 'https://api.bigcommerce.com';
const STORE_HASH = process.env.BC_STORE_HASH;
const TOKEN = process.env.BC_ACCESS_TOKEN;

function assertEnv() {
  const missing = [];
  if (!STORE_HASH) missing.push('BC_STORE_HASH');
  if (!TOKEN) missing.push('BC_ACCESS_TOKEN');
  if (missing.length) {
    console.error('Missing env vars:', missing.join(', '));
    process.exit(1);
  }
}

function readJson(file) {
  const abs = path.resolve(file);
  const raw = fs.readFileSync(abs, 'utf-8');
  return JSON.parse(raw);
}

function request(method, urlPath, body) {
  const opts = {
    method,
    hostname: 'api.bigcommerce.com',
    path: `/stores/${STORE_HASH}${urlPath}`,
    headers: {
      'X-Auth-Token': TOKEN,
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
  };
  return new Promise((resolve, reject) => {
    const req = https.request(opts, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        if (res.statusCode && res.statusCode >= 200 && res.statusCode < 300) {
          resolve({ status: res.statusCode, data: data ? JSON.parse(data) : {} });
        } else {
          reject(new Error(`HTTP ${res.statusCode}: ${data}`));
        }
      });
    });
    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function findProductId(entry) {
  if (entry.product_id) return entry.product_id;

  // Try by SKU first (most reliable)
  if (entry.sku) {
    try {
      const res = await request('GET', `/v3/catalog/products?sku=${encodeURIComponent(entry.sku)}&limit=1`);
      const items = res.data?.data || [];
      if (items.length === 1) return items[0].id;
      if (items.length > 1) {
        console.warn(`Multiple matches for SKU ${entry.sku}, using first`);
        return items[0].id;
      }
    } catch (e) {
      // Fall through to title search
    }
  }

  // Try by product title
  if (entry.product_title) {
    try {
      const res = await request('GET', `/v3/catalog/products?name=${encodeURIComponent(entry.product_title)}&limit=1`);
      const items = res.data?.data || [];
      if (items.length >= 1) {
        if (items.length > 1) {
          console.warn(`Multiple matches for title ${entry.product_title}, using first`);
        }
        return items[0].id;
      }
    } catch (e) {
      // Fall through
    }
  }

  return null;
}

async function upsertCustomFields(productId, fields, { dryRun = false } = {}) {
  // Fetch existing custom fields
  const existingRes = await request('GET', `/v3/catalog/products/${productId}/custom-fields`);
  const existing = existingRes.data?.data || [];
  const existingMap = new Map(existing.map((f) => [f.name, f]));

  const ops = [];
  for (const [name, value] of Object.entries(fields)) {
    // Serialize objects to JSON; convert arrays to comma-separated strings
    let serialized;
    if (typeof value === 'object') {
      if (Array.isArray(value)) {
        serialized = value.join(',');
      } else {
        serialized = JSON.stringify(value);
      }
    } else {
      serialized = String(value);
    }

    const current = existingMap.get(name);
    if (!current) {
      ops.push({ op: 'create', name, value: serialized });
    } else if (String(current.value) !== serialized) {
      ops.push({ op: 'update', id: current.id, name, value: serialized });
    } else {
      ops.push({ op: 'noop', name, value: serialized });
    }
  }

  if (dryRun) {
    console.log(`[DRY-RUN] Product ${productId} ops:`, ops);
    return { productId, ops };
  }

  // Apply creates
  const creates = ops.filter((o) => o.op === 'create');
  for (const c of creates) {
    await request('POST', `/v3/catalog/products/${productId}/custom-fields`, { name: c.name, value: c.value });
  }

  // Apply updates
  const updates = ops.filter((o) => o.op === 'update');
  for (const u of updates) {
    await request('PUT', `/v3/catalog/products/${productId}/custom-fields/${u.id}`, { name: u.name, value: u.value });
  }

  console.log(`Product ${productId}: ${creates.length} creates, ${updates.length} updates, ${ops.filter(o=>o.op==='noop').length} noops`);
  return { productId, ops };
}

async function main() {
  assertEnv();
  const args = process.argv.slice(2);
  const fileIdx = args.indexOf('--file');
  const dryRun = args.includes('--dry-run');
  const file = fileIdx !== -1 ? args[fileIdx + 1] : 'productData/custom_fields_map.sample.json';

  const json = readJson(file);
  const entries = json.products || [];
  let success = 0, failed = 0;

  for (const entry of entries) {
    try {
      const productId = await findProductId(entry);
      if (!productId) {
        failed++;
        console.error('Could not resolve product id for entry:', entry.product_title || entry);
        continue;
      }
      await upsertCustomFields(productId, entry.custom_fields, { dryRun });
      success++;
    } catch (err) {
      failed++;
      console.error('Error processing entry:', entry.product_title, err.message);
    }
  }

  console.log(`Done. Success: ${success}, Failed: ${failed}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
