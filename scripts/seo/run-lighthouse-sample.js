#!/usr/bin/env node
/* eslint-disable no-console */

const fs = require("fs");
const path = require("path");
const {
  ensureDir,
  getArgValue,
  num,
  pickTopRowsByScore,
  readCsvFile,
  runCommand,
  writeCsv,
  writeJson,
  todayIsoDate,
} = require("./lib/audit-common");

const DEFAULTS = {
  localOrigin: "http://localhost:3000",
  liveOrigin: "https://tovatech.com",
  samplePages: 30,
  outDir: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "06-lighthouse"),
  summaryJson: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "06-lighthouse-summary.json"),
  summaryCsv: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "06-lighthouse-summary.csv"),
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };

  opts.seoCsv = path.resolve(process.cwd(), getArgValue(args, "--seo-csv", ""));
  opts.localOrigin = String(getArgValue(args, "--local-origin", opts.localOrigin)).trim();
  opts.liveOrigin = String(getArgValue(args, "--live-origin", opts.liveOrigin)).trim();
  opts.outDir = path.resolve(process.cwd(), getArgValue(args, "--out-dir", opts.outDir));
  opts.summaryJson = path.resolve(process.cwd(), getArgValue(args, "--summary-json", opts.summaryJson));
  opts.summaryCsv = path.resolve(process.cwd(), getArgValue(args, "--summary-csv", opts.summaryCsv));

  const samplePages = Number(getArgValue(args, "--sample-pages", opts.samplePages));
  if (Number.isFinite(samplePages) && samplePages > 0) opts.samplePages = Math.floor(samplePages);

  return opts;
}

function findChromeBinary(repoRoot) {
  const chromeBaseDir = path.join(repoRoot, "gitignorethis", "lighthouse", "chrome");
  if (!fs.existsSync(chromeBaseDir)) return "";

  const dirs = fs
    .readdirSync(chromeBaseDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name.startsWith("linux-"))
    .map((entry) => entry.name)
    .sort()
    .reverse();

  for (const dirName of dirs) {
    const candidate = path.join(chromeBaseDir, dirName, "chrome-linux64", "chrome");
    if (fs.existsSync(candidate)) return candidate;
  }
  return "";
}

function safeFileSlug(text) {
  return encodeURIComponent(String(text || "").trim()).replace(/%/g, "").slice(0, 180);
}

function runSingleLighthouse({ url, outputPath, chromePath, configPath, userDataDir }) {
  const args = ["lighthouse", url, "--output", "json", "--output-path", outputPath, "--quiet"];
  if (configPath) {
    args.push("--config-path", configPath);
  }

  const chromeFlags = `--headless --no-sandbox --disable-dev-shm-usage --user-data-dir=${userDataDir}`;
  args.push(`--chrome-flags=${chromeFlags}`);

  const env = {
    ...process.env,
    LOCALAPPDATA: "/tmp",
    APPDATA: "/tmp",
    USERPROFILE: "/tmp",
    TMPDIR: "/tmp",
    TEMP: "/tmp",
    TMP: "/tmp",
  };
  if (chromePath) env.CHROME_PATH = chromePath;

  return runCommand("npx", args, {
    cwd: process.cwd(),
    env,
    stdio: "pipe",
  });
}

function extractMetric(lhr, key) {
  return num(lhr?.audits?.[key]?.numericValue, 0);
}

function parseLhr(outputPath) {
  const lhr = JSON.parse(fs.readFileSync(outputPath, "utf8"));
  return {
    performance: num(lhr?.categories?.performance?.score, 0) * 100,
    accessibility: num(lhr?.categories?.accessibility?.score, 0) * 100,
    bestPractices: num(lhr?.categories?.["best-practices"]?.score, 0) * 100,
    seo: num(lhr?.categories?.seo?.score, 0) * 100,
    lcpMs: extractMetric(lhr, "largest-contentful-paint"),
    cls: extractMetric(lhr, "cumulative-layout-shift"),
    inpMs: extractMetric(lhr, "interaction-to-next-paint") || extractMetric(lhr, "max-potential-fid"),
    fcpMs: extractMetric(lhr, "first-contentful-paint"),
    ttfbMs: extractMetric(lhr, "server-response-time"),
  };
}

function averageRows(rows, key) {
  if (!rows.length) return 0;
  return rows.reduce((acc, row) => acc + num(row[key]), 0) / rows.length;
}

