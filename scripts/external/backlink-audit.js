#!/usr/bin/env node
/* eslint-disable no-console */

const fs = require("fs");
const path = require("path");
const {
  getArgValue,
  normalizePath,
  readCsvFile,
  writeCsv,
  writeJson,
  todayIsoDate,
} = require("../seo/lib/audit-common");

const DEFAULTS = {
  inCsv: "",
  outJson: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "17-backlink-source.json"),
  outCsv: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "17-backlink-source.csv"),
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };
  opts.inCsv = String(getArgValue(args, "--in-csv", opts.inCsv)).trim();
  opts.outJson = path.resolve(process.cwd(), getArgValue(args, "--out-json", opts.outJson));
  opts.outCsv = path.resolve(process.cwd(), getArgValue(args, "--out-csv", opts.outCsv));
  return opts;
}

function normalizeBacklinkCsvRows(rows) {
  const pathCandidates = ["path", "url", "target_url", "target", "page"];
  const refDomainCandidates = ["referring_domains", "ref_domains", "domains", "refdomains"];
  const backlinkCandidates = ["backlinks", "links", "backlink_count", "ref_links"];
  const sourceCandidates = ["source", "provider", "tool"];

  return rows.map((row) => {
    const pathRaw = pathCandidates.map((key) => row[key]).find((value) => String(value || "").trim().length > 0) || "";
    const refDomainsRaw =
      refDomainCandidates.map((key) => row[key]).find((value) => String(value || "").trim().length > 0) || "0";
    const backlinksRaw =
      backlinkCandidates.map((key) => row[key]).find((value) => String(value || "").trim().length > 0) || "0";
    const sourceRaw = sourceCandidates.map((key) => row[key]).find((value) => String(value || "").trim().length > 0) || "csv";

    const normalizedPath = /^https?:\/\//i.test(String(pathRaw))
      ? normalizePath(new URL(String(pathRaw)).pathname)
      : normalizePath(pathRaw);
    const referringDomains = Number(refDomainsRaw) || 0;
    const backlinks = Number(backlinksRaw) || 0;
    const weightedSignal = referringDomains > 0 ? referringDomains : backlinks > 0 ? backlinks : 1;

    return {
      path: normalizedPath,
      source_url: String(pathRaw || ""),
      referring_domains: referringDomains,
      backlinks,
      weighted_signal: weightedSignal,
      provider: String(sourceRaw || "csv"),
    };
  });
}

function main() {
  const opts = parseArgs();
  const rows = [];
  const notes = [];

  if (opts.inCsv) {
    const inCsvPath = path.resolve(process.cwd(), opts.inCsv);
    if (!fs.existsSync(inCsvPath)) {
      throw new Error(`Backlink CSV not found: ${inCsvPath}`);
    }
    const parsed = readCsvFile(inCsvPath);
    rows.push(...normalizeBacklinkCsvRows(parsed));
    notes.push(`Loaded backlink rows from --in-csv (${inCsvPath}).`);
  } else if (process.env.AHREFS_API_KEY || process.env.SEMRUSH_API_KEY || process.env.MOZ_ACCESS_ID) {
    notes.push(
      "Provider credentials were detected, but provider API adapters are not configured in this script yet. Use --in-csv export for now.",
    );
  } else {
    notes.push("No backlink input source provided.");
  }

  const summary = {
    generated_at: new Date().toISOString(),
    row_count: rows.length,
    total_weighted_signal: rows.reduce((acc, row) => acc + Number(row.weighted_signal || 0), 0),
    notes,
  };

  writeCsv(opts.outCsv, rows);
  writeJson(opts.outJson, { summary, rows });
  console.log(`Backlink source CSV written: ${opts.outCsv}`);
  console.log(`Backlink source JSON written: ${opts.outJson}`);
}

main();
