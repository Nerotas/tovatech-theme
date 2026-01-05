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

async function checkCategorySEO() {
  try {
    console.log("Fetching categories...\n");

    const response = await makeRequest("/v3/catalog/categories?limit=250");
    const categories = response.data;

    console.log(`Found ${categories.length} categories\n`);
    console.log("=".repeat(80));
    console.log("CATEGORIES MISSING SEO DATA");
    console.log("=".repeat(80));

    const issues = [];

    categories.forEach((cat) => {
      const missing = [];

      if (!cat.meta_description || cat.meta_description.trim() === "") {
        missing.push("Meta Description");
      }
      if (!cat.page_title || cat.page_title.trim() === "") {
        missing.push("Page Title");
      }
      if (!cat.search_keywords || cat.search_keywords.trim() === "") {
        missing.push("Search Keywords");
      }

      if (missing.length > 0) {
        issues.push({
          id: cat.id,
          name: cat.name,
          url: cat.custom_url?.url || "",
          missing: missing,
        });
      }
    });

    if (issues.length === 0) {
      console.log("\n✓ All categories have complete SEO data!\n");
    } else {
      console.log(`\nFound ${issues.length} categories with missing SEO data:\n`);

      issues.forEach((issue) => {
        console.log(`\nCategory ID: ${issue.id}`);
        console.log(`Name: ${issue.name}`);
        console.log(`URL: ${issue.url || "N/A"}`);
        console.log(`Missing: ${issue.missing.join(", ")}`);
        console.log("-".repeat(80));
      });

      // Save to CSV
      const csvRows = ["Category ID,Category Name,URL,Missing Fields"];

      issues.forEach((issue) => {
        csvRows.push(`${issue.id},"${issue.name}","${issue.url}","${issue.missing.join("; ")}"`);
      });

      fs.writeFileSync("category-seo-report.csv", csvRows.join("\n"));
      console.log("\n✓ Report saved to category-seo-report.csv\n");
    }
  } catch (error) {
    console.error("Error:", error.message);
  }
}

checkCategorySEO();
