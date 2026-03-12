#!/usr/bin/env node
/* eslint-disable no-console */

const path = require("path");
const {
  avg,
  fileExists,
  getArgValue,
  num,
  readCsvFile,
  readJsonFile,
  todayIsoDate,
  writeJson,
  writeText,
  zipFolderWithSystemZip,
} = require("./lib/audit-common");

function parseArgs() {
  const args = process.argv.slice(2);
  const date = String(getArgValue(args, "--date", todayIsoDate())).trim();
  const outDir = path.resolve(process.cwd(), getArgValue(args, "--out-dir", path.join("audit-output", date)));
  const outMd = path.resolve(process.cwd(), getArgValue(args, "--out-md", path.join(outDir, "99-pro-audit-summary.md")));
  const outJson = path.resolve(process.cwd(), getArgValue(args, "--out-json", path.join(outDir, "99-pro-audit-summary.json")));
  const outZip = path.resolve(process.cwd(), getArgValue(args, "--out-zip", path.join(outDir, `final-audit-${date}.zip`)));
  const manifest = path.resolve(process.cwd(), getArgValue(args, "--manifest", path.join(outDir, "audit-manifest.json")));

  return { date, outDir, outMd, outJson, outZip, manifest };
}

function loadOptional(filePath, fallback) {
  if (!fileExists(filePath)) return fallback;
  if (filePath.endsWith(".csv")) return readCsvFile(filePath);
  return readJsonFile(filePath, fallback);
}

