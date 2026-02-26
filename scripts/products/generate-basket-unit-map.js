#!/usr/bin/env node

/*
Generate a static basket -> unit compatibility map from export CSV files.

Defaults:
  - Basket source: exports/Tovatech Product Content.csv
  - Unit source:   exports/products-2026-02-25.csv
  - Output:        scripts/config/basket-unit-map.json

Usage:
  node scripts/products/generate-basket-unit-map.js
  node scripts/products/generate-basket-unit-map.js --out scripts/config/basket-unit-map.json
  node scripts/products/generate-basket-unit-map.js --catalog exports/Tovatech\\ Product\\ Content.csv --products exports/products-2026-02-25.csv
*/

const fs = require("fs");
const path = require("path");
const { parse } = require("csv-parse/sync");

function parseArgs(argv) {
  const args = argv.slice(2);
  const opts = {
    catalogCsv: "exports/Tovatech Product Content.csv",
    productsCsv: "exports/products-2026-02-25.csv",
    outFile: "scripts/config/basket-unit-map.json",
  };

  for (let i = 0; i < args.length; i += 1) {
    const a = args[i];
    if (a === "--catalog") {
      opts.catalogCsv = args[i + 1];
      i += 1;
    } else if (a === "--products") {
      opts.productsCsv = args[i + 1];
      i += 1;
    } else if (a === "--out") {
      opts.outFile = args[i + 1];
      i += 1;
    }
  }

  return opts;
}

function readCsvRows(absPath) {
  const raw = fs.readFileSync(absPath, "utf8");
  return parse(raw, {
    columns: true,
    skip_empty_lines: true,
    relax_column_count: true,
    relax_quotes: true,
    bom: true,
    trim: false,
  });
}

