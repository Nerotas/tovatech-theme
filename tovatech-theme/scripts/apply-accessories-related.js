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

// Load accessory mappings
const accessoriesData = JSON.parse(fs.readFileSync("./exports/accessories_related.json", "utf8"));
const allProductsData = JSON.parse(fs.readFileSync("./exports/products-2025-12-15.json", "utf8"));

let dryRun = process.argv.includes("--dry-run");
let verbose = process.argv.includes("--verbose");

// Create a map of product IDs to names for reference
const productNames = {};
allProductsData.forEach((p) => {
  productNames[p.id] = p.name;
});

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

async function updateAccessoriesRelated() {
  let successful = 0;
  let failed = 0;

  // Collect all updates to make
  const updates = [];

  // Baskets: each basket points to its machines
  Object.entries(accessoriesData.baskets).forEach(([basketId, data]) => {
    updates.push({
      product_id: parseInt(basketId),
      category: "basket",
      related_products: data.related_products,
      description: `Basket for tanks ${data.tank}`,
    });
  });

  // Acid Tubs: each tub points to its machines
  Object.entries(accessoriesData.acid_tubs).forEach(([tubId, data]) => {
    updates.push({
      product_id: parseInt(tubId),
      category: "acid_tub",
      related_products: data.related_products,
      description: `Acid Tub for tanks ${data.tank_range}`,
    });
  });

  // Covers: each cover points to its machines
  Object.entries(accessoriesData.covers).forEach(([coverId, data]) => {
    updates.push({
      product_id: parseInt(coverId),
      category: "cover",
      related_products: data.related_products,
      description: `Cover for tanks ${data.tank_range}`,
    });
  });

  // Machines: each machine points to its baskets, tubs, and covers
  const machineRelated = {};

  // For each machine, find which accessories it should relate to
  allProductsData.forEach((p) => {
    if (p.type === "physical" && p.name.includes("Elma") && p.name.includes("Cleaner")) {
      const match = p.name.match(/(P|EP|Select|Xtra)[\s-]*([0-9]{2,4})/);
      if (match) {
        const tankSize = parseInt(match[2]);
        const relatedIds = [];

        // Add matching basket
        Object.entries(accessoriesData.baskets).forEach(([basketId, data]) => {
          const baskTank = parseInt(data.tank);
          if (baskTank === tankSize) {
            relatedIds.push(parseInt(basketId));
          }
        });

        // Add matching covers
        Object.entries(accessoriesData.covers).forEach(([coverId, data]) => {
          const range = data.tank_range;
          if (range.includes("-")) {
            const [start, end] = range.split("-").map(Number);
            if (tankSize >= start && tankSize <= end) {
              relatedIds.push(parseInt(coverId));
            }
          } else {
            if (parseInt(range) === tankSize) {
              relatedIds.push(parseInt(coverId));
            }
          }
        });

        // Add matching acid tubs
        Object.entries(accessoriesData.acid_tubs).forEach(([tubId, data]) => {
          const range = data.tank_range;
          if (range.includes("-")) {
            const [start, end] = range.split("-").map(Number);
            if (tankSize >= start && tankSize <= end) {
              relatedIds.push(parseInt(tubId));
            }
          } else {
            if (parseInt(range) === tankSize) {
              relatedIds.push(parseInt(tubId));
            }
          }
        });

        if (relatedIds.length > 0) {
          machineRelated[p.id] = {
            product_id: p.id,
            name: p.name,
            tank_size: tankSize,
            related_products: relatedIds,
          };
        }
      }
    }
  });

  // Add machine updates
  Object.values(machineRelated).forEach((m) => {
    updates.push({
      product_id: m.product_id,
      category: "machine",
      related_products: m.related_products,
      description: `Elma Cleaner Tank ${m.tank_size}`,
    });
  });

  console.log(
    `\nUpdating related products for ${updates.length} products (baskets, tubs, covers, machines)...`
  );
  console.log(`${dryRun ? "[DRY RUN]" : "[LIVE]"} - Preview of changes\n`);

  for (let i = 0; i < updates.length; i++) {
    const update = updates[i];
    const delay = new Promise((resolve) => setTimeout(resolve, 100)); // Rate limiting

    try {
      const productName = productNames[update.product_id] || "Unknown";

      if (verbose || i < 15 || i % 5 === 0) {
        console.log(
          `[${i + 1}/${updates.length}] ${update.category.toUpperCase()} - Product ${update.product_id}: ${productName}`
        );
        console.log(`  ${update.description}`);
        console.log(`  Related: ${update.related_products.join(", ")}`);
      }

      if (!dryRun) {
        const updateBody = {
          related_products: update.related_products,
        };

        const result = await apiRequest(
          "PUT",
          `/stores/${STORE_HASH}/v3/catalog/products/${update.product_id}`,
          updateBody
        );

        if (result.status === 200) {
          console.log(`  ✓ Updated`);
          successful++;
        }
      } else {
        console.log(
          `  ✓ [VALIDATION] Would update with ${update.related_products.length} related products`
        );
        successful++;
      }
    } catch (error) {
      console.log(`  ✗ ERROR - ${error.status || error.message}`);
      failed++;
    }

    await delay;
  }

  console.log(`\n=== Summary ===`);
  console.log(`Total products to update: ${updates.length}`);
  console.log(`  Baskets: ${Object.keys(accessoriesData.baskets).length}`);
  console.log(`  Acid Tubs: ${Object.keys(accessoriesData.acid_tubs).length}`);
  console.log(`  Covers: ${Object.keys(accessoriesData.covers).length}`);
  console.log(`  Machines: ${Object.keys(machineRelated).length}`);
  console.log(`✓ Successful: ${successful}`);
  console.log(`✗ Failed: ${failed}`);
  console.log(`[${dryRun ? "DRY RUN - No changes made" : "Changes applied"}]`);
}

updateAccessoriesRelated().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
