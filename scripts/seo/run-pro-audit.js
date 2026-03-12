#!/usr/bin/env node
/* eslint-disable no-console */

const fs = require("fs");
const path = require("path");
const {
  ensureDir,
  hasArg,
  getArgValue,
  runCommand,
  todayIsoDate,
  writeJson,
} = require("./lib/audit-common");

const DEFAULTS = {
  localOrigin: "http://localhost:3000",
  liveOrigin: "https://tovatech.com",
  date: todayIsoDate(),
  maxPages: 320,
  maxDepth: 5,
  concurrency: 4,
  samplePages: 30,
  failFast: false,
  skipBlog: false,
  skipLighthouse: false,
  skipExternal: false,
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };

  opts.localOrigin = String(getArgValue(args, "--local-origin", opts.localOrigin)).trim();
  opts.liveOrigin = String(getArgValue(args, "--live-origin", opts.liveOrigin)).trim();
  opts.date = String(getArgValue(args, "--date", opts.date)).trim();

  const maxPages = Number(getArgValue(args, "--max-pages", opts.maxPages));
  if (Number.isFinite(maxPages) && maxPages > 0) opts.maxPages = Math.floor(maxPages);

  const maxDepth = Number(getArgValue(args, "--max-depth", opts.maxDepth));
  if (Number.isFinite(maxDepth) && maxDepth >= 0) opts.maxDepth = Math.floor(maxDepth);

  const concurrency = Number(getArgValue(args, "--concurrency", opts.concurrency));
  if (Number.isFinite(concurrency) && concurrency > 0) opts.concurrency = Math.floor(concurrency);

  const samplePages = Number(getArgValue(args, "--sample-pages", opts.samplePages));
  if (Number.isFinite(samplePages) && samplePages > 0) opts.samplePages = Math.floor(samplePages);

  opts.failFast = hasArg(args, "--fail-fast");
  opts.skipBlog = hasArg(args, "--skip-blog");
  opts.skipLighthouse = hasArg(args, "--skip-lighthouse");
  opts.skipExternal = hasArg(args, "--skip-external");

  const outDefault = path.resolve(process.cwd(), "audit-output", opts.date);
  opts.outDir = path.resolve(process.cwd(), getArgValue(args, "--out-dir", outDefault));

  return opts;
}

function hasPsiCruxKey() {
  return Boolean(process.env.PSI_API_KEY);
}

function hasGscCreds() {
  return Boolean(process.env.GSC_CLIENT_EMAIL && process.env.GSC_PRIVATE_KEY && process.env.GSC_SITE_URL);
}

function hasBacklinkCreds() {
  return Boolean(
    process.env.AHREFS_API_KEY ||
      process.env.SEMRUSH_API_KEY ||
      (process.env.MOZ_ACCESS_ID && process.env.MOZ_SECRET_KEY),
  );
}

function hasModule(moduleName) {
  try {
    require.resolve(moduleName);
    return true;
  } catch (err) {
    return false;
  }
}

function pathExists(filePath) {
  try {
    return fs.existsSync(filePath);
  } catch (err) {
    return false;
  }
}