function toText(value) {
  return String(value == null ? "" : value).trim();
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function uniqueSorted(values) {
  return [...new Set(values.filter(Boolean))].sort((a, b) =>
    a.localeCompare(b, "en", { sensitivity: "base" })
  );
}

function isBasketRow(row) {
  const shortDesc = toText(row["Short description"]);
  return /\bbasket\b/i.test(shortDesc);
}

function isUniversalModel(rawModel) {
  return /^all$/i.test(toText(rawModel));
}

function splitModelParts(modelRaw) {
  const raw = toText(modelRaw)
    .toUpperCase()
    .replace(/[“”"]/g, "")
    .replace(/\s+/g, " ");

  if (!raw) return [];

  return raw
    .split(/[,/;|]+/)
    .flatMap((part) => part.split(/\s+/))
    .map((part) => part.trim())
    .filter(Boolean);
}

function expandNumericModelPart(numPart, lineRaw) {
  const line = toText(lineRaw).toUpperCase();
  const out = [];

  if (line.includes("XTRA ST")) {
    out.push(`ST${numPart}`);
  } else if (line.includes("XTRA TT")) {
    out.push(`TT${numPart}`);
  } else if (line.includes("SELECT")) {
    out.push(`SELECT${numPart}`);
    if (line.includes("E PLUS")) {
      // Mixed legacy line label appears in source exports; preserve both families.
      out.push(`EP${numPart}`);
    }
  } else if (line.includes("E PLUS")) {
    out.push(`EP${numPart}`);
  } else if (line.includes("P ")) {
    out.push(`P${numPart}`);
  } else if (line.includes("CREST")) {
    out.push(`CREST${numPart}`);
  } else {
    out.push(numPart);
  }

  return out;
}

function normalizeModels(modelRaw, lineRaw) {
  const parts = splitModelParts(modelRaw);
  if (!parts.length) return [];

  const hasAlphaNumeric = parts.some(
    (part) => /[A-Z]/.test(part) && /\d/.test(part)
  );
  const models = [];

  for (const part of parts) {
    if (part === "ALL") continue;
    if (/^\d+$/.test(part)) {
      // If the field already includes explicit model tokens (EP300H, P300H, etc.),
      // keep those and ignore bare numeric fragments from slash-separated strings.
      if (hasAlphaNumeric) continue;
      models.push(...expandNumericModelPart(part, lineRaw));
      continue;
    }
    models.push(part.replace(/[^A-Z0-9-]/g, ""));
  }

  return uniqueSorted(models);
}

function loadUnitCatalog(productsRows) {
  return productsRows
    .map((row) => ({
      sku: toText(row.sku),
      name: toText(row.name),
      path: toText(row.custom_url),
    }))
    .filter((row) => row.sku && row.name)
    .filter((row) => {
      const n = row.name.toLowerCase();
      const looksLikeUnit =
        n.includes("ultrasonic cleaner") ||
        n.includes("sieve cleaner") ||
        n.includes("ultrasonic wash");
      const looksLikeAccessory =
        n.includes("basket") ||
        n.includes("lid") ||
        n.includes("cover") ||
        n.includes("clamp") ||
        n.includes("beaker kit") ||
        n.includes("kit:");
      return looksLikeUnit && !looksLikeAccessory;
    });
}

function findUnitSkusForModel(model, units) {
  if (!model) return [];
  const up = model.toUpperCase();
  let matcher = null;

  if (/^SELECT\d+$/.test(up)) {
    const n = up.replace("SELECT", "");
    matcher = new RegExp(`\\bSELECT\\s*${escapeRegex(n)}\\b`, "i");
  } else if (/^(EP|ST|TT|LR|Q|P)\d+[A-Z]*$/.test(up)) {
    const m = up.match(/^([A-Z]+)(\d+[A-Z]*)$/);
    matcher = new RegExp(`\\b${escapeRegex(m[1])}\\s*${escapeRegex(m[2])}\\b`, "i");
  } else {
    matcher = new RegExp(`\\b${escapeRegex(up)}\\b`, "i");
  }

  return uniqueSorted(
    units
      .filter((unit) => matcher.test(unit.name) || matcher.test(unit.sku))
      .map((unit) => unit.sku)
  );
}

function buildBasketEntries(catalogRows, unitCatalog) {
  const entries = [];

  for (const row of catalogRows) {
    if (!isBasketRow(row)) continue;

    const basketSku = toText(row["Part Number"]);
    if (!basketSku) continue;

    const modelRaw = toText(row.Model);
    const line = toText(row.Line);
    const models = isUniversalModel(modelRaw)
      ? []
      : normalizeModels(modelRaw, line);
    const unitSkus = uniqueSorted(
      models.flatMap((m) => findUnitSkusForModel(m, unitCatalog))
    );

    entries.push({
      basket_sku: basketSku,
      basket_name: toText(row["Short description"]),
      line,
      model_raw: modelRaw,
      compatible_unit_models: models,
      compatible_unit_skus: unitSkus,
      is_universal: isUniversalModel(modelRaw),
    });
  }

  return entries.sort((a, b) =>
    a.basket_sku.localeCompare(b.basket_sku, "en", { sensitivity: "base" })
  );
}

function buildReverseMaps(basketEntries) {
  const modelToBaskets = {};
  const skuToBaskets = {};

  for (const basket of basketEntries) {
    for (const model of basket.compatible_unit_models) {
      if (!modelToBaskets[model]) modelToBaskets[model] = [];
      modelToBaskets[model].push(basket.basket_sku);
    }
    for (const sku of basket.compatible_unit_skus) {
      if (!skuToBaskets[sku]) skuToBaskets[sku] = [];
      skuToBaskets[sku].push(basket.basket_sku);
    }
  }

  for (const key of Object.keys(modelToBaskets)) {
    modelToBaskets[key] = uniqueSorted(modelToBaskets[key]);
  }
  for (const key of Object.keys(skuToBaskets)) {
    skuToBaskets[key] = uniqueSorted(skuToBaskets[key]);
  }

  return { modelToBaskets, skuToBaskets };
}

function main() {
  const opts = parseArgs(process.argv);
  const catalogPath = path.resolve(process.cwd(), opts.catalogCsv);
  const productsPath = path.resolve(process.cwd(), opts.productsCsv);
  const outPath = path.resolve(process.cwd(), opts.outFile);

  if (!fs.existsSync(catalogPath)) {
    throw new Error(`Catalog CSV not found: ${catalogPath}`);
  }
  if (!fs.existsSync(productsPath)) {
    throw new Error(`Products CSV not found: ${productsPath}`);
  }

  const catalogRows = readCsvRows(catalogPath);
  const productsRows = readCsvRows(productsPath);
  const unitCatalog = loadUnitCatalog(productsRows);
  const basketEntries = buildBasketEntries(catalogRows, unitCatalog);
  const { modelToBaskets, skuToBaskets } = buildReverseMaps(basketEntries);

  const universal = basketEntries
    .filter((entry) => entry.is_universal)
    .map((entry) => entry.basket_sku);

  const output = {
    meta: {
      generated_at: new Date().toISOString(),
      generated_by: "scripts/products/generate-basket-unit-map.js",
      source_files: {
        catalog_csv: path.relative(process.cwd(), catalogPath),
        products_csv: path.relative(process.cwd(), productsPath),
      },
      basket_entry_count: basketEntries.length,
      mapped_unit_model_count: Object.keys(modelToBaskets).length,
      mapped_unit_sku_count: Object.keys(skuToBaskets).length,
    },
    baskets: basketEntries,
    unit_to_baskets: {
      by_model: modelToBaskets,
      by_sku: skuToBaskets,
    },
    universal_baskets: uniqueSorted(universal),
  };

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${JSON.stringify(output, null, 2)}\n`, "utf8");

  console.log(`Wrote ${basketEntries.length} basket mappings to ${path.relative(process.cwd(), outPath)}`);
  console.log(`Mapped unit models: ${Object.keys(modelToBaskets).length}`);
  console.log(`Mapped unit SKUs: ${Object.keys(skuToBaskets).length}`);
}

main();
