#!/usr/bin/env node
// Apply price updates from exports/price-updates-2026.json (generated from _tova_2026_number)

const fs = require("fs");
const path = require("path");
const { updateProduct } = require("./bc-service");

async function run() {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const fileIdx = args.indexOf("--file");
  const file = fileIdx !== -1 ? args[fileIdx + 1] : "exports/price-updates-2026.json";

  const updatesPath = path.resolve(__dirname, "..", file);
  const json = JSON.parse(fs.readFileSync(updatesPath, "utf8"));
  const updates = Array.isArray(json) ? json : [];

  let success = 0;
  let failed = 0;
  let skipped = 0;

  for (const entry of updates) {
    const { id, sku, new_price: price } = entry;
    if (!id || !Number.isFinite(price)) {
      skipped += 1;
      console.warn("Skipping entry without id/price:", entry);
      continue;
    }

    if (dryRun) {
      success += 1;
      console.log(`[DRY-RUN] Would update ${sku || id} to price ${price}`);
      continue;
    }

    try {
      await updateProduct(id, { price });
      success += 1;
      console.log(`Updated ${sku || id} -> ${price}`);
    } catch (err) {
      failed += 1;
      console.error(`Failed to update ${sku || id}:`, err.message);
    }
  }

  console.log(`Done. Success: ${success}, Failed: ${failed}, Skipped: ${skipped}`);
}

if (require.main === module) {
  run().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
