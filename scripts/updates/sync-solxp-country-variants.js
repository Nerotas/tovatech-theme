#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const {
  assertTovatechChannelContext,
  REGION_US,
  REGION_CANADA,
  getSingleProductBySku,
  normalizeText,
  toFiniteNumber,
} = require("./solxp-country-variant-utils");
const {
  ensureParentDefaults,
  ensureCertificationOption,
  ensureRegionVariant,
} = require("./solxp-country-variant-engine");

const DEFAULT_MAPPING_FILE = path.resolve(
  __dirname,
  "../../gitignorethis/productData/SolXP/solxp-country-variants.json"
);
const ADDITIONAL_US_PARENT_SKUS = ["SOLXP15US", "SOLXP24US", "SOLXP33US"];

function usage() {
  console.log(
    [
      "Usage:",
      "  node scripts/updates/sync-solxp-country-variants.js [--dry-run] [--apply] [--file <path>] [--report <path>]",
      "",
      "Defaults:",
      `  --file ${DEFAULT_MAPPING_FILE}`,
      "  --dry-run",
      "",
      "Input schema (array):",
      "  {",
      '    "parent_sku": "SOLXP9US",',
      '    "variant_sku": "SOLXP9CA",',
      '    "certification_region": "Canada",',
      '    "price": 42453.13,',
      '    "availability": "disabled",',
      '    "quote_only": true',
      "  }",
    ].join("\n")
  );
}

function parseArgs(argv) {
  const opts = {
    apply: false,
    dryRun: true,
    file: DEFAULT_MAPPING_FILE,
    report: null,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--apply") {
      opts.apply = true;
      opts.dryRun = false;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
      opts.apply = false;
    } else if (arg === "--file" && argv[i + 1]) {
      opts.file = path.resolve(process.cwd(), argv[i + 1]);
      i += 1;
    } else if (arg === "--report" && argv[i + 1]) {
      opts.report = path.resolve(process.cwd(), argv[i + 1]);
      i += 1;
    } else if (arg === "--help" || arg === "-h") {
      usage();
      process.exit(0);
    }
  }

  return opts;
}

function timestampTag() {
  return new Date().toISOString().replace(/[:.]/g, "-");
}

function defaultReportPath() {
  return path.resolve(
    __dirname,
    `../../exports/solxp-country-variants-sync-${timestampTag()}.json`
  );
}

