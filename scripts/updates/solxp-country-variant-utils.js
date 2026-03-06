const { apiRequest } = require("../bc-service");

const CHANNEL_ID = 1785306;
const OPTION_DISPLAY_NAME = "Certification Region";
const REGION_US = "US";
const REGION_CANADA = "Canada";
const QUOTE_LABEL = "Get a Quote";
const NOT_PURCHASABLE_NOTE = "This product cannot be purchased in my online store.";

function assertTovatechChannelContext() {
  const raw = process.env.BC_CHANNEL_ID;
  const id = Number(raw);
  if (!raw || !Number.isFinite(id)) {
    throw new Error(
      `Safety check failed: BC_CHANNEL_ID is missing or invalid. Expected ${CHANNEL_ID}.`
    );
  }
  if (id !== CHANNEL_ID) {
    throw new Error(
      `Safety check failed: BC_CHANNEL_ID=${id}. This script is restricted to Tovatech channel ${CHANNEL_ID}.`
    );
  }
}

function extractProductsArray(resp) {
  if (Array.isArray(resp && resp.data && resp.data.data)) return resp.data.data;
  if (Array.isArray(resp && resp.data)) return resp.data;
  if (Array.isArray(resp)) return resp;
  return [];
}

function toFiniteNumber(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function toBoolean(value) {
  return value === true || value === "true" || value === 1;
}

async function getSingleProductBySku(sku, include = "variants,options") {
  const query = include ? `&include=${encodeURIComponent(include)}` : "";
  const resp = await apiRequest(
    "GET",
    `/v3/catalog/products?sku=${encodeURIComponent(String(sku || "").trim())}${query}`
  );
  const rows = extractProductsArray(resp);
  if (!rows.length) return null;
  return rows[0];
}

async function getProductById(productId, include = "variants,options") {
  const query = include ? `?include=${encodeURIComponent(include)}` : "";
  const resp = await apiRequest("GET", `/v3/catalog/products/${productId}${query}`);
  return resp && resp.data ? resp.data : resp;
}

async function getAllProducts(include = "variants,options", limit = 250) {
  const rows = [];
  let page = 1;
  while (true) {
    const query = include ? `&include=${encodeURIComponent(include)}` : "";
    const resp = await apiRequest(
      "GET",
      `/v3/catalog/products?limit=${limit}&page=${page}${query}`
    );
    const chunk = extractProductsArray(resp);
    if (!chunk.length) break;
    rows.push(...chunk);
    const totalPages =
      resp && resp.meta && resp.meta.pagination
        ? Number(resp.meta.pagination.total_pages || 0)
        : 0;
    if (!totalPages || page >= totalPages) break;
    page += 1;
  }
  return rows;
}

function normalizeText(value) {
  return String(value || "").trim();
}

function normalizeNameWithoutUsSuffix(name) {
  const trimmed = normalizeText(name);
  return trimmed.replace(/\s*\(US\)\s*$/i, "").trim();
}

function findCertificationOption(options) {
  const list = Array.isArray(options) ? options : [];
  return (
    list.find((opt) => normalizeText(opt.display_name).toLowerCase() === OPTION_DISPLAY_NAME.toLowerCase()) ||
    list.find((opt) => normalizeText(opt.name).toLowerCase() === OPTION_DISPLAY_NAME.toLowerCase()) ||
    null
  );
}

function findOptionValueByLabel(option, label) {
  const want = normalizeText(label).toLowerCase();
  const values = option && Array.isArray(option.option_values) ? option.option_values : [];
  return values.find((v) => normalizeText(v.label).toLowerCase() === want) || null;
}

function hasOptionValue(variant, optionId, valueId) {
  const values = Array.isArray(variant && variant.option_values) ? variant.option_values : [];
  return values.some((v) => Number(v.option_id) === Number(optionId) && Number(v.id) === Number(valueId));
}

function buildOptionValuesWithRegion(variant, option, value) {
  const current = Array.isArray(variant && variant.option_values) ? variant.option_values : [];
  const other = current
    .filter((v) => Number(v.option_id) !== Number(option.id))
    .map((v) => ({
      id: Number(v.id),
      option_id: Number(v.option_id),
    }));

  other.push({
    id: Number(value.id),
    option_id: Number(option.id),
  });

  return other;
}

module.exports = {
  CHANNEL_ID,
  OPTION_DISPLAY_NAME,
  REGION_US,
  REGION_CANADA,
  QUOTE_LABEL,
  NOT_PURCHASABLE_NOTE,
  assertTovatechChannelContext,
  extractProductsArray,
  toFiniteNumber,
  toBoolean,
  getSingleProductBySku,
  getProductById,
  getAllProducts,
  normalizeText,
  normalizeNameWithoutUsSuffix,
  findCertificationOption,
  findOptionValueByLabel,
  hasOptionValue,
  buildOptionValuesWithRegion,
};
