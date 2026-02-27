#!/usr/bin/env node
/* eslint-disable no-console */

const fs = require("fs");
const path = require("path");

const today = new Date().toISOString().slice(0, 10);

const DEFAULTS = {
  redirectCsv: `../../exports/url-redirect-map-${today}.csv`,
  retiredCsv: `../../exports/url-retired-410-${today}.csv`,
  newOrigin: "http://localhost:3000",
  timeoutMs: 20000,
  concurrency: 8,
  checkDestinations: true,
  outJson: `../../exports/url-redirect-validation-${today}.json`,
  outMd: `../../reports/launch/REDIRECT-VALIDATION-${today}.md`,
  failOnError: false,
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--redirect-csv") {
      opts.redirectCsv = String(args[i + 1] || opts.redirectCsv).trim();
      i += 1;
    } else if (arg === "--retired-csv") {
      opts.retiredCsv = String(args[i + 1] || opts.retiredCsv).trim();
      i += 1;
    } else if (arg === "--new-origin") {
      opts.newOrigin = String(args[i + 1] || opts.newOrigin).trim();
      i += 1;
    } else if (arg === "--timeout-ms") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n > 0) opts.timeoutMs = Math.floor(n);
      i += 1;
    } else if (arg === "--concurrency") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n > 0) opts.concurrency = Math.floor(n);
      i += 1;
    } else if (arg === "--skip-destination-check") {
      opts.checkDestinations = false;
    } else if (arg === "--out-json") {
      opts.outJson = String(args[i + 1] || opts.outJson).trim();
      i += 1;
    } else if (arg === "--out-md") {
      opts.outMd = String(args[i + 1] || opts.outMd).trim();
      i += 1;
    } else if (arg === "--fail-on-error") {
      opts.failOnError = true;
    }
  }
  return opts;
}

function resolveCliPath(rawPath) {
  if (!rawPath) return "";
  if (path.isAbsolute(rawPath)) return rawPath;
  if (rawPath.startsWith("./") || rawPath.startsWith("../")) return path.resolve(__dirname, rawPath);
  return path.resolve(process.cwd(), rawPath);
}

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function normalizePath(rawPath) {
  let p = String(rawPath || "").trim();
  if (!p) return "/";
  try {
    if (/^https?:\/\//i.test(p)) p = new URL(p).pathname;
  } catch (err) {
    // keep string
  }
  if (!p.startsWith("/")) p = `/${p}`;
  p = p.replace(/\/{2,}/g, "/");
  if (p.length > 1 && !p.endsWith("/") && !/\.[a-z0-9]{2,5}$/i.test(p) && !p.endsWith(".php")) p = `${p}/`;
  return p;
}

function parseCsvLine(line) {
  const out = [];
  let cur = "";
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i += 1;
      } else if (ch === '"') {
        quoted = false;
      } else {
        cur += ch;
      }
    } else if (ch === ",") {
      out.push(cur);
      cur = "";
    } else if (ch === '"') {
      quoted = true;
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

function parseCsv(text) {
  const lines = String(text || "")
    .split(/\r?\n/)
    .filter((line) => line.trim().length > 0);
  if (!lines.length) return [];
  const headers = parseCsvLine(lines[0]).map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const values = parseCsvLine(line);
    const row = {};
    headers.forEach((h, i) => {
      row[h] = values[i] ?? "";
    });
    return row;
  });
}

async function asyncPool(concurrency, items, worker) {
  if (!items.length) return [];
  const results = new Array(items.length);
  let cursor = 0;

  async function runWorker() {
    // eslint-disable-next-line no-constant-condition
    while (true) {
      const i = cursor;
      cursor += 1;
      if (i >= items.length) return;
      // eslint-disable-next-line no-await-in-loop
      results[i] = await worker(items[i], i);
    }
  }

  const workers = [];
  const n = Math.min(Math.max(1, concurrency), items.length);
  for (let i = 0; i < n; i += 1) workers.push(runWorker());
  await Promise.all(workers);
  return results;
}

function detectCycles(rows) {
  const graph = new Map();
  rows.forEach((row) => {
    graph.set(normalizePath(row.from_path), normalizePath(row.to_path));
  });
  const state = new Map();
  let cycleCount = 0;

  function visit(node) {
    const cur = state.get(node) || 0;
    if (cur === 1) {
      cycleCount += 1;
      return;
    }
    if (cur === 2) return;
    state.set(node, 1);
    const next = graph.get(node);
    if (next && graph.has(next)) visit(next);
    state.set(node, 2);
  }

  for (const node of graph.keys()) visit(node);
  return cycleCount;
}

