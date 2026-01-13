const fs = require("fs");
const path = require("path");
const {
  createProduct,
  getProductBySku,
  apiRequest,
} = require("../bc-service");

const CHANNEL_ID = 1785306;

// Map solxp-upload.json fields to BigCommerce API fields
function mapProductData(sourceProduct) {
  const bcProduct = {
    // Required fields
    name: sourceProduct.name,
    type: sourceProduct.type || "physical",
    sku: sourceProduct.sku,
    price: sourceProduct.price,
    weight: sourceProduct.weight ? parseFloat(sourceProduct.weight) : 0,

    // Optional fields
    is_visible: sourceProduct.is_visible !== undefined ? sourceProduct.is_visible : true,
    is_featured: sourceProduct.is_featured !== undefined ? sourceProduct.is_featured : false,
    description: sourceProduct.description || "",
    availability: sourceProduct.availability || "available",

    // Dimensions (only include if present and not empty)
    ...(sourceProduct.width && { width: parseFloat(sourceProduct.width) }),
    ...(sourceProduct.height && { height: parseFloat(sourceProduct.height) }),
    ...(sourceProduct.depth && { depth: parseFloat(sourceProduct.depth) }),
  };

  return bcProduct;
}

// Assign product to channel
async function assignProductToChannel(productId, channelId) {
  try {
    const channelAssignment = {
      channel_id: channelId,
      availability: "available",
    };
    await apiRequest(
      "PUT",
      `/v3/catalog/products/${productId}/channel-assignments/${channelId}`,
      channelAssignment
    );
    return true;
  } catch (err) {
    console.error(`  ✗ Failed to assign to channel: ${err.message}`);
    return false;
  }
}

// Check if product with SKU already exists
async function productExistsBySku(sku) {
  try {
    const resp = await getProductBySku(sku);
    return resp && resp.data && resp.data.length > 0;
  } catch (err) {
    return false;
  }
}

// Load products from a JSON file
function loadProducts(filePath) {
  const resolved = filePath
    ? path.isAbsolute(filePath)
      ? filePath
      : path.join(__dirname, filePath)
    : path.join(__dirname, "../../ignorethis/productData/SolXP/solxp-upload.json");

  if (!fs.existsSync(resolved)) {
    throw new Error(`File not found: ${resolved}`);
  }
  const data = fs.readFileSync(resolved, "utf8");
  return JSON.parse(data);
}

// Main upload function
async function uploadProducts(options = {}) {
  const { dryRun = false, file } = options;

  console.log(`\n${"=".repeat(70)}`);
  console.log(`  BigCommerce Product Upload - Tovatech Channel ${CHANNEL_ID}`);
  console.log(`${"=".repeat(70)}`);
  console.log(`  Dry Run: ${dryRun ? "YES" : "NO"}`);
  console.log(`${"=".repeat(70)}\n`);

  const products = loadProducts(file);
  console.log(`Loaded ${products.length} products from ${file || "solxp-upload.json"}\n`);

  let successCount = 0;
  let skipCount = 0;
  let errorCount = 0;

  for (let i = 0; i < products.length; i++) {
    const sourceProduct = products[i];
    const displayName = `[${i + 1}/${products.length}] ${sourceProduct.sku} - ${sourceProduct.name}`;

    try {
      // Check if product already exists
      const exists = await productExistsBySku(sourceProduct.sku);
      if (exists) {
        console.log(`⊘ SKIP: ${displayName}`);
        console.log(`  Product with this SKU already exists\n`);
        skipCount++;
        continue;
      }

      // Map product data
      const bcProduct = mapProductData(sourceProduct);

      if (dryRun) {
        console.log(`▶ DRY RUN: ${displayName}`);
        console.log(`  Payload:`);
        console.log(`    ${JSON.stringify(bcProduct, null, 2).split("\n").join("\n    ")}`);
        console.log("");
        successCount++;
        continue;
      }

      // Create product
      console.log(`⟳ CREATE: ${displayName}`);
      const createdProduct = await createProduct(bcProduct);

      if (!createdProduct || !createdProduct.id) {
        console.log(`  ✗ Failed: Invalid response\n`);
        errorCount++;
        continue;
      }

      const productId = createdProduct.id;
      console.log(`  ✓ Created (ID: ${productId})`);

      // Assign to channel
      console.log(`  ⟳ Assigning to channel ${CHANNEL_ID}...`);
      const assignSuccess = await assignProductToChannel(productId, CHANNEL_ID);

      if (assignSuccess) {
        console.log(`  ✓ Assigned to channel\n`);
        successCount++;
      } else {
        console.log(`  (Channel assignment failed, product created but not assigned)\n`);
        errorCount++;
      }
    } catch (err) {
      console.log(`✗ ERROR: ${displayName}`);
      console.log(`  ${err.message}\n`);
      errorCount++;
    }
  }

  // Summary
  console.log(`${"=".repeat(70)}`);
  console.log(`  Upload Complete`);
  console.log(`${"=".repeat(70)}`);
  console.log(`  Created:  ${successCount}`);
  console.log(`  Skipped:  ${skipCount}`);
  console.log(`  Errors:   ${errorCount}`);
  console.log(`  Total:    ${products.length}`);
  console.log(`${"=".repeat(70)}\n`);

  return {
    successCount,
    skipCount,
    errorCount,
  };
}

// CLI interface
async function main() {
  const args = process.argv.slice(2);
  const isDryRun = args.includes("--dry-run");
  const fileArg = args.find((arg) => arg.startsWith("--file="));
  const file = fileArg ? fileArg.split("=")[1] : null;

  try {
    await uploadProducts({ dryRun: isDryRun, file });
  } catch (err) {
    console.error("Fatal error:", err.message);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = {
  uploadProducts,
  mapProductData,
  productExistsBySku,
  assignProductToChannel,
};
