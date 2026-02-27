#!/usr/bin/env node
/* eslint-disable no-console */

const fs = require("fs");
const path = require("path");

const today = new Date().toISOString().slice(0, 10);

const MONEY_PAGES = [
  "/",
  "/ultrasonic-cleaners/",
  "/ultrasonic-cleaners/benchtop/",
  "/ultrasonic-cleaners/industrial/",
  "/ultrasonic-cleaners/accessories/",
  "/ultrasonic-cleaners/kits/",
  "/cleaning-with-flammable-solvents/",
  "/digital-scales/",
  "/moisture-analyzers/",
  "/steam-jet-cleaners/",
];

const DEFAULTS = {
  localOrigin: "http://localhost:3000",
  timeoutMs: 15000,
  redirectCoverageJson: `../../exports/url-redirect-coverage-${today}.json`,
  redirectValidationJson: `../../exports/url-redirect-validation-${today}.json`,
  blogCompareJson: "",
  wpCompareJson: "",
  linkSummaryJson: "",
  linkBrokenCsv: "",
  wpCoverageThreshold: 0.95,
  outMd: `../../reports/launch/LAUNCH-GATE-${today}.md`,
  outJson: `../../exports/launch-gate-${today}.json`,
  failOnGate: false,
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--local-origin") {
      opts.localOrigin = String(args[i + 1] || opts.localOrigin).trim();
      i += 1;
    } else if (arg === "--timeout-ms") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n > 0) opts.timeoutMs = Math.floor(n);
      i += 1;
    } else if (arg === "--redirect-coverage-json") {
      opts.redirectCoverageJson = String(args[i + 1] || opts.redirectCoverageJson).trim();
      i += 1;
    } else if (arg === "--redirect-validation-json") {
      opts.redirectValidationJson = String(args[i + 1] || opts.redirectValidationJson).trim();
      i += 1;
    } else if (arg === "--blog-compare-json") {
      opts.blogCompareJson = String(args[i + 1] || opts.blogCompareJson).trim();
      i += 1;
    } else if (arg === "--wp-compare-json") {
      opts.wpCompareJson = String(args[i + 1] || opts.wpCompareJson).trim();
      i += 1;
    } else if (arg === "--link-summary-json") {
      opts.linkSummaryJson = String(args[i + 1] || opts.linkSummaryJson).trim();
      i += 1;
    } else if (arg === "--link-broken-csv") {
      opts.linkBrokenCsv = String(args[i + 1] || opts.linkBrokenCsv).trim();
      i += 1;
    } else if (arg === "--wp-coverage-threshold") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n >= 0 && n <= 1) opts.wpCoverageThreshold = n;
      i += 1;
    } else if (arg === "--out-md") {
      opts.outMd = String(args[i + 1] || opts.outMd).trim();
      i += 1;
    } else if (arg === "--out-json") {
      opts.outJson = String(args[i + 1] || opts.outJson).trim();
      i += 1;
    } else if (arg === "--fail-on-gate") {
      opts.failOnGate = true;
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
    // keep as-is
  }
  if (!p.startsWith("/")) p = `/${p}`;
  p = p.replace(/\/{2,}/g, "/");
  if (p.length > 1 && !p.endsWith("/") && !/\.[a-z0-9]{2,5}$/i.test(p) && !p.endsWith(".php")) p = `${p}/`;
  return p;
}