async function fetchStatus(url, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: { "User-Agent": "TovatechRedirectValidator/1.0" },
    });
    return response.status;
  } catch (err) {
    return 0;
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const opts = parseArgs();
  const redirectCsvPath = resolveCliPath(opts.redirectCsv);
  const retiredCsvPath = resolveCliPath(opts.retiredCsv);
  const outJsonPath = resolveCliPath(opts.outJson);
  const outMdPath = resolveCliPath(opts.outMd);

  if (!fs.existsSync(redirectCsvPath)) {
    throw new Error(`Redirect CSV not found: ${redirectCsvPath}`);
  }

  const redirectRows = parseCsv(fs.readFileSync(redirectCsvPath, "utf8")).map((row) => ({
    from_path: normalizePath(row.from_path),
    to_path: normalizePath(row.to_path),
    status_code: String(row.status_code || "301"),
    reason: String(row.reason || ""),
    source: String(row.source || ""),
  }));

  const retiredRows = fs.existsSync(retiredCsvPath)
    ? parseCsv(fs.readFileSync(retiredCsvPath, "utf8")).map((row) => ({
        path: normalizePath(row.path),
        internal_links_found: Number(row.internal_links_found || 0),
      }))
    : [];

  const byFrom = new Map();
  const conflicts = [];
  const duplicateRows = [];
  redirectRows.forEach((row) => {
    if (!byFrom.has(row.from_path)) {
      byFrom.set(row.from_path, new Set([row.to_path]));
      return;
    }
    const set = byFrom.get(row.from_path);
    if (set.has(row.to_path)) duplicateRows.push(row);
    set.add(row.to_path);
  });

  for (const [from, toSet] of byFrom.entries()) {
    if (toSet.size > 1) conflicts.push({ from_path: from, targets: [...toSet].sort() });
  }

  const uniqueRedirects = [];
  const seenPairs = new Set();
  redirectRows.forEach((row) => {
    const key = `${row.from_path}=>${row.to_path}`;
    if (seenPairs.has(key)) return;
    seenPairs.add(key);
    uniqueRedirects.push(row);
  });

  const fromSet = new Set(uniqueRedirects.map((row) => row.from_path));
  const chainRows = uniqueRedirects.filter((row) => fromSet.has(row.to_path));
  const loopCount = detectCycles(uniqueRedirects);
  const retiredLinked = retiredRows.filter((row) => row.internal_links_found > 0);

  let destinationChecks = [];
  if (opts.checkDestinations) {
    const uniqueTargets = [...new Set(uniqueRedirects.map((row) => row.to_path))].sort();
    destinationChecks = await asyncPool(opts.concurrency, uniqueTargets, async (targetPath) => {
      const url = new URL(targetPath, opts.newOrigin).toString();
      const status = await fetchStatus(url, opts.timeoutMs);
      return {
        to_path: targetPath,
        url,
        status,
        ok: status === 200,
      };
    });
  }

  const destinationFailures = destinationChecks.filter((item) => !item.ok);
  const pass =
    conflicts.length === 0 &&
    chainRows.length === 0 &&
    loopCount === 0 &&
    destinationFailures.length === 0 &&
    retiredLinked.length === 0;

  ensureDir(outJsonPath);
  ensureDir(outMdPath);

  const jsonOut = {
    generated_at: new Date().toISOString(),
    inputs: {
      redirect_csv: redirectCsvPath,
      retired_csv: fs.existsSync(retiredCsvPath) ? retiredCsvPath : null,
      new_origin: opts.newOrigin,
      check_destinations: opts.checkDestinations,
    },
    metrics: {
      redirect_rows: uniqueRedirects.length,
      duplicate_rows: duplicateRows.length,
      conflict_count: conflicts.length,
      chain_count: chainRows.length,
      loop_count: loopCount,
      destination_failures: destinationFailures.length,
      retired_with_internal_links: retiredLinked.length,
    },
    pass,
  };
  fs.writeFileSync(outJsonPath, `${JSON.stringify(jsonOut, null, 2)}\n`, "utf8");

  const lines = [];
  lines.push("# Redirect Validation Report");
  lines.push("");
  lines.push(`Date: ${today}`);
  lines.push(`Pass: **${pass ? "yes" : "no"}**`);
  lines.push("");
  lines.push("## Metrics");
  lines.push(`- Redirect rows: **${uniqueRedirects.length}**`);
  lines.push(`- Duplicate rows: **${duplicateRows.length}**`);
  lines.push(`- Conflicts (same from_path -> multiple targets): **${conflicts.length}**`);
  lines.push(`- Chains (>1 hop): **${chainRows.length}**`);
  lines.push(`- Loops: **${loopCount}**`);
  lines.push(`- Destination non-200: **${destinationFailures.length}**`);
  lines.push(`- Retired URLs still linked internally: **${retiredLinked.length}**`);
  lines.push("");

  if (conflicts.length) {
    lines.push("## Conflicts");
    lines.push("| From | Targets |");
    lines.push("|---|---|");
    conflicts.slice(0, 50).forEach((item) => {
      lines.push(`| \`${item.from_path}\` | ${item.targets.map((v) => `\`${v}\``).join(", ")} |`);
    });
    lines.push("");
  }

  if (chainRows.length) {
    lines.push("## Chain Rows");
    lines.push("| From | To |");
    lines.push("|---|---|");
    chainRows.slice(0, 100).forEach((row) => {
      lines.push(`| \`${row.from_path}\` | \`${row.to_path}\` |`);
    });
    lines.push("");
  }

  if (destinationFailures.length) {
    lines.push("## Destination Failures");
    lines.push("| To Path | URL | Status |");
    lines.push("|---|---|---:|");
    destinationFailures.slice(0, 100).forEach((item) => {
      lines.push(`| \`${item.to_path}\` | \`${item.url}\` | ${item.status} |`);
    });
    lines.push("");
  }

  if (retiredLinked.length) {
    lines.push("## Retired URLs Linked Internally");
    lines.push("| Path | Internal Links Found |");
    lines.push("|---|---:|");
    retiredLinked.slice(0, 100).forEach((row) => {
      lines.push(`| \`${row.path}\` | ${row.internal_links_found} |`);
    });
    lines.push("");
  }

  lines.push("## Output Files");
  lines.push(`- Validation JSON: \`${path.relative(process.cwd(), outJsonPath)}\``);
  lines.push(`- Validation Report: \`${path.relative(process.cwd(), outMdPath)}\``);
  lines.push("");
  fs.writeFileSync(outMdPath, `${lines.join("\n")}\n`, "utf8");

  console.log(`Validation pass: ${pass ? "yes" : "no"}`);
  console.log(`JSON: ${outJsonPath}`);
  console.log(`Report: ${outMdPath}`);

  if (!pass && opts.failOnError) process.exitCode = 2;
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
