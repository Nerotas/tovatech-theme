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
  const date = formatDateLocal();
  const opts = {
    in: "",
    outCsv: `../../exports/product-channel-remediation-backlog-${date}.csv`,
    outMd: `../../reports/products/PRODUCT-CHANNEL-REMEDIATION-PLAN-${date}.md`,
    expected404: "../config/expected-404-products.json",
  };
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i += 1) {
    const a = args[i];
    if (a === "--in") {
      opts.in = args[i + 1] || "";
      i += 1;
    } else if (a === "--out-csv") {
      opts.outCsv = args[i + 1] || opts.outCsv;
      i += 1;
    } else if (a === "--out-md") {
      opts.outMd = args[i + 1] || opts.outMd;
      i += 1;
    } else if (a === "--expected-404") {
      opts.expected404 = args[i + 1] || opts.expected404;
      i += 1;
    }
  }
  return opts;
}

function latestAuditJson(exportsDir) {
  if (!fs.existsSync(exportsDir)) return "";
  const files = fs
    .readdirSync(exportsDir)
    .filter((f) => /^product-channel-audit-\d{4}-\d{2}-\d{2}\.json$/i.test(f))
    .sort();
  if (!files.length) return "";
  return path.join(exportsDir, files[files.length - 1]);
}

function csvEscape(v) {
  const s = String(v ?? "");
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function normalizePath(rawPath) {
  if (!rawPath) return "/";
  let p = String(rawPath).trim();
  if (!p.startsWith("/")) p = `/${p}`;
  p = p.replace(/\/{2,}/g, "/");
  if (p.length > 1 && !p.endsWith("/")) p += "/";
  return p;
}

function normalizeSku(rawSku) {
  return String(rawSku || "").trim();
}

function loadExpected404List(configPath) {
  if (!configPath || !fs.existsSync(configPath)) {
    return { skuSet: new Set(), pathSet: new Set(), byKey: new Map() };
  }

  const parsed = JSON.parse(fs.readFileSync(configPath, "utf8"));
  const list = [];

  if (Array.isArray(parsed)) {
    for (const item of parsed) list.push(item);
  } else if (parsed && typeof parsed === "object") {
    if (Array.isArray(parsed.products)) {
      for (const item of parsed.products) list.push(item);
    }
    if (Array.isArray(parsed.skus)) {
      for (const sku of parsed.skus) list.push({ sku });
    }
    if (Array.isArray(parsed.paths)) {
      for (const pathValue of parsed.paths) list.push({ path: pathValue });
    }
  }

  const skuSet = new Set();
  const pathSet = new Set();
  const byKey = new Map();

  for (const item of list) {
    if (!item || typeof item !== "object") continue;
    const sku = normalizeSku(item.sku);
    const pathValue = normalizePath(item.path || item.url_path || item.urlPath || "");
    const reason = String(item.reason || "Retired product: keep 404 response.").trim();

    const keys = [];
    if (sku) {
      skuSet.add(sku);
      keys.push(`sku:${sku}`);
    }
    if (pathValue && pathValue !== "/") {
      pathSet.add(pathValue);
      keys.push(`path:${pathValue}`);
    }
    for (const key of keys) byKey.set(key, reason);
  }

  return { skuSet, pathSet, byKey };
}

function classify(row, expected404Lookup) {
  const tags = [];
  const actions = [];
  let priority = "P3";
  const sku = normalizeSku(row.sku);
  const pathValue = normalizePath(row.url_path);
  const isExpected404 =
    Number(row.http_status) !== 200 &&
    (
      expected404Lookup.skuSet.has(sku) ||
      expected404Lookup.pathSet.has(pathValue)
    );

  if (isExpected404) {
    const reason =
      expected404Lookup.byKey.get(`sku:${sku}`) ||
      expected404Lookup.byKey.get(`path:${pathValue}`) ||
      "Retired product: keep 404 response.";
    return {
      priority: "P3",
      expected_404: true,
      expected_404_reason: reason,
      issue_tags: "expected-404-retired-product",
      recommended_action:
        "No restore needed. Keep 404. Ensure URL is removed from channel listings, internal links, and sitemap.",
    };
  }

  if (Number(row.http_status) !== 200) {
    priority = "P0";
    tags.push("broken-page");
    actions.push("Restore product page (200) or update product custom URL + redirect.");
  }

  const titleLen = Number(row.api_page_title_len || 0);
  const metaLen = Number(row.api_meta_desc_len || 0);

  const titleBad = row.check_data_page_title_len_ok !== true;
  const metaBad = row.check_data_meta_desc_len_ok !== true;

  if (metaBad && priority !== "P0") priority = "P1";
  if (titleBad && priority === "P3") priority = "P2";

  if (titleBad) {
    if (titleLen < 35) tags.push("title-too-short");
    else if (titleLen > 65) tags.push("title-too-long");
    else tags.push("title-format");
    actions.push("Rewrite page title to 35-65 chars with primary query + model identifier.");
  }

  if (metaBad) {
    if (metaLen < 120) tags.push("meta-too-short");
    else if (metaLen > 160) tags.push("meta-too-long");
    else tags.push("meta-format");
    actions.push("Rewrite meta description to 120-160 chars with use-case + differentiator + CTA.");
  }

  if (row.check_schema_product_id_present !== true) {
    if (priority === "P3") priority = "P2";
    tags.push("missing-product-id");
    actions.push("Add Product @id.");
  }
  if (row.check_schema_offer_id_present !== true) {
    if (priority === "P3") priority = "P2";
    tags.push("missing-offer-id");
    actions.push("Add Offer @id.");
  }
  if (row.check_schema_offer_itemoffered_links_product !== true) {
    if (priority === "P3") priority = "P2";
    tags.push("offer-product-link");
    actions.push("Link Offer.itemOffered to Product @id.");
  }

  if (!tags.length) {
    tags.push("no-issue");
    actions.push("No remediation needed.");
  }

  return {
    priority,
    expected_404: false,
    expected_404_reason: "",
    issue_tags: tags.join("|"),
    recommended_action: actions.join(" "),
  };
}

function main() {
  const opts = parseArgs();
  const scriptDir = __dirname;
  const repoRoot = path.resolve(scriptDir, "..", "..");
  const exportsDir = path.resolve(scriptDir, "../../exports");
  const expected404Path = path.resolve(scriptDir, opts.expected404);

  const inPath = opts.in ? path.resolve(scriptDir, opts.in) : latestAuditJson(exportsDir);
  if (!inPath || !fs.existsSync(inPath)) {
    throw new Error("Could not find audit JSON. Run product audit first or provide --in.");
  }

  const parsed = JSON.parse(fs.readFileSync(inPath, "utf8"));
  const rows = Array.isArray(parsed.rows) ? parsed.rows : [];
  if (!rows.length) throw new Error(`No rows in ${inPath}`);
  const expected404Lookup = loadExpected404List(expected404Path);

  const classifiedRows = rows.map((r) => ({ ...r, ...classify(r, expected404Lookup) }));
  const expected404Rows = classifiedRows.filter((r) => r.expected_404 === true);

  const backlog = classifiedRows
    .filter((r) => r.issue_tags !== "no-issue" && r.expected_404 !== true)
    .sort((a, b) => {
      const order = { P0: 0, P1: 1, P2: 2, P3: 3 };
      const d = (order[a.priority] ?? 9) - (order[b.priority] ?? 9);
      if (d !== 0) return d;
      const fc = Number(b.failed_count) - Number(a.failed_count);
      if (fc !== 0) return fc;
      return String(a.url_path).localeCompare(String(b.url_path));
    });

  const outCsvPath = path.resolve(scriptDir, opts.outCsv);
  const outMdPath = path.resolve(scriptDir, opts.outMd);

  fs.mkdirSync(path.dirname(outCsvPath), { recursive: true });
  const csvHeaders = [
    "priority",
    "id",
    "sku",
    "name",
    "url_path",
    "http_status",
    "api_page_title_len",
    "api_meta_desc_len",
    "render_meta_desc_len",
    "failed_count",
    "issue_tags",
    "failed_checks",
    "recommended_action",
  ];
  const csvLines = [csvHeaders.join(",")];
  for (const r of backlog) {
    csvLines.push(
      csvHeaders
        .map((h) =>
          csvEscape(
            {
              priority: r.priority,
              id: r.id,
              sku: r.sku,
              name: r.name,
              url_path: r.url_path,
              http_status: r.http_status,
              api_page_title_len: r.api_page_title_len,
              api_meta_desc_len: r.api_meta_desc_len,
              render_meta_desc_len: r.render_meta_desc_len,
              failed_count: r.failed_count,
              issue_tags: r.issue_tags,
              failed_checks: r.failed_checks,
              recommended_action: r.recommended_action,
            }[h],
          ),
        )
        .join(","),
    );
  }
  fs.writeFileSync(outCsvPath, `${csvLines.join("\n")}\n`);

  const total = rows.length;
  const withIssues = backlog.length;
  const p0 = backlog.filter((r) => r.priority === "P0");
  const p1 = backlog.filter((r) => r.priority === "P1");
  const p2 = backlog.filter((r) => r.priority === "P2");
  const titleTooLong = backlog.filter((r) => r.issue_tags.includes("title-too-long")).length;
  const titleTooShort = backlog.filter((r) => r.issue_tags.includes("title-too-short")).length;
  const metaTooLong = backlog.filter((r) => r.issue_tags.includes("meta-too-long")).length;
  const metaTooShort = backlog.filter((r) => r.issue_tags.includes("meta-too-short")).length;

  const lines = [];
  lines.push("# Product Channel Remediation Plan");
  lines.push("");
  lines.push(`Date: ${formatDateLocal()}`);
  lines.push(
    `Source audit: \`${path.relative(repoRoot, inPath) || path.basename(inPath)}\``,
  );
  lines.push("");
  lines.push("## Prioritized Summary");
  lines.push(`- Products audited: **${total}**`);
  lines.push(`- Products needing remediation: **${withIssues}**`);
  lines.push(
    `- Expected 404 retirements (excluded from remediation): **${expected404Rows.length}**`,
  );
  lines.push(`- P0 (broken pages): **${p0.length}**`);
  lines.push(`- P1 (meta description length): **${p1.length}**`);
  lines.push(`- P2 (title length + schema linkage): **${p2.length}**`);
  lines.push("");
  lines.push("## Issue Mix");
  lines.push(`- Title too long (>65): **${titleTooLong}**`);
  lines.push(`- Title too short (<35): **${titleTooShort}**`);
  lines.push(`- Meta too long (>160): **${metaTooLong}**`);
  lines.push(`- Meta too short (<120): **${metaTooShort}**`);
  lines.push("");
  lines.push("## P0 Fix First");
  if (!p0.length) {
    lines.push("- None.");
  } else {
    lines.push("| SKU | Path | HTTP | Required Action |");
    lines.push("|---|---|---:|---|");
    for (const r of p0) {
      lines.push(
        `| \`${r.sku}\` | \`${r.url_path}\` | ${r.http_status} | Restore product URL (200) and ensure canonical + Product/Offer schema render. |`,
      );
    }
  }
  lines.push("");
  lines.push("## Expected 404 Retired Products (No Restore Needed)");
  if (!expected404Rows.length) {
    lines.push("- None.");
  } else {
    lines.push("| SKU | Path | HTTP | Reason |");
    lines.push("|---|---|---:|---|");
    for (const r of expected404Rows) {
      lines.push(
        `| \`${r.sku}\` | \`${r.url_path}\` | ${r.http_status} | ${r.expected_404_reason} |`,
      );
    }
  }
  lines.push("");
  lines.push("## P1 Remediation Batch Rules");
  lines.push("- Rewrite meta descriptions to 120-160 characters.");
  lines.push("- Include model identifier + use-case + one differentiator.");
  lines.push("- Avoid duplicate phrasing across accessory families.");
  lines.push("");
  lines.push("## P2 Remediation Batch Rules");
  lines.push("- Rewrite page titles to 35-65 characters.");
  lines.push("- Keep brand/model token near the front.");
  lines.push("- Avoid repeated suffix padding.");
  lines.push("");
  lines.push("## Artifacts");
  lines.push(
    `- Backlog CSV: \`${path.relative(repoRoot, outCsvPath) || path.basename(outCsvPath)}\``,
  );
  lines.push("");
  lines.push("## Execution Sequence");
  lines.push("1. Keep expected retired URLs at 404 and remove them from channel listings/sitemaps.");
  lines.push("2. Fix any remaining P0 broken paths.");
  lines.push("3. Apply P1 meta description rewrites in bulk.");
  lines.push("4. Apply P2 title rewrites in bulk.");
  lines.push("5. Rerun channel product audit and confirm pass-rate lift.");

  fs.writeFileSync(outMdPath, `${lines.join("\n")}\n`);

  console.log(`Remediation items: ${withIssues}`);
  console.log(`P0: ${p0.length}, P1: ${p1.length}, P2: ${p2.length}`);
  console.log(`CSV: ${outCsvPath}`);
  console.log(`MD: ${outMdPath}`);
}

try {
  main();
} catch (err) {
  console.error(err.message || String(err));
  process.exit(1);
}
