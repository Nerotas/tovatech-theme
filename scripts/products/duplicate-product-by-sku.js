#!/usr/bin/env node

const { apiRequest } = require("../bc-service");

function parseArgs(argv) {
  const opts = {
    sourceSku: "",
    targetSku: "",
    targetName: "",
    condition: "Used",
    inventoryLevel: 1,
    inventoryWarningLevel: 1,
    visible: false,
    apply: false,
    clearGtin: true,
    clearUpc: true,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--source-sku") {
      opts.sourceSku = argv[i + 1] || "";
      i += 1;
    } else if (a === "--target-sku") {
      opts.targetSku = argv[i + 1] || "";
      i += 1;
    } else if (a === "--target-name") {
      opts.targetName = argv[i + 1] || "";
      i += 1;
    } else if (a === "--condition") {
      opts.condition = argv[i + 1] || opts.condition;
      i += 1;
    } else if (a === "--inventory-level") {
      const n = Number(argv[i + 1]);
      if (Number.isFinite(n) && n >= 0) opts.inventoryLevel = n;
      i += 1;
    } else if (a === "--inventory-warning-level") {
      const n = Number(argv[i + 1]);
      if (Number.isFinite(n) && n >= 0) opts.inventoryWarningLevel = n;
      i += 1;
    } else if (a === "--visible") {
      opts.visible = true;
    } else if (a === "--apply") {
      opts.apply = true;
    } else if (a === "--keep-gtin") {
      opts.clearGtin = false;
    } else if (a === "--keep-upc") {
      opts.clearUpc = false;
    }
  }

  return opts;
}

function deriveTargetName(sourceName, sourceSku, targetSku) {
  const base = String(sourceName || "").trim();
  if (!base) return `Used ${targetSku}`;
  if (sourceSku && targetSku && base.includes(sourceSku)) {
    return `Used ${base.replace(sourceSku, targetSku)}`.trim();
  }
  return `Used ${base}`.trim();
}

function pickDefined(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    out[k] = v;
  }
  return out;
}

function normalizeCustomFields(source) {
  if (!Array.isArray(source.custom_fields) || source.custom_fields.length === 0) return undefined;
  const fields = source.custom_fields
    .map((f) => ({
      name: String(f && f.name ? f.name : "").trim(),
      value: String(f && f.value ? f.value : "").trim(),
    }))
    .filter((f) => f.name && f.value);
  return fields.length ? fields : undefined;
}

function normalizeImages(source) {
  if (!Array.isArray(source.images) || source.images.length === 0) return undefined;
  const images = source.images
    .map((img) =>
      pickDefined({
        image_url:
          (img && img.url_original) ||
          (img && img.image_url) ||
          (img && img.url_zoom) ||
          (img && img.url_standard) ||
          undefined,
        is_thumbnail: Boolean(img && img.is_thumbnail),
        sort_order: Number.isFinite(Number(img && img.sort_order)) ? Number(img.sort_order) : undefined,
        description: img && img.description ? String(img.description) : undefined,
      }),
    )
    .filter((img) => img.image_url);
  return images.length ? images : undefined;
}

async function getSingleProductBySku(sku) {
  const resp = await apiRequest(
    "GET",
    `/v3/catalog/products?sku=${encodeURIComponent(sku)}&include=custom_fields,images`,
  );
  const list = resp && Array.isArray(resp.data) ? resp.data : [];
  if (!list.length) return null;
  return list[0];
}

async function assertTargetSkuAvailable(sku) {
  const existing = await getSingleProductBySku(sku);
  if (existing) {
    throw new Error(
      `Target SKU already exists (${sku}) as product id ${existing.id} "${existing.name}". Aborting.`,
    );
  }
}