function readJson(filePath, fallback = null) {
  if (!filePath || !fs.existsSync(filePath)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (err) {
    return fallback;
  }
}

function getLatestExportFile(pattern) {
  const exportsDir = path.resolve(__dirname, "../../exports");
  if (!fs.existsSync(exportsDir)) return "";

  const matches = fs
    .readdirSync(exportsDir)
    .filter((name) => pattern.test(name))
    .map((name) => {
      const full = path.join(exportsDir, name);
      return { full, mtimeMs: fs.statSync(full).mtimeMs };
    })
    .sort((a, b) => b.mtimeMs - a.mtimeMs);

  return matches.length ? matches[0].full : "";
}

function extractFirstMatch(html, regex) {
  const m = String(html || "").match(regex);
  return m ? String(m[1] || "").trim() : "";
}

function extractCanonical(html) {
  const re1 = /<link\b[^>]*rel=["'][^"']*canonical[^"']*["'][^>]*href=["']([^"']+)["'][^>]*>/i;
  const re2 = /<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["'][^"']*canonical[^"']*["'][^>]*>/i;
  return extractFirstMatch(html, re1) || extractFirstMatch(html, re2);
}

function extractMetaRobots(html) {
  const re1 = /<meta\b[^>]*name=["']robots["'][^>]*content=["']([^"']+)["'][^>]*>/i;
  const re2 = /<meta\b[^>]*content=["']([^"']+)["'][^>]*name=["']robots["'][^>]*>/i;
  return (extractFirstMatch(html, re1) || extractFirstMatch(html, re2) || "").toLowerCase();
}

async function fetchPage(pathname, origin, timeoutMs) {
  const url = new URL(normalizePath(pathname), origin).toString();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: { "User-Agent": "TovatechLaunchGate/1.0" },
    });
    const html = await response.text();
    const status = response.status;
    const robots = extractMetaRobots(html);
    const noindex = /\bnoindex\b/.test(robots);
    const canonical = extractCanonical(html);
    return {
      path: normalizePath(pathname),
      url,
      status,
      noindex,
      canonical,
      canonical_present: Boolean(canonical),
      error: "",
    };
  } catch (err) {
    return {
      path: normalizePath(pathname),
      url,
      status: 0,
      noindex: false,
      canonical: "",
      canonical_present: false,
      error: err.message,
    };
  } finally {
    clearTimeout(timer);
  }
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

function isLaunchTemplateSource(rawSourcePath) {
  const sourcePath = normalizePath(rawSourcePath);
  return MONEY_PAGES.includes(sourcePath);
}

async function main() {
  const opts = parseArgs();

  const redirectCoveragePath = resolveCliPath(opts.redirectCoverageJson);
  const redirectValidationPath = resolveCliPath(opts.redirectValidationJson);
  let blogComparePath = resolveCliPath(opts.blogCompareJson);
  if (!blogComparePath || !fs.existsSync(blogComparePath)) {
    blogComparePath = getLatestExportFile(/^blog-live-vs-local-comparison-.*\.json$/i);
  }

  let wpComparePath = resolveCliPath(opts.wpCompareJson);
  if (!wpComparePath || !fs.existsSync(wpComparePath)) {
    wpComparePath = getLatestExportFile(/^wp-vs-local-blog-content-.*\.json$/i);
  }

  let linkSummaryPath = resolveCliPath(opts.linkSummaryJson);
  if (!linkSummaryPath || !fs.existsSync(linkSummaryPath)) {
    linkSummaryPath = getLatestExportFile(/^link-check-report-launch-.*\.summary\.json$/i);
  }
  let linkBrokenCsvPath = resolveCliPath(opts.linkBrokenCsv);
  if ((!linkBrokenCsvPath || !fs.existsSync(linkBrokenCsvPath)) && linkSummaryPath) {
    const summaryBase = linkSummaryPath.replace(/\.summary\.json$/i, "");
    const candidate = `${summaryBase}.broken.csv`;
    if (fs.existsSync(candidate)) linkBrokenCsvPath = candidate;
  }
  const outMdPath = resolveCliPath(opts.outMd);
  const outJsonPath = resolveCliPath(opts.outJson);

  const redirectCoverage = readJson(redirectCoveragePath, {});
  const redirectValidation = readJson(redirectValidationPath, {});
  const blogCompare = readJson(blogComparePath, []);
  const wpCompare = readJson(wpComparePath, []);
  const linkSummary = readJson(linkSummaryPath, null);
  const brokenLinkRows = linkBrokenCsvPath && fs.existsSync(linkBrokenCsvPath)
    ? parseCsv(fs.readFileSync(linkBrokenCsvPath, "utf8"))
    : [];

  const moneyPageChecks = [];
  for (const p of MONEY_PAGES) {
    // eslint-disable-next-line no-await-in-loop
    moneyPageChecks.push(await fetchPage(p, opts.localOrigin, opts.timeoutMs));
  }

  const moneyNoindexCount = moneyPageChecks.filter((row) => row.status === 200 && row.noindex).length;
  const canonicalMissingCount = moneyPageChecks.filter((row) => row.status === 200 && !row.noindex && !row.canonical_present).length;
  const moneyNon200Count = moneyPageChecks.filter((row) => row.status !== 200).length;

  const changedCandidates =
    Number(redirectCoverage?.metrics?.changed_candidates_count) ||
    Number(redirectCoverage?.metrics?.changedCandidatesCount) ||
    0;
  const redirectRows =
    Number(redirectCoverage?.metrics?.redirect_rows_count) ||
    Number(redirectCoverage?.metrics?.redirectRowsCount) ||
    0;
  const coveragePass = changedCandidates === redirectRows;

  const loopCount = Number(redirectValidation?.metrics?.loop_count) || 0;
  const chainCount = Number(redirectValidation?.metrics?.chain_count) || 0;
  const validationPass = Boolean(redirectValidation?.pass);

  let brokenInternalLinks = null;
  if (brokenLinkRows.length > 0) {
    brokenInternalLinks = brokenLinkRows.filter((row) => isLaunchTemplateSource(row.source_page)).length;
  } else if (linkSummary && Number.isFinite(Number(linkSummary.brokenLinks))) {
    brokenInternalLinks = Number(linkSummary.brokenLinks);
  }

  const blogRows = Array.isArray(blogCompare) ? blogCompare : [];
  const blogSlugPass =
    blogRows.length > 0 &&
    blogRows.every(
      (row) =>
        String(row.local_slug_exact || "").toLowerCase() === "yes" &&
        String(row.live_slug_exact || "").toLowerCase() === "yes",
    );

  const wpRows = Array.isArray(wpCompare) ? wpCompare : [];
  const wpCoverageThreshold = Number(opts.wpCoverageThreshold);
  const wpCoverageMismatches = wpRows.filter(
    (row) =>
      String(row.local_slug_exact || "").toLowerCase() !== "yes" ||
      Number(row.wp_coverage_in_local || 0) < wpCoverageThreshold,
  );
  const wpMismatchCount = wpRows.filter(
    (row) =>
      String(row.local_slug_exact || "").toLowerCase() !== "yes" ||
      String(row.comparison_status || "").toLowerCase() === "mismatch",
  ).length;
  const wpParityPass = wpRows.length > 0 && wpCoverageMismatches.length === 0;

  const criteria = [
    {
      id: "C1",
      label: "Redirect coverage for changed URLs is 100%",
      measured: `${redirectRows}/${changedCandidates}`,
      pass: coveragePass,
    },
    {
      id: "C2",
      label: "Redirect loops are zero",
      measured: String(loopCount),
      pass: loopCount === 0,
    },
    {
      id: "C3",
      label: "Redirect chains >1 hop are zero",
      measured: String(chainCount),
      pass: chainCount === 0,
    },
    {
      id: "C4",
      label: "Broken internal links on launch templates are zero",
      measured: brokenInternalLinks == null ? "missing_link_summary" : String(brokenInternalLinks),
      pass: brokenInternalLinks === 0,
    },
    {
      id: "C5",
      label: "Money pages with unintended noindex are zero",
      measured: String(moneyNoindexCount),
      pass: moneyNoindexCount === 0,
    },
    {
      id: "C6",
      label: "Canonical missing on indexable money pages is zero",
      measured: String(canonicalMissingCount),
      pass: canonicalMissingCount === 0,
    },
    {
      id: "C7",
      label: "In-scope blog parity gate passes",
      measured: `blog_slug:${blogSlugPass ? "pass" : "fail"}; wp_cov_mismatch:${wpCoverageMismatches.length}; wp_status_mismatch:${wpMismatchCount}`,
      pass: blogSlugPass && wpParityPass,
    },
  ];

  const hardGatePass =
    criteria.every((criterion) => criterion.pass) &&
    validationPass &&
    moneyNon200Count === 0;

  ensureDir(outMdPath);
  ensureDir(outJsonPath);

  const outJson = {
    generated_at: new Date().toISOString(),
    inputs: {
      redirect_coverage_json: fs.existsSync(redirectCoveragePath) ? redirectCoveragePath : null,
      redirect_validation_json: fs.existsSync(redirectValidationPath) ? redirectValidationPath : null,
      blog_compare_json: fs.existsSync(blogComparePath) ? blogComparePath : null,
      wp_compare_json: fs.existsSync(wpComparePath) ? wpComparePath : null,
      link_summary_json: fs.existsSync(linkSummaryPath) ? linkSummaryPath : null,
      link_broken_csv: linkBrokenCsvPath && fs.existsSync(linkBrokenCsvPath) ? linkBrokenCsvPath : null,
      local_origin: opts.localOrigin,
    },
    checks: {
      criteria,
      money_non_200_count: moneyNon200Count,
      redirect_validation_pass: validationPass,
      blog_slug_rows: blogRows.length,
      wp_rows: wpRows.length,
    },
    hard_gate_pass: hardGatePass,
  };
  fs.writeFileSync(outJsonPath, `${JSON.stringify(outJson, null, 2)}\n`, "utf8");

  const lines = [];
  lines.push("# Launch Gate Report");
  lines.push("");
  lines.push(`Date: ${today}`);
  lines.push(`Local Origin: \`${opts.localOrigin}\``);
  lines.push(`Hard Gate: **${hardGatePass ? "PASS" : "FAIL"}**`);
  lines.push("");
  lines.push("## Acceptance Criteria");
  lines.push("| ID | Check | Measured | Status |");
  lines.push("|---|---|---|---|");
  criteria.forEach((criterion) => {
    lines.push(
      `| ${criterion.id} | ${criterion.label} | ${criterion.measured} | ${criterion.pass ? "PASS" : "FAIL"} |`,
    );
  });
  lines.push("");
  lines.push("## Additional Checks");
  lines.push(`- Redirect validation overall pass: **${validationPass ? "yes" : "no"}**`);
  lines.push(`- Money pages non-200 count: **${moneyNon200Count}**`);
  lines.push("");

  const failedMoney = moneyPageChecks.filter((row) => row.status !== 200 || row.noindex || !row.canonical_present);
  if (failedMoney.length) {
    lines.push("## Money Page Exceptions");
    lines.push("| Path | Status | noindex | Canonical Present | Error |");
    lines.push("|---|---:|---|---|---|");
    failedMoney.forEach((row) => {
      lines.push(
        `| \`${row.path}\` | ${row.status} | ${row.noindex ? "yes" : "no"} | ${row.canonical_present ? "yes" : "no"} | ${row.error || ""} |`,
      );
    });
    lines.push("");
  }

  lines.push("## Output Files");
  lines.push(`- Gate report: \`${path.relative(process.cwd(), outMdPath)}\``);
  lines.push(`- Gate JSON: \`${path.relative(process.cwd(), outJsonPath)}\``);
  lines.push("");
  fs.writeFileSync(outMdPath, `${lines.join("\n")}\n`, "utf8");

  console.log(`Hard gate: ${hardGatePass ? "PASS" : "FAIL"}`);
  console.log(`Report: ${outMdPath}`);
  console.log(`JSON: ${outJsonPath}`);

  if (opts.failOnGate && !hardGatePass) process.exitCode = 2;
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
