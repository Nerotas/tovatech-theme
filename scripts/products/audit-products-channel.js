#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

function formatDateLocal(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function parseArgs() {
  const dateStamp = formatDateLocal();
  const opts = {
    inJson: "",
    origin: "http://localhost:3000",
    concurrency: 6,
    timeoutMs: 15000,
    maxProducts: 0,
    includeHidden: false,
    outJson: `../../exports/product-channel-audit-${dateStamp}.json`,
    outCsv: `../../exports/product-channel-audit-${dateStamp}.csv`,
    outMd: `../../reports/products/PRODUCT-CHANNEL-AUDIT-REPORT-${dateStamp}.md`,
  };

  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i += 1) {
    const a = args[i];
    if (a === "--in") {
      opts.inJson = args[i + 1] || "";
      i += 1;
    } else if (a === "--origin") {
      opts.origin = args[i + 1] || opts.origin;
      i += 1;
    } else if (a === "--concurrency") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n > 0) opts.concurrency = Math.floor(n);
      i += 1;
    } else if (a === "--timeout-ms") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n > 0) opts.timeoutMs = Math.floor(n);
      i += 1;
    } else if (a === "--max-products") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n > 0) opts.maxProducts = Math.floor(n);
      i += 1;
    } else if (a === "--include-hidden") {
      opts.includeHidden = true;
    } else if (a === "--out-json") {
      opts.outJson = args[i + 1] || opts.outJson;
      i += 1;
    } else if (a === "--out-csv") {
      opts.outCsv = args[i + 1] || opts.outCsv;
      i += 1;
    } else if (a === "--out-md") {
      opts.outMd = args[i + 1] || opts.outMd;
      i += 1;
    }
  }
  return opts;
}

function findLatestProductsJson(exportsDir) {
  if (!fs.existsSync(exportsDir)) return "";
  const files = fs
    .readdirSync(exportsDir)
    .filter((f) => /^products-\d{4}-\d{2}-\d{2}\.json$/i.test(f))
    .sort();
  if (!files.length) return "";
  return path.join(exportsDir, files[files.length - 1]);
}

function normalizePath(rawPath) {
  if (!rawPath) return "/";
  let p = String(rawPath).trim();
  if (!p.startsWith("/")) p = `/${p}`;
  p = p.replace(/\/{2,}/g, "/");
  if (p.length > 1 && !p.endsWith("/")) p += "/";
  return p;
}

function decodeHtmlEntities(text) {
  if (!text) return "";
  return text
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
}

