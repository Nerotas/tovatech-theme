#!/usr/bin/env node
/* eslint-disable no-console */

const fs = require("fs");
const path = require("path");
const {
  getArgValue,
  getLatestExportFile,
  num,
  writeCsv,
  writeJson,
  writeText,
  todayIsoDate,
} = require("./lib/audit-common");

const DEFAULTS = {
  origin: "http://localhost:3000",
  productsFile: "",
  outJson: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "12-variant-schema.json"),
  outCsv: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "12-variant-schema.csv"),
  outMd: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "12-variant-schema.md"),
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };
  opts.origin = String(getArgValue(args, "--origin", opts.origin)).trim();
  opts.productsFile = String(getArgValue(args, "--products", opts.productsFile)).trim();
  opts.outJson = path.resolve(process.cwd(), getArgValue(args, "--out-json", opts.outJson));
  opts.outCsv = path.resolve(process.cwd(), getArgValue(args, "--out-csv", opts.outCsv));
  opts.outMd = path.resolve(process.cwd(), getArgValue(args, "--out-md", opts.outMd));
  return opts;
}

function readProducts(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function extractJsonLdBlocks(html) {
  const re = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  const out = [];
  let match = re.exec(String(html || ""));
  while (match) {
    const raw = String(match[1] || "").trim();
    if (raw) {
      try {
        out.push(JSON.parse(raw));
      } catch (err) {
        // ignore invalid block in this validator
      }
    }
    match = re.exec(String(html || ""));
  }
  return out;
}

function collectProductNodes(input, out = []) {
  if (!input) return out;
  if (Array.isArray(input)) {
    input.forEach((item) => collectProductNodes(item, out));
    return out;
  }
  if (typeof input !== "object") return out;
  if (input["@graph"]) {
    collectProductNodes(input["@graph"], out);
  }
  const type = input["@type"];
  const types = Array.isArray(type) ? type : [type];
  if (types.some((t) => String(t || "").toLowerCase() === "product" || String(t || "").toLowerCase() === "productgroup")) {
    out.push(input);
  }
  return out;
}

function offerCount(productNode) {
  if (!productNode) return 0;
  const offers = productNode.offers;
  if (!offers) return 0;
  if (Array.isArray(offers)) return offers.length;
  return 1;
}

function toMd(summary, rows) {
  const lines = [];
  lines.push("# Product Variant Schema Validation");
  lines.push("");
  lines.push(`Generated: ${summary.generated_at}`);
  lines.push(`Products evaluated: **${summary.products_evaluated}**`);
  lines.push(`Rows: **${rows.length}**`);
  lines.push(`Failures: **${summary.failures}**`);
  lines.push(`Not applicable: **${summary.not_applicable}**`);
  lines.push("");
  lines.push("## Sample");
  if (!rows.length) {
    lines.push("No rows.");
  } else {
    lines.push("| Product ID | SKU | Status | Expected Variants | Offers in JSON-LD | Path |");
    lines.push("|---:|---|---|---:|---:|---|");
    rows.slice(0, 20).forEach((row) => {
      lines.push(`| ${row.product_id} | ${row.sku || ""} | ${row.status} | ${row.expected_variant_count} | ${row.offer_count} | ${row.path || ""} |`);
    });
  }
  lines.push("");
  return `${lines.join("\n")}\n`;
}

async function main() {
  const opts = parseArgs();
  const productsFile = opts.productsFile
    ? path.resolve(process.cwd(), opts.productsFile)
    : getLatestExportFile("products-", ".json");
  if (!productsFile || !fs.existsSync(productsFile)) {
    throw new Error("Unable to find products export file.");
  }

  const products = readProducts(productsFile);
  const variantProducts = products.filter((product) => Array.isArray(product.variants) && product.variants.length > 1);
  const rows = [];

  if (!variantProducts.length) {
    rows.push({
      product_id: "",
      sku: "",
      path: "",
      status: "not_applicable",
      expected_variant_count: 0,
      offer_count: 0,
      error: "No products with more than one variant in export snapshot.",
    });
  } else {
    for (const product of variantProducts) {
      const productPath = product?.custom_url?.url || "";
      if (!productPath) {
        rows.push({
          product_id: product.id,
          sku: product.sku || "",
          path: "",
          status: "fail",
          expected_variant_count: product.variants.length,
          offer_count: 0,
          error: "Missing custom_url.url",
        });
        continue;
      }

      const url = new URL(productPath, opts.origin).toString();
      try {
        const response = await fetch(url, { redirect: "follow" });
        const html = await response.text();
        const blocks = extractJsonLdBlocks(html);
        const productNodes = blocks.flatMap((block) => collectProductNodes(block, []));
        const offersFound = productNodes.reduce((acc, node) => acc + offerCount(node), 0);
        const expected = num(product.variants.length, 0);
        const status = offersFound >= expected ? "pass" : "fail";
        rows.push({
          product_id: product.id,
          sku: product.sku || "",
          path: productPath,
          status,
          expected_variant_count: expected,
          offer_count: offersFound,
          error: "",
        });
      } catch (err) {
        rows.push({
          product_id: product.id,
          sku: product.sku || "",
          path: productPath,
          status: "fail",
          expected_variant_count: product.variants.length,
          offer_count: 0,
          error: err && err.message ? err.message : String(err),
        });
      }
    }
  }

  const summary = {
    generated_at: new Date().toISOString(),
    products_file: productsFile,
    products_evaluated: variantProducts.length,
    failures: rows.filter((row) => row.status === "fail").length,
    not_applicable: rows.filter((row) => row.status === "not_applicable").length,
  };

  writeCsv(opts.outCsv, rows);
  writeJson(opts.outJson, { summary, rows });
  writeText(opts.outMd, toMd(summary, rows));
  console.log(`Variant schema CSV written: ${opts.outCsv}`);
  console.log(`Variant schema JSON written: ${opts.outJson}`);
  console.log(`Variant schema MD written: ${opts.outMd}`);
}

main().catch((err) => {
  console.error(err && err.stack ? err.stack : err);
  process.exit(1);
});
