const fs = require("fs");
const path = require("path");
const https = require("https");

let cachedConfig = null;
const TOVATECH_STORE_HASH = "ladgb845w3";
const TOVATECH_CHANNEL_ID = 1785306;
const CHANNEL_WRITE_BREAK_GLASS_CONFIRMATION = "I_UNDERSTAND_CHANNEL_WRITE_IMPACT";

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const m = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (!m) continue;
    let value = m[2];
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[m[1]]) {
      process.env[m[1]] = value;
    }
  }
}

// Load config from environment variables.
// Supports either repo-root .env or tovatech-theme/.env.
function loadConfig() {
  if (cachedConfig) return cachedConfig;

  const candidates = [
    path.resolve(__dirname, "../.env"),
    path.resolve(__dirname, "../tovatech-theme/.env"),
    path.resolve(process.cwd(), ".env"),
  ];
  for (const envPath of candidates) {
    loadEnvFile(envPath);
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

  // Safety guard: this repository is restricted to Tovatech.
  if (String(cfg.storeHash).trim() !== TOVATECH_STORE_HASH) {
    throw new Error(
      `Safety check failed: BC_STORE_HASH=${cfg.storeHash}. This repo is restricted to Tovatech store ${TOVATECH_STORE_HASH}.`
    );
  }

  // Enforce Tovatech channel for all API activity in this repo.
  if (!Number.isFinite(cfg.channelId)) {
    cfg.channelId = TOVATECH_CHANNEL_ID;
    process.env.BC_CHANNEL_ID = String(TOVATECH_CHANNEL_ID);
  }
  if (Number(cfg.channelId) !== TOVATECH_CHANNEL_ID) {
    throw new Error(
      `Safety check failed: BC_CHANNEL_ID=${cfg.channelId}. This repo is restricted to Tovatech channel ${TOVATECH_CHANNEL_ID}.`
    );
  }

  cachedConfig = cfg;
  return cachedConfig;
}

function collectCategoryIdsFromTreeNodes(nodes) {
  const ids = new Set();

  (function walk(list) {
    if (!Array.isArray(list)) return;
    for (const node of list) {
      const idNum = Number(node && node.id);
      if (Number.isFinite(idNum)) ids.add(idNum);
      if (node && Array.isArray(node.children) && node.children.length) {
        walk(node.children);
      }
    }
  })(nodes);

  return Array.from(ids);
}

function apiRequest(method, apiPath, body) {
  const cfg = loadConfig();
  assertChannelWriteAllowed(method, apiPath);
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

  // Some BigCommerce endpoints also honor channel scoping via header.
  if (cfg.channelId) {
    options.headers["X-BC-Channel-Id"] = String(cfg.channelId);
  }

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

function stripQuery(pathValue) {
  return String(pathValue || "").split("?")[0];
}

function isChannelWriteRequest(method, apiPath) {
  const writeMethod = ["POST", "PUT", "PATCH", "DELETE"].includes(String(method || "").toUpperCase());
  if (!writeMethod) return false;
  return /^\/v3\/channels(\/|$)/.test(stripQuery(apiPath));
}

function assertChannelWriteAllowed(method, apiPath) {
  if (!isChannelWriteRequest(method, apiPath)) return;

  const allow = String(process.env.BC_ALLOW_CHANNEL_WRITES || "").toLowerCase() === "true";
  const confirmation = String(process.env.BC_CHANNEL_WRITE_CONFIRM || "").trim();
  if (allow && confirmation === CHANNEL_WRITE_BREAK_GLASS_CONFIRMATION) return;

  throw new Error(
    [
      `Blocked channel write: ${String(method || "").toUpperCase()} ${stripQuery(apiPath)}`,
      "Channel-state/site writes are locked by default to prevent accidental storefront exposure changes.",
      "Break-glass (explicit): set BC_ALLOW_CHANNEL_WRITES=true and",
      `BC_CHANNEL_WRITE_CONFIRM=${CHANNEL_WRITE_BREAK_GLASS_CONFIRMATION}`,
      "for the specific command you are running.",
    ].join(" "),
  );
}

async function getProductBySku(sku) {
  return apiRequest("GET", `/v3/catalog/products?sku=${encodeURIComponent(sku)}`);
}

async function updateProduct(id, patch) {
  return apiRequest("PUT", `/v3/catalog/products/${id}`, patch);
}

async function createProduct(productData) {
  const resp = await apiRequest("POST", `/v3/catalog/products`, productData);
  return resp && resp.data ? resp.data : resp;
}

async function updateCategory(id, patch) {
  return apiRequest("PUT", `/v3/catalog/categories/${id}`, patch);
}

async function getCategoryById(id) {
  const resp = await apiRequest("GET", `/v3/catalog/categories/${id}`);
  return resp && resp.data ? resp.data : resp;
}

async function getChannel(channelId) {
  return apiRequest("GET", `/v3/channels/${channelId}`);
}

async function getCategoryTreeIdForChannel(channelId) {
  // BigCommerce does not expose category_tree_id on the channel record.
  // Instead, catalog trees are mapped to channels via `/v3/catalog/trees`.
  // (Some older docs/SDKs reference channel.category_tree_id, but it's not present here.)

  // 1) Best-effort: if the API ever starts returning it directly, honor it.
  try {
    const resp = await getChannel(channelId);
    const data = resp && resp.data ? resp.data : resp;
    const directTreeId = data && data.category_tree_id ? Number(data.category_tree_id) : null;
    if (directTreeId) return directTreeId;
  } catch (e) {
    // Ignore; we'll fall back to tree lookup.
  }

  // 2) Resolve via trees list
  const treesResp = await apiRequest("GET", `/v3/catalog/trees?limit=250`);
  const trees = treesResp && treesResp.data ? treesResp.data : [];
  const matches = trees.filter((t) => Array.isArray(t.channels) && t.channels.includes(Number(channelId)));

  if (!matches.length) {
    throw new Error(`No catalog tree found for channel ${channelId}`);
  }
  if (matches.length > 1) {
    throw new Error(
      `Multiple catalog trees found for channel ${channelId}: ${matches.map((m) => m.id).join(", ")}`
    );
  }

  return Number(matches[0].id);
}

// Fetch category tree nodes for a given tree id
async function getCategoryTreeCategories(treeId, limit = 250) {
  let page = 1;
  const items = [];
  while (true) {
    const resp = await apiRequest(
      "GET",
      `/v3/catalog/trees/${treeId}/categories?page=${page}&limit=${limit}`
    );
    const chunk = resp && resp.data ? resp.data : [];
    if (!chunk.length) break;
    items.push(...chunk);
    if (chunk.length < limit) break;
    page += 1;
  }
  return items;
}

// Fetch all categories with pagination
async function getAllCategories(limit = 250, options = {}) {
  const cfg = loadConfig();
  const channelId = Number.isFinite(options.channelId) ? Number(options.channelId) : Number(cfg.channelId);
  const batchSize = Number.isFinite(options.batchSize) ? Number(options.batchSize) : 20;
  const scoped =
    typeof options.channelScoped === "boolean" ? options.channelScoped : true;

  // Default behavior is channel-scoped so callers only receive Tovatech categories.
  if (scoped && Number.isFinite(channelId)) {
    const treeId = await getCategoryTreeIdForChannel(channelId);
    const treeCategories = await getCategoryTreeCategories(treeId, limit);
    const categoryIds = collectCategoryIdsFromTreeNodes(treeCategories).sort((a, b) => a - b);
    const categories = [];

    for (let i = 0; i < categoryIds.length; i += batchSize) {
      const batch = categoryIds.slice(i, i + batchSize);
      const chunk = await Promise.all(batch.map((id) => getCategoryById(id)));
      categories.push(...chunk.filter(Boolean));
    }
    return categories;
  }

  // Legacy fallback (unscoped) if a caller explicitly asks for it.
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

// Fetch all pages with pagination (v2 Content Pages)
async function getAllPages(limit = 250) {
  let page = 1;
  const items = [];
  while (true) {
    const resp = await apiRequest("GET", `/v2/pages?page=${page}&limit=${limit}`);
    if (!Array.isArray(resp) || resp.length === 0) break;
    items.push(...resp);
    if (resp.length < limit) break;
    page += 1;
  }
  return items;
}

// Fetch all content pages (v3) with pagination
async function getAllContentPages(limit = 250) {
  let page = 1;
  const items = [];
  while (true) {
    const resp = await apiRequest("GET", `/v3/content/pages?limit=${limit}&page=${page}`);
    const chunk = resp && resp.data ? resp.data : [];
    if (!chunk.length) break;
    items.push(...chunk);
    const totalPages = resp && resp.meta && resp.meta.pagination ? resp.meta.pagination.total_pages : null;
    if (!totalPages || page >= totalPages) break;
    page += 1;
  }
  return items;
}

async function getContentPageById(id) {
  const resp = await apiRequest("GET", `/v3/content/pages/${id}`);
  return resp && resp.data ? resp.data : resp;
}

async function createContentPage(pageData) {
  const resp = await apiRequest("POST", `/v3/content/pages`, pageData);
  return resp && resp.data ? resp.data : resp;
}

async function updateContentPage(id, patch) {
  const resp = await apiRequest("PUT", `/v3/content/pages/${id}`, patch);
  return resp && resp.data ? resp.data : resp;
}

async function deleteContentPage(id) {
  return apiRequest("DELETE", `/v3/content/pages/${id}`);
}

async function getPageById(id) {
  return apiRequest("GET", `/v2/pages/${id}`);
}

async function createPage(pageData) {
  return apiRequest("POST", `/v2/pages`, pageData);
}

async function updatePage(id, patch) {
  return apiRequest("PUT", `/v2/pages/${id}`, patch);
}

async function deletePage(id) {
  return apiRequest("DELETE", `/v2/pages/${id}`);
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

module.exports = {
  apiRequest,
  getProductBySku,
  getCategoryById,
  updateProduct,
  createProduct,
  updateCategory,
  getAllCategories,
  getChannel,
  getCategoryTreeIdForChannel,
  getCategoryTreeCategories,
  collectCategoryIdsFromTreeNodes,
  getAllPages,
  getPageById,
  createPage,
  updatePage,
  deletePage,
  getAllContentPages,
  getContentPageById,
  createContentPage,
  updateContentPage,
  deleteContentPage,
};