function stripHtml(input) {
  if (!input) return "";
  return decodeHtmlEntities(String(input).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
}

function extractFirstMatch(html, re) {
  const m = html.match(re);
  return m ? stripHtml(m[1] || "") : "";
}

function extractMeta(html, name) {
  const re1 = new RegExp(
    `<meta\\b[^>]*name=["']${name}["'][^>]*content=["']([^"']*)["'][^>]*>`,
    "i",
  );
  const re2 = new RegExp(
    `<meta\\b[^>]*content=["']([^"']*)["'][^>]*name=["']${name}["'][^>]*>`,
    "i",
  );
  return extractFirstMatch(html, re1) || extractFirstMatch(html, re2);
}

function extractCanonical(html) {
  const re1 = /<link\b[^>]*rel=["'][^"']*canonical[^"']*["'][^>]*href=["']([^"']+)["'][^>]*>/i;
  const re2 = /<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["'][^"']*canonical[^"']*["'][^>]*>/i;
  return extractFirstMatch(html, re1) || extractFirstMatch(html, re2);
}

function parseJsonLdBlocks(html) {
  const blocks = [];
  const re = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m = re.exec(html);
  while (m) {
    const raw = (m[1] || "").trim();
    if (raw) blocks.push(raw);
    m = re.exec(html);
  }
  return blocks;
}

function collectSchemaTypes(node, out) {
  if (!node) return;
  if (Array.isArray(node)) {
    for (const n of node) collectSchemaTypes(n, out);
    return;
  }
  if (typeof node !== "object") return;

  const t = node["@type"];
  if (typeof t === "string") out.add(t);
  else if (Array.isArray(t)) {
    for (const tt of t) if (typeof tt === "string") out.add(tt);
  }

  for (const v of Object.values(node)) collectSchemaTypes(v, out);
}

function collectNodesByType(node, typeName, out) {
  if (!node) return;
  if (Array.isArray(node)) {
    for (const n of node) collectNodesByType(n, typeName, out);
    return;
  }
  if (typeof node !== "object") return;

  const t = node["@type"];
  if (
    (typeof t === "string" && t === typeName) ||
    (Array.isArray(t) && t.includes(typeName))
  ) {
    out.push(node);
  }
  for (const v of Object.values(node)) collectNodesByType(v, typeName, out);
}

function analyzeHtml(html, productSku) {
  const title = extractFirstMatch(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
  const metaDescription = extractMeta(html, "description");
  const canonical = extractCanonical(html);
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  const firstH1 = extractFirstMatch(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/i);

  const jsonLdBlocks = parseJsonLdBlocks(html);
  const schemaTypes = new Set();
  const productNodes = [];
  const offerNodes = [];

  let parsedJsonLdCount = 0;
  let invalidJsonLdCount = 0;

  for (const raw of jsonLdBlocks) {
    try {
      const parsed = JSON.parse(raw);
      parsedJsonLdCount += 1;
      collectSchemaTypes(parsed, schemaTypes);
      collectNodesByType(parsed, "Product", productNodes);
      collectNodesByType(parsed, "Offer", offerNodes);
      collectNodesByType(parsed, "AggregateOffer", offerNodes);
    } catch (err) {
      invalidJsonLdCount += 1;
    }
  }

  const productNode =
    productNodes.find((n) => String(n && n.sku || "") === String(productSku || "")) || productNodes[0] || null;
  let offerNode = null;
  if (productNode) {
    const productScopedOffers = [];
    collectNodesByType(productNode, "Offer", productScopedOffers);
    collectNodesByType(productNode, "AggregateOffer", productScopedOffers);
    offerNode = productScopedOffers[0] || null;
  }
  if (!offerNode) offerNode = offerNodes[0] || null;

  const productId = productNode && typeof productNode["@id"] === "string" ? productNode["@id"] : "";
  const offerId = offerNode && typeof offerNode["@id"] === "string" ? offerNode["@id"] : "";
  const offerItemOfferedId =
    offerNode &&
    offerNode.itemOffered &&
    typeof offerNode.itemOffered === "object" &&
    typeof offerNode.itemOffered["@id"] === "string"
      ? offerNode.itemOffered["@id"]
      : "";

  const offerUrl = offerNode && typeof offerNode.url === "string" ? offerNode.url : "";
  const offerPriceCurrency =
    offerNode && typeof offerNode.priceCurrency === "string" ? offerNode.priceCurrency : "";
  const offerAvailability =
    offerNode && typeof offerNode.availability === "string" ? offerNode.availability : "";

  const schemaSku = productNode && typeof productNode.sku === "string" ? productNode.sku : "";

  return {
    title,
    titleLen: title.length,
    metaDescription,
    metaDescriptionLen: metaDescription.length,
    canonical,
    h1Count,
    firstH1,
    jsonLdBlockCount: jsonLdBlocks.length,
    parsedJsonLdCount,
    invalidJsonLdCount,
    schemaTypes: [...schemaTypes].sort(),
    hasProductSchema: productNodes.length > 0,
    hasOfferSchema: offerNodes.length > 0,
    productId,
    offerId,
    offerItemOfferedId,
    offerUrl,
    offerPriceCurrency,
    offerAvailability,
    schemaSku,
  };
}

async function fetchHtml(url, timeoutMs) {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; ProductAuditBot/1.0)",
      },
    });
    const html = await res.text();
    return { status: res.status, html, finalUrl: res.url, error: "" };
  } catch (err) {
    return { status: 0, html: "", finalUrl: url, error: err.message || String(err) };
  } finally {
    clearTimeout(t);
  }
}

async function mapWithConcurrency(items, concurrency, worker) {
  const results = new Array(items.length);
  let idx = 0;

  async function runOne() {
    while (true) {
      const cur = idx;
      idx += 1;
      if (cur >= items.length) return;
      // eslint-disable-next-line no-await-in-loop
      results[cur] = await worker(items[cur], cur);
    }
  }

  const runners = [];
  const n = Math.min(concurrency, items.length);
  for (let i = 0; i < n; i += 1) runners.push(runOne());
  await Promise.all(runners);
  return results;
}

function passRate(rows, key) {
  if (!rows.length) return "0.0%";
  const pass = rows.filter((r) => r[key] === true).length;
  return `${((pass / rows.length) * 100).toFixed(1)}% (${pass}/${rows.length})`;
}

