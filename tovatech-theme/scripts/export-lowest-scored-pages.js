#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const DEFAULTS = {
  in: "../exports/live-vs-local-seo-aeo-comparison-2026-02-24.csv",
  outCsv: "../exports/lowest-scored-pages-2026-02-24.csv",
  outMd: "../../LOWEST-SCORED-PAGES-2026-02-24.md",
  limit: 20,
  includeUtility: false,
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };
  for (let i = 0; i < args.length; i += 1) {
    const a = args[i];
    if (a === "--in") {
      opts.in = args[i + 1];
      i += 1;
    } else if (a === "--out-csv") {
      opts.outCsv = args[i + 1];
      i += 1;
    } else if (a === "--out-md") {
      opts.outMd = args[i + 1];
      i += 1;
    } else if (a === "--limit") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n > 0) opts.limit = Math.floor(n);
      i += 1;
    } else if (a === "--include-utility") {
      opts.includeUtility = true;
    }
  }
  return opts;
}

function parseCsvLine(line) {
  const out = [];
  let cur = "";
  let q = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (q) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i += 1;
      } else if (ch === '"') {
        q = false;
      } else {
        cur += ch;
      }
    } else if (ch === ",") {
      out.push(cur);
      cur = "";
    } else if (ch === '"') {
      q = true;
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

function parseCsv(text) {
  const lines = text.split(/\r?\n/).filter((l) => l.trim() !== "");
  if (!lines.length) return [];
  const headers = parseCsvLine(lines[0]).map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const vals = parseCsvLine(line);
    const row = {};
    headers.forEach((h, i) => {
      row[h] = vals[i] ?? "";
    });
    return row;
  });
}

function csvEscape(v) {
  const s = String(v ?? "");
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function isUtilityPath(p) {
  return p === "/sitemap.php";
}

function buildIssues(row) {
  const issues = [];
  const titleLen = Number(row.local_title_len || 0);
  const metaLen = Number(row.local_meta_desc_len || 0);
  const h1Count = Number(row.local_h1_count || 0);
  const h2Count = Number(row.local_h2_count || 0);
  const jsonLdCount = Number(row.local_jsonld_blocks || 0);
  const schemaTypes = String(row.local_schema_types || "");

  if (!(titleLen >= 35 && titleLen <= 65)) issues.push(`title_len=${titleLen}`);
  if (!(metaLen >= 120 && metaLen <= 160)) issues.push(`meta_len=${metaLen}`);
  if (h1Count !== 1) issues.push(`h1_count=${h1Count}`);
  if (h2Count < 3) issues.push(`h2_count=${h2Count}`);
  if (jsonLdCount < 1) issues.push("jsonld=0");
  if (!schemaTypes.includes("FAQPage")) issues.push("no_faq_schema");
  return issues.join("; ");
}

function writeCsv(outPath, rows) {
  const headers = [
    "path",
    "local_total_score",
    "local_seo_score",
    "local_aeo_score",
    "match_type",
    "delta_total_score",
    "local_title_len",
    "local_meta_desc_len",
    "local_h1_count",
    "local_h2_count",
    "local_jsonld_blocks",
    "issues",
    "local_first_h1",
  ];
  const out = [headers.join(",")];
  for (const row of rows) {
    out.push(headers.map((h) => csvEscape(row[h])).join(","));
  }
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${out.join("\n")}\n`);
}

function writeMd(outPath, rows, limit, sourcePath, includeUtility) {
  const top = rows.slice(0, limit);
  const lines = [];
  lines.push("# Lowest Scored Pages (New Site)");
  lines.push("");
  lines.push("Date: 2026-02-24");
  lines.push(`Source: \`${sourcePath}\``);
  lines.push(
    `Scope: local/new-site pages with \`local_status=200\`, ranked by \`local_total_score\` ascending${
      includeUtility ? "" : " (utility paths excluded)"
    }.`,
  );
  lines.push("");
  lines.push(`Total pages ranked: ${rows.length}`);
  lines.push("");
  lines.push(`## Bottom ${Math.min(limit, rows.length)}`);
  lines.push("| Rank | Path | Total | SEO | AEO | Key Issues |");
  lines.push("|---|---|---:|---:|---:|---|");
  top.forEach((row, idx) => {
    lines.push(
      `| ${idx + 1} | \`${row.path}\` | ${row.local_total_score} | ${row.local_seo_score} | ${row.local_aeo_score} | ${row.issues || "none"} |`,
    );
  });
  fs.writeFileSync(outPath, `${lines.join("\n")}\n`);
}

function main() {
  const opts = parseArgs();
  const inPath = path.resolve(__dirname, opts.in);
  const outCsvPath = path.resolve(__dirname, opts.outCsv);
  const outMdPath = path.resolve(__dirname, opts.outMd);

  if (!fs.existsSync(inPath)) {
    throw new Error(`Input CSV not found: ${inPath}`);
  }

  const rows = parseCsv(fs.readFileSync(inPath, "utf8"))
    .filter((r) => String(r.local_status) === "200")
    .filter((r) => (opts.includeUtility ? true : !isUtilityPath(String(r.path || ""))))
    .map((r) => ({
      path: r.path,
      local_total_score: Number(r.local_total_score || 0),
      local_seo_score: Number(r.local_seo_score || 0),
      local_aeo_score: Number(r.local_aeo_score || 0),
      match_type: r.match_type,
      delta_total_score: r.delta_total_score,
      local_title_len: Number(r.local_title_len || 0),
      local_meta_desc_len: Number(r.local_meta_desc_len || 0),
      local_h1_count: Number(r.local_h1_count || 0),
      local_h2_count: Number(r.local_h2_count || 0),
      local_jsonld_blocks: Number(r.local_jsonld_blocks || 0),
      issues: buildIssues(r),
      local_first_h1: r.local_first_h1,
    }))
    .sort((a, b) => a.local_total_score - b.local_total_score || a.path.localeCompare(b.path));

  writeCsv(outCsvPath, rows);
  writeMd(outMdPath, rows, opts.limit, opts.in, opts.includeUtility);

  console.log(`Wrote ${outCsvPath} (${rows.length} rows).`);
  console.log(`Wrote ${outMdPath}.`);
}

try {
  main();
} catch (err) {
  console.error("Error:", err.message);
  process.exit(1);
}
