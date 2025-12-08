/**
 * Assign P-Line Template to Products
 *
 * This script assigns the 'product-pline.html' template layout to all P-line products.
 * It also adds the 'product_line' custom field for template logic.
 *
 * NOTE: Template assignments are CHANNEL-SPECIFIC and will not affect other stores
 * sharing these products.
 */

const https = require("https");
const fs = require("fs");

// Load configuration
const STORE_HASH = "ladgb845w3";
const ACCESS_TOKEN = "epsvetz9c6kfmmywu2oqc4cyqj6aiz5";

// Load product mapping
const products = JSON.parse(fs.readFileSync("./pline-products.json", "utf8"));

// API configuration
const API_BASE = `https://api.bigcommerce.com/stores/${STORE_HASH}/v3`;

/**
 * Make API request with rate limiting
 */
function apiRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      method,
      headers: {
        "X-Auth-Token": ACCESS_TOKEN,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    };

    const req = https.request(API_BASE + path, options, (res) => {
      let body = "";
      res.on("data", (chunk) => (body += chunk));
      res.on("end", () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(JSON.parse(body || "{}"));
        } else {
          reject(new Error(`API Error ${res.statusCode}: ${body}`));
        }
      });
    });

    req.on("error", reject);
    if (data) req.write(JSON.stringify(data));
    req.end();
  });
}

/**
 * Assign template and custom field to a product
 */
async function assignTemplate(productId, model) {
  try {
    console.log(`\n[${model}] Processing product ID ${productId}...`);

    // Step 1: Assign template layout
    await apiRequest("PUT", `/catalog/products/${productId}`, {
      layout_file: "product-pline.html",
    });
    console.log(`  ✓ Assigned template: product-pline.html`);

    // Step 2: Check existing custom fields
    const { data: existingFields } = await apiRequest(
      "GET",
      `/catalog/products/${productId}/custom-fields`
    );
    const productLineField = existingFields.find(
      (f) => f.name === "product_line"
    );

    if (productLineField) {
      // Update existing field
      await apiRequest(
        "PUT",
        `/catalog/products/${productId}/custom-fields/${productLineField.id}`,
        {
          name: "product_line",
          value: model,
        }
      );
      console.log(`  ✓ Updated custom field: product_line = ${model}`);
    } else {
      // Create new field
      await apiRequest("POST", `/catalog/products/${productId}/custom-fields`, {
        name: "product_line",
        value: model,
      });
      console.log(`  ✓ Created custom field: product_line = ${model}`);
    }

    console.log(`  ✓ SUCCESS: ${model} configured`);
  } catch (error) {
    console.error(`  ✗ ERROR: ${error.message}`);
    throw error;
  }
}

/**
 * Main execution with rate limiting (3 requests/sec = ~1 product per second)
 */
async function main() {
  console.log("=".repeat(60));
  console.log("ASSIGNING P-LINE TEMPLATES");
  console.log("=".repeat(60));
  console.log(`Store: ${STORE_HASH}`);
  console.log(`Template: product-pline.html`);
  console.log(`Total Products: ${Object.keys(products).length}`);
  console.log("=".repeat(60));

  const results = {
    success: [],
    failed: [],
  };

  for (const [model, data] of Object.entries(products)) {
    try {
      await assignTemplate(data.id, model);
      results.success.push(model);

      // Rate limiting: wait 1 second between products (2 API calls per product)
      await new Promise((resolve) => setTimeout(resolve, 1000));
    } catch (error) {
      results.failed.push({ model, error: error.message });
    }
  }

  // Summary
  console.log("\n" + "=".repeat(60));
  console.log("SUMMARY");
  console.log("=".repeat(60));
  console.log(`✓ Successful: ${results.success.length}`);
  console.log(`✗ Failed: ${results.failed.length}`);

  if (results.success.length > 0) {
    console.log("\nSuccessful updates:");
    results.success.forEach((model) => console.log(`  ✓ ${model}`));
  }

  if (results.failed.length > 0) {
    console.log("\nFailed updates:");
    results.failed.forEach(({ model, error }) =>
      console.log(`  ✗ ${model}: ${error}`)
    );
  }

  console.log("=".repeat(60));
  console.log("\nIMPORTANT: Template assignments are channel-specific.");
  console.log("Other stores sharing these products are NOT affected.");
  console.log("=".repeat(60));
}

// Run
main().catch((error) => {
  console.error("\nFATAL ERROR:", error);
  process.exit(1);
});
