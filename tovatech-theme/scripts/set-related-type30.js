const fs = require("fs");
const path = require("path");
const { updateProduct } = require("./bc-service");

function loadJSON(p) {
  return JSON.parse(fs.readFileSync(p, "utf8"));
}

async function main() {
  const dataPath = path.join(__dirname, "../exports/30-Type-Relate-Products.json");
  const defs = loadJSON(dataPath);
  const related = Array.isArray(defs.related_products) ? defs.related_products : [];
  if (!related.length) {
    console.error("No related_products found in 30-Type-Relate-Products.json");
    process.exit(1);
  }

  // Known Type-30 cleaner product IDs from the latest export
  // EP30, EP30H, P30H, Select 30 (TT excluded by policy)
  const type30CleanerIds = [400, 224, 179, 359];

  console.log(
    `Setting ${related.length} related products for ${type30CleanerIds.length} Type-30 cleaners...`
  );

  for (const pid of type30CleanerIds) {
    try {
      const patch = { related_products: related };
      const resp = await updateProduct(pid, patch);
      const updated = resp && resp.data ? resp.data : null;
      console.log(`Updated product ${pid}: related_products count -> ${related.length}`);
    } catch (err) {
      console.error(`Failed updating product ${pid}:`, err.message);
      process.exitCode = 1;
    }
  }

  console.log("Done.");
}

if (require.main === module) {
  main();
}
