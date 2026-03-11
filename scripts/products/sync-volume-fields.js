#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const { apiRequest, getProductBySku } = require("../bc-service");

const DEFAULT_MAP_PATH = path.join(__dirname, "volume-normalization-map.json");

function usage() {
  console.log(
    [
      "Usage:",
      "  node scripts/products/sync-volume-fields.js [--apply]",
      '  node scripts/products/sync-volume-fields.js --sku "SKU1,SKU2" [--apply]',
      "  node scripts/products/sync-volume-fields.js --file scripts/products/volume-normalization-map.json [--apply]",
      "",
      "Flags:",
      "  --apply      Actually write custom-field updates (default is dry-run)",
      "  --sku        Limit to one or more comma-separated SKUs",
      "  --file       Override the default normalization map file",
      "  --start      Start index within the loaded map",
      "  --limit      Maximum number of entries to process",
    ].join("\n"),
  );
}

function parseArgs(argv) {
  const args = {
    apply: false,
    file: DEFAULT_MAP_PATH,
    skus: [],
    start: 0,
    limit: null,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];

    if (arg === "--apply") {
      args.apply = true;
      continue;
    }

    if ((arg === "--sku" || arg === "--skus") && argv[i + 1]) {
      args.skus = String(argv[i + 1])
        .split(",")
        .map((sku) => sku.trim())
        .filter(Boolean);
      i += 1;
      continue;
    }

    if (arg === "--file" && argv[i + 1]) {
      args.file = argv[i + 1];
      i += 1;
      continue;
    }

    if (arg === "--start" && argv[i + 1]) {
      const start = Number(argv[i + 1]);
      if (Number.isFinite(start) && start >= 0) {
        args.start = Math.floor(start);
      }
      i += 1;
      continue;
    }

    if (arg === "--limit" && argv[i + 1]) {
      const limit = Number(argv[i + 1]);
      if (Number.isFinite(limit) && limit > 0) {
        args.limit = Math.floor(limit);
      }
      i += 1;
      continue;
    }

    if (arg === "--help" || arg === "-h") {
      usage();
      process.exit(0);
    }
  }

  return args;
}

function readNormalizationMap(filePath) {
  const resolved = path.isAbsolute(filePath)
    ? filePath
    : path.resolve(process.cwd(), filePath);

  if (!fs.existsSync(resolved)) {
    throw new Error(`Normalization map not found: ${resolved}`);
  }

  const parsed = JSON.parse(fs.readFileSync(resolved, "utf8"));

  if (!Array.isArray(parsed)) {
    throw new Error("Normalization map must be a JSON array.");
  }

  return { resolved, entries: parsed };
}

function parseVolumeNumber(value) {
  const match = String(value || "")
    .trim()
    .match(/\d*\.?\d+/);
  const numericValue = match ? Number(match[0]) : NaN;

  return Number.isFinite(numericValue) ? numericValue : null;
}

function formatVolumeNumber(value) {
  const numericValue = Number(value);

  if (!Number.isFinite(numericValue)) {
    return "";
  }

  if (Math.abs(numericValue - Math.round(numericValue)) < 1e-9) {
    return numericValue.toFixed(1);
  }

  return String(Number.parseFloat(String(numericValue)));
}

function validateEntries(entries) {
  const seenSkus = new Set();

  entries.forEach((entry, index) => {
    if (!entry || typeof entry !== "object") {
      throw new Error(`Entry ${index + 1} must be an object.`);
    }

    const sku = String(entry.sku || "").trim();
    if (!sku) {
      throw new Error(`Entry ${index + 1} is missing a sku.`);
    }
    if (seenSkus.has(sku)) {
      throw new Error(`Duplicate sku in normalization map: ${sku}`);
    }
    seenSkus.add(sku);

    const tankVolume = Number(entry.tank_volume_gal);
    if (!Number.isFinite(tankVolume) || tankVolume <= 0) {
      throw new Error(
        `Invalid tank_volume_gal for ${sku}: ${entry.tank_volume_gal}`,
      );
    }

    const expectedVolumeLabel = `${formatVolumeNumber(tankVolume)} gal`;
    if (entry.volume !== expectedVolumeLabel) {
      throw new Error(
        `Invalid volume label for ${sku}: expected "${expectedVolumeLabel}", received "${entry.volume}"`,
      );
    }

    const parsedVolume = parseVolumeNumber(entry.volume);
    if (parsedVolume !== tankVolume) {
      throw new Error(
        `Volume mismatch for ${sku}: volume=${entry.volume}, tank_volume_gal=${entry.tank_volume_gal}`,
      );
    }
  });
}

