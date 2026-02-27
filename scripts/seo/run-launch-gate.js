#!/usr/bin/env node
/* eslint-disable no-console */

const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const today = new Date().toISOString().slice(0, 10);

const DEFAULTS = {
  localOrigin: "http://localhost:3000",
  skipBaseline: false,
  skipLinkCheck: false,
  failFast: false,
  date: today,
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--local-origin") {
      opts.localOrigin = String(args[i + 1] || opts.localOrigin).trim();
      i += 1;
    } else if (arg === "--date") {
      opts.date = String(args[i + 1] || opts.date).trim();
      i += 1;
    } else if (arg === "--skip-baseline") {
      opts.skipBaseline = true;
    } else if (arg === "--skip-link-check") {
      opts.skipLinkCheck = true;
    } else if (arg === "--fail-fast") {
      opts.failFast = true;
    }
  }
  return opts;
}

function runCommand(command, args, label) {
  console.log("");
  console.log(`==> ${label}`);
  console.log(`$ ${command} ${args.join(" ")}`);
  const startedAt = Date.now();
  const result = spawnSync(command, args, {
    stdio: "inherit",
    shell: false,
    cwd: process.cwd(),
    env: process.env,
  });
  const durationMs = Date.now() - startedAt;
  const status = Number.isFinite(result.status) ? result.status : 1;
  const ok = status === 0;
  console.log(`   ${ok ? "OK" : "FAIL"} (${durationMs}ms)`);
  return { label, command: `${command} ${args.join(" ")}`, ok, status, durationMs };
}

function writeJson(filePath, value) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

function main() {
  const opts = parseArgs();
  const date = opts.date;

  const redirectCsv = `exports/url-redirect-map-${date}.csv`;
  const retiredCsv = `exports/url-retired-410-${date}.csv`;
  const redirectCoverageJson = `exports/url-redirect-coverage-${date}.json`;
  const redirectCoverageMd = `reports/launch/REDIRECT-COVERAGE-${date}.md`;
  const redirectValidationJson = `exports/url-redirect-validation-${date}.json`;
  const redirectValidationMd = `reports/launch/REDIRECT-VALIDATION-${date}.md`;
  const linkBase = `exports/link-check-report-launch-${date}`;
  const linkSummaryJson = `${linkBase}.summary.json`;
  const launchGateMd = `reports/launch/LAUNCH-GATE-${date}.md`;
  const launchGateJson = `exports/launch-gate-${date}.json`;
  const pipelineJson = `exports/launch-gate-pipeline-${date}.json`;

  const results = [];
  const failures = [];

  function record(result) {
    results.push(result);
    if (!result.ok) failures.push(result);
    if (opts.failFast && !result.ok) {
      writeJson(pipelineJson, { generated_at: new Date().toISOString(), steps: results });
      process.exit(2);
    }
  }

  console.log("Launch gate pipeline: prep/validation only (no redirect apply).");

  if (!opts.skipBaseline) {
    record(runCommand("npm", ["run", "seo:compare"], "SEO compare baseline"));
    record(runCommand("npm", ["run", "seo:gate"], "Findability gate baseline"));
    record(runCommand("npm", ["run", "blog:compare"], "Blog compare baseline"));
    record(runCommand("npm", ["run", "blog:compare:wp:gate"], "WP vs local blog gate baseline"));
  } else {
    console.log("Skipping baseline commands (--skip-baseline).");
  }

  record(
    runCommand(
      "node",
      [
        "scripts/seo/build-redirect-map.js",
        "--new-origin",
        opts.localOrigin,
        "--out-redirect-csv",
        redirectCsv,
        "--out-retired-csv",
        retiredCsv,
        "--out-report-md",
        redirectCoverageMd,
        "--out-json",
        redirectCoverageJson,
      ],
      "Build redirect map (prep-only)",
    ),
  );

  record(
    runCommand(
      "node",
      [
        "scripts/seo/validate-redirect-map.js",
        "--new-origin",
        opts.localOrigin,
        "--redirect-csv",
        redirectCsv,
        "--retired-csv",
        retiredCsv,
        "--out-json",
        redirectValidationJson,
        "--out-md",
        redirectValidationMd,
      ],
      "Validate redirect map integrity",
    ),
  );

  if (!opts.skipLinkCheck) {
    record(
      runCommand(
        "node",
        [
          "scripts/seo/check-site-links.js",
          "--start",
          opts.localOrigin,
          "--output",
          linkBase,
          "--max-pages",
          "500",
        ],
        "Crawl internal links for broken links",
      ),
    );
  } else {
    console.log("Skipping link check (--skip-link-check).");
  }

  record(
    runCommand(
      "node",
      [
        "scripts/seo/generate-launch-gate-report.js",
        "--local-origin",
        opts.localOrigin,
        "--redirect-coverage-json",
        redirectCoverageJson,
        "--redirect-validation-json",
        redirectValidationJson,
        "--link-summary-json",
        linkSummaryJson,
        "--out-md",
        launchGateMd,
        "--out-json",
        launchGateJson,
        "--fail-on-gate",
      ],
      "Generate hard launch gate report",
    ),
  );

  writeJson(pipelineJson, {
    generated_at: new Date().toISOString(),
    prep_only: true,
    steps: results,
  });

  if (failures.length) {
    console.error("");
    console.error(`Pipeline finished with ${failures.length} failure(s).`);
    process.exit(2);
  }

  console.log("");
  console.log("Pipeline finished successfully.");
  console.log(`- Redirect coverage report: ${redirectCoverageMd}`);
  console.log(`- Launch gate report: ${launchGateMd}`);
}

main();