function loadMappings(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Mapping file not found: ${filePath}`);
  }
  const raw = fs.readFileSync(filePath, "utf8");
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed)) {
    throw new Error("Mapping file must be a JSON array.");
  }

  const rows = parsed.map((row, index) => {
    const parentSku = normalizeText(row && row.parent_sku).toUpperCase();
    const variantSku = normalizeText(row && row.variant_sku).toUpperCase();
    const regionRaw = normalizeText(row && row.certification_region);
    const region = /^canada$/i.test(regionRaw)
      ? REGION_CANADA
      : /^us$/i.test(regionRaw)
        ? REGION_US
        : null;

    if (!parentSku || !variantSku || !region) {
      throw new Error(
        `Invalid mapping row at index ${index}: parent_sku, variant_sku, and certification_region are required.`
      );
    }

    return {
      parent_sku: parentSku,
      variant_sku: variantSku,
      certification_region: region,
      price: toFiniteNumber(row && row.price, 0),
      availability: normalizeText(row && row.availability) || "disabled",
      quote_only: Object.prototype.hasOwnProperty.call(row || {}, "quote_only")
        ? Boolean(row.quote_only)
        : true,
    };
  });

  return rows;
}

function uniqueParentSkus(mappings) {
  return Array.from(new Set(mappings.map((m) => m.parent_sku)));
}

function uniqueNormalizationSkus(mappings) {
  const skus = [...uniqueParentSkus(mappings), ...ADDITIONAL_US_PARENT_SKUS];
  return Array.from(new Set(skus));
}

function printSummary(report) {
  const ok = report.entries.filter((e) => e.status === "ok").length;
  const err = report.entries.filter((e) => e.status === "error").length;
  const normalizeOk = report.parent_normalization_entries.filter((e) => e.status === "ok").length;
  const normalizeErr = report.parent_normalization_entries.filter((e) => e.status === "error").length;
  console.log("\n======================================================================");
  console.log("  SOL XP Country Variant Sync");
  console.log("======================================================================");
  console.log(`  Mode:      ${report.apply ? "APPLY" : "DRY-RUN"}`);
  console.log(`  File:      ${report.file}`);
  console.log(`  Entries:   ${report.entries.length}`);
  console.log(`  Normalize: ${report.parent_normalization_entries.length}`);
  console.log(`  Success:   ${ok}`);
  console.log(`  Errors:    ${err}`);
  console.log(`  Normalize Success: ${normalizeOk}`);
  console.log(`  Normalize Errors:  ${normalizeErr}`);
  console.log(`  Report:    ${report.report_path}`);
  console.log("======================================================================\n");
}

async function runEntry(mapping, opts) {
  const actions = [];

  let parent = await getSingleProductBySku(mapping.parent_sku, "variants,options");
  if (!parent || normalizeText(parent.sku).toUpperCase() !== mapping.parent_sku) {
    throw new Error(`Parent product not found by exact SKU: ${mapping.parent_sku}`);
  }

  parent = await ensureParentDefaults(parent, {
    apply: opts.apply,
    actions,
  });

  const optionState = await ensureCertificationOption(parent, {
    apply: opts.apply,
    actions,
  });
  parent = optionState.product;

  parent = await ensureRegionVariant(
    parent,
    optionState.option,
    optionState.usValue,
    {
      sku: mapping.parent_sku,
      price: toFiniteNumber(parent.price, mapping.price),
      quote_only: true,
    },
    {
      apply: opts.apply,
      actions,
      tag: "us_region",
      allowParentFallback: true,
    }
  );

  const targetValue = mapping.certification_region === REGION_CANADA
    ? optionState.caValue
    : optionState.usValue;

  parent = await ensureRegionVariant(
    parent,
    optionState.option,
    targetValue,
    {
      sku: mapping.variant_sku,
      price: mapping.price,
      quote_only: mapping.quote_only,
    },
    {
      apply: opts.apply,
      actions,
      tag: "mapped_region",
    }
  );

  return {
    status: "ok",
    parent_product_id: parent.id,
    parent_sku: mapping.parent_sku,
    variant_sku: mapping.variant_sku,
    certification_region: mapping.certification_region,
    actions,
  };
}

async function runParentNormalization(parentSku, opts) {
  const actions = [];
  let parent = await getSingleProductBySku(parentSku, "variants,options");
  if (!parent || normalizeText(parent.sku).toUpperCase() !== parentSku) {
    throw new Error(`US parent product not found by exact SKU: ${parentSku}`);
  }

  parent = await ensureParentDefaults(parent, {
    apply: opts.apply,
    actions,
  });

  return {
    status: "ok",
    parent_product_id: parent.id,
    parent_sku: parentSku,
    actions,
  };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  assertTovatechChannelContext();

  const mappings = loadMappings(opts.file);
  const reportPath = opts.report || defaultReportPath();
  fs.mkdirSync(path.dirname(reportPath), { recursive: true });

  const report = {
    started_at: new Date().toISOString(),
    apply: opts.apply,
    dry_run: opts.dryRun,
    file: opts.file,
    parent_skus: uniqueParentSkus(mappings),
    normalization_parent_skus: uniqueNormalizationSkus(mappings),
    entries: [],
    parent_normalization_entries: [],
    report_path: reportPath,
  };

  for (let i = 0; i < mappings.length; i += 1) {
    const mapping = mappings[i];
    const label = `[${i + 1}/${mappings.length}] ${mapping.parent_sku} <- ${mapping.variant_sku}`;
    try {
      console.log(`${opts.apply ? "⟳" : "▶"} ${label}`);
      const result = await runEntry(mapping, opts);
      report.entries.push(result);
      console.log(`  ✓ ${label}`);
    } catch (err) {
      report.entries.push({
        status: "error",
        parent_sku: mapping.parent_sku,
        variant_sku: mapping.variant_sku,
        certification_region: mapping.certification_region,
        error: err.message,
      });
      console.log(`  ✗ ${label}`);
      console.log(`    ${err.message}`);
    }
  }

  for (let i = 0; i < report.normalization_parent_skus.length; i += 1) {
    const parentSku = report.normalization_parent_skus[i];
    const label = `[${i + 1}/${report.normalization_parent_skus.length}] normalize ${parentSku}`;
    try {
      console.log(`${opts.apply ? "⟳" : "▶"} ${label}`);
      const result = await runParentNormalization(parentSku, opts);
      report.parent_normalization_entries.push(result);
      console.log(`  ✓ ${label}`);
    } catch (err) {
      report.parent_normalization_entries.push({
        status: "error",
        parent_sku: parentSku,
        error: err.message,
      });
      console.log(`  ✗ ${label}`);
      console.log(`    ${err.message}`);
    }
  }

  report.finished_at = new Date().toISOString();
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
  printSummary(report);

  const hasErrors =
    report.entries.some((e) => e.status === "error") ||
    report.parent_normalization_entries.some((e) => e.status === "error");
  if (hasErrors) process.exit(1);
}

main().catch((err) => {
  console.error("Fatal error:", err.message);
  process.exit(1);
});
