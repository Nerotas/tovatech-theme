#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const { parse } = require("csv-parse/sync");
const { apiRequest } = require("../bc-service");

const REPO_ROOT = path.resolve(__dirname, "../..");
const EXPORTS_DIR = path.join(REPO_ROOT, "exports");

const DEFAULTS = {
  productsFile: null,
  categoriesFile: null,
  rankCsvFile: path.join(REPO_ROOT, "gitignorethis/productData/merchandising_rank.csv"),
  basketMapFile: path.join(
    REPO_ROOT,
    "tovatech-theme/assets/js/theme/common/config/exact-basket-map.json"
  ),
  outJson: path.join(REPO_ROOT, "gitignorethis/productData/merchandising_sort_order.proposed.json"),
  outCsv: path.join(REPO_ROOT, "gitignorethis/productData/merchandising_sort_order.proposed.csv"),
  augmentLiveMissing: true,
};

const CATEGORY_IDS = {
  ultrasonic: 77,
  benchtop: 78,
  accessories: 80,
  kits: 81,
  baskets: 111,
  xtraTt: 121,
  industrial: 124,
  solutions: 125,
};

const CLASS_PRIORITY = {
  cleaners: 1,
  baskets: 2,
  solutions: 3,
  accessories: 4,
  kits: 5,
  other: 6,
};

const BRAND_PRIORITY = {
  39: 1, // Elmasonic
  44: 2, // Tovatech
  41: 3, // L&R
  40: 4, // Crest
  42: 5, // Sharpertek
  38: 6, // Branson
  45: 7, // Ultrasonic Power Corporation
  43: 8, // Precisa
  47: 9, // Kern
};

const UNKNOWN_BRAND_PRIORITY = 99;
const BASKET_BOOST_SCALE = 0.1;

function parseArgs(argv) {
  const args = argv.slice(2);
  const options = { ...DEFAULTS };

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];

    if (arg === "--products" && args[index + 1]) {
      options.productsFile = path.resolve(process.cwd(), args[index + 1]);
      index += 1;
      continue;
    }

    if (arg === "--categories" && args[index + 1]) {
      options.categoriesFile = path.resolve(process.cwd(), args[index + 1]);
      index += 1;
      continue;
    }

    if (arg === "--rank-csv" && args[index + 1]) {
      options.rankCsvFile = path.resolve(process.cwd(), args[index + 1]);
      index += 1;
      continue;
    }

    if (arg === "--basket-map" && args[index + 1]) {
      options.basketMapFile = path.resolve(process.cwd(), args[index + 1]);
      index += 1;
      continue;
    }

    if (arg === "--out-json" && args[index + 1]) {
      options.outJson = path.resolve(process.cwd(), args[index + 1]);
      index += 1;
      continue;
    }

    if (arg === "--out-csv" && args[index + 1]) {
      options.outCsv = path.resolve(process.cwd(), args[index + 1]);
      index += 1;
      continue;
    }

    if (arg === "--no-live-augment") {
      options.augmentLiveMissing = false;
    }
  }

  return options;
}

function mustExist(filePath, label) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`${label} not found: ${filePath}`);
  }
}

function findLatestExport(matchFn) {
  if (!fs.existsSync(EXPORTS_DIR)) {
    throw new Error(`Exports directory not found: ${EXPORTS_DIR}`);
  }

  const candidates = fs
    .readdirSync(EXPORTS_DIR)
    .filter(matchFn)
    .map((fileName) => {
      const absPath = path.join(EXPORTS_DIR, fileName);
      const stat = fs.statSync(absPath);
      return { fileName, absPath, mtimeMs: stat.mtimeMs };
    })
    .sort((a, b) => b.mtimeMs - a.mtimeMs || b.fileName.localeCompare(a.fileName));

  if (!candidates.length) {
    throw new Error(`No matching export files found in ${EXPORTS_DIR}`);
  }

  return candidates[0].absPath;
}