function buildCreatePayload(source, opts) {
  const targetName = opts.targetName || deriveTargetName(source.name, opts.sourceSku, opts.targetSku);

  return pickDefined({
    name: targetName,
    type: source.type || "physical",
    sku: opts.targetSku,
    description: source.description || "",
    weight: Number(source.weight || 0),
    width: Number(source.width || 0),
    height: Number(source.height || 0),
    depth: Number(source.depth || 0),
    price: Number(source.price || 0),
    cost_price: Number(source.cost_price || 0),
    retail_price: Number(source.retail_price || 0),
    sale_price: Number(source.sale_price || 0),
    tax_class_id: source.tax_class_id,
    product_tax_code: source.product_tax_code || undefined,
    categories: Array.isArray(source.categories) ? source.categories : undefined,
    brand_id: source.brand_id || undefined,
    inventory_tracking: source.inventory_tracking || "product",
    inventory_level: opts.inventoryLevel,
    inventory_warning_level: opts.inventoryWarningLevel,
    is_visible: Boolean(opts.visible),
    is_featured: Boolean(source.is_featured),
    condition: opts.condition,
    availability: source.availability || "available",
    availability_description: source.availability_description || undefined,
    warranty: source.warranty || undefined,
    bin_picking_number: source.bin_picking_number || undefined,
    upc: opts.clearUpc ? "" : source.upc || "",
    mpn: source.mpn || "",
    gtin: opts.clearGtin ? "" : source.gtin || "",
    search_keywords: source.search_keywords || undefined,
    page_title: source.page_title || undefined,
    meta_keywords: source.meta_keywords || undefined,
    meta_description: source.meta_description || undefined,
    sort_order: Number.isFinite(Number(source.sort_order)) ? Number(source.sort_order) : undefined,
    is_free_shipping: Boolean(source.is_free_shipping),
    fixed_cost_shipping_price: Number(source.fixed_cost_shipping_price || 0),
    custom_fields: normalizeCustomFields(source),
    images: normalizeImages(source),
  });
}

function printUsage() {
  console.log(
    [
      "Usage:",
      "  node scripts/products/duplicate-product-by-sku.js --source-sku \"111 8890-101\" --target-sku \"U107 1657-0038\" [options]",
      "",
      "Options:",
      "  --target-name \"...\"                 Optional explicit new product name",
      "  --inventory-level 1                  New inventory level (default: 1)",
      "  --inventory-warning-level 1          New low stock threshold (default: 1)",
      "  --visible                            Make new product visible (default: hidden)",
      "  --condition Used                     Product condition (default: Used)",
      "  --keep-upc                           Keep UPC from source (default: cleared)",
      "  --keep-gtin                          Keep GTIN from source (default: cleared)",
      "  --apply                              Actually create product (default: dry-run)",
    ].join("\n"),
  );
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (!opts.sourceSku || !opts.targetSku) {
    printUsage();
    process.exit(1);
  }

  if (opts.sourceSku.trim().toLowerCase() === opts.targetSku.trim().toLowerCase()) {
    throw new Error("source SKU and target SKU cannot be the same.");
  }

  const source = await getSingleProductBySku(opts.sourceSku);
  if (!source) {
    throw new Error(`Source SKU not found: ${opts.sourceSku}`);
  }

  await assertTargetSkuAvailable(opts.targetSku);
  const payload = buildCreatePayload(source, opts);

  if (!opts.apply) {
    console.log("Dry run only. Product will NOT be created.");
    console.log(
      JSON.stringify(
        {
          source_product: { id: source.id, sku: source.sku, name: source.name },
          target_preview: {
            sku: payload.sku,
            name: payload.name,
            condition: payload.condition,
            is_visible: payload.is_visible,
            inventory_level: payload.inventory_level,
            inventory_warning_level: payload.inventory_warning_level,
            categories_count: Array.isArray(payload.categories) ? payload.categories.length : 0,
            images_count: Array.isArray(payload.images) ? payload.images.length : 0,
            custom_fields_count: Array.isArray(payload.custom_fields) ? payload.custom_fields.length : 0,
          },
        },
        null,
        2,
      ),
    );
    console.log("\nRun again with --apply to create it.");
    return;
  }

  const created = await apiRequest("POST", "/v3/catalog/products", payload);
  const product = created && created.data ? created.data : created;
  console.log(
    JSON.stringify(
      {
        created_product_id: product && product.id,
        created_sku: product && product.sku,
        created_name: product && product.name,
      },
      null,
      2,
    ),
  );
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