function main() {
  const opts = parseArgs();
  if (!opts.seoCsv || !fs.existsSync(opts.seoCsv)) {
    throw new Error("Missing --seo-csv input.");
  }

  ensureDir(opts.outDir);
  const userDataDir = path.join(opts.outDir, "chrome-profile");
  ensureDir(userDataDir);

  const rows = readCsvFile(opts.seoCsv);
  const sample = pickTopRowsByScore(rows, { limit: opts.samplePages });

  const repoRoot = path.resolve(__dirname, "..", "..");
  const chromePath = process.env.CHROME_PATH || findChromeBinary(repoRoot);
  const configPath = path.join(repoRoot, "tooling", "lighthouse", "lighthouse.performance.config.cjs");
  const hasConfig = fs.existsSync(configPath);

  const resultRows = [];
  for (const row of sample) {
    const pagePath = row.path || "/";
    const targets = [
      { scope: "local", origin: opts.localOrigin },
      { scope: "live", origin: opts.liveOrigin },
    ];

    for (const target of targets) {
      const url = new URL(pagePath, target.origin).toString();
      const outputFile = path.join(opts.outDir, `lh-${target.scope}-${safeFileSlug(pagePath)}.json`);
      const run = runSingleLighthouse({
        url,
        outputPath: outputFile,
        chromePath,
        configPath: hasConfig ? configPath : "",
        userDataDir,
      });

      if (!run.ok || !fs.existsSync(outputFile)) {
        resultRows.push({
          scope: target.scope,
          path: pagePath,
          url,
          status: "failed",
          performance: "",
          accessibility: "",
          best_practices: "",
          seo: "",
          lcp_ms: "",
          cls: "",
          inp_ms: "",
          fcp_ms: "",
          ttfb_ms: "",
          output_file: outputFile,
          error: (run.stderr || run.stdout || `Exited with status ${run.status}`).trim(),
        });
        continue;
      }

      const metrics = parseLhr(outputFile);
      resultRows.push({
        scope: target.scope,
        path: pagePath,
        url,
        status: "ok",
        performance: Number(metrics.performance.toFixed(2)),
        accessibility: Number(metrics.accessibility.toFixed(2)),
        best_practices: Number(metrics.bestPractices.toFixed(2)),
        seo: Number(metrics.seo.toFixed(2)),
        lcp_ms: Number(metrics.lcpMs.toFixed(0)),
        cls: Number(metrics.cls.toFixed(3)),
        inp_ms: Number(metrics.inpMs.toFixed(0)),
        fcp_ms: Number(metrics.fcpMs.toFixed(0)),
        ttfb_ms: Number(metrics.ttfbMs.toFixed(0)),
        output_file: outputFile,
        error: "",
      });
    }
  }

  writeCsv(opts.summaryCsv, resultRows);

  const localOk = resultRows.filter((r) => r.scope === "local" && r.status === "ok");
  const liveOk = resultRows.filter((r) => r.scope === "live" && r.status === "ok");
  const summary = {
    generated_at: new Date().toISOString(),
    input_csv: opts.seoCsv,
    sample_count: sample.length,
    total_runs: resultRows.length,
    ok_runs: resultRows.filter((r) => r.status === "ok").length,
    failed_runs: resultRows.filter((r) => r.status !== "ok").length,
    local_avg: {
      performance: averageRows(localOk, "performance"),
      accessibility: averageRows(localOk, "accessibility"),
      best_practices: averageRows(localOk, "best_practices"),
      seo: averageRows(localOk, "seo"),
      lcp_ms: averageRows(localOk, "lcp_ms"),
      cls: averageRows(localOk, "cls"),
      inp_ms: averageRows(localOk, "inp_ms"),
      fcp_ms: averageRows(localOk, "fcp_ms"),
      ttfb_ms: averageRows(localOk, "ttfb_ms"),
    },
    live_avg: {
      performance: averageRows(liveOk, "performance"),
      accessibility: averageRows(liveOk, "accessibility"),
      best_practices: averageRows(liveOk, "best_practices"),
      seo: averageRows(liveOk, "seo"),
      lcp_ms: averageRows(liveOk, "lcp_ms"),
      cls: averageRows(liveOk, "cls"),
      inp_ms: averageRows(liveOk, "inp_ms"),
      fcp_ms: averageRows(liveOk, "fcp_ms"),
      ttfb_ms: averageRows(liveOk, "ttfb_ms"),
    },
    rows: resultRows,
  };

  writeJson(opts.summaryJson, summary);
  console.log(`Wrote Lighthouse summary: ${opts.summaryJson}`);
  console.log(`Wrote Lighthouse CSV: ${opts.summaryCsv}`);
}

main();
