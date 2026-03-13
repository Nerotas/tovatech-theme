#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const REPO_ROOT = path.resolve(__dirname, "../..");
const EXPORTS_DIR = path.join(REPO_ROOT, "exports");
const DEFAULT_OUTPUT = path.join(
  REPO_ROOT,
  "tovatech-theme/assets/js/theme/common/config/exact-basket-map.json"
);

const CATEGORY_IDS = {
  cleaners: 77,
  accessories: 80,
  cleaningSolutions: 125,
  baskets: 111,
  lids: 113,
  xtraSt: 126,
};

function parseArgs(argv) {
  const args = argv.slice(2);
  const options = {
    productsFile: null,
    outFile: DEFAULT_OUTPUT,
  };

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];

    if (arg === "--products") {
      options.productsFile = path.resolve(process.cwd(), args[index + 1]);
      index += 1;
    } else if (arg === "--out") {
      options.outFile = path.resolve(process.cwd(), args[index + 1]);
      index += 1;
    }
  }

  return options;
}

function findLatestProductsExport() {
  if (!fs.existsSync(EXPORTS_DIR)) {
    throw new Error(`Exports directory not found: ${EXPORTS_DIR}`);
  }

  const exportFiles = fs
    .readdirSync(EXPORTS_DIR)
    .filter((fileName) => /^products-\d{4}-\d{2}-\d{2}\.json$/.test(fileName))
    .sort()
    .reverse();

  if (!exportFiles.length) {
    throw new Error(`No product exports found in ${EXPORTS_DIR}`);
  }

  return path.join(EXPORTS_DIR, exportFiles[0]);
}

function readProducts(productsFile) {
  const raw = fs.readFileSync(productsFile, "utf8");
  const products = JSON.parse(raw);

  if (!Array.isArray(products)) {
    throw new Error(`Expected product export array in ${productsFile}`);
  }

  return products;
}

function toText(value) {
  return String(value == null ? "" : value).trim();
}

function isEligibleCleaner(product) {
  const categoryIds = Array.isArray(product?.categories) ? product.categories : [];

  return (
    categoryIds.includes(CATEGORY_IDS.cleaners) &&
    !categoryIds.includes(CATEGORY_IDS.accessories) &&
    !categoryIds.includes(CATEGORY_IDS.cleaningSolutions)
  );
}

function isBasketCandidate(product) {
  return Array.isArray(product?.categories) && product.categories.includes(CATEGORY_IDS.baskets);
}

function isFineMeshOrDiameterBasket(productName) {
  const normalizedName = toText(productName).toLowerCase();

  return (
    normalizedName.includes("fine mesh") ||
    normalizedName.includes("diameter") ||
    normalizedName.includes("diam")
  );
}

function pickPrimaryBasket(cleaner, productsById) {
  const relatedProductIds = Array.isArray(cleaner?.related_products)
    ? cleaner.related_products
    : [];
  const basketCandidates = relatedProductIds
    .map((productId) => productsById.get(productId))
    .filter(isBasketCandidate);

  if (!basketCandidates.length) {
    return null;
  }

  return basketCandidates.find((basket) => !isFineMeshOrDiameterBasket(basket.name)) || basketCandidates[0];
}

function selectBasketImage(basket) {
  const images = Array.isArray(basket?.images) ? basket.images : [];
  const preferredImage = images.find((image) => image?.is_thumbnail) || images[0] || null;

  return {
    basketImageUrl:
      preferredImage?.url_thumbnail ||
      preferredImage?.url_standard ||
      preferredImage?.url_zoom ||
      preferredImage?.url_tiny ||
      "",
    basketImageAlt: toText(preferredImage?.description) || toText(basket?.name),
  };
}

function selectProductImage(product) {
  const images = Array.isArray(product?.images) ? product.images : [];
  const preferredImage = images.find((image) => image?.is_thumbnail) || images[0] || null;

  return {
    imageUrl:
      preferredImage?.url_thumbnail ||
      preferredImage?.url_standard ||
      preferredImage?.url_zoom ||
      preferredImage?.url_tiny ||
      "",
    imageAlt: toText(preferredImage?.description) || toText(product?.name),
  };
}

function extractStModelFromCleanerName(cleanerName) {
  const normalizedName = toText(cleanerName);
  const match = normalizedName.match(/xtra\s*st\s*(\d{3,4})h/i);

  return match ? match[1] : null;
}

function extractStModelsFromLidName(lidName) {
  const normalizedName = toText(lidName);
  const matches = [...normalizedName.matchAll(/(\d{3,4})h/gi)];

  return [...new Set(matches.map((match) => match[1]))].sort();
}

