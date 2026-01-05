const fs = require("fs");
const https = require("https");

// Load API credentials
const config = JSON.parse(fs.readFileSync("./bigcommerce-api-config.json", "utf8"));

const apiOptions = {
  hostname: "api.bigcommerce.com",
  headers: {
    "X-Auth-Token": config.accessToken,
    "Content-Type": "application/json",
    Accept: "application/json",
  },
};

function makeRequest(path) {
  return new Promise((resolve, reject) => {
    const options = {
      ...apiOptions,
      path: `/stores/${config.storeHash}${path}`,
      method: "GET",
    };

    https
      .get(options, (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          if (res.statusCode === 200) {
            resolve(JSON.parse(data));
          } else {
            reject(new Error(`API Error: ${res.statusCode} - ${data}`));
          }
        });
      })
      .on("error", reject);
  });
}

async function getAllProducts() {
  const allProducts = [];
  let page = 1;
  let hasMore = true;

  while (hasMore) {
    console.log(`Fetching page ${page}...`);
    const response = await makeRequest(`/v3/catalog/products?limit=250&page=${page}`);
    allProducts.push(...response.data);

    if (response.meta.pagination.current_page < response.meta.pagination.total_pages) {
      page++;
    } else {
      hasMore = false;
    }
  }

  return allProducts;
}

async function checkProductSEO() {
  try {
    console.log("Fetching products...\n");

    const products = await getAllProducts();

    console.log(`Found ${products.length} products\n`);
    console.log("=".repeat(80));
    console.log("PRODUCTS MISSING SEO DATA");
    console.log("=".repeat(80));

    const issues = [];

    products.forEach((product) => {
      const missing = [];

      if (!product.meta_description || product.meta_description.trim() === "") {
        missing.push("Meta Description");
      }
      if (!product.page_title || product.page_title.trim() === "") {
        missing.push("Page Title");
      }
      if (!product.search_keywords || product.search_keywords.trim() === "") {
        missing.push("Search Keywords");
      }

      if (missing.length > 0) {
        issues.push({
          id: product.id,
          sku: product.sku || "N/A",
          name: product.name,
          url: product.custom_url?.url || "",
          missing: missing,
        });
      }
    });

    if (issues.length === 0) {
      console.log("\n✓ All products have complete SEO data!\n");
    } else {
      console.log(`\nFound ${issues.length} products with missing SEO data:\n`);

      issues.forEach((issue, index) => {
        if (index < 10) {
          // Show first 10 in console
          console.log(`\nProduct ID: ${issue.id}`);
          console.log(`SKU: ${issue.sku}`);
          console.log(`Name: ${issue.name}`);
          console.log(`URL: ${issue.url || "N/A"}`);
          console.log(`Missing: ${issue.missing.join(", ")}`);
          console.log("-".repeat(80));
        }
      });

      if (issues.length > 10) {
        console.log(`\n... and ${issues.length - 10} more products with missing SEO data\n`);
      }

      // Save to CSV in parent directory (not in repo)
      const csvRows = ["Product ID,SKU,Product Name,URL,Missing Fields"];

      issues.forEach((issue) => {
        csvRows.push(
          `${issue.id},"${issue.sku}","${issue.name.replace(/"/g, '""')}","${issue.url}","${issue.missing.join("; ")}"`
        );
      });

      const outputPath = "../product-seo-report.csv";
      fs.writeFileSync(outputPath, csvRows.join("\n"));
      console.log(`✓ Report saved to ${outputPath}\n`);
      console.log(`Total products checked: ${products.length}`);
      console.log(`Products with missing SEO: ${issues.length}`);
      console.log(
        `Completion rate: ${(((products.length - issues.length) / products.length) * 100).toFixed(1)}%\n`
      );
    }
  } catch (error) {
    console.error("Error:", error.message);
  }
}

checkProductSEO();
