const fs = require("fs");
const path = require("path");
const https = require("https");

// Load config from environment variables
// Create a .env file in tovatech-theme/ directory (see .env.example)
// You can use dotenv package or export vars manually
function loadConfig() {
  // Try to load .env file if dotenv is available
  try {
    require("dotenv").config({ path: path.join(__dirname, "../.env") });
  } catch (e) {
    // dotenv not installed, assume env vars are already set
  }

  const cfg = {
    storeHash: process.env.BC_STORE_HASH,
    accessToken: process.env.BC_ACCESS_TOKEN,
    clientId: process.env.BC_CLIENT_ID,
    clientSecret: process.env.BC_CLIENT_SECRET,
    channelId: process.env.BC_CHANNEL_ID ? Number(process.env.BC_CHANNEL_ID) : null,
  };

  const required = ["storeHash", "accessToken", "clientId"];
  for (const key of required) {
    if (!cfg[key]) {
      throw new Error(`Missing ${key} - check .env file or environment variables`);
    }
  }
  return cfg;
}

function apiRequest(method, apiPath, body) {
  const cfg = loadConfig();
  const data = body ? JSON.stringify(body) : null;
  const options = {
    hostname: "api.bigcommerce.com",
    path: `/stores/${cfg.storeHash}${apiPath}`,
    method,
    headers: {
      "X-Auth-Token": cfg.accessToken,
      "X-Auth-Client": cfg.clientId,
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  };
  if (data) options.headers["Content-Length"] = Buffer.byteLength(data);

  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let buf = "";
      res.on("data", (chunk) => (buf += chunk));
      res.on("end", () => {
        const status = res.statusCode;
        if (status >= 200 && status < 300) {
          try {
            resolve(JSON.parse(buf));
          } catch (e) {
            resolve(buf);
          }
        } else {
          reject(new Error(`API ${status}: ${buf}`));
        }
      });
    });
    req.on("error", reject);
    if (data) req.write(data);
    req.end();
  });
}

async function getProductBySku(sku) {
  return apiRequest("GET", `/v3/catalog/products?sku=${encodeURIComponent(sku)}`);
}

async function updateProduct(id, patch) {
  return apiRequest("PUT", `/v3/catalog/products/${id}`, patch);
}

async function updateCategory(id, patch) {
  return apiRequest("PUT", `/v3/catalog/categories/${id}`, patch);
}

// Fetch all categories with pagination
async function getAllCategories(limit = 250) {
  let page = 1;
  const items = [];
  while (true) {
    const resp = await apiRequest("GET", `/v3/catalog/categories?page=${page}&limit=${limit}`);
    const chunk = resp && resp.data ? resp.data : [];
    if (!chunk.length) break;
    items.push(...chunk);
    if (chunk.length < limit) break;
    page += 1;
  }
  return items;
}

// Example CLI usage (node scripts/bc-service.js get-sku TVT-025G)
async function main() {
  const [, , cmd, arg1] = process.argv;
  if (!cmd) {
    console.log(
      "Usage: node scripts/bc-service.js get-sku <SKU> | patch-product <ID> <json> | patch-category <ID> <json> | list-categories | list-categories-meta"
    );
    process.exit(1);
  }
  try {
    if (cmd === "get-sku") {
      const resp = await getProductBySku(arg1);
      console.log(JSON.stringify(resp, null, 2));
    } else if (cmd === "patch-product") {
      const id = Number(arg1);
      const patch = JSON.parse(process.argv[4] || "{}");
      const resp = await updateProduct(id, patch);
      console.log(JSON.stringify(resp, null, 2));
    } else if (cmd === "patch-category") {
      const id = Number(arg1);
      const patch = JSON.parse(process.argv[4] || "{}");
      const resp = await updateCategory(id, patch);
      console.log(JSON.stringify(resp, null, 2));
    } else if (cmd === "list-categories") {
      const cats = await getAllCategories();
      console.log(JSON.stringify(cats, null, 2));
    } else if (cmd === "list-categories-meta") {
      const cats = await getAllCategories();
      const slim = cats.map((c) => ({
        id: c.id,
        name: c.name,
        parent_id: c.parent_id,
        url: c.url,
        page_title: c.page_title,
        meta_title: c.meta_title,
        meta_description: c.meta_description,
        meta_keywords: c.meta_keywords,
        is_visible: c.is_visible,
      }));
      console.log(JSON.stringify(slim, null, 2));
    } else {
      console.log("Unknown command");
      process.exit(1);
    }
  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { apiRequest, getProductBySku, updateProduct, updateCategory, getAllCategories };