function buildSummary(data) {
  const seoRows = data.seoRows;
  const localTotals = seoRows.map((r) => num(r.local_total_score));
  const liveTotals = seoRows.map((r) => num(r.live_total_score));
  const localSeo = seoRows.map((r) => num(r.local_seo_score));
  const liveSeo = seoRows.map((r) => num(r.live_seo_score));
  const localAeo = seoRows.map((r) => num(r.local_aeo_score));
  const liveAeo = seoRows.map((r) => num(r.live_aeo_score));
  const localKeyword = seoRows.map((r) => num(r.local_keyword_strength_score));
  const liveKeyword = seoRows.map((r) => num(r.live_keyword_strength_score));
  const localUx = seoRows.map((r) => num(r.local_ux_score));
  const liveUx = seoRows.map((r) => num(r.live_ux_score));

  const improved = seoRows.filter((r) => num(r.delta_total_score) >= 8).length;
  const regressed = seoRows.filter((r) => num(r.delta_total_score) <= -8).length;
  const neutral = Math.max(0, seoRows.length - improved - regressed);

  const topRegressions = [...seoRows]
    .filter((row) => num(row.delta_total_score) < 0)
    .sort((a, b) => num(a.delta_total_score) - num(b.delta_total_score))
    .slice(0, 10)
    .map((row) => ({
      path: row.path,
      local_total_score: num(row.local_total_score),
      live_total_score: num(row.live_total_score),
      delta_total_score: num(row.delta_total_score),
    }));

  const topImprovements = [...seoRows]
    .filter((row) => num(row.delta_total_score) > 0)
    .sort((a, b) => num(b.delta_total_score) - num(a.delta_total_score))
    .slice(0, 10)
    .map((row) => ({
      path: row.path,
      local_total_score: num(row.local_total_score),
      live_total_score: num(row.live_total_score),
      delta_total_score: num(row.delta_total_score),
    }));

  const summary = {
    generated_at: new Date().toISOString(),
    pages_compared: seoRows.length,
    scorecard: {
      avg_local_total: avg(localTotals),
      avg_live_total: avg(liveTotals),
      delta_total: avg(localTotals) - avg(liveTotals),
      avg_local_seo: avg(localSeo),
      avg_live_seo: avg(liveSeo),
      delta_seo: avg(localSeo) - avg(liveSeo),
      avg_local_aeo: avg(localAeo),
      avg_live_aeo: avg(liveAeo),
      delta_aeo: avg(localAeo) - avg(liveAeo),
      avg_local_keyword_strength: avg(localKeyword),
      avg_live_keyword_strength: avg(liveKeyword),
      delta_keyword_strength: avg(localKeyword) - avg(liveKeyword),
      avg_local_ux: avg(localUx),
      avg_live_ux: avg(liveUx),
      delta_ux: avg(localUx) - avg(liveUx),
      improved,
      neutral,
      regressed,
    },
    top_regressions: topRegressions,
    top_improvements: topImprovements,
    optional_modules: {},
  };

  if (data.lighthouseSummary && Object.keys(data.lighthouseSummary).length) {
    summary.optional_modules.lighthouse = data.lighthouseSummary;
  }
  if (Array.isArray(data.psiRows) && data.psiRows.length) {
    const localRows = data.psiRows.filter((r) => String(r.scope || "") === "local");
    const liveRows = data.psiRows.filter((r) => String(r.scope || "") === "live");
    summary.optional_modules.psi = {
      rows: data.psiRows.length,
      avg_local_lcp_ms: avg(localRows.map((r) => num(r.lcp_ms))),
      avg_live_lcp_ms: avg(liveRows.map((r) => num(r.lcp_ms))),
      avg_local_cls: avg(localRows.map((r) => num(r.cls))),
      avg_live_cls: avg(liveRows.map((r) => num(r.cls))),
      avg_local_inp_ms: avg(localRows.map((r) => num(r.inp_ms || r.fid_ms))),
      avg_live_inp_ms: avg(liveRows.map((r) => num(r.inp_ms || r.fid_ms))),
    };
  }
  if (data.cruxJson && Object.keys(data.cruxJson).length) {
    summary.optional_modules.crux = data.cruxJson;
  }
  if (Array.isArray(data.axeRows) && data.axeRows.length) {
    summary.optional_modules.axe = {
      pages_scanned: new Set(data.axeRows.map((r) => r.page)).size,
      violations: data.axeRows.length,
      critical: data.axeRows.filter((r) => String(r.impact).toLowerCase() === "critical").length,
      serious: data.axeRows.filter((r) => String(r.impact).toLowerCase() === "serious").length,
    };
  }
  if (Array.isArray(data.securityRows) && data.securityRows.length) {
    summary.optional_modules.security = {
      checks: data.securityRows.length,
      missing_hsts: data.securityRows.filter((r) => String(r.has_hsts) !== "yes").length,
      missing_csp: data.securityRows.filter((r) => String(r.has_csp) !== "yes").length,
      missing_referrer_policy: data.securityRows.filter((r) => String(r.has_referrer_policy) !== "yes").length,
    };
  }
  if (Array.isArray(data.canonicalRows) && data.canonicalRows.length) {
    summary.optional_modules.canonical_hreflang = {
      pages_scanned: data.canonicalRows.length,
      missing_canonical: data.canonicalRows.filter((r) => String(r.has_canonical) !== "yes").length,
      missing_hreflang: data.canonicalRows.filter((r) => String(r.hreflang_count || "0") === "0").length,
      canonical_non_self: data.canonicalRows.filter((r) => String(r.canonical_self) === "no").length,
    };
  }
  if (Array.isArray(data.variantRows) && data.variantRows.length) {
    summary.optional_modules.variant_schema = {
      rows: data.variantRows.length,
      failing_rows: data.variantRows.filter((r) => String(r.status) === "fail").length,
      not_applicable_rows: data.variantRows.filter((r) => String(r.status) === "not_applicable").length,
    };
  }
  if (data.ecommJson && Object.keys(data.ecommJson).length) {
    summary.optional_modules.ecomm_instrumentation = data.ecommJson.summary || data.ecommJson;
  }
  if (data.gscJson && Object.keys(data.gscJson).length) {
    summary.optional_modules.gsc = data.gscJson.summary || data.gscJson;
  }
  if (Array.isArray(data.pdfRows) && data.pdfRows.length) {
    summary.optional_modules.pdf_validation = {
      links_checked: data.pdfRows.length,
      failures: data.pdfRows.filter((r) => String(r.status) !== "ok").length,
    };
  }
  if (Array.isArray(data.aiRows) && data.aiRows.length) {
    summary.optional_modules.ai_heuristics = {
      pages_scanned: data.aiRows.length,
      avg_risk_score: avg(data.aiRows.map((r) => num(r.risk_score))),
      high_risk_pages: data.aiRows.filter((r) => num(r.risk_score) >= 70).length,
    };
  }
  if (Array.isArray(data.backlinkEquityRows) && data.backlinkEquityRows.length) {
    const bucketCounts = data.backlinkEquityRows.reduce((acc, row) => {
      const bucket = String(row.preservation_bucket || "unknown");
      acc[bucket] = (acc[bucket] || 0) + 1;
      return acc;
    }, {});
    summary.optional_modules.backlink_equity = {
      rows: data.backlinkEquityRows.length,
      buckets: bucketCounts,
      weighted_risk_score: data.backlinkEquityRows.reduce((acc, row) => acc + num(row.weighted_risk), 0),
    };
  }

  return summary;
}

function renderScore(value) {
  return Number(num(value).toFixed(2));
}

