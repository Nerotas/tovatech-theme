#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const { apiRequest } = require("../bc-service");
const {
  assertTovatechChannelContext,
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

const PAIRS = [
  { parent_sku: "SOLXP2US", ca_sku: "SOLXP2CA" },
  { parent_sku: "SOLXP4US", ca_sku: "SOLXP4CA" },
  { parent_sku: "SOLXP6US", ca_sku: "SOLXP6CA" },
  { parent_sku: "SOLXP9US", ca_sku: "SOLXP9CA" },
];
const ADDITIONAL_US_PARENT_SKUS = ["SOLXP15US", "SOLXP24US", "SOLXP33US"];

function usage() {
  console.log(
    [
      "Usage:",
      "  node scripts/updates/migrate-solxp-country-variants.js [--dry-run] [--apply] [--delete-standalone-ca|--no-delete-standalone-ca] [--report <path>]",
      "",
      "Defaults:",
      "  --dry-run",
      "  --delete-standalone-ca",
    ].join("\n")
  );
}

function parseArgs(argv) {
  const opts = {
    apply: false,
    dryRun: true,
    deleteStandaloneCa: true,
    report: null,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--apply") {
      opts.apply = true;
      opts.dryRun = false;
    } else if (arg === "--dry-run") {
      opts.apply = false;
      opts.dryRun = true;
    } else if (arg === "--delete-standalone-ca") {
      opts.deleteStandaloneCa = true;
    } else if (arg === "--no-delete-standalone-ca") {
      opts.deleteStandaloneCa = false;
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
    `../../exports/solxp-country-variant-migration-${timestampTag()}.json`
  );
}

function printSummary(report) {
  const ok = report.entries.filter((e) => e.status === "ok").length;
  const err = report.entries.filter((e) => e.status === "error").length;
  const normalizeOk = report.parent_normalization_entries.filter((e) => e.status === "ok").length;
  const normalizeErr = report.parent_normalization_entries.filter((e) => e.status === "error").length;
  console.log("\n======================================================================");
  console.log("  SOL XP Country Variant Migration");
  console.log("======================================================================");
  console.log(`  Mode:      ${report.apply ? "APPLY" : "DRY-RUN"}`);
  console.log(`  Pairs:     ${report.entries.length}`);
  console.log(`  Normalize: ${report.parent_normalization_entries.length}`);
  console.log(`  Success:   ${ok}`);
  console.log(`  Errors:    ${err}`);
  console.log(`  Normalize Success: ${normalizeOk}`);
  console.log(`  Normalize Errors:  ${normalizeErr}`);
  console.log(`  Report:    ${report.report_path}`);
  console.log("======================================================================\n");
}

function isExactStandaloneCaProduct(product, caSku) {
  if (!product) return false;
  return normalizeText(product.sku).toUpperCase() === normalizeText(caSku).toUpperCase();
}

async function deleteProduct(productId, apply, actions, detail) {
  if (!apply) {
    actions.push({ action: "would_delete_standalone_ca_product", product_id: productId, ...detail });
    return;
  }
  await apiRequest("DELETE", `/v3/catalog/products/${productId}`);
  actions.push({ action: "deleted_standalone_ca_product", product_id: productId, ...detail });
}

async function runPair(pair, opts) {
  const actions = [];

  let parent = await getSingleProductBySku(pair.parent_sku, "variants,options");
  if (!parent || normalizeText(parent.sku).toUpperCase() !== pair.parent_sku) {
    throw new Error(`Parent product not found by exact SKU: ${pair.parent_sku}`);
  }

  const caLookup = await getSingleProductBySku(pair.ca_sku, "variants,options");
  const standaloneCa = isExactStandaloneCaProduct(caLookup, pair.ca_sku) ? caLookup : null;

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
      sku: pair.parent_sku,
      price: toFiniteNumber(parent.price, 0),
      quote_only: true,
    },
    {
      apply: opts.apply,
      actions,
      tag: "us_region",
      allowParentFallback: true,
    }
  );

  const hasCaVariant = Array.isArray(parent.variants)
    ? parent.variants.some((v) => normalizeText(v.sku).toUpperCase() === pair.ca_sku)
    : false;

  if (standaloneCa && !hasCaVariant) {
    if (!opts.deleteStandaloneCa) {
      throw new Error(
        `Standalone ${pair.ca_sku} exists and delete is disabled; cannot create same SKU as variant.`
      );
    }

    await deleteProduct(standaloneCa.id, opts.apply, actions, {
      sku: standaloneCa.sku,
      name: standaloneCa.name,
      parent_sku: pair.parent_sku,
    });
  } else if (standaloneCa && hasCaVariant && opts.deleteStandaloneCa) {
    await deleteProduct(standaloneCa.id, opts.apply, actions, {
      sku: standaloneCa.sku,
      name: standaloneCa.name,
      parent_sku: pair.parent_sku,
    });
  }

  parent = await ensureRegionVariant(
    parent,
    optionState.option,
    optionState.caValue,
    {
      sku: pair.ca_sku,
      price: standaloneCa ? toFiniteNumber(standaloneCa.price, parent.price) : toFiniteNumber(parent.price, 0),
      quote_only: true,
    },
    {
      apply: opts.apply,
      actions,
      tag: "canada_region",
    }
  );

  return {
    status: "ok",
    pair,
    parent_product_id: parent.id,
    standalone_ca_product_id: standaloneCa ? standaloneCa.id : null,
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
    parent_sku: parentSku,
    parent_product_id: parent.id,
    actions,
  };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  assertTovatechChannelContext();

  const reportPath = opts.report || defaultReportPath();
  fs.mkdirSync(path.dirname(reportPath), { recursive: true });

  const report = {
    started_at: new Date().toISOString(),
    apply: opts.apply,
    dry_run: opts.dryRun,
    delete_standalone_ca: opts.deleteStandaloneCa,
    entries: [],
    parent_normalization_entries: [],
    report_path: reportPath,
  };

  for (let i = 0; i < PAIRS.length; i += 1) {
    const pair = PAIRS[i];
    const label = `[${i + 1}/${PAIRS.length}] ${pair.parent_sku} <- ${pair.ca_sku}`;
    try {
      console.log(`${opts.apply ? "⟳" : "▶"} ${label}`);
      const result = await runPair(pair, opts);
      report.entries.push(result);
      console.log(`  ✓ ${label}`);
    } catch (err) {
      report.entries.push({
        status: "error",
        pair,
        error: err.message,
      });
      console.log(`  ✗ ${label}`);
      console.log(`    ${err.message}`);
    }
  }

  for (let i = 0; i < ADDITIONAL_US_PARENT_SKUS.length; i += 1) {
    const parentSku = ADDITIONAL_US_PARENT_SKUS[i];
    const label = `[${i + 1}/${ADDITIONAL_US_PARENT_SKUS.length}] normalize ${parentSku}`;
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