function main() {
  const opts = parseArgs();
  ensureDir(opts.outDir);

  const files = {
    manifest: path.join(opts.outDir, "audit-manifest.json"),
    seoCsv: path.join(opts.outDir, "01-seo-compare.csv"),
    seoMd: path.join(opts.outDir, "01-seo-compare.md"),
    blogJson: path.join(opts.outDir, "02-blog-compare.json"),
    blogCsv: path.join(opts.outDir, "02-blog-compare.csv"),
    blogMd: path.join(opts.outDir, "02-blog-compare.md"),
    redirectCsv: path.join(opts.outDir, "03-redirect-map.csv"),
    retiredCsv: path.join(opts.outDir, "03-retired-410.csv"),
    redirectMd: path.join(opts.outDir, "03-redirect-coverage.md"),
    redirectJson: path.join(opts.outDir, "03-redirect-coverage.json"),
    findabilityMd: path.join(opts.outDir, "04-findability-gate.md"),
    howtoJson: path.join(opts.outDir, "05-howto-scan.json"),
    howtoCsv: path.join(opts.outDir, "05-howto-scan.csv"),
    howtoMd: path.join(opts.outDir, "05-howto-scan.md"),
    lighthouseDir: path.join(opts.outDir, "06-lighthouse"),
    lighthouseSummaryJson: path.join(opts.outDir, "06-lighthouse-summary.json"),
    lighthouseSummaryCsv: path.join(opts.outDir, "06-lighthouse-summary.csv"),
    psiJson: path.join(opts.outDir, "07-psi.json"),
    psiCsv: path.join(opts.outDir, "07-psi.csv"),
    cruxJson: path.join(opts.outDir, "08-crux-origin.json"),
    axeJson: path.join(opts.outDir, "09-axe.json"),
    axeCsv: path.join(opts.outDir, "09-axe.csv"),
    axeMd: path.join(opts.outDir, "09-axe.md"),
    securityJson: path.join(opts.outDir, "10-security.json"),
    securityCsv: path.join(opts.outDir, "10-security.csv"),
    securityMd: path.join(opts.outDir, "10-security.md"),
    canonicalJson: path.join(opts.outDir, "11-canonical-hreflang.json"),
    canonicalCsv: path.join(opts.outDir, "11-canonical-hreflang.csv"),
    canonicalMd: path.join(opts.outDir, "11-canonical-hreflang.md"),
    variantJson: path.join(opts.outDir, "12-variant-schema.json"),
    variantCsv: path.join(opts.outDir, "12-variant-schema.csv"),
    variantMd: path.join(opts.outDir, "12-variant-schema.md"),
    ecommJson: path.join(opts.outDir, "13-ecomm-instrumentation.json"),
    ecommMd: path.join(opts.outDir, "13-ecomm-instrumentation.md"),
    gscJson: path.join(opts.outDir, "14-gsc-performance.json"),
    gscCsv: path.join(opts.outDir, "14-gsc-performance.csv"),
    gscMd: path.join(opts.outDir, "14-gsc-performance.md"),
    pdfJson: path.join(opts.outDir, "15-pdf-validation.json"),
    pdfCsv: path.join(opts.outDir, "15-pdf-validation.csv"),
    pdfMd: path.join(opts.outDir, "15-pdf-validation.md"),
    aiJson: path.join(opts.outDir, "16-ai-heuristics.json"),
    aiCsv: path.join(opts.outDir, "16-ai-heuristics.csv"),
    aiMd: path.join(opts.outDir, "16-ai-heuristics.md"),
    backlinkSourceJson: path.join(opts.outDir, "17-backlink-source.json"),
    backlinkSourceCsv: path.join(opts.outDir, "17-backlink-source.csv"),
    backlinkEquityJson: path.join(opts.outDir, "17-backlink-equity.json"),
    backlinkEquityCsv: path.join(opts.outDir, "17-backlink-equity.csv"),
    backlinkEquityMd: path.join(opts.outDir, "17-backlink-equity.md"),
    summaryMd: path.join(opts.outDir, "99-pro-audit-summary.md"),
    summaryJson: path.join(opts.outDir, "99-pro-audit-summary.json"),
    summaryZip: path.join(opts.outDir, `final-audit-${opts.date}.zip`),
  };

  const manifest = {
    generated_at: new Date().toISOString(),
    config: {
      ...opts,
      env: {
        hasPsiCruxKey: hasPsiCruxKey(),
        hasGscCreds: hasGscCreds(),
        hasBacklinkCreds: hasBacklinkCreds(),
        hasPuppeteer: hasModule("puppeteer"),
        hasAxeCore: hasModule("axe-core"),
        hasGoogleApis: hasModule("googleapis"),
      },
    },
    steps: [],
  };

  const failures = [];

  function persistManifest() {
    writeJson(files.manifest, manifest);
  }

  function runStep({
    id,
    required,
    command,
    args,
    skip = false,
    skipReason = "",
    inputs = [],
    outputs = [],
  }) {
    const stepBase = {
      step: id,
      required: Boolean(required),
      command: `${command} ${(args || []).join(" ")}`.trim(),
      inputs,
      outputs,
    };

    if (skip) {
      manifest.steps.push({
        ...stepBase,
        status: "skipped",
        started_at: new Date().toISOString(),
        ended_at: new Date().toISOString(),
        duration_ms: 0,
        skipped_reason: skipReason || "condition_not_met",
      });
      console.log(`[SKIP] ${id}${skipReason ? ` (${skipReason})` : ""}`);
      persistManifest();
      return;
    }

    console.log(`\n==> ${id}`);
    console.log(`$ ${command} ${args.join(" ")}`);
    const result = runCommand(command, args, { stdio: "pipe" });
    if (result.stdout) process.stdout.write(result.stdout);
    if (result.stderr) process.stderr.write(result.stderr);

    const outputState = outputs.map((file) => ({ file, exists: pathExists(file) }));

    const stepRecord = {
      ...stepBase,
      status: result.ok ? "ok" : "failed",
      started_at: result.startedAt,
      ended_at: result.endedAt,
      duration_ms: result.durationMs,
      exit_status: result.status,
      signal: result.signal || "",
      output_state: outputState,
    };

    if (!result.ok) {
      stepRecord.error = result.stderr || result.stdout || `Exited with status ${result.status}`;
      failures.push(stepRecord);
      console.error(`[FAIL] ${id} (status=${result.status})`);
    } else {
      console.log(`[OK] ${id}`);
    }

    manifest.steps.push(stepRecord);
    persistManifest();

    if (!result.ok && (opts.failFast || required)) {
      console.error("Stopping due to failure policy.");
      process.exit(2);
    }
  }

  runStep({
    id: "01-seo-compare",
    required: true,
    command: "node",
    args: [
      "scripts/seo/compare-live-vs-local-seo.js",
      "--out-csv",
      files.seoCsv,
      "--out-md",
      files.seoMd,
      "--max-pages",
      String(opts.maxPages),
      "--max-depth",
      String(opts.maxDepth),
      "--concurrency",
      String(opts.concurrency),
      "--local-origin",
      opts.localOrigin,
      "--live-origin",
      opts.liveOrigin,
    ],
    outputs: [files.seoCsv, files.seoMd],
  });

  runStep({
    id: "02-blog-compare",
    required: false,
    skip: opts.skipBlog,
    skipReason: "flag_skip_blog",
    command: "node",
    args: [
      "scripts/blogs/compare-live-vs-local-blogs.js",
      "--tag",
      "tovatech",
      "--local-origin",
      opts.localOrigin,
      "--live-origin",
      opts.liveOrigin,
      "--out-json",
      files.blogJson,
      "--out-csv",
      files.blogCsv,
      "--out-md",
      files.blogMd,
    ],
    outputs: [files.blogJson, files.blogCsv, files.blogMd],
  });

  runStep({
    id: "03-build-redirect-map",
    required: true,
    command: "node",
    args: [
      "scripts/seo/build-redirect-map.js",
      "--live-origin",
      opts.liveOrigin,
      "--new-origin",
      opts.localOrigin,
      "--seo-csv",
      files.seoCsv,
      "--blog-compare-json",
      files.blogJson,
      "--out-redirect-csv",
      files.redirectCsv,
      "--out-retired-csv",
      files.retiredCsv,
      "--out-report-md",
      files.redirectMd,
      "--out-json",
      files.redirectJson,
    ],
    inputs: [files.seoCsv, files.blogJson],
    outputs: [files.redirectCsv, files.retiredCsv, files.redirectMd, files.redirectJson],
  });

  runStep({
    id: "04-findability-gate",
    required: true,
    command: "node",
    args: [
      "scripts/seo/generate-findability-gate-report.js",
      "--in",
      files.seoCsv,
      "--out",
      files.findabilityMd,
      "--local-origin",
      opts.localOrigin,
    ],
    inputs: [files.seoCsv],
    outputs: [files.findabilityMd],
  });

  runStep({
    id: "05-howto-scan",
    required: true,
    command: "node",
    args: [
      "scripts/seo/scan-category-howto-opportunities.js",
      "--out-json",
      files.howtoJson,
      "--out-csv",
      files.howtoCsv,
      "--out-md",
      files.howtoMd,
    ],
    outputs: [files.howtoJson, files.howtoCsv, files.howtoMd],
  });

  runStep({
    id: "06-lighthouse-sample",
    required: false,
    skip: opts.skipLighthouse,
    skipReason: "flag_skip_lighthouse",
    command: "node",
    args: [
      "scripts/seo/run-lighthouse-sample.js",
      "--seo-csv",
      files.seoCsv,
      "--local-origin",
      opts.localOrigin,
      "--live-origin",
      opts.liveOrigin,
      "--sample-pages",
      String(opts.samplePages),
      "--out-dir",
      files.lighthouseDir,
      "--summary-json",
      files.lighthouseSummaryJson,
      "--summary-csv",
      files.lighthouseSummaryCsv,
    ],
    inputs: [files.seoCsv],
    outputs: [files.lighthouseSummaryJson, files.lighthouseSummaryCsv],
  });

  runStep({
    id: "07-psi-bulk",
    required: false,
    skip: opts.skipExternal || !hasPsiCruxKey(),
    skipReason: opts.skipExternal ? "flag_skip_external" : "missing_env_PSI_API_KEY",
    command: "node",
    args: [
      "tooling/psi/fetch-psi-bulk.js",
      "--seo-csv",
      files.seoCsv,
      "--local-origin",
      opts.localOrigin,
      "--live-origin",
      opts.liveOrigin,
      "--sample-pages",
      String(opts.samplePages),
      "--out-json",
      files.psiJson,
      "--out-csv",
      files.psiCsv,
    ],
    inputs: [files.seoCsv],
    outputs: [files.psiJson, files.psiCsv],
  });

  runStep({
    id: "08-crux-origin",
    required: false,
    skip: opts.skipExternal || !hasPsiCruxKey(),
    skipReason: opts.skipExternal ? "flag_skip_external" : "missing_env_PSI_API_KEY",
    command: "node",
    args: [
      "tooling/crux/fetch-origin-crux.js",
      "--local-origin",
      opts.localOrigin,
      "--live-origin",
      opts.liveOrigin,
      "--out-json",
      files.cruxJson,
    ],
    outputs: [files.cruxJson],
  });

  runStep({
    id: "09-axe-accessibility",
    required: false,
    skip: !hasModule("puppeteer") || !hasModule("axe-core"),
    skipReason: !hasModule("puppeteer") ? "missing_module_puppeteer" : "missing_module_axe-core",
    command: "node",
    args: [
      "scripts/accessibility/run-axe-report.js",
      "--seo-csv",
      files.seoCsv,
      "--origin",
      opts.localOrigin,
      "--sample-pages",
      String(opts.samplePages),
      "--out-json",
      files.axeJson,
      "--out-csv",
      files.axeCsv,
      "--out-md",
      files.axeMd,
    ],
    inputs: [files.seoCsv],
    outputs: [files.axeJson, files.axeCsv, files.axeMd],
  });

  runStep({
    id: "10-security-headers-tls",
    required: false,
    command: "node",
    args: [
      "scripts/security/check-headers-and-tls.js",
      "--seo-csv",
      files.seoCsv,
      "--local-origin",
      opts.localOrigin,
      "--live-origin",
      opts.liveOrigin,
      "--sample-pages",
      String(opts.samplePages),
      "--out-json",
      files.securityJson,
      "--out-csv",
      files.securityCsv,
      "--out-md",
      files.securityMd,
    ],
    inputs: [files.seoCsv],
    outputs: [files.securityJson, files.securityCsv, files.securityMd],
  });

  runStep({
    id: "11-canonical-hreflang",
    required: false,
    command: "node",
    args: [
      "scripts/seo/check-canonical-hreflang.js",
      "--seo-csv",
      files.seoCsv,
      "--local-origin",
      opts.localOrigin,
      "--live-origin",
      opts.liveOrigin,
      "--sample-pages",
      String(opts.samplePages),
      "--out-json",
      files.canonicalJson,
      "--out-csv",
      files.canonicalCsv,
      "--out-md",
      files.canonicalMd,
    ],
    inputs: [files.seoCsv],
    outputs: [files.canonicalJson, files.canonicalCsv, files.canonicalMd],
  });

  runStep({
    id: "12-variant-schema",
    required: false,
    command: "node",
    args: [
      "scripts/seo/validate-product-variants-schema.js",
      "--origin",
      opts.localOrigin,
      "--out-json",
      files.variantJson,
      "--out-csv",
      files.variantCsv,
      "--out-md",
      files.variantMd,
    ],
    outputs: [files.variantJson, files.variantCsv, files.variantMd],
  });

  runStep({
    id: "13-ecomm-instrumentation",
    required: false,
    skip: !hasModule("puppeteer"),
    skipReason: "missing_module_puppeteer",
    command: "node",
    args: [
      "scripts/analytics/validate-ecomm-instrumentation.js",
      "--seo-csv",
      files.seoCsv,
      "--origin",
      opts.localOrigin,
      "--sample-pages",
      String(opts.samplePages),
      "--out-json",
      files.ecommJson,
      "--out-md",
      files.ecommMd,
    ],
    inputs: [files.seoCsv],
    outputs: [files.ecommJson, files.ecommMd],
  });

  runStep({
    id: "14-gsc-performance",
    required: false,
    skip: opts.skipExternal || !hasGscCreds() || !hasModule("googleapis"),
    skipReason: opts.skipExternal
      ? "flag_skip_external"
      : (!hasGscCreds() ? "missing_gsc_env" : "missing_module_googleapis"),
    command: "node",
    args: [
      "scripts/gsc/fetch-gsc-performance.js",
      "--sample-pages",
      String(opts.samplePages),
      "--out-json",
      files.gscJson,
      "--out-csv",
      files.gscCsv,
      "--out-md",
      files.gscMd,
    ],
    outputs: [files.gscJson, files.gscCsv, files.gscMd],
  });

  runStep({
    id: "15-pdf-validation",
    required: false,
    command: "node",
    args: [
      "scripts/content/validate-pdfs.js",
      "--seo-csv",
      files.seoCsv,
      "--origin",
      opts.localOrigin,
      "--sample-pages",
      String(opts.samplePages),
      "--out-json",
      files.pdfJson,
      "--out-csv",
      files.pdfCsv,
      "--out-md",
      files.pdfMd,
    ],
    inputs: [files.seoCsv],
    outputs: [files.pdfJson, files.pdfCsv, files.pdfMd],
  });

  runStep({
    id: "16-ai-content-heuristics",
    required: false,
    command: "node",
    args: [
      "scripts/content/ai-content-heuristics.js",
      "--seo-csv",
      files.seoCsv,
      "--origin",
      opts.localOrigin,
      "--sample-pages",
      String(opts.samplePages),
      "--out-json",
      files.aiJson,
      "--out-csv",
      files.aiCsv,
      "--out-md",
      files.aiMd,
    ],
    inputs: [files.seoCsv],
    outputs: [files.aiJson, files.aiCsv, files.aiMd],
  });

  runStep({
    id: "17-backlink-source",
    required: false,
    skip: opts.skipExternal || !hasBacklinkCreds(),
    skipReason: opts.skipExternal ? "flag_skip_external" : "missing_backlink_env",
    command: "node",
    args: [
      "scripts/external/backlink-audit.js",
      "--out-json",
      files.backlinkSourceJson,
      "--out-csv",
      files.backlinkSourceCsv,
    ],
    outputs: [files.backlinkSourceJson, files.backlinkSourceCsv],
  });

  runStep({
    id: "17-backlink-equity-preservation",
    required: false,
    skip: !pathExists(files.backlinkSourceJson),
    skipReason: "missing_backlink_source_output",
    command: "node",
    args: [
      "scripts/external/backlink-equity-preservation.js",
      "--backlink-json",
      files.backlinkSourceJson,
      "--redirect-csv",
      files.redirectCsv,
      "--seo-csv",
      files.seoCsv,
      "--out-json",
      files.backlinkEquityJson,
      "--out-csv",
      files.backlinkEquityCsv,
      "--out-md",
      files.backlinkEquityMd,
      "--local-origin",
      opts.localOrigin,
    ],
    inputs: [files.backlinkSourceJson, files.redirectCsv, files.seoCsv],
    outputs: [files.backlinkEquityJson, files.backlinkEquityCsv, files.backlinkEquityMd],
  });

  runStep({
    id: "99-generate-pro-audit-summary",
    required: true,
    command: "node",
    args: [
      "scripts/seo/generate-pro-audit-summary.js",
      "--out-dir",
      opts.outDir,
      "--manifest",
      files.manifest,
      "--date",
      opts.date,
      "--out-md",
      files.summaryMd,
      "--out-json",
      files.summaryJson,
      "--out-zip",
      files.summaryZip,
    ],
    outputs: [files.summaryMd, files.summaryJson, files.summaryZip],
  });

  persistManifest();

  const requiredFailures = failures.filter((step) => step.required);
  if (requiredFailures.length) {
    console.error(`\nPro audit finished with ${requiredFailures.length} required failure(s).`);
    process.exit(2);
  }

  console.log("\nPro audit finished.");
  console.log(`Out directory: ${opts.outDir}`);
  console.log(`Manifest: ${files.manifest}`);
}

main();