function toMarkdown(summary, manifestPath) {
  const s = summary.scorecard;
  const lines = [];
  lines.push("# Pro Audit Summary");
  lines.push("");
  lines.push(`Generated: ${summary.generated_at}`);
  lines.push(`Pages compared: **${summary.pages_compared}**`);
  lines.push(`Manifest: \`${manifestPath}\``);
  lines.push("");
  lines.push("## Scorecard");
  lines.push("| Metric | Local | Live | Delta |");
  lines.push("|---|---:|---:|---:|");
  lines.push(`| Avg Total Score | ${renderScore(s.avg_local_total)} | ${renderScore(s.avg_live_total)} | ${renderScore(s.delta_total)} |`);
  lines.push(`| Avg SEO Score | ${renderScore(s.avg_local_seo)} | ${renderScore(s.avg_live_seo)} | ${renderScore(s.delta_seo)} |`);
  lines.push(`| Avg AEO Score | ${renderScore(s.avg_local_aeo)} | ${renderScore(s.avg_live_aeo)} | ${renderScore(s.delta_aeo)} |`);
  lines.push(`| Avg Keyword Strength | ${renderScore(s.avg_local_keyword_strength)} | ${renderScore(s.avg_live_keyword_strength)} | ${renderScore(s.delta_keyword_strength)} |`);
  lines.push(`| Avg UX Heuristic | ${renderScore(s.avg_local_ux)} | ${renderScore(s.avg_live_ux)} | ${renderScore(s.delta_ux)} |`);
  lines.push("");
  lines.push(`Classification: improved **${s.improved}**, neutral **${s.neutral}**, regressed **${s.regressed}**.`);
  lines.push("");

  lines.push("## Top Regressions");
  if (summary.top_regressions.length) {
    lines.push("| Path | Local | Live | Delta |");
    lines.push("|---|---:|---:|---:|");
    summary.top_regressions.forEach((row) => {
      lines.push(`| ${row.path} | ${renderScore(row.local_total_score)} | ${renderScore(row.live_total_score)} | ${renderScore(row.delta_total_score)} |`);
    });
  } else {
    lines.push("No regressions found.");
  }
  lines.push("");

  lines.push("## Top Improvements");
  if (summary.top_improvements.length) {
    lines.push("| Path | Local | Live | Delta |");
    lines.push("|---|---:|---:|---:|");
    summary.top_improvements.forEach((row) => {
      lines.push(`| ${row.path} | ${renderScore(row.local_total_score)} | ${renderScore(row.live_total_score)} | ${renderScore(row.delta_total_score)} |`);
    });
  } else {
    lines.push("No improvements found.");
  }
  lines.push("");

  lines.push("## Optional Modules");
  const moduleKeys = Object.keys(summary.optional_modules || {});
  if (!moduleKeys.length) {
    lines.push("No optional module outputs found.");
  } else {
    moduleKeys.forEach((key) => {
      lines.push(`### ${key.replace(/_/g, " ")}`);
      lines.push("```json");
      lines.push(JSON.stringify(summary.optional_modules[key], null, 2));
      lines.push("```");
    });
  }
  lines.push("");

  return `${lines.join("\n")}\n`;
}

async function main() {
  const opts = parseArgs();
  const manifest = readJsonFile(opts.manifest, { steps: [] });

  const seoRows = loadOptional(path.join(opts.outDir, "01-seo-compare.csv"), []);
  if (!seoRows.length) {
    throw new Error(`Missing or empty SEO CSV: ${path.join(opts.outDir, "01-seo-compare.csv")}`);
  }

  const data = {
    seoRows,
    lighthouseSummary: loadOptional(path.join(opts.outDir, "06-lighthouse-summary.json"), {}),
    psiRows: loadOptional(path.join(opts.outDir, "07-psi.csv"), []),
    cruxJson: loadOptional(path.join(opts.outDir, "08-crux-origin.json"), {}),
    axeRows: loadOptional(path.join(opts.outDir, "09-axe.csv"), []),
    securityRows: loadOptional(path.join(opts.outDir, "10-security.csv"), []),
    canonicalRows: loadOptional(path.join(opts.outDir, "11-canonical-hreflang.csv"), []),
    variantRows: loadOptional(path.join(opts.outDir, "12-variant-schema.csv"), []),
    ecommJson: loadOptional(path.join(opts.outDir, "13-ecomm-instrumentation.json"), {}),
    gscJson: loadOptional(path.join(opts.outDir, "14-gsc-performance.json"), {}),
    pdfRows: loadOptional(path.join(opts.outDir, "15-pdf-validation.csv"), []),
    aiRows: loadOptional(path.join(opts.outDir, "16-ai-heuristics.csv"), []),
    backlinkEquityRows: loadOptional(path.join(opts.outDir, "17-backlink-equity.csv"), []),
  };

  const summary = buildSummary(data);
  summary.manifest = manifest;
  summary.files = {
    out_dir: opts.outDir,
    manifest: opts.manifest,
    summary_md: opts.outMd,
    summary_json: opts.outJson,
    summary_zip: opts.outZip,
  };

  writeJson(opts.outJson, summary);
  writeText(opts.outMd, toMarkdown(summary, opts.manifest));

  const zipResult = zipFolderWithSystemZip(opts.outDir, opts.outZip);
  if (!zipResult.ok) {
    console.warn(`Warning: system zip failed (${zipResult.status}); trying zip-a-folder fallback.`);
    try {
      const { zip } = require("zip-a-folder");
      await zip(opts.outDir, opts.outZip);
    } catch (err) {
      console.warn(`Warning: unable to create zip (${zipResult.status}).`);
      console.warn(zipResult.stderr || zipResult.stdout || "zip command failed");
      console.warn(err && err.message ? err.message : String(err));
    }
  }
}

main().catch((err) => {
  console.error(err && err.stack ? err.stack : err);
  process.exit(1);
});
