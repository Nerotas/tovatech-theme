#!/usr/bin/env node

const { getProductBySku, updateProduct } = require("../bc-service");
const { parseArgs, runGenerator } = require("../products/generate-ultrasonic-merch-order");

function parseSyncArgs(argv) {
  const generatorOptions = parseArgs(argv);
  const args = argv.slice(2);
  const options = {
    generatorOptions,
    dryRun: true,
  };

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === "--apply") {
      options.dryRun = false;
      continue;
    }
    if (arg === "--dry-run") {
      options.dryRun = true;
    }
  }

  return options;
}

async function resolveProductBySku(sku) {
  const response = await getProductBySku(sku);
  const data = Array.isArray(response?.data?.data)
    ? response.data.data
    : Array.isArray(response?.data)
      ? response.data
      : [];

  if (!data.length) {
    return null;
  }

  if (data.length > 1) {
    console.warn(`SKU ${sku} matched multiple products; using first (id ${data[0].id}).`);
  }

  return data[0];
}

async function main() {
  const options = parseSyncArgs(process.argv);
  const result = await runGenerator(options.generatorOptions);
  const entries = result.proposalEntries;

  let changed = 0;
  let unchanged = 0;
  let missing = 0;
  let errors = 0;

  for (const entry of entries) {
    const sku = String(entry.sku || "").trim();
    const targetSortOrder = Number(entry.sort_order);
    if (!sku || !Number.isFinite(targetSortOrder)) {
      continue;
    }

    try {
      const product = await resolveProductBySku(sku);
      if (!product) {
        missing += 1;
        console.error(`Missing SKU on store: ${sku}`);
        continue;
      }

      const currentSortOrder = Number(product.sort_order);
      if (currentSortOrder === targetSortOrder) {
        unchanged += 1;
        continue;
      }

      changed += 1;
      if (options.dryRun) {
        console.log(
          `[DRY-RUN] SKU ${sku} (${product.id}): ${currentSortOrder} -> ${targetSortOrder}`
        );
        continue;
      }

      await updateProduct(product.id, { sort_order: targetSortOrder });
      console.log(`Updated SKU ${sku} (${product.id}): ${currentSortOrder} -> ${targetSortOrder}`);
    } catch (error) {
      errors += 1;
      console.error(`Failed SKU ${sku}: ${error.message}`);
    }
  }

  const mode = options.dryRun ? "DRY-RUN" : "APPLY";
  console.log(
    `\n${mode} summary: changed=${changed}, unchanged=${unchanged}, missing=${missing}, errors=${errors}`
  );

  if (errors > 0) {
    process.exit(1);
  }
}

main().catch((error) => {
  console.error(`Fatal error: ${error.message}`);
  process.exit(1);
});
