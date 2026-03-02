#!/usr/bin/env node

const { apiRequest } = require("../bc-service");

function parseArgs(argv) {
  const opts = {
    skus: [],
    apply: false,
    showWhenInStock: true,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--sku" || arg === "--skus") {
      const raw = argv[i + 1] || "";
      opts.skus = raw
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      i += 1;
    } else if (arg === "--apply") {
      opts.apply = true;
    } else if (arg === "--hide-only") {
      opts.showWhenInStock = false;
    }
  }

  return opts;
}

async function getProductBySku(sku) {
  const resp = await apiRequest(
    "GET",
    `/v3/catalog/products?sku=${encodeURIComponent(sku)}`
  );
  const list = resp && Array.isArray(resp.data) ? resp.data : [];
  return list[0] || null;
}

async function getProductStockQty(product) {
  if (!product) return null;

  // `none` means stock is not tracked; cannot auto-hide safely.
  if (product.inventory_tracking === "none") return null;

  if (product.inventory_tracking === "product") {
    return Number(product.inventory_level || 0);
  }

  // Variant-tracked stock
  if (product.inventory_tracking === "variant") {
    const resp = await apiRequest(
      "GET",
      `/v3/catalog/products/${product.id}/variants?limit=250`
    );
    const variants = resp && Array.isArray(resp.data) ? resp.data : [];
    return variants.reduce((sum, v) => sum + Number(v.inventory_level || 0), 0);
  }

  return Number(product.inventory_level || 0);
}

function usage() {
  console.log(
    [
      "Usage:",
      '  node scripts/products/sync-stock-visibility.js --sku "U107 1657-0038" [--apply]',
      '  node scripts/products/sync-stock-visibility.js --skus "SKU1,SKU2,SKU3" [--apply]',
      "",
      "Flags:",
      "  --apply      Actually PATCH is_visible (default is dry-run)",
      "  --hide-only  Only hide when out of stock; do not auto-show on restock",
    ].join("\n")
  );
}

async function processSku(sku, opts) {
  const product = await getProductBySku(sku);
  if (!product) {
    return { sku, status: "not_found" };
  }

  const qty = await getProductStockQty(product);
  if (qty === null) {
    return {
      sku,
      product_id: product.id,
      name: product.name,
      status: "skipped_not_tracked",
      current_visible: Boolean(product.is_visible),
    };
  }

  const inStock = qty > 0;
  const desiredVisible = inStock ? opts.showWhenInStock : false;
  const currentVisible = Boolean(product.is_visible);
  const needsUpdate = currentVisible !== desiredVisible;

  const result = {
    sku,
    product_id: product.id,
    name: product.name,
    inventory_tracking: product.inventory_tracking,
    inventory_qty: qty,
    in_stock: inStock,
    current_visible: currentVisible,
    desired_visible: desiredVisible,
    needs_update: needsUpdate,
    status: needsUpdate ? (opts.apply ? "updated" : "would_update") : "no_change",
  };

  if (needsUpdate && opts.apply) {
    await apiRequest("PUT", `/v3/catalog/products/${product.id}`, {
      is_visible: desiredVisible,
    });
  }

  return result;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (!opts.skus.length) {
    usage();
    process.exit(1);
  }

  const results = [];
  for (const sku of opts.skus) {
    results.push(await processSku(sku, opts));
  }

  console.log(JSON.stringify({ apply: opts.apply, results }, null, 2));
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});

