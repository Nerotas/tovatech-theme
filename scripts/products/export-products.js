const fs = require("fs");
const path = require("path");
const { apiRequest } = require("../bc-service");

/**
 * Export all visible products to CSV and JSON files
 */

async function getAllProducts() {
  const allProducts = [];
  let page = 1;
  const limit = 250; // Max allowed by BigCommerce API

  console.log("Fetching products from BigCommerce...");

  while (true) {
    const response = await apiRequest(
      "GET",
      `/v3/catalog/products?limit=${limit}&page=${page}&include=custom_fields,images,variants`
    );
    const products = response.data || [];

    if (products.length === 0) break;

    allProducts.push(...products);
    console.log(
      `  Fetched page ${page}: ${products.length} products (total: ${allProducts.length})`
    );

    // Check if there are more pages
    const pagination = response.meta?.pagination;
    if (!pagination || page >= pagination.total_pages) break;

    page++;
  }

  return allProducts;
}

function filterVisibleProducts(products) {
  return (
    products
      .filter((p) => p.is_visible)
      // Exclude Elma Elmasonic xtra TT series (discontinued)
      .filter((p) => !/\bxtra\s*TT\b/i.test(p.name || ""))
  );
}

function productsToCSV(products) {
  if (products.length === 0) return "";

  // Define CSV columns
  const columns = [
    "id",
    "name",
    "sku",
    "price",
    "sale_price",
    "retail_price",
    "cost_price",
    "inventory_level",
    "inventory_tracking",
    "is_visible",
    "is_featured",
    "brand_id",
    "categories",
    "type",
    "weight",
    "width",
    "height",
    "depth",
    "condition",
    "availability",
    "custom_url",
    "page_title",
    "meta_description",
    "date_created",
    "date_modified",
  ];

  // CSV header
  const header = columns.join(",");

  // CSV rows
  const rows = products.map((p) => {
    return columns
      .map((col) => {
        let value = p[col];

        // Handle special cases
        if (col === "categories") {
          value = (p.categories || []).join(";");
        } else if (col === "custom_url") {
          value = p.custom_url?.url || "";
        }

        // Escape CSV values
        if (value === null || value === undefined) {
          return "";
        }
        value = String(value);
        if (value.includes(",") || value.includes('"') || value.includes("\n")) {
          value = '"' + value.replace(/"/g, '""') + '"';
        }
        return value;
      })
      .join(",");
  });

  return [header, ...rows].join("\n");
}

async function main() {
  try {
    // Fetch all products
    const allProducts = await getAllProducts();
    console.log(`\nTotal products fetched: ${allProducts.length}`);

    // Filter visible products
    const visibleProducts = filterVisibleProducts(allProducts);
    console.log(`Visible products: ${visibleProducts.length}`);

    // Sort by name
    visibleProducts.sort((a, b) => a.name.localeCompare(b.name));

    // Output directory
    const outputDir = path.join(__dirname, "../../exports");
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    // Generate timestamp for filenames
    const timestamp = new Date().toISOString().slice(0, 10);

    // Save JSON (full data)
    const jsonPath = path.join(outputDir, `products-${timestamp}.json`);
    fs.writeFileSync(jsonPath, JSON.stringify(visibleProducts, null, 2));
    console.log(`\nJSON saved: ${jsonPath}`);

    // Save CSV (summary data)
    const csvPath = path.join(outputDir, `products-${timestamp}.csv`);
    const csvContent = productsToCSV(visibleProducts);
    fs.writeFileSync(csvPath, csvContent);
    console.log(`CSV saved: ${csvPath}`);

    // Print summary
    console.log("\n=== Product Summary ===");
    console.log(`Total visible products: ${visibleProducts.length}`);

    // Count by availability
    const byAvailability = {};
    visibleProducts.forEach((p) => {
      const avail = p.availability || "unknown";
      byAvailability[avail] = (byAvailability[avail] || 0) + 1;
    });
    console.log("\nBy availability:");
    Object.entries(byAvailability).forEach(([k, v]) => console.log(`  ${k}: ${v}`));

    // Count featured
    const featured = visibleProducts.filter((p) => p.is_featured).length;
    console.log(`\nFeatured products: ${featured}`);
  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  }
}

main();