function resolveOptions(inputOptions = {}) {
  const options = { ...DEFAULTS, ...inputOptions };

  if (!options.productsFile) {
    options.productsFile = findLatestExport(
      (fileName) =>
        /^products-.*\.json$/i.test(fileName) &&
        !/\.upsert\.json$/i.test(fileName) &&
        !/\.upsert\./i.test(fileName)
    );
  }

  if (!options.categoriesFile) {
    options.categoriesFile = findLatestExport(
      (fileName) =>
        /^categories-.*\.json$/i.test(fileName) &&
        !/\.upsert\.json$/i.test(fileName) &&
        !/\.upsert\./i.test(fileName)
    );
  }

  options.rankCsvFile = path.resolve(options.rankCsvFile);
  options.basketMapFile = path.resolve(options.basketMapFile);
  options.outJson = path.resolve(options.outJson);
  options.outCsv = path.resolve(options.outCsv);

  mustExist(options.productsFile, "Products export");
  mustExist(options.categoriesFile, "Categories export");
  mustExist(options.rankCsvFile, "Merchandising rank CSV");
  mustExist(options.basketMapFile, "Exact basket map JSON");

  return options;
}

function readProducts(productsFile) {
  const raw = fs.readFileSync(productsFile, "utf8");
  const products = JSON.parse(raw);
  if (!Array.isArray(products)) {
    throw new Error(`Expected product array in ${productsFile}`);
  }
  return products;
}

function readCategories(categoriesFile) {
  const raw = fs.readFileSync(categoriesFile, "utf8");
  const payload = JSON.parse(raw);
  const categories = Array.isArray(payload) ? payload : payload?.data;

  if (!Array.isArray(categories)) {
    throw new Error(`Expected categories array in ${categoriesFile}`);
  }

  return categories;
}

async function fetchAllLiveProducts() {
  const products = [];
  let page = 1;
  const limit = 250;

  while (true) {
    const response = await apiRequest("GET", `/v3/catalog/products?limit=${limit}&page=${page}`);
    const chunk = Array.isArray(response?.data) ? response.data : [];
    if (!chunk.length) break;
    products.push(...chunk);
    const totalPages = Number(response?.meta?.pagination?.total_pages || page);
    if (!Number.isFinite(totalPages) || page >= totalPages) break;
    page += 1;
  }

  return products;
}

function parseNumber(value) {
  if (value == null) return 0;
  const cleaned = String(value).replace(/,/g, "").trim();
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
}

function normalizeSku(value) {
  return String(value || "").trim();
}

function readScoreBySku(rankCsvFile) {
  const raw = fs.readFileSync(rankCsvFile, "utf8");
  const rows = parse(raw, {
    columns: true,
    skip_empty_lines: true,
    relax_quotes: true,
    relax_column_count: true,
    trim: true,
    bom: true,
  });

  const scoreBySku = new Map();
  rows.forEach((row) => {
    const sku = normalizeSku(row.SKU);
    if (!sku) return;
    scoreBySku.set(sku, parseNumber(row.Score));
  });

  return scoreBySku;
}

function readExactBasketMap(basketMapFile) {
  const raw = fs.readFileSync(basketMapFile, "utf8");
  const payload = JSON.parse(raw);
  const map = payload?.cleanerProductIdToBasket || {};

  if (!map || typeof map !== "object") {
    throw new Error(`Invalid exact basket map format in ${basketMapFile}`);
  }

  return map;
}

function buildChildrenMap(categories) {
  const byParent = new Map();
  categories.forEach((category) => {
    const parentId = Number(category?.parent_id) || 0;
    if (!byParent.has(parentId)) {
      byParent.set(parentId, []);
    }
    byParent.get(parentId).push(Number(category.id));
  });
  return byParent;
}

function collectDescendants(rootId, childrenByParent, output = new Set()) {
  const children = childrenByParent.get(Number(rootId)) || [];
  children.forEach((childId) => {
    if (output.has(childId)) return;
    output.add(childId);
    collectDescendants(childId, childrenByParent, output);
  });
  return output;
}

function hasAnyCategory(categoryIds, validSet) {
  return (categoryIds || []).some((categoryId) => validSet.has(Number(categoryId)));
}

