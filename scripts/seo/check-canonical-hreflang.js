#!/usr/bin/env node
/* eslint-disable no-console */

const path = require("path");
const {
  getArgValue,
  normalizePath,
  pickTopRowsByScore,
  readCsvFile,
  writeCsv,
  writeJson,
  writeText,
  todayIsoDate,
} = require("./lib/audit-common");

const DEFAULTS = {
  localOrigin: "http://localhost:3000",
  liveOrigin: "https://tovatech.com",
  samplePages: 30,
  outJson: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "11-canonical-hreflang.json"),
  outCsv: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "11-canonical-hreflang.csv"),
  outMd: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "11-canonical-hreflang.md"),
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };
  opts.seoCsv = path.resolve(process.cwd(), getArgValue(args, "--seo-csv", ""));
  opts.localOrigin = String(getArgValue(args, "--local-origin", opts.localOrigin)).trim();
  opts.liveOrigin = String(getArgValue(args, "--live-origin", opts.liveOrigin)).trim();
  opts.outJson = path.resolve(process.cwd(), getArgValue(args, "--out-json", opts.outJson));
  opts.outCsv = path.resolve(process.cwd(), getArgValue(args, "--out-csv", opts.outCsv));
  opts.outMd = path.resolve(process.cwd(), getArgValue(args, "--out-md", opts.outMd));
  const samplePages = Number(getArgValue(args, "--sample-pages", opts.samplePages));
  if (Number.isFinite(samplePages) && samplePages > 0) opts.samplePages = Math.floor(samplePages);
  return opts;
}

function extractCanonical(html) {
  const re1 = /<link\b[^>]*rel=["'][^"']*canonical[^"']*["'][^>]*href=["']([^"']+)["'][^>]*>/i;
  const re2 = /<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["'][^"']*canonical[^"']*["'][^>]*>/i;
  const m1 = String(html || "").match(re1);
  const m2 = String(html || "").match(re2);
  return (m1 && m1[1]) || (m2 && m2[1]) || "";
}

function extractHreflangLinks(html) {
  const re = /<link\b[^>]*rel=["'][^"']*alternate[^"']*["'][^>]*hreflang=["']([^"']+)["'][^>]*href=["']([^"']+)["'][^>]*>/gi;
  const out = [];
  let m = re.exec(String(html || ""));
  while (m) {
    out.push({ hreflang: String(m[1] || "").trim(), href: String(m[2] || "").trim() });
    m = re.exec(String(html || ""));
  }
  return out;
}

function looksValidHreflang(value) {
  if (!value) return false;
  if (value.toLowerCase() === "x-default") return true;
  return /^[a-z]{2,3}(-[a-z0-9]{2,8})?$/i.test(value);
}

function toMd(summary) {
  const lines = [];
  lines.push("# Canonical / hreflang Audit");
  lines.push("");
  lines.push(`Generated: ${summary.generated_at}`);
  lines.push(`Rows scanned: **${summary.rows_scanned}**`);
  lines.push(`Missing canonical: **${summary.missing_canonical}**`);
  lines.push(`Canonical non-self rows: **${summary.canonical_non_self}**`);
  lines.push(`Rows with invalid hreflang values: **${summary.invalid_hreflang_rows}**`);
  lines.push("");
  return `${lines.join("\n")}\n`;
}

async function main() {
  const opts = parseArgs();
  if (!opts.seoCsv) throw new Error("Missing --seo-csv.");

  const seedRows = readCsvFile(opts.seoCsv);
  const samplePaths = [...new Set(
    pickTopRowsByScore(seedRows, { limit: opts.samplePages }).map((row) => normalizePath(row.path || "/")),
  )];
  const targets = [
    { scope: "local", origin: opts.localOrigin },
    { scope: "live", origin: opts.liveOrigin },
  ];

  const rows = [];
  for (const pagePath of samplePaths) {
    for (const target of targets) {
      const url = new URL(pagePath, target.origin).toString();
      try {
        const response = await fetch(url, { redirect: "follow" });
        const html = await response.text();
        const canonical = extractCanonical(html);
        const canonicalResolved = canonical ? new URL(canonical, response.url || url).toString() : "";
        const canonicalPath = canonicalResolved ? normalizePath(new URL(canonicalResolved).pathname) : "";
        const finalPath = normalizePath(new URL(response.url || url).pathname);
        const hreflangLinks = extractHreflangLinks(html);
        const invalidHreflangs = hreflangLinks.filter((entry) => !looksValidHreflang(entry.hreflang));

        rows.push({
          scope: target.scope,
          path: pagePath,
          url,
          status_code: response.status,
          has_canonical: canonical ? "yes" : "no",
          canonical,
          canonical_resolved: canonicalResolved,
          canonical_self: canonicalPath && canonicalPath === finalPath ? "yes" : "no",
          hreflang_count: hreflangLinks.length,
          invalid_hreflang_count: invalidHreflangs.length,
          final_url: response.url || url,
          error: "",
        });
      } catch (err) {
        rows.push({
          scope: target.scope,
          path: pagePath,
          url,
          status_code: "",
          has_canonical: "no",
          canonical: "",
          canonical_resolved: "",
          canonical_self: "no",
          hreflang_count: 0,
          invalid_hreflang_count: 0,
          final_url: "",
          error: err && err.message ? err.message : String(err),
        });
      }
    }
  }

  const summary = {
    generated_at: new Date().toISOString(),
    rows_scanned: rows.length,
    missing_canonical: rows.filter((row) => row.has_canonical !== "yes").length,
    canonical_non_self: rows.filter((row) => row.has_canonical === "yes" && row.canonical_self !== "yes").length,
    invalid_hreflang_rows: rows.filter((row) => Number(row.invalid_hreflang_count) > 0).length,
    failed_rows: rows.filter((row) => String(row.error || "").length > 0).length,
  };

  writeCsv(opts.outCsv, rows);
  writeJson(opts.outJson, { summary, rows });
  writeText(opts.outMd, toMd(summary));
  console.log(`Canonical/hreflang CSV written: ${opts.outCsv}`);
  console.log(`Canonical/hreflang JSON written: ${opts.outJson}`);
  console.log(`Canonical/hreflang MD written: ${opts.outMd}`);
}

main().catch((err) => {
  console.error(err && err.stack ? err.stack : err);
  process.exit(1);
});
