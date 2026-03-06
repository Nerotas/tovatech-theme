#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const {
  assertTovatechChannelContext,
  OPTION_DISPLAY_NAME,
  REGION_US,
  REGION_CANADA,
  QUOTE_LABEL,
  NOT_PURCHASABLE_NOTE,
  normalizeText,
  getAllProducts,
  findCertificationOption,
  findOptionValueByLabel,
} = require("./solxp-country-variant-utils");

const EXPECTED_US_PARENT_SKUS = [
  "SOLXP2US",
  "SOLXP4US",
  "SOLXP6US",
  "SOLXP9US",
  "SOLXP15US",
  "SOLXP24US",
  "SOLXP33US",
];
const EXPECTED_US_CA_PAIR_SKUS = [
  ["SOLXP2US", "SOLXP2CA"],
  ["SOLXP4US", "SOLXP4CA"],
  ["SOLXP6US", "SOLXP6CA"],
  ["SOLXP9US", "SOLXP9CA"],
];

function usage() {
  console.log(
    [
      "Usage:",
      "  node scripts/updates/check-solxp-country-model.js [--live] [--export <path>] [--strict]",
      "",
      "Modes:",
      "  --live            Query BigCommerce API directly.",
      "  --export <path>   Validate a specific products export JSON file.",
      "  (default)         Validate newest exports/products-*.json.",
      "",
      "Exit code:",
      "  --strict => exit 1 when any errors are found.",
    ].join("\n")
  );
}

function parseArgs(argv) {
  const opts = {
    live: false,
    exportPath: null,
    strict: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--live") {
      opts.live = true;
    } else if (arg === "--export" && argv[i + 1]) {
      opts.exportPath = path.resolve(process.cwd(), argv[i + 1]);
      i += 1;
    } else if (arg === "--strict") {
      opts.strict = true;
    } else if (arg === "--help" || arg === "-h") {
      usage();
      process.exit(0);
    }
  }

  if (opts.live && opts.exportPath) {
    throw new Error("Choose either --live or --export, not both.");
  }

  return opts;
}

function findLatestProductsExportPath() {
  const exportsDir = path.resolve(__dirname, "../../exports");
  if (!fs.existsSync(exportsDir)) {
    throw new Error(`Exports directory not found: ${exportsDir}`);
  }
  const entries = fs
    .readdirSync(exportsDir)
    .filter((name) => /^products-\d{4}-\d{2}-\d{2}\.json$/i.test(name))
    .map((name) => {
      const full = path.join(exportsDir, name);
      const stat = fs.statSync(full);
      return { full, mtimeMs: stat.mtimeMs };
    })
    .sort((a, b) => b.mtimeMs - a.mtimeMs);

  if (!entries.length) {
    throw new Error("No products-YYYY-MM-DD.json export files found.");
  }

  return entries[0].full;
}