function getBrandPriority(brandId) {
  const normalized = Number(brandId);
  return BRAND_PRIORITY[normalized] || UNKNOWN_BRAND_PRIORITY;
}

function getXtraTtSizeSort(name) {
  const match = String(name || "").match(/xtra\s*tt\s*(\d+)\s*h/i);
  if (!match) return 0;
  const size = Number(match[1]);
  if (!Number.isFinite(size)) return 0;
  // Asc sort with negative size yields 200H before 120H before 60H before 30H.
  return -size;
}

function classifyProduct(product, sets) {
  const categoryIds = Array.isArray(product?.categories) ? product.categories : [];

  if (hasAnyCategory(categoryIds, sets.baskets)) return "baskets";
  if (hasAnyCategory(categoryIds, sets.solutions)) return "solutions";
  if (hasAnyCategory(categoryIds, sets.accessories)) return "accessories";
  if (hasAnyCategory(categoryIds, sets.kits)) return "kits";
  if (hasAnyCategory(categoryIds, sets.cleaners)) return "cleaners";
  return "other";
}

function escapeCsvValue(value) {
  const text = String(value == null ? "" : value);
  if (/[",\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

function toCsv(rows, headers) {
  const lines = [headers.join(",")];
  rows.forEach((row) => {
    const cells = headers.map((header) => escapeCsvValue(row[header]));
    lines.push(cells.join(","));
  });
  return lines.join("\n") + "\n";
}

function getCategorySets(categories) {
  const childrenByParent = buildChildrenMap(categories);

  const ultrasonic = new Set([
    CATEGORY_IDS.ultrasonic,
    ...collectDescendants(CATEGORY_IDS.ultrasonic, childrenByParent),
  ]);
  const accessories = new Set([
    CATEGORY_IDS.accessories,
    ...collectDescendants(CATEGORY_IDS.accessories, childrenByParent),
  ]);
  const baskets = new Set([
    CATEGORY_IDS.baskets,
    ...collectDescendants(CATEGORY_IDS.baskets, childrenByParent),
  ]);
  const solutions = new Set([
    CATEGORY_IDS.solutions,
    ...collectDescendants(CATEGORY_IDS.solutions, childrenByParent),
  ]);
  const kits = new Set([CATEGORY_IDS.kits, ...collectDescendants(CATEGORY_IDS.kits, childrenByParent)]);
  const xtraTt = new Set([
    CATEGORY_IDS.xtraTt,
    ...collectDescendants(CATEGORY_IDS.xtraTt, childrenByParent),
  ]);
  const cleaners = new Set([
    CATEGORY_IDS.ultrasonic,
    CATEGORY_IDS.benchtop,
    CATEGORY_IDS.industrial,
    ...collectDescendants(CATEGORY_IDS.benchtop, childrenByParent),
    ...collectDescendants(CATEGORY_IDS.industrial, childrenByParent),
  ]);

  return {
    ultrasonic,
    accessories,
    baskets,
    solutions,
    kits,
    xtraTt,
    cleaners,
  };
}

function buildBasketBoostScoreByBasketId({ exactBasketMap, productsById, scoreBySku }) {
  const basketBoostScoreByBasketId = new Map();

  Object.entries(exactBasketMap).forEach(([cleanerIdRaw, basketEntry]) => {
    const cleanerId = Number(cleanerIdRaw);
    const basketId = Number(basketEntry?.basketProductId);

    if (!Number.isFinite(cleanerId) || !Number.isFinite(basketId)) {
      return;
    }

    const cleaner = productsById.get(cleanerId);
    if (!cleaner) return;

    const cleanerSku = normalizeSku(cleaner.sku);
    const cleanerScore = scoreBySku.get(cleanerSku) || 0;
    const current = basketBoostScoreByBasketId.get(basketId) || 0;

    if (cleanerScore > current) {
      basketBoostScoreByBasketId.set(basketId, cleanerScore);
    }
  });

  return basketBoostScoreByBasketId;
}

function compareRows(a, b) {
  if (a.classPriority !== b.classPriority) return a.classPriority - b.classPriority;
  if (a.brandPriority !== b.brandPriority) return a.brandPriority - b.brandPriority;
  if (a.elmaLinePenalty !== b.elmaLinePenalty) return a.elmaLinePenalty - b.elmaLinePenalty;

  if (a.weightedScore !== b.weightedScore) return b.weightedScore - a.weightedScore;
  if (a.basketBoostScore !== b.basketBoostScore) return b.basketBoostScore - a.basketBoostScore;
  if (a.elmaXtraTtSizeSort !== b.elmaXtraTtSizeSort) return a.elmaXtraTtSizeSort - b.elmaXtraTtSizeSort;

  if (a.currentSortOrder !== b.currentSortOrder) return a.currentSortOrder - b.currentSortOrder;

  return String(a.sku).localeCompare(String(b.sku), "en", { sensitivity: "base" });
}

async function generateMerchandisingOrder(options) {
  const resolved = resolveOptions(options);
  const exportProducts = readProducts(resolved.productsFile);
  const categories = readCategories(resolved.categoriesFile);
  const scoreBySku = readScoreBySku(resolved.rankCsvFile);
  const exactBasketMap = readExactBasketMap(resolved.basketMapFile);
  const sets = getCategorySets(categories);

  const productsByIdFromExport = new Map(exportProducts.map((product) => [Number(product.id), product]));
  let products = exportProducts;
  let liveAugmentedCount = 0;

  if (resolved.augmentLiveMissing) {
    try {
      const liveProducts = await fetchAllLiveProducts();
      liveProducts.forEach((liveProduct) => {
        const liveProductId = Number(liveProduct.id);
        if (!Number.isFinite(liveProductId)) return;
        if (productsByIdFromExport.has(liveProductId)) return;

        const categoryIds = Array.isArray(liveProduct?.categories) ? liveProduct.categories : [];
        if (!hasAnyCategory(categoryIds, sets.ultrasonic)) return;

        productsByIdFromExport.set(liveProductId, liveProduct);
        liveAugmentedCount += 1;
      });
      products = Array.from(productsByIdFromExport.values());
    } catch (error) {
      console.warn(`Warning: failed live product augmentation: ${error.message}`);
    }
  }

  const productsById = new Map(products.map((product) => [Number(product.id), product]));
  const basketBoostScoreByBasketId = buildBasketBoostScoreByBasketId({
    exactBasketMap,
    productsById,
    scoreBySku,
  });

  const scopedProducts = products.filter((product) => {
    const categoryIds = Array.isArray(product?.categories) ? product.categories : [];
    return hasAnyCategory(categoryIds, sets.ultrasonic);
  });

  const details = scopedProducts
    .filter((product) => normalizeSku(product.sku))
    .map((product) => {
      const productId = Number(product.id);
      const sku = normalizeSku(product.sku);
      const categoryIds = Array.isArray(product?.categories) ? product.categories : [];
      const className = classifyProduct(product, sets);
      const weightedScore = scoreBySku.get(sku) || 0;
      const basketBoostScore =
        className === "baskets" && weightedScore <= 0
          ? (basketBoostScoreByBasketId.get(productId) || 0) * BASKET_BOOST_SCALE
          : 0;
      const currentSortOrder = Number.isFinite(Number(product.sort_order))
        ? Number(product.sort_order)
        : 0;
      const brandId = Number.isFinite(Number(product.brand_id)) ? Number(product.brand_id) : 0;
      const lowerName = String(product.name || "").toLowerCase();
      const looksLikeXtraButNotSt = /\bxtra\b/.test(lowerName) && !/\bxtra\s*st\b/.test(lowerName);
      const isElmaXtraTt =
        brandId === 39 &&
        (hasAnyCategory(categoryIds, sets.xtraTt) ||
          /\bxtra\s*tt\b/.test(lowerName) ||
          looksLikeXtraButNotSt);

      return {
        productId,
        sku,
        name: String(product.name || "").trim(),
        className,
        classPriority: CLASS_PRIORITY[className] || CLASS_PRIORITY.other,
        brandId,
        brandPriority: getBrandPriority(brandId),
        elmaLinePenalty: isElmaXtraTt ? 1 : 0,
        elmaXtraTtSizeSort: isElmaXtraTt ? getXtraTtSizeSort(product.name) : 0,
        weightedScore,
        basketBoostScore,
        currentSortOrder,
        categoryIds: categoryIds.join(";"),
      };
    })
    .sort(compareRows);

  details.forEach((row, index) => {
    row.targetSortOrder = index + 1;
    row.changed = row.currentSortOrder !== row.targetSortOrder;
  });

  const proposalEntries = details.map((row) => ({
    sku: row.sku,
    sort_order: row.targetSortOrder,
  }));

  const changedCount = details.filter((row) => row.changed).length;

  return {
    resolved,
    proposalEntries,
    details,
    meta: {
      generatedAt: new Date().toISOString(),
      generatedBy: "scripts/products/generate-ultrasonic-merch-order.js",
      sourceFiles: {
        products: path.relative(REPO_ROOT, resolved.productsFile),
        categories: path.relative(REPO_ROOT, resolved.categoriesFile),
        rankCsv: path.relative(REPO_ROOT, resolved.rankCsvFile),
        basketMap: path.relative(REPO_ROOT, resolved.basketMapFile),
      },
      basketBoostScale: BASKET_BOOST_SCALE,
      liveAugmentedCount,
      scopedProductCount: details.length,
      changedCount,
    },
  };
}

function writeOutputs(result, options) {
  fs.mkdirSync(path.dirname(options.outJson), { recursive: true });
  fs.mkdirSync(path.dirname(options.outCsv), { recursive: true });

  fs.writeFileSync(options.outJson, JSON.stringify(result.proposalEntries, null, 2) + "\n");

  const csvRows = result.details.map((row) => ({
    target_sort_order: row.targetSortOrder,
    current_sort_order: row.currentSortOrder,
    changed: row.changed ? "yes" : "no",
    sku: row.sku,
    product_id: row.productId,
    name: row.name,
    class: row.className,
    class_priority: row.classPriority,
    brand_id: row.brandId,
    brand_priority: row.brandPriority,
    elma_line_penalty: row.elmaLinePenalty,
    elma_xtra_tt_size_sort: row.elmaXtraTtSizeSort,
    weighted_score: row.weightedScore.toFixed(6),
    basket_boost_score: row.basketBoostScore.toFixed(6),
    categories: row.categoryIds,
  }));

  const csvHeaders = [
    "target_sort_order",
    "current_sort_order",
    "changed",
    "sku",
    "product_id",
    "name",
    "class",
    "class_priority",
    "brand_id",
    "brand_priority",
    "elma_line_penalty",
    "elma_xtra_tt_size_sort",
    "weighted_score",
    "basket_boost_score",
    "categories",
  ];
  fs.writeFileSync(options.outCsv, toCsv(csvRows, csvHeaders));
}

async function runGenerator(options = {}) {
  const result = await generateMerchandisingOrder(options);
  writeOutputs(result, result.resolved);
  return result;
}

async function main() {
  const options = parseArgs(process.argv);
  const result = await runGenerator(options);

  console.log(
    `Wrote ${result.proposalEntries.length} scoped entries (${result.meta.changedCount} changed) to ${path.relative(
      REPO_ROOT,
      result.resolved.outJson
    )}`
  );
  console.log(`Wrote detail CSV to ${path.relative(REPO_ROOT, result.resolved.outCsv)}`);
  console.log(`Products source: ${result.meta.sourceFiles.products}`);
  console.log(`Categories source: ${result.meta.sourceFiles.categories}`);
  console.log(`Live products added: ${result.meta.liveAugmentedCount}`);
}

if (require.main === module) {
  main().catch((error) => {
    console.error(`Fatal error: ${error.message}`);
    process.exit(1);
  });
}

module.exports = {
  parseArgs,
  resolveOptions,
  generateMerchandisingOrder,
  runGenerator,
};
