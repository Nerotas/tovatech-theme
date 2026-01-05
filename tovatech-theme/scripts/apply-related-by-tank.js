const fs = require("fs");
const https = require("https");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

// Load API config from environment variables
const config = {
  storeHash: process.env.BC_STORE_HASH,
  accessToken: process.env.BC_ACCESS_TOKEN,
  clientId: process.env.BC_CLIENT_ID,
};

// Validate config
if (!config.storeHash || !config.accessToken || !config.clientId) {
  console.error("❌ Missing BigCommerce API credentials in .env file");
  console.error("Required: BC_STORE_HASH, BC_ACCESS_TOKEN, BC_CLIENT_ID");
  process.exit(1);
}

// Load related products mapping
const relatedPath = path.join(__dirname, "../exports/related_by_tank.json");
const relatedData = JSON.parse(fs.readFileSync(relatedPath, "utf8"));

const dryRun = process.argv.includes("--dry-run");
const verbose = process.argv.includes("--verbose");

function apiRequest(method, apiPath, body = null) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const options = {
      hostname: "api.bigcommerce.com",
      path: `/stores/${config.storeHash}${apiPath}`,
      method,
      headers: {
        "X-Auth-Token": config.accessToken,
        "X-Auth-Client": config.clientId,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    };
    if (data) options.headers["Content-Length"] = Buffer.byteLength(data);

    const req = https.request(options, (res) => {
      let buf = "";
      res.on("data", (chunk) => (buf += chunk));
      res.on("end", () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          try {
            resolve(JSON.parse(buf));
          } catch (e) {
            resolve(buf);
          }
        } else {
          reject(new Error(`HTTP ${res.statusCode}: ${buf}`));
        }
      });
    });

    req.on("error", reject);
    if (data) req.write(data);
    req.end();
  });
}

async function updateProduct(productId, relatedProductIds, productName) {
  const payload = {
    related_products: relatedProductIds,
  };

  if (verbose) {
    console.log(
      `  Updating product ${productId} (${productName}) with ${relatedProductIds.length} related items`
    );
  }

  if (dryRun) {
    console.log(
      `  [DRY RUN] Would update: ${productId} with related_products: [${relatedProductIds.join(", ")}]`
    );
    return true;
  }

  try {
    await apiRequest("PUT", `/v3/catalog/products/${productId}`, payload);
    return true;
  } catch (error) {
    console.error(`  ❌ Error updating product ${productId}: ${error.message}`);
    return false;
  }
}

async function main() {
  console.log(`\n${"=".repeat(70)}`);
  console.log(`Related Products API Update ${dryRun ? "(DRY RUN)" : ""}`);
  console.log(`${"=".repeat(70)}\n`);

  let totalProducts = 0;
  let successCount = 0;
  let errorCount = 0;

  // Iterate through all tank sizes
  for (const tankEntry of relatedData.by_tank) {
    const { tank_size, related_products, _products_to_update } = tankEntry;

    console.log(`\n📦 Tank Size ${tank_size} (${related_products.length} related items):`);
    console.log(`   Products to update: ${_products_to_update.length}`);

    // Update each product for this tank size
    for (const product of _products_to_update) {
      totalProducts++;
      try {
        const success = await updateProduct(product.id, related_products, product.name);
        if (success) {
          successCount++;
          console.log(`   ✓ ${product.line.padEnd(10)} - ${product.name}`);
        } else {
          errorCount++;
        }
      } catch (error) {
        errorCount++;
        console.error(`   ✗ Error: ${product.name}`);
      }

      // Rate limiting - small delay between requests
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }

  console.log(`\n${"=".repeat(70)}`);
  console.log(`Summary:`);
  console.log(`${"=".repeat(70)}`);
  console.log(`Total products: ${totalProducts}`);
  console.log(`✓ Successful: ${successCount}`);
  if (errorCount > 0) {
    console.log(`✗ Errors: ${errorCount}`);
  }
  console.log(`${dryRun ? "[DRY RUN - No changes made]" : "[Changes applied]"}`);
  console.log(`${"=".repeat(70)}\n`);
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