function buildStLidMetadata(products, eligibleCleanerProducts) {
  const stCleanersByModel = new Map();
  const stLidCandidates = products.filter(
    (product) =>
      Array.isArray(product?.categories) &&
      product.categories.includes(CATEGORY_IDS.lids) &&
      /xtra\s*st/i.test(toText(product.name))
  );

  eligibleCleanerProducts
    .filter(
      (cleaner) =>
        Array.isArray(cleaner?.categories) && cleaner.categories.includes(CATEGORY_IDS.xtraSt)
    )
    .forEach((cleaner) => {
      const model = extractStModelFromCleanerName(cleaner.name);

      if (!model) {
        return;
      }

      const cleanersForModel = stCleanersByModel.get(model) || [];

      cleanersForModel.push(cleaner);
      stCleanersByModel.set(model, cleanersForModel);
    });

  const stLidGroupsIntermediate = new Map();

  stLidCandidates.forEach((lidProduct) => {
    const models = extractStModelsFromLidName(lidProduct.name);

    if (!models.length) {
      return;
    }

    const groupKey = `st-${models.join("-")}`;
    const isHinged = /hinged/i.test(toText(lidProduct.name));
    const slot = isHinged ? "hinged" : "standard";
    const currentGroup = stLidGroupsIntermediate.get(groupKey) || {
      models,
      lids: {},
    };

    currentGroup.lids[slot] = lidProduct;
    stLidGroupsIntermediate.set(groupKey, currentGroup);
  });

  const stLidGroups = {};
  const stCleanerProductIdToLidGroup = {};

  Array.from(stLidGroupsIntermediate.entries())
    .sort(([leftKey], [rightKey]) => leftKey.localeCompare(rightKey))
    .forEach(([groupKey, groupData]) => {
      const cleanerProducts = groupData.models
        .flatMap((model) => stCleanersByModel.get(model) || [])
        .filter(Boolean);

      if (!cleanerProducts.length) {
        return;
      }

      const lidOptions = ["standard", "hinged"]
        .map((slot) => groupData.lids[slot])
        .filter(Boolean)
        .map((lidProduct) => {
          const image = selectProductImage(lidProduct);

          return {
            lidProductId: lidProduct.id,
            lidName: toText(lidProduct.name),
            lidPath: toText(lidProduct.custom_url?.url),
            lidImageUrl: image.imageUrl,
            lidImageAlt: image.imageAlt,
          };
        });

      if (!lidOptions.length) {
        return;
      }

      const cleanerProductIds = cleanerProducts
        .map((cleaner) => cleaner.id)
        .filter(Boolean)
        .sort((leftId, rightId) => leftId - rightId);

      stLidGroups[groupKey] = {
        cleanerProductIds,
        lidOptions,
      };

      cleanerProductIds.forEach((cleanerProductId) => {
        stCleanerProductIdToLidGroup[String(cleanerProductId)] = groupKey;
      });
    });

  return {
    stLidGroups,
    stCleanerProductIdToLidGroup,
  };
}

function buildMap(products, sourceFile) {
  const productsById = new Map(products.map((product) => [product.id, product]));
  const cleanerProductIdToBasket = {};
  const eligibleCleanerProducts = products.filter(isEligibleCleaner);
  const eligibleCleanerProductIds = eligibleCleanerProducts
    .map((cleaner) => cleaner.id)
    .filter(Boolean)
    .sort((leftId, rightId) => leftId - rightId);
  const solutionProductIds = products
    .filter(
      (product) =>
        Array.isArray(product?.categories) && product.categories.includes(CATEGORY_IDS.cleaningSolutions)
    )
    .map((product) => product.id)
    .filter(Boolean)
    .sort((leftId, rightId) => leftId - rightId);
  const { stLidGroups, stCleanerProductIdToLidGroup } = buildStLidMetadata(
    products,
    eligibleCleanerProducts
  );

  eligibleCleanerProducts
    .sort((a, b) => a.id - b.id)
    .forEach((cleaner) => {
      const basket = pickPrimaryBasket(cleaner, productsById);

      if (!basket) {
        return;
      }

      const imageData = selectBasketImage(basket);

      cleanerProductIdToBasket[String(cleaner.id)] = {
        basketProductId: basket.id,
        basketName: toText(basket.name),
        basketPath: toText(basket.custom_url?.url),
        basketImageUrl: imageData.basketImageUrl,
        basketImageAlt: imageData.basketImageAlt,
      };
    });

  return {
    meta: {
      generatedAt: new Date().toISOString(),
      generatedBy: "scripts/products/generate-exact-basket-map.js",
      sourceFile: path.relative(REPO_ROOT, sourceFile),
      entryCount: Object.keys(cleanerProductIdToBasket).length,
    },
    cleanerProductIdToBasket,
    eligibleCleanerProductIds,
    solutionProductIds,
    stLidGroups,
    stCleanerProductIdToLidGroup,
  };
}

function writeMapFile(outFile, exactBasketMap) {
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, JSON.stringify(exactBasketMap, null, 2) + "\n");
}

function main() {
  const options = parseArgs(process.argv);
  const productsFile = options.productsFile || findLatestProductsExport();
  const products = readProducts(productsFile);
  const exactBasketMap = buildMap(products, productsFile);

  writeMapFile(options.outFile, exactBasketMap);

  console.log(
    `Wrote ${exactBasketMap.meta.entryCount} exact basket mappings to ${path.relative(REPO_ROOT, options.outFile)}`
  );
  console.log(`Source export: ${exactBasketMap.meta.sourceFile}`);
}

main();