function writeCsv(outPath, rows, checkKeys) {
  const headers = [
    "id",
    "sku",
    "name",
    "url_path",
    "origin_url",
    "http_status",
    "final_url",
    "api_page_title_len",
    "api_meta_desc_len",
    "render_title_len",
    "render_meta_desc_len",
    "render_h1_count",
    "jsonld_blocks",
    "jsonld_invalid_blocks",
    "schema_types",
    "product_id",
    "offer_id",
    "offer_itemoffered_id",
    "offer_url",
    "score_pct",
    "failed_checks",
  ].concat(checkKeys);

  function esc(v) {
    const s = String(v ?? "");
    if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  }

  const out = [headers.join(",")];
  for (const r of rows) {
    const row = {
      id: r.id,
      sku: r.sku,
      name: r.name,
      url_path: r.url_path,
      origin_url: r.origin_url,
      http_status: r.http_status,
      final_url: r.final_url,
      api_page_title_len: r.api_page_title_len,
      api_meta_desc_len: r.api_meta_desc_len,
      render_title_len: r.render_title_len,
      render_meta_desc_len: r.render_meta_desc_len,
      render_h1_count: r.render_h1_count,
      jsonld_blocks: r.jsonld_blocks,
      jsonld_invalid_blocks: r.jsonld_invalid_blocks,
      schema_types: r.schema_types,
      product_id: r.product_id,
      offer_id: r.offer_id,
      offer_itemoffered_id: r.offer_itemoffered_id,
      offer_url: r.offer_url,
      score_pct: r.score_pct,
      failed_checks: r.failed_checks,
    };
    for (const key of checkKeys) row[key] = r[key];
    out.push(headers.map((h) => esc(row[h])).join(","));
  }
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${out.join("\n")}\n`);
}

function writeMd(outPath, meta) {
  const {
    runDate,
    sourceJsonDisplay,
    origin,
    total,
    rows,
    checkKeys,
    checkLabels,
    outCsvDisplay,
    outJsonDisplay,
  } = meta;

  const allPass = rows.filter((r) => Number(r.failed_count) === 0).length;
  const non200 = rows.filter((r) => Number(r.http_status) !== 200).length;
  const missingProductSchema = rows.filter((r) => r.check_schema_has_product !== true).length;
  const missingOfferSchema = rows.filter((r) => r.check_schema_has_offer !== true).length;
  const missingProductId = rows.filter((r) => r.check_schema_product_id_present !== true).length;
  const topRisk = [...rows]
    .sort((a, b) => {
      const d = Number(a.failed_count) - Number(b.failed_count);
      if (d !== 0) return -d;
      return String(a.url_path).localeCompare(String(b.url_path));
    })
    .slice(0, 25);

  const lines = [];
  lines.push("# Product SEO/Schema Audit Report (Tovatech Channel)");
  lines.push("");
  lines.push(`Date: ${runDate}`);
  lines.push(`Source products file: \`${sourceJsonDisplay}\``);
  lines.push(`Origin checked: \`${origin}\``);
  lines.push("");
  lines.push("## Summary");
  lines.push(`- Visible products audited: **${total}**`);
  lines.push(`- Products passing all checks: **${allPass}**`);
  lines.push(`- Products with one or more issues: **${total - allPass}**`);
  lines.push(`- Non-200 product pages: **${non200}**`);
  lines.push(`- Missing Product schema: **${missingProductSchema}**`);
  lines.push(`- Missing Offer/AggregateOffer schema: **${missingOfferSchema}**`);
  lines.push(`- Missing Product \`@id\`: **${missingProductId}**`);
  lines.push("");
  lines.push("## Check Pass Rates");
  lines.push("| Check | Pass Rate |");
  lines.push("|---|---:|");
  for (const key of checkKeys) {
    lines.push(`| ${checkLabels[key]} | ${passRate(rows, key)} |`);
  }
  lines.push("");
  lines.push("## Highest-Risk Products");
  if (!topRisk.length) {
    lines.push("- None.");
  } else {
    lines.push("| Path | SKU | HTTP | Score | Failed Checks |");
    lines.push("|---|---|---:|---:|---|");
    for (const r of topRisk) {
      lines.push(
        `| \`${r.url_path}\` | \`${r.sku || ""}\` | ${r.http_status} | ${r.score_pct}% | ${r.failed_checks || "none"} |`,
      );
    }
  }
  lines.push("");
  lines.push("## Artifacts");
  lines.push(`- CSV: \`${outCsvDisplay}\``);
  lines.push(`- JSON: \`${outJsonDisplay}\``);

  fs.writeFileSync(outPath, `${lines.join("\n")}\n`);
}

