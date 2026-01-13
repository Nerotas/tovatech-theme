#!/usr/bin/env node
/*
Upsert related products for products by SKU using BigCommerce v3 API.
Usage:
  node scripts/upsert-related-products-by-sku.js tovatech-theme/exports/upsert-beaker-supports-related.json
Requires .env with:
  BC_STORE_HASH, BC_ACCESS_TOKEN, BC_API_BASE
*/

const fs = require("fs");
const path = require("path");
// Lightweight .env loader (avoids external dependency)
(() => {
  const envPath = path.resolve(process.cwd(), ".env");
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, "utf8");
    content.split(/\r?\n/).forEach((line) => {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
      if (m) {
        let val = m[2];
        if (
          (val.startsWith('"') && val.endsWith('"')) ||
          (val.startsWith("'") && val.endsWith("'"))
        ) {
          val = val.slice(1, -1);
        }
        process.env[m[1]] = val;
      }
    });
  }
})();

const STORE_HASH = process.env.BC_STORE_HASH;
const TOKEN = process.env.BC_ACCESS_TOKEN;
const API_BASE = process.env.BC_API_BASE || "https://api.bigcommerce.com";

if (!STORE_HASH || !TOKEN) {
  console.error(
    "Missing BigCommerce credentials. Ensure BC_STORE_HASH and BC_ACCESS_TOKEN are set in .env"
  );
  process.exit(1);
}

const headers = {
  "X-Auth-Token": TOKEN,
  "Content-Type": "application/json",
  Accept: "application/json",
};

async function apiGet(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`GET ${url} -> ${res.status} ${res.statusText}`);
  return res.json();
}

async function apiPut(url, body) {
  const res = await fetch(url, { method: "PUT", headers, body: JSON.stringify(body) });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`PUT ${url} -> ${res.status} ${res.statusText}: ${text}`);
  }
  return res.json();
}

async function getProductBySku(sku) {
  const url = `${API_BASE}/stores/${STORE_HASH}/v3/catalog/products?sku=${encodeURIComponent(sku)}`;
  const data = await apiGet(url);
  const product = (data.data || [])[0];
  if (!product) throw new Error(`Product not found for SKU: ${sku}`);
  return product;
}

async function updateRelatedProducts(productId, relatedProductIds) {
  const url = `${API_BASE}/stores/${STORE_HASH}/v3/catalog/products/${productId}`;
  const body = { related_products: relatedProductIds };
  return apiPut(url, body);
}

async function main() {
  const mappingPath =
    process.argv[2] || "tovatech-theme/exports/upsert-beaker-supports-related.json";
  const absolutePath = path.resolve(process.cwd(), mappingPath);
  if (!fs.existsSync(absolutePath)) {
    console.error(`Mapping file not found: ${absolutePath}`);
    process.exit(1);
  }
  const mapping = JSON.parse(fs.readFileSync(absolutePath, "utf8"));
  if (!Array.isArray(mapping) || mapping.length === 0) {
    console.error("No mapping entries found. Expected an array.");
    process.exit(1);
  }
  for (const entry of mapping) {
    const sku = entry.sku;
    const related = entry.related_products;
    if (!sku || !Array.isArray(related)) {
      console.warn(`  Skip entry: missing sku or related_products array`);
      continue;
    }
    console.log(`Processing SKU: ${sku}`);
    let product;
    try {
      product = await getProductBySku(sku);
    } catch (e) {
      console.warn(`  Skip SKU ${sku}: ${e.message}`);
      continue;
    }
    console.log(`  Found product: ID=${product.id}, name=${product.name}`);
    try {
      await updateRelatedProducts(product.id, related);
      console.log(`  Updated related products: [${related.join(", ")}]`);
    } catch (e) {
      console.error(`  Failed to update related products for SKU ${sku}: ${e.message}`);
    }
    console.log(`  Done SKU: ${sku}`);
  }
  console.log("All done.");
}

// Polyfill fetch for Node.js <18
if (typeof fetch !== "function") {
  global.fetch = (...args) => import("node-fetch").then(({ default: fetch }) => fetch(...args));
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
