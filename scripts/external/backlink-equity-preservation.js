#!/usr/bin/env node
/* eslint-disable no-console */

const path = require("path");
const {
  getArgValue,
  normalizePath,
  num,
  readCsvFile,
  readJsonFile,
  writeCsv,
  writeJson,
  writeText,
  todayIsoDate,
} = require("../seo/lib/audit-common");

const DEFAULTS = {
  localOrigin: "http://localhost:3000",
  outJson: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "17-backlink-equity.json"),
  outCsv: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "17-backlink-equity.csv"),
  outMd: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "17-backlink-equity.md"),
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };
  opts.backlinkJson = path.resolve(process.cwd(), getArgValue(args, "--backlink-json", ""));
  opts.redirectCsv = path.resolve(process.cwd(), getArgValue(args, "--redirect-csv", ""));
  opts.seoCsv = path.resolve(process.cwd(), getArgValue(args, "--seo-csv", ""));
  opts.localOrigin = String(getArgValue(args, "--local-origin", opts.localOrigin)).trim();
  opts.outJson = path.resolve(process.cwd(), getArgValue(args, "--out-json", opts.outJson));
  opts.outCsv = path.resolve(process.cwd(), getArgValue(args, "--out-csv", opts.outCsv));
  opts.outMd = path.resolve(process.cwd(), getArgValue(args, "--out-md", opts.outMd));
  return opts;
}

function toMd(summary, rows) {
  const lines = [];
  lines.push("# Backlink Equity Preservation");
  lines.push("");
  lines.push(`Generated: ${summary.generated_at}`);
  lines.push(`Rows: **${summary.row_count}**`);
  lines.push(`Weighted signal total: **${summary.total_weighted_signal.toFixed(2)}**`);
  lines.push(`Weighted signal at risk: **${summary.at_risk_weighted_signal.toFixed(2)}**`);
  lines.push(`At-risk ratio: **${(summary.at_risk_ratio * 100).toFixed(2)}%**`);
  lines.push("");
  lines.push("## Buckets");
  lines.push(`- preserved_exact: ${summary.bucket_counts.preserved_exact || 0}`);
  lines.push(`- preserved_redirected: ${summary.bucket_counts.preserved_redirected || 0}`);
  lines.push(`- at_risk: ${summary.bucket_counts.at_risk || 0}`);
  lines.push("");
  lines.push("## Top At-Risk Paths");
  lines.push("| Path | Weighted Signal | Ref Domains | Backlinks |");
  lines.push("|---|---:|---:|---:|");
  rows
    .filter((row) => row.preservation_bucket === "at_risk")
    .sort((a, b) => Number(b.weighted_signal) - Number(a.weighted_signal))
    .slice(0, 30)
    .forEach((row) => {
      lines.push(`| ${row.path} | ${row.weighted_signal} | ${row.referring_domains} | ${row.backlinks} |`);
    });
  lines.push("");
  return `${lines.join("\n")}\n`;
}

async function main() {
  const opts = parseArgs();
  if (!opts.backlinkJson || !opts.redirectCsv || !opts.seoCsv) {
    throw new Error("Missing required inputs: --backlink-json --redirect-csv --seo-csv");
  }

  const backlinkPayload = readJsonFile(opts.backlinkJson, { rows: [] });
  const backlinkRows = Array.isArray(backlinkPayload?.rows) ? backlinkPayload.rows : [];
  const redirectRows = readCsvFile(opts.redirectCsv);
  const seoRows = readCsvFile(opts.seoCsv);

  const localExistingPaths = new Set(
    seoRows
      .filter((row) => Number(row.local_status || 0) >= 200 && Number(row.local_status || 0) < 300)
      .map((row) => normalizePath(row.path || "/")),
  );
  const redirectMap = new Map(
    redirectRows.map((row) => [normalizePath(row.from_path || row.path || ""), normalizePath(row.to_path || "")]),
  );

  const rows = backlinkRows.map((row) => {
    const pathValue = normalizePath(row.path || row.source_url || row.url || "/");
    const referringDomains = num(row.referring_domains);
    const backlinks = num(row.backlinks);
    const weightedSignal = num(row.weighted_signal, referringDomains > 0 ? referringDomains : backlinks > 0 ? backlinks : 1);

    let bucket = "at_risk";
    let mappedTo = "";
    if (localExistingPaths.has(pathValue)) {
      bucket = "preserved_exact";
    } else if (redirectMap.has(pathValue)) {
      mappedTo = redirectMap.get(pathValue);
      if (mappedTo && localExistingPaths.has(mappedTo)) {
        bucket = "preserved_redirected";
      }
    }

    return {
      path: pathValue,
      source_url: row.source_url || row.url || "",
      mapped_to_path: mappedTo,
      referring_domains: referringDomains,
      backlinks,
      weighted_signal: weightedSignal,
      preservation_bucket: bucket,
      weighted_risk: bucket === "at_risk" ? weightedSignal : 0,
    };
  });

  const bucketCounts = rows.reduce((acc, row) => {
    const key = row.preservation_bucket;
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const totalWeightedSignal = rows.reduce((acc, row) => acc + num(row.weighted_signal), 0);
  const atRiskWeighted = rows.reduce((acc, row) => acc + num(row.weighted_risk), 0);

  const summary = {
    generated_at: new Date().toISOString(),
    row_count: rows.length,
    total_weighted_signal: totalWeightedSignal,
    at_risk_weighted_signal: atRiskWeighted,
    at_risk_ratio: totalWeightedSignal > 0 ? atRiskWeighted / totalWeightedSignal : 0,
    bucket_counts: bucketCounts,
  };

  writeCsv(opts.outCsv, rows);
  writeJson(opts.outJson, { summary, rows });
  writeText(opts.outMd, toMd(summary, rows));
  console.log(`Backlink equity CSV written: ${opts.outCsv}`);
  console.log(`Backlink equity JSON written: ${opts.outJson}`);
  console.log(`Backlink equity MD written: ${opts.outMd}`);
}

main().catch((err) => {
  console.error(err && err.stack ? err.stack : err);
  process.exit(1);
});
