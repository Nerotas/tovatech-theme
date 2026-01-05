#!/usr/bin/env node

const https = require("https");
const fs = require("fs");
require("dotenv").config();

const STORE_HASH = process.env.BC_STORE_HASH;
const ACCESS_TOKEN = process.env.BC_ACCESS_TOKEN;

if (!STORE_HASH || !ACCESS_TOKEN) {
  console.error("Missing environment variables: BC_STORE_HASH, BC_ACCESS_TOKEN");
  process.exit(1);
}

// Load sort_order mapping
const sortOrderData = JSON.parse(fs.readFileSync("./exports/category_125_sort_order.json", "utf8"));
const products = sortOrderData.category_125_chemicals;

let dryRun = process.argv.includes("--dry-run");
let verbose = process.argv.includes("--verbose");

function apiRequest(method, path, body = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: "api.bigcommerce.com",
      port: 443,
      path: path,
      method: method,
      headers: {
        "X-Auth-Token": ACCESS_TOKEN,
        "Content-Type": "application/json",
      },
    };

    const req = https.request(options, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve({ status: res.statusCode, body: data ? JSON.parse(data) : null });
        } else {
          reject({ status: res.statusCode, body: data });
        }
      });
    });

    req.on("error", reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function updateSortOrder() {
  let successful = 0;
  let failed = 0;

  console.log(`\nUpdating sort_order for ${products.length} products in category 125...`);
  console.log(
    `${dryRun ? "[DRY RUN]" : "[LIVE]"} - Elma products first, then Tovatech, then others\n`
  );

  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    const delay = new Promise((resolve) => setTimeout(resolve, 100)); // Rate limiting

    try {
      if (verbose) {
        console.log(
          `[${i + 1}/${products.length}] Updating product ${product.id}: ${product.name}`
        );
      }

      if (!dryRun) {
        const updateBody = {
          sort_order: product.sort_order,
        };

        const result = await apiRequest(
          "PUT",
          `/stores/${STORE_HASH}/v3/catalog/products/${product.id}`,
          updateBody
        );

        if (result.status === 200) {
          console.log(`  ✓ Product ${product.id}: sort_order set to ${product.sort_order}`);
          successful++;
        }
      } else {
        console.log(
          `  ✓ [VALIDATION] Product ${product.id}: would set sort_order to ${product.sort_order}`
        );
        successful++;
      }
    } catch (error) {
      console.log(`  ✗ Product ${product.id}: ERROR - ${error.status || error.message}`);
      failed++;
    }

    await delay;
  }

  console.log(`\n=== Summary ===`);
  console.log(`Total products: ${products.length}`);
  console.log(`✓ Successful: ${successful}`);
  console.log(`✗ Failed: ${failed}`);
  console.log(`[${dryRun ? "DRY RUN - No changes made" : "Changes applied"}]`);
}

updateSortOrder().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