function loadProductsFromExport(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Export file not found: ${filePath}`);
  }
  const parsed = JSON.parse(fs.readFileSync(filePath, "utf8"));
  if (!Array.isArray(parsed)) {
    throw new Error(`Export file must be a JSON array: ${filePath}`);
  }
  return parsed;
}

function toUpper(value) {
  return normalizeText(value).toUpperCase();
}

function hasCategory130(product) {
  const categories = Array.isArray(product && product.categories) ? product.categories : [];
  return categories.some((id) => Number(id) === 130);
}

function findVariantBySku(product, sku) {
  const variants = Array.isArray(product && product.variants) ? product.variants : [];
  const want = toUpper(sku);
  return variants.find((variant) => toUpper(variant && variant.sku) === want) || null;
}

function hasRegionOptionValuesFromVariantData(product) {
  const variants = Array.isArray(product && product.variants) ? product.variants : [];
  const labels = new Set();
  for (const variant of variants) {
    const optionValues = Array.isArray(variant && variant.option_values) ? variant.option_values : [];
    for (const ov of optionValues) {
      const display = normalizeText(ov && ov.option_display_name);
      if (display.toLowerCase() !== OPTION_DISPLAY_NAME.toLowerCase()) continue;
      labels.add(normalizeText(ov && ov.label));
    }
  }
  return labels.has(REGION_US) && labels.has(REGION_CANADA);
}

function evaluateProducts(products, sourceLabel, options = {}) {
  const errors = [];
  const warnings = [];
  const info = [];
  const enforceOptionEvidence = options.enforceOptionEvidence !== false;

  const bySku = new Map();
  for (const product of products) {
    const sku = toUpper(product && product.sku);
    if (!sku) continue;
    bySku.set(sku, product);
  }

  const solxpProducts = products.filter((p) => /^SOLXP/i.test(toUpper(p && p.sku)));
  const standaloneCa = solxpProducts.filter((p) => /^SOLXP(?:2|4|6|9|15|24|33)CA$/i.test(toUpper(p && p.sku)));
  if (standaloneCa.length) {
    errors.push(
      `Found standalone CA SOL XP products: ${standaloneCa
        .map((p) => `${p.sku}(id=${p.id || "n/a"})`)
        .join(", ")}`
    );
  }

  for (const parentSku of EXPECTED_US_PARENT_SKUS) {
    const parent = bySku.get(parentSku);
    if (!parent) {
      errors.push(`Missing required US parent product: ${parentSku}`);
      continue;
    }

    if (normalizeText(parent.availability) !== "disabled") {
      errors.push(`${parentSku} availability must be disabled (found: ${parent.availability || ""}).`);
    }
    if (parent.is_price_hidden !== true) {
      errors.push(`${parentSku} must have is_price_hidden=true.`);
    }
    if (normalizeText(parent.price_hidden_label) !== QUOTE_LABEL) {
      errors.push(`${parentSku} price_hidden_label must be "${QUOTE_LABEL}".`);
    }
    if (normalizeText(parent.availability_description) !== NOT_PURCHASABLE_NOTE) {
      warnings.push(`${parentSku} availability_description differs from expected note.`);
    }
    if (/\(US\)\s*$/i.test(normalizeText(parent.name))) {
      errors.push(`${parentSku} parent name still ends with "(US)": "${parent.name}".`);
    }
    if (!hasCategory130(parent)) {
      errors.push(`${parentSku} must remain assigned to category 130.`);
    }
  }

  for (const [parentSku, caSku] of EXPECTED_US_CA_PAIR_SKUS) {
    const parent = bySku.get(parentSku);
    if (!parent) continue;

    const usVariant = findVariantBySku(parent, parentSku);
    const caVariant = findVariantBySku(parent, caSku);

    if (!usVariant) {
      if (toUpper(parent.sku) !== parentSku) {
        errors.push(
          `${parentSku} missing US variant row and parent SKU is not ${parentSku} (found: ${parent.sku || ""}).`
        );
      }
    }
    if (!caVariant) {
      errors.push(`${parentSku} missing Canada variant row (${caSku}).`);
    }

    if (usVariant && usVariant.purchasing_disabled !== true) {
      errors.push(`${parentSku} US variant must remain quote-only (purchasing_disabled=true).`);
    }
    if (caVariant && caVariant.purchasing_disabled !== true) {
      errors.push(`${caSku} variant must remain quote-only (purchasing_disabled=true).`);
    }

    if (enforceOptionEvidence) {
      const option = findCertificationOption(parent.options);
      if (option) {
        const usVal = findOptionValueByLabel(option, REGION_US);
        const caVal = findOptionValueByLabel(option, REGION_CANADA);
        if (!usVal || !caVal) {
          errors.push(
            `${parentSku} has ${OPTION_DISPLAY_NAME} option but missing US/Canada values.`
          );
        }
      } else if (!hasRegionOptionValuesFromVariantData(parent)) {
        errors.push(
          `${parentSku} missing ${OPTION_DISPLAY_NAME} option evidence (option data and variant option_values).`
        );
      }
    }
  }

  info.push(`Source: ${sourceLabel}`);
  info.push(`Total products scanned: ${products.length}`);
  info.push(`SOLXP products scanned: ${solxpProducts.length}`);

  return { errors, warnings, info };
}

async function loadProductsForValidation(opts) {
  if (opts.live) {
    assertTovatechChannelContext();
    const products = await getAllProducts("variants,options");
    return {
      source: "live_api",
      sourceLabel: "BigCommerce API (live)",
      products,
      enforceOptionEvidence: true,
    };
  }

  const exportPath = opts.exportPath || findLatestProductsExportPath();
  const products = loadProductsFromExport(exportPath);
  return {
    source: "export_file",
    sourceLabel: exportPath,
    products,
    enforceOptionEvidence: false,
  };
}

function printResult(result, strict) {
  console.log("\n======================================================================");
  console.log("  SOL XP Country Model Check");
  console.log("======================================================================");
  for (const line of result.info) {
    console.log(`  ${line}`);
  }
  console.log("----------------------------------------------------------------------");
  console.log(`  Errors:   ${result.errors.length}`);
  for (const e of result.errors) {
    console.log(`  - ${e}`);
  }
  console.log(`  Warnings: ${result.warnings.length}`);
  for (const w of result.warnings) {
    console.log(`  - ${w}`);
  }
  console.log("======================================================================\n");

  if (strict && result.errors.length) {
    process.exit(1);
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const loaded = await loadProductsForValidation(opts);
  const result = evaluateProducts(loaded.products, loaded.sourceLabel, {
    enforceOptionEvidence: loaded.enforceOptionEvidence,
  });
  printResult(result, opts.strict);
}

main().catch((err) => {
  console.error("Fatal error:", err.message);
  process.exit(1);
});
