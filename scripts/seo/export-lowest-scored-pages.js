#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const DEFAULTS = {
  in: "../../exports/live-vs-local-seo-aeo-comparison-2026-02-24.csv",
  outCsv: "../../exports/lowest-scored-pages-2026-02-24.csv",
  outMd: "../../reports/seo/LOWEST-SCORED-PAGES-2026-02-24.md",
  limit: 20,
  includeUtility: false,
};

const NEW_SITE_TO_LIVE_PATH_MAP = {
  "/flammable-solvent-cleaning/sol-xp/":
    "/ultrasonic-cleaners/tovatech-sol-xp-series-explosion-proof-ultrasonic-cleaner/",
  "/flammable-solvent-cleaning/elmasolvex/":
    "/ultrasonic-cleaners/elmasolvex-va-explosion-proof-tabletop-ultrasonic-cleaner/",
  "/learning-center/glossary/": "/learning-center/ultrasonic-cleaner-copy/",
  "/learning-center/ultrasonic-cleaners-faq/": "/ultrasonic-cleaners/faqs/",
  "/learning-center/video-tutorials/": "/learning-center/ultrasonic-cleaner/",
  "/clearance-units/": "/discount-ultrasonic-cleaners/",
  "/contact-us/": "/contact/",
  "/elmasonic/": "/ultrasonic-cleaners/about-elma-ultrasonic/",
};

const EXPECTED_NEW_ONLY_PATHS = new Set([
  "/industries/",
  "/aerospace/",
  "/automotive-industry/",
  "/electronics-industry/",
  "/firearms-industry/",
  "/industrial-mro/",
  "/laboratory-industry/",
  "/medical-device-manufacturing-industry/",
  "/medical-instrument-cleaning/",
  "/optics-industry/",
  "/pharmaceutical-and-biotech/",
  "/plastics-injection-molding-industry/",
  "/precision-machining-and-tooling/",
  "/tovatech/",
  "/crest/",
  "/l-r/",
  "/sonicator/",
]);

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

function normalizePath(rawPath) {
  if (!rawPath) return "/";
  let p = String(rawPath).trim();
  if (!p.startsWith("/")) p = `/${p}`;
  p = p.replace(/\/{2,}/g, "/");
  if (p.length > 1 && !p.endsWith("/")) p += "/";
  return p;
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

function getComparisonContext(row) {
  const matchType = String(row.match_type || "");
  if (matchType === "exact") return "exact";
  if (matchType === "mapped") return "mapped";
  if (EXPECTED_NEW_ONLY_PATHS.has(normalizePath(row.path))) return "new-only";
  return "no-live-match";
}

function getLiveEquivalentPath(pathName) {
  return NEW_SITE_TO_LIVE_PATH_MAP[normalizePath(pathName)] || "";
}

function writeCsv(outPath, rows) {
  const headers = [
    "path",
    "local_total_score",
    "local_seo_score",
    "local_aeo_score",
    "match_type",
    "comparison_context",
    "live_equivalent_path",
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
  const expectedNewOnly = rows.filter((r) => r.comparison_context === "new-only");
  const noLiveMatch = rows.filter((r) => r.comparison_context === "no-live-match");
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
  lines.push("| Rank | Path | Total | SEO | AEO | Comparison | Live Equivalent | Key Issues |");
  lines.push("|---|---|---:|---:|---:|---|---|---|");
  top.forEach((row, idx) => {
    const liveEquivalent = row.live_equivalent_path ? `\`${row.live_equivalent_path}\`` : "-";
    lines.push(
      `| ${idx + 1} | \`${row.path}\` | ${row.local_total_score} | ${row.local_seo_score} | ${row.local_aeo_score} | ${row.comparison_context} | ${liveEquivalent} | ${row.issues || "none"} |`,
    );
  });
  lines.push("");
  lines.push("## Context Legend");
  lines.push("- `exact`: Same path exists on live site.");
  lines.push("- `mapped`: Compared to a mapped or similarity-matched live URL.");
  lines.push("- `new-only`: Intentionally new page with no live equivalent.");
  lines.push("- `no-live-match`: No live match and not currently marked as expected new-only.");
  lines.push("");
  lines.push("## Expected New-Only Paths In Ranked Set");
  if (!expectedNewOnly.length) {
    lines.push("- None.");
  } else {
    for (const row of expectedNewOnly) {
      lines.push(`- \`${row.path}\` (score ${row.local_total_score})`);
    }
  }
  lines.push("");
  lines.push("## Unmatched Paths To Review");
  if (!noLiveMatch.length) {
    lines.push("- None.");
  } else {
    for (const row of noLiveMatch) {
      lines.push(`- \`${row.path}\` (score ${row.local_total_score})`);
    }
  }
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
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
      comparison_context: getComparisonContext(r),
      live_equivalent_path: getLiveEquivalentPath(r.path),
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
