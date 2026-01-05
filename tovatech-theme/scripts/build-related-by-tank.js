const fs = require("fs");
const path = require("path");

function readCSV(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  return raw
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => line.split(","));
}

function loadProducts(jsonPath) {
  return JSON.parse(fs.readFileSync(jsonPath, "utf8"));
}

function buildUrlToId(products) {
  const map = new Map();
  for (const p of products) {
    if (p && p.custom_url && p.custom_url.url && typeof p.id === "number") {
      let url = p.custom_url.url.trim();
      if (!url.endsWith("/")) url += "/";
      map.set(url, { id: p.id, name: p.name || "Unknown" });
    }
  }
  return map;
}

function extractAllTankSizes(products) {
  const sizes = new Set();
  for (const p of products) {
    if (!p || !p.name) continue;
    // Match various patterns:
    // P30H, P60H, P70H, P120H, P180H, P300H (P-Line)
    // EP30, EP30H, EP40H, EP60H, EP100H, EP120H, EP180H, EP300H (E Plus)
    // Select 30, Select 60, Select 120, etc (Select)
    // Xtra 40, Xtra 60, Xtra 120, Xtra 300 (Xtra)
    // Xtra ST 300H, Xtra ST 500H, Xtra ST 600H, etc (Xtra ST)
    const patterns = [
      /\bP(\d+)H\b/i, // P-Line
      /\bEP(\d+)H?\b/i, // E Plus
      /\bSelect\s+(\d+)\b/i, // Select
      /\bXtra\s+(\d+)\b/i, // Xtra
      /\bXtra\s+ST\s+(\d+)H?\b/i, // Xtra ST
    ];

    for (const pattern of patterns) {
      const match = p.name.match(pattern);
      if (match) {
        sizes.add(match[1]);
        break;
      }
    }
  }
  return Array.from(sizes).sort((a, b) => Number(a) - Number(b));
}

function groupProductsByTankSize(products) {
  const bySize = new Map();
  for (const p of products) {
    if (!p || !p.name || typeof p.id !== "number") continue;

    const patterns = [
      { regex: /\bP(\d+)H\b/i, line: "P-Line" },
      { regex: /\bEP(\d+)H?\b/i, line: "E Plus" },
      { regex: /\bSelect\s+(\d+)\b/i, line: "Select" },
      { regex: /\bXtra\s+(\d+)\b/i, line: "Xtra" },
      { regex: /\bXtra\s+ST\s+(\d+)H?\b/i, line: "Xtra ST" },
    ];

    for (const { regex, line } of patterns) {
      const match = p.name.match(regex);
      if (match) {
        const size = match[1];
        if (!bySize.has(size)) bySize.set(size, []);
        bySize.get(size).push({ id: p.id, name: p.name, line });
        break;
      }
    }
  }
  return bySize;
}

function normalizeUrl(url) {
  if (!url) return null;
  try {
    const u = new URL(url);
    const pathOnly = u.pathname;
    return pathOnly.endsWith("/") ? pathOnly : pathOnly + "/";
  } catch {
    const s = url.trim();
    if (!s) return null;
    let pathOnly = s.startsWith("/") ? s : "/" + s;
    return pathOnly.endsWith("/") ? pathOnly : pathOnly + "/";
  }
}

function main() {
  const csvPath = path.join(__dirname, "../../productData/RelatedProducts.csv");
  const productsPath = path.join(__dirname, "../exports/products-2025-12-15.json");
  const outPath = path.join(__dirname, "../exports/related_by_tank.json");

  const rows = readCSV(csvPath);
  if (rows.length < 2) {
    console.error("CSV is empty or header only");
    process.exit(1);
  }

  const header = rows[0];
  // Expected columns: Tank, ..., Basket, Tub, ElmaDry, CoolingCoil, Lid
  const idx = {
    tank: 0,
    basket: 5,
    tub: 6,
    elmadry: 7,
    coil: 8,
    lid: 9,
  };

  const products = loadProducts(productsPath);
  const urlToId = buildUrlToId(products);
  const allSizes = extractAllTankSizes(products);
  const productsBySize = groupProductsByTankSize(products);

  // Common products for all tank sizes
  const commonUrls = [
    "https://iultrasonic.com/beaker-1-liter-w-rubber-ring/",
    "https://iultrasonic.com/fine-mesh-basket-3-3-diameter/",
    "https://iultrasonic.com/fine-mesh-basket-2-3-diameter/",
    "https://iultrasonic.com/beaker-600-ml/",
    "https://iultrasonic.com/rubber-positioning-ring/",
    "https://iultrasonic.com/1000-ml-flask-clamp/",
    "https://iultrasonic.com/500-ml-flask-clamp/",
    "https://iultrasonic.com/250-ml-flask-clamp/",
    "https://iultrasonic.com/50-ml-flask-clamp/",
  ]
    .map(normalizeUrl)
    .filter(Boolean);

  const commonItems = [];
  for (const u of commonUrls) {
    const entry = urlToId.get(u);
    if (entry) commonItems.push(entry);
  }

  const result = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const tankSize = r[idx.tank] && r[idx.tank].trim();
    if (!tankSize) continue;

    const urls = [r[idx.basket], r[idx.tub], r[idx.elmadry], r[idx.coil], r[idx.lid]]
      .map((u) => (u && u.trim().toLowerCase() === "none" ? "" : u))
      .map(normalizeUrl)
      .filter(Boolean);

    const items = [];
    for (const u of urls) {
      const entry = urlToId.get(u);
      if (entry) items.push(entry);
    }

    // Combine tank-specific and common items
    const allItems = [...items, ...commonItems];

    const productsForSize = productsBySize.get(tankSize) || [];

    result.push({
      tank_size: tankSize,
      related_products: allItems.map((e) => e.id),
      _names: allItems.map((e) => e.name),
      _products_to_update: productsForSize.map((p) => ({ id: p.id, name: p.name, line: p.line })),
    });
  }

  // Check for missing sizes across all lines
  const csvSizes = new Set(result.map((r) => r.tank_size));
  const missingSizes = allSizes.filter((s) => !csvSizes.has(s));

  fs.writeFileSync(outPath, JSON.stringify({ by_tank: result }, null, 2));
  console.log(`Wrote ${outPath} with ${result.length} tank sizes.`);
  for (const row of result) {
    const productCount = row._products_to_update.length;
    console.log(
      `Tank ${row.tank_size}: ${row.related_products.length} related items, ${productCount} products to update`
    );
  }

  console.log(`\nAll product line tank sizes found: ${allSizes.join(", ")}`);
  if (missingSizes.length) {
    console.log(`⚠️  Missing in CSV: ${missingSizes.join(", ")}`);
  } else {
    console.log("✓ All tank sizes covered");
  }
}

if (require.main === module) {
  main();
}
