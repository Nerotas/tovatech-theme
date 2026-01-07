#!/usr/bin/env node
/*
Upsert custom fields for products by SKU using BigCommerce v3 API.
Usage:
  node scripts/upsert-custom-fields-by-sku.js productData/custom_fields_map_easy_r.json
Requires .env with:
  BC_STORE_HASH, BC_ACCESS_TOKEN, BC_API_BASE
*/

const fs = require('fs');
const path = require('path');
// Lightweight .env loader (avoids external dependency)
(() => {
  const envPath = path.resolve(process.cwd(), '.env');
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf8');
    content.split(/\r?\n/).forEach(line => {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
      if (m) {
        let val = m[2];
        // Strip surrounding quotes if present
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.slice(1, -1);
        }
        process.env[m[1]] = val;
      }
    });
  }
})();

const STORE_HASH = process.env.BC_STORE_HASH;
const TOKEN = process.env.BC_ACCESS_TOKEN;
const API_BASE = process.env.BC_API_BASE || 'https://api.bigcommerce.com';

if (!STORE_HASH || !TOKEN) {
  console.error('Missing BigCommerce credentials. Ensure BC_STORE_HASH and BC_ACCESS_TOKEN are set in .env');
  process.exit(1);
}

const headers = {
  'X-Auth-Token': TOKEN,
  'Content-Type': 'application/json',
  'Accept': 'application/json',
};

async function apiGet(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`GET ${url} -> ${res.status} ${res.statusText}`);
  return res.json();
}

async function apiPost(url, body) {
  const res = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`POST ${url} -> ${res.status} ${res.statusText}: ${text}`);
  }
  return res.json();
}

async function apiDelete(url) {
  const res = await fetch(url, { method: 'DELETE', headers });
  if (!res.ok) throw new Error(`DELETE ${url} -> ${res.status} ${res.statusText}`);
}

async function getProductBySku(sku) {
  const url = `${API_BASE}/stores/${STORE_HASH}/v3/catalog/products?sku=${encodeURIComponent(sku)}`;
  const data = await apiGet(url);
  const product = (data.data || [])[0];
  if (!product) throw new Error(`Product not found for SKU: ${sku}`);
  return product;
}

async function listCustomFields(productId) {
  const url = `${API_BASE}/stores/${STORE_HASH}/v3/catalog/products/${productId}/custom-fields`;
  const data = await apiGet(url);
  return data.data || [];
}

async function upsertCustomField(productId, name, value) {
  const existing = await listCustomFields(productId);
  const sameName = existing.filter(f => f.name === name);
  // Delete duplicates to avoid multiple entries
  for (const f of sameName) {
    const delUrl = `${API_BASE}/stores/${STORE_HASH}/v3/catalog/products/${productId}/custom-fields/${f.id}`;
    await apiDelete(delUrl);
  }
  const postUrl = `${API_BASE}/stores/${STORE_HASH}/v3/catalog/products/${productId}/custom-fields`;
  const body = { name, value: String(value) };
  const created = await apiPost(postUrl, body);
  return created;
}

async function main() {
  const mappingPath = process.argv[2] || 'productData/custom_fields_map_easy_r.json';
  const absolutePath = path.resolve(process.cwd(), mappingPath);
  if (!fs.existsSync(absolutePath)) {
    console.error(`Mapping file not found: ${absolutePath}`);
    process.exit(1);
  }
  const raw = JSON.parse(fs.readFileSync(absolutePath, 'utf8'));
  const mapping = Array.isArray(raw) ? raw : (Array.isArray(raw.products) ? raw.products : []);
  if (!Array.isArray(mapping) || mapping.length === 0) {
    console.error('No mapping entries found. Expected an array or an object with a "products" array.');
    process.exit(1);
  }
  for (const entry of mapping) {
    const sku = entry.sku;
    const fields = entry.fields || entry.custom_fields || {};
    console.log(`Processing SKU: ${sku}`);
    let product;
    try {
      product = await getProductBySku(sku);
    } catch (e) {
      console.warn(`  Skip SKU ${sku}: ${e.message}`);
      continue;
    }
    console.log(`  Found product: ID=${product.id}, name=${product.name}`);
    for (const [name, value] of Object.entries(fields)) {
      console.log(`  Upserting field: ${name} = ${value}`);
      await upsertCustomField(product.id, name, value);
    }
    console.log(`  Done SKU: ${sku}`);
  }
  console.log('All done.');
}

main().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
