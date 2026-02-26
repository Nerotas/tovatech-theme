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

async function getAllBrands() {
  const allBrands = [];
  let page = 1;
  let hasMore = true;

  while (hasMore) {
    console.log(`Fetching page ${page}...`);
    const response = await makeRequest(`/v3/catalog/brands?limit=250&page=${page}`);
    allBrands.push(...response.data);

    if (response.meta.pagination.current_page < response.meta.pagination.total_pages) {
      page++;
    } else {
      hasMore = false;
    }
  }

  return allBrands;
}

function normalizeText(value) {
  return typeof value === "string" ? value.trim() : "";
}

async function checkBrandSEO() {
  try {
    console.log("Fetching brands...\n");

    const brands = await getAllBrands();

    console.log(`Found ${brands.length} brands\n`);
    console.log("=".repeat(80));
    console.log("BRANDS MISSING SEO DATA");
    console.log("=".repeat(80));

    const issues = [];

    brands.forEach((brand) => {
      const missing = [];
      const metaDescription = normalizeText(brand.meta_description);
      const pageTitle = normalizeText(brand.page_title);
      const searchKeywords = normalizeText(brand.search_keywords);

      if (!metaDescription) {
        missing.push("Meta Description");
      }
      if (!pageTitle) {
        missing.push("Page Title");
      }
      if (!searchKeywords) {
        missing.push("Search Keywords");
      }

      if (missing.length > 0) {
        issues.push({
          id: brand.id,
          name: brand.name,
          url: brand.custom_url?.url || "",
          missing,
        });
      }
    });

    if (issues.length === 0) {
      console.log("\n✓ All brands have complete SEO data!\n");
    } else {
      console.log(`\nFound ${issues.length} brands with missing SEO data:\n`);

      issues.forEach((issue) => {
        console.log(`\nBrand ID: ${issue.id}`);
        console.log(`Name: ${issue.name}`);
        console.log(`URL: ${issue.url || "N/A"}`);
        console.log(`Missing: ${issue.missing.join(", ")}`);
        console.log("-".repeat(80));
      });

      const csvRows = ["Brand ID,Brand Name,URL,Missing Fields"];

      issues.forEach((issue) => {
        csvRows.push(
          `${issue.id},"${issue.name.replace(/"/g, '""')}","${issue.url}","${issue.missing.join("; ")}"`
        );
      });

      const outputPath = "./exports/brand-seo-report.csv";
      fs.writeFileSync(outputPath, csvRows.join("\n"));
      console.log(`✓ Report saved to ${outputPath}\n`);
      console.log(`Total brands checked: ${brands.length}`);
      console.log(`Brands with missing SEO: ${issues.length}`);
      console.log(
        `Completion rate: ${(((brands.length - issues.length) / brands.length) * 100).toFixed(1)}%\n`
      );
    }
  } catch (error) {
    console.error("Error:", error.message);
  }
}

checkBrandSEO();
