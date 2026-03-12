#!/usr/bin/env node
/* eslint-disable no-console */

const path = require("path");
const puppeteer = require("puppeteer");
const {
  getArgValue,
  normalizePath,
  pickTopRowsByScore,
  readCsvFile,
  writeCsv,
  writeJson,
  writeText,
  todayIsoDate,
} = require("../seo/lib/audit-common");

const DEFAULTS = {
  origin: "http://localhost:3000",
  samplePages: 30,
  outJson: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "09-axe.json"),
  outCsv: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "09-axe.csv"),
  outMd: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "09-axe.md"),
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };
  opts.seoCsv = path.resolve(process.cwd(), getArgValue(args, "--seo-csv", ""));
  opts.origin = String(getArgValue(args, "--origin", opts.origin)).trim();
  opts.outJson = path.resolve(process.cwd(), getArgValue(args, "--out-json", opts.outJson));
  opts.outCsv = path.resolve(process.cwd(), getArgValue(args, "--out-csv", opts.outCsv));
  opts.outMd = path.resolve(process.cwd(), getArgValue(args, "--out-md", opts.outMd));
  const samplePages = Number(getArgValue(args, "--sample-pages", opts.samplePages));
  if (Number.isFinite(samplePages) && samplePages > 0) opts.samplePages = Math.floor(samplePages);
  return opts;
}

function toMd(summary, rows) {
  const lines = [];
  lines.push("# Axe Accessibility Report");
  lines.push("");
  lines.push(`Generated: ${summary.generated_at}`);
  lines.push(`Pages scanned: **${summary.pages_scanned}**`);
  lines.push(`Violations: **${summary.violations}**`);
  lines.push(`Critical: **${summary.critical}**`);
  lines.push(`Serious: **${summary.serious}**`);
  lines.push("");
  lines.push("## Top Rules");
  if (!summary.top_rules.length) {
    lines.push("No violations found.");
  } else {
    lines.push("| Rule | Count |");
    lines.push("|---|---:|");
    summary.top_rules.forEach((rule) => lines.push(`| ${rule.id} | ${rule.count} |`));
  }
  lines.push("");
  lines.push("## Sample Violations");
  const sample = rows.slice(0, 20);
  if (!sample.length) {
    lines.push("None.");
  } else {
    lines.push("| Page | Impact | Rule | Nodes |");
    lines.push("|---|---|---|---:|");
    sample.forEach((row) => {
      lines.push(`| ${row.page} | ${row.impact} | ${row.rule_id} | ${row.node_count} |`);
    });
  }
  lines.push("");
  return `${lines.join("\n")}\n`;
}

async function main() {
  const opts = parseArgs();
  if (!opts.seoCsv) throw new Error("Missing --seo-csv.");

  const rows = readCsvFile(opts.seoCsv);
  const sample = pickTopRowsByScore(rows, { limit: opts.samplePages })
    .map((row) => normalizePath(row.path || "/"));

  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  });

  const violationsRows = [];
  const pageSummaries = [];
  try {
    for (const pagePath of sample) {
      const url = new URL(pagePath, opts.origin).toString();
      const page = await browser.newPage();
      try {
        await page.goto(url, { waitUntil: "networkidle2", timeout: 40000 });
        await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
        const result = await page.evaluate(async () => window.axe.run(document, {
          resultTypes: ["violations"],
        }));
        const violations = Array.isArray(result?.violations) ? result.violations : [];
        pageSummaries.push({
          path: pagePath,
          url,
          status: "ok",
          violation_count: violations.length,
        });
        violations.forEach((violation) => {
          violationsRows.push({
            page: pagePath,
            url,
            impact: violation.impact || "unknown",
            rule_id: violation.id,
            rule_help: violation.help || "",
            help_url: violation.helpUrl || "",
            node_count: Array.isArray(violation.nodes) ? violation.nodes.length : 0,
          });
        });
      } catch (err) {
        pageSummaries.push({
          path: pagePath,
          url,
          status: "failed",
          violation_count: 0,
          error: err && err.message ? err.message : String(err),
        });
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }

  const topRulesMap = violationsRows.reduce((acc, row) => {
    acc[row.rule_id] = (acc[row.rule_id] || 0) + 1;
    return acc;
  }, {});
  const topRules = Object.entries(topRulesMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([id, count]) => ({ id, count }));

  const summary = {
    generated_at: new Date().toISOString(),
    pages_scanned: pageSummaries.length,
    pages_failed: pageSummaries.filter((p) => p.status !== "ok").length,
    violations: violationsRows.length,
    critical: violationsRows.filter((r) => r.impact === "critical").length,
    serious: violationsRows.filter((r) => r.impact === "serious").length,
    moderate: violationsRows.filter((r) => r.impact === "moderate").length,
    minor: violationsRows.filter((r) => r.impact === "minor").length,
    top_rules: topRules,
    page_summaries: pageSummaries,
  };

  writeCsv(opts.outCsv, violationsRows);
  writeJson(opts.outJson, { summary, rows: violationsRows });
  writeText(opts.outMd, toMd(summary, violationsRows));
  console.log(`Axe CSV written: ${opts.outCsv}`);
  console.log(`Axe JSON written: ${opts.outJson}`);
  console.log(`Axe MD written: ${opts.outMd}`);
}

main().catch((err) => {
  console.error(err && err.stack ? err.stack : err);
  process.exit(1);
});