function extractProductsArray(response) {
  if (Array.isArray(response?.data?.data)) return response.data.data;
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response)) return response;
  return [];
}

async function resolveProductBySku(sku) {
  const response = await getProductBySku(sku);
  const products = extractProductsArray(response);
  return products[0] || null;
}

async function listCustomFields(productId) {
  const fields = [];
  let page = 1;
  const limit = 250;

  while (true) {
    const response = await apiRequest(
      "GET",
      `/v3/catalog/products/${productId}/custom-fields?page=${page}&limit=${limit}`,
    );
    const chunk = Array.isArray(response?.data) ? response.data : [];

    if (!chunk.length) {
      break;
    }

    fields.push(...chunk);

    if (chunk.length < limit) {
      break;
    }

    page += 1;
  }

  return fields;
}

function buildOperations(entry, existingFields) {
  const existingByName = new Map(
    existingFields.map((field) => [field.name, field]),
  );
  const targetFields = [
    { name: "volume", value: entry.volume },
    {
      name: "tank_volume_gal",
      value: formatVolumeNumber(entry.tank_volume_gal),
    },
  ];

  return targetFields.map((target) => {
    const current = existingByName.get(target.name);

    if (!current) {
      return {
        action: "create",
        name: target.name,
        value: target.value,
      };
    }

    if (String(current.value) === String(target.value)) {
      return {
        action: "noop",
        id: current.id,
        name: target.name,
        value: target.value,
      };
    }

    return {
      action: "update",
      id: current.id,
      name: target.name,
      value: target.value,
      previous: current.value,
    };
  });
}

async function applyOperations(productId, operations) {
  for (const operation of operations) {
    if (operation.action === "create") {
      await apiRequest(
        "POST",
        `/v3/catalog/products/${productId}/custom-fields`,
        {
          name: operation.name,
          value: operation.value,
        },
      );
    }

    if (operation.action === "update") {
      await apiRequest(
        "PUT",
        `/v3/catalog/products/${productId}/custom-fields/${operation.id}`,
        {
          name: operation.name,
          value: operation.value,
        },
      );
    }
  }
}

async function processEntry(entry, options) {
  const product = await resolveProductBySku(entry.sku);

  if (!product) {
    return {
      sku: entry.sku,
      status: "not_found",
    };
  }

  const existingFields = await listCustomFields(product.id);
  const operations = buildOperations(entry, existingFields);
  const actionableOperations = operations.filter(
    (operation) => operation.action !== "noop",
  );

  if (options.apply && actionableOperations.length) {
    await applyOperations(product.id, actionableOperations);
  }

  return {
    sku: entry.sku,
    product_id: product.id,
    name: product.name,
    volume: entry.volume,
    tank_volume_gal: formatVolumeNumber(entry.tank_volume_gal),
    status:
      actionableOperations.length === 0
        ? "no_change"
        : options.apply
          ? "updated"
          : "would_update",
    operations,
  };
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const { resolved, entries } = readNormalizationMap(options.file);

  validateEntries(entries);

  let filteredEntries = entries;
  if (options.skus.length) {
    const allowedSkus = new Set(options.skus);
    filteredEntries = filteredEntries.filter((entry) =>
      allowedSkus.has(entry.sku),
    );
  }

  const start = Math.min(options.start, filteredEntries.length);
  const end = options.limit
    ? Math.min(start + options.limit, filteredEntries.length)
    : filteredEntries.length;
  const slice = filteredEntries.slice(start, end);

  if (!slice.length) {
    throw new Error("No entries selected for processing.");
  }

  const results = [];

  console.log(
    `Loaded ${entries.length} normalization entries from ${resolved}`,
  );
  console.log(
    `Processing ${slice.length} entries${options.apply ? " with APPLY" : " in DRY-RUN"} mode`,
  );

  for (let index = 0; index < slice.length; index += 1) {
    const entry = slice[index];
    const label = `[${index + 1}/${slice.length}] ${entry.sku}`;

    try {
      const result = await processEntry(entry, options);
      results.push(result);
      console.log(`${label} :: ${result.status}`);
    } catch (error) {
      results.push({
        sku: entry.sku,
        status: "failed",
        error: error.message,
      });
      console.error(`${label} :: failed :: ${error.message}`);
    }
  }

  const summary = results.reduce((acc, result) => {
    acc[result.status] = (acc[result.status] || 0) + 1;
    return acc;
  }, {});

  console.log(
    JSON.stringify({ apply: options.apply, summary, results }, null, 2),
  );

  if (summary.failed) {
    process.exit(1);
  }
}

main().catch((error) => {
  console.error(`Error: ${error.message}`);
  process.exit(1);
});