async function main() {
  const opts = parseArgs();
  const scriptDir = __dirname;
  const repoRoot = path.resolve(scriptDir, "..", "..");
  const exportsDir = path.resolve(scriptDir, "../../exports");

  const inputPath = opts.inJson
    ? path.resolve(scriptDir, opts.inJson)
    : findLatestProductsJson(exportsDir);
  if (!inputPath || !fs.existsSync(inputPath)) {
    throw new Error("Could not find products JSON input. Use --in <path>.");
  }

  const allProducts = JSON.parse(fs.readFileSync(inputPath, "utf8"));
  if (!Array.isArray(allProducts)) throw new Error(`Input is not an array: ${inputPath}`);

  const products = allProducts
    .filter((p) => (opts.includeHidden ? true : p && p.is_visible))
    .filter((p) => !/\bxtra\s*TT\b/i.test(String(p && p.name || "")))
    .map((p) => ({
      id: p.id,
      sku: p.sku || "",
      name: p.name || "",
      urlPath: normalizePath(p && p.custom_url && p.custom_url.url ? p.custom_url.url : ""),
      pageTitle: p.page_title || "",
      metaDescription: p.meta_description || "",
      searchKeywords: p.search_keywords || "",
      isVisible: Boolean(p.is_visible),
    }));

  const scopedProducts = opts.maxProducts > 0 ? products.slice(0, opts.maxProducts) : products;
  if (!scopedProducts.length) throw new Error("No products to audit after filtering.");

  console.log(`Loaded products: ${allProducts.length}`);
  console.log(`Auditing visible products: ${scopedProducts.length}`);

  const rows = await mapWithConcurrency(scopedProducts, opts.concurrency, async (p, idx) => {
    if ((idx + 1) % 25 === 0 || idx === 0) {
      console.log(`Checked ${idx + 1}/${scopedProducts.length}...`);
    }

    const origin = opts.origin.endsWith("/") ? opts.origin.slice(0, -1) : opts.origin;
    const url = `${origin}${p.urlPath}`;
    const fetched = await fetchHtml(url, opts.timeoutMs);

    const analyzed = fetched.html ? analyzeHtml(fetched.html, p.sku) : null;

    const checks = {
      check_data_page_title_present: Boolean(p.pageTitle.trim()),
      check_data_page_title_len_ok: p.pageTitle.length >= 35 && p.pageTitle.length <= 65,
      check_data_meta_desc_present: Boolean(p.metaDescription.trim()),
      check_data_meta_desc_len_ok: p.metaDescription.length >= 120 && p.metaDescription.length <= 160,
      check_data_search_keywords_present: Boolean(p.searchKeywords.trim()),
      check_render_status_200: fetched.status === 200,
      check_render_title_present: analyzed ? Boolean(analyzed.title) : false,
      check_render_meta_desc_present: analyzed ? Boolean(analyzed.metaDescription) : false,
      check_render_meta_desc_len_ok:
        analyzed ? analyzed.metaDescriptionLen >= 120 && analyzed.metaDescriptionLen <= 160 : false,
      check_render_canonical_present: analyzed ? Boolean(analyzed.canonical) : false,
      check_render_h1_single: analyzed ? analyzed.h1Count === 1 : false,
      check_schema_jsonld_present: analyzed ? analyzed.jsonLdBlockCount > 0 : false,
      check_schema_jsonld_valid: analyzed ? analyzed.invalidJsonLdCount === 0 : false,
      check_schema_has_product: analyzed ? analyzed.hasProductSchema : false,
      check_schema_has_offer: analyzed ? analyzed.hasOfferSchema : false,
      check_schema_product_id_present: analyzed ? Boolean(analyzed.productId) : false,
      check_schema_offer_id_present: analyzed ? Boolean(analyzed.offerId) : false,
      check_schema_offer_itemoffered_links_product:
        analyzed ? Boolean(analyzed.productId && analyzed.offerItemOfferedId && analyzed.productId === analyzed.offerItemOfferedId) : false,
      check_schema_offer_url_present: analyzed ? Boolean(analyzed.offerUrl) : false,
      check_schema_offer_price_currency_present: analyzed ? Boolean(analyzed.offerPriceCurrency) : false,
      check_schema_offer_availability_present: analyzed ? Boolean(analyzed.offerAvailability) : false,
      check_schema_sku_matches_product: analyzed ? Boolean(analyzed.schemaSku && analyzed.schemaSku === p.sku) : false,
    };

    const checkKeys = Object.keys(checks);
    const failed = checkKeys.filter((k) => checks[k] !== true).map((k) => k.replace(/^check_/, ""));
    const scorePct = ((checkKeys.length - failed.length) / checkKeys.length) * 100;

    return {
      id: p.id,
      sku: p.sku,
      name: p.name,
      url_path: p.urlPath,
      origin_url: url,
      http_status: fetched.status,
      final_url: fetched.finalUrl,
      fetch_error: fetched.error,
      api_page_title_len: p.pageTitle.length,
      api_meta_desc_len: p.metaDescription.length,
      api_search_keywords_len: p.searchKeywords.length,
      render_title_len: analyzed ? analyzed.titleLen : 0,
      render_meta_desc_len: analyzed ? analyzed.metaDescriptionLen : 0,
      render_h1_count: analyzed ? analyzed.h1Count : 0,
      render_first_h1: analyzed ? analyzed.firstH1 : "",
      render_canonical: analyzed ? analyzed.canonical : "",
      jsonld_blocks: analyzed ? analyzed.jsonLdBlockCount : 0,
      jsonld_parsed_blocks: analyzed ? analyzed.parsedJsonLdCount : 0,
      jsonld_invalid_blocks: analyzed ? analyzed.invalidJsonLdCount : 0,
      schema_types: analyzed ? analyzed.schemaTypes.join("|") : "",
      product_id: analyzed ? analyzed.productId : "",
      offer_id: analyzed ? analyzed.offerId : "",
      offer_itemoffered_id: analyzed ? analyzed.offerItemOfferedId : "",
      offer_url: analyzed ? analyzed.offerUrl : "",
      offer_price_currency: analyzed ? analyzed.offerPriceCurrency : "",
      offer_availability: analyzed ? analyzed.offerAvailability : "",
      schema_sku: analyzed ? analyzed.schemaSku : "",
      failed_count: failed.length,
      failed_checks: failed.join(";"),
      score_pct: scorePct.toFixed(1),
      ...checks,
    };
  });

  const checkKeys = Object.keys(rows[0]).filter((k) => /^check_/.test(k));
  const checkLabels = {
    check_data_page_title_present: "API: Page title present",
    check_data_page_title_len_ok: "API: Page title length 35-65",
    check_data_meta_desc_present: "API: Meta description present",
    check_data_meta_desc_len_ok: "API: Meta description length 120-160",
    check_data_search_keywords_present: "API: Search keywords present",
    check_render_status_200: "Rendered page status is 200",
    check_render_title_present: "Rendered: title tag present",
    check_render_meta_desc_present: "Rendered: meta description present",
    check_render_meta_desc_len_ok: "Rendered: meta description length 120-160",
    check_render_canonical_present: "Rendered: canonical link present",
    check_render_h1_single: "Rendered: single H1",
    check_schema_jsonld_present: "Schema: JSON-LD block present",
    check_schema_jsonld_valid: "Schema: JSON-LD parses cleanly",
    check_schema_has_product: "Schema: Product type present",
    check_schema_has_offer: "Schema: Offer/AggregateOffer type present",
    check_schema_product_id_present: "Schema: Product @id present",
    check_schema_offer_id_present: "Schema: Offer @id present",
    check_schema_offer_itemoffered_links_product: "Schema: Offer itemOffered links Product @id",
    check_schema_offer_url_present: "Schema: Offer URL present",
    check_schema_offer_price_currency_present: "Schema: Offer priceCurrency present",
    check_schema_offer_availability_present: "Schema: Offer availability present",
    check_schema_sku_matches_product: "Schema: Product SKU matches API SKU",
  };

  const outJsonPath = path.resolve(scriptDir, opts.outJson);
  const outCsvPath = path.resolve(scriptDir, opts.outCsv);
  const outMdPath = path.resolve(scriptDir, opts.outMd);
  fs.mkdirSync(path.dirname(outJsonPath), { recursive: true });
  fs.writeFileSync(outJsonPath, `${JSON.stringify({ generated_at: new Date().toISOString(), origin: opts.origin, total: rows.length, rows }, null, 2)}\n`);
  writeCsv(outCsvPath, rows, checkKeys);

  writeMd(outMdPath, {
    runDate: formatDateLocal(),
    sourceJsonDisplay: path.relative(repoRoot, inputPath) || path.basename(inputPath),
    origin: opts.origin,
    total: rows.length,
    rows,
    checkKeys,
    checkLabels,
    outCsvDisplay: path.relative(repoRoot, outCsvPath) || path.basename(outCsvPath),
    outJsonDisplay: path.relative(repoRoot, outJsonPath) || path.basename(outJsonPath),
  });

  const allPass = rows.filter((r) => Number(r.failed_count) === 0).length;
  console.log(`Audit complete. Products: ${rows.length}`);
  console.log(`All checks pass: ${allPass}`);
  console.log(`CSV: ${outCsvPath}`);
  console.log(`JSON: ${outJsonPath}`);
  console.log(`MD: ${outMdPath}`);
}

main().catch((err) => {
  console.error(err.message || String(err));
  process.exit(1);
});
