#!/usr/bin/env node
/* eslint-disable no-console */

const fs = require("fs");
const path = require("path");

const today = new Date().toISOString().slice(0, 10);

const DEFAULTS = {
  routerTemplate: "../../tovatech-theme/templates/pages/category.html",
  templatesRoot: "../../tovatech-theme/templates",
  outJson: `../../exports/category-howto-scan-${today}.json`,
  outCsv: `../../exports/category-howto-scan-${today}.csv`,
  outMd: `../../reports/category/CATEGORY-HOWTO-SCAN-${today}.md`,
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--router-template") {
      opts.routerTemplate = String(args[i + 1] || opts.routerTemplate).trim();
      i += 1;
    } else if (arg === "--templates-root") {
      opts.templatesRoot = String(args[i + 1] || opts.templatesRoot).trim();
      i += 1;
    } else if (arg === "--out-json") {
      opts.outJson = String(args[i + 1] || opts.outJson).trim();
      i += 1;
    } else if (arg === "--out-csv") {
      opts.outCsv = String(args[i + 1] || opts.outCsv).trim();
      i += 1;
    } else if (arg === "--out-md") {
      opts.outMd = String(args[i + 1] || opts.outMd).trim();
      i += 1;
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

function listAllCategoryComponents(templatesRootPath) {
  const componentsRoot = path.join(templatesRootPath, "components", "category");
  if (!fs.existsSync(componentsRoot)) return [];

  const out = [];
  const walk = (currentDir) => {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      const abs = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        walk(abs);
      } else if (entry.isFile() && entry.name.endsWith(".html")) {
        const rel = path.relative(path.join(templatesRootPath, "components"), abs).replace(/\\/g, "/");
        out.push(`components/${rel.replace(/\.html$/i, "")}`);
      }
    }
  };

  walk(componentsRoot);
  return out.sort();
}

function extractCategoryComponentRefs(routerTemplateText) {
  const refs = routerTemplateText.match(/components\/category\/[a-zA-Z0-9_/-]+/g) || [];
  return [...new Set(refs)].sort();
}

function countMatches(text, regex) {
  return (text.match(regex) || []).length;
}

function classifySignals(signals) {
  const strictEligible =
    signals.stepHeadingCount >= 2 || signals.flowStepsCount >= 1 || signals.xpStepCount >= 3;
  const advisory = !strictEligible && signals.howToHeadingCount >= 1;
  const eligibility = strictEligible ? "strict_eligible" : advisory ? "advisory" : "ineligible";
  const recommendedAction = strictEligible
    ? "implement_howto"
    : advisory
      ? "keep_faq_only"
      : "no_action";
  return { eligibility, recommendedAction };
}

function toCsv(rows) {
  if (!rows.length) return "";
  const headers = Object.keys(rows[0]);
  const escapeCell = (value) => {
    const s = value == null ? "" : String(value);
    if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };
  const out = [headers.join(",")];
  for (const row of rows) {
    out.push(headers.map((header) => escapeCell(row[header])).join(","));
  }
  return out.join("\n");
}

function buildMarkdown({
  generatedAt,
  routerTemplatePath,
  templatesRootPath,
  allCategoryComponentCount,
  results,
  strictEligible,
  advisory,
  ineligible,
}) {
  const lines = [];
  lines.push("# Category HowTo Opportunity Scan");
  lines.push("");
  lines.push(`Generated: ${generatedAt}`);
  lines.push(`Router template: \`${routerTemplatePath}\``);
  lines.push(`Templates root: \`${templatesRootPath}\``);
  lines.push("");
  lines.push("## Summary");
  lines.push(`- Category component files discovered: **${allCategoryComponentCount}**`);
  lines.push(`- Router-bound components scanned: **${results.length}**`);
  lines.push(
    `- Existing category templates with HowTo schema: **${results.filter((row) => row.howto_schema_count > 0).length}**`,
  );
  lines.push(`- Strict eligible: **${strictEligible.length}**`);
  lines.push(`- Advisory: **${advisory.length}**`);
  lines.push(`- Ineligible: **${ineligible.length}**`);
  lines.push("");

  lines.push("## Strict Eligible");
  if (!strictEligible.length) {
    lines.push("- None.");
  } else {
    lines.push("| Component | Step Headings | `flow-steps` | `xp-step` | Existing FAQ | Existing HowTo | Action |");
    lines.push("|---|---:|---:|---:|---:|---:|---|");
    for (const row of strictEligible) {
      lines.push(
        `| \`${row.component}\` | ${row.step_heading_count} | ${row.flow_steps_count} | ${row.xp_step_count} | ${row.faq_schema_count} | ${row.howto_schema_count} | ${row.recommended_action} |`,
      );
    }
  }
  lines.push("");

  lines.push("## Advisory");
  if (!advisory.length) {
    lines.push("- None.");
  } else {
    lines.push("| Component | `How to` Headings | Existing FAQ | Existing HowTo | Action |");
    lines.push("|---|---:|---:|---:|---|");
    for (const row of advisory) {
      lines.push(
        `| \`${row.component}\` | ${row.how_to_heading_count} | ${row.faq_schema_count} | ${row.howto_schema_count} | ${row.recommended_action} |`,
      );
    }
  }
  lines.push("");

  lines.push("## Ineligible");
  lines.push(`- Count: **${ineligible.length}**`);
  lines.push("");

  return lines.join("\n");
}

function main() {
  const opts = parseArgs();
  const repoRoot = path.resolve(__dirname, "..", "..");
  const routerTemplatePath = resolveCliPath(opts.routerTemplate);
  const templatesRootPath = resolveCliPath(opts.templatesRoot);
  const outJsonPath = resolveCliPath(opts.outJson);
  const outCsvPath = resolveCliPath(opts.outCsv);
  const outMdPath = resolveCliPath(opts.outMd);

  if (!fs.existsSync(routerTemplatePath)) {
    throw new Error(`Router template not found: ${routerTemplatePath}`);
  }

  if (!fs.existsSync(templatesRootPath)) {
    throw new Error(`Templates root not found: ${templatesRootPath}`);
  }

  const routerTemplateText = fs.readFileSync(routerTemplatePath, "utf8");
  const allCategoryComponents = listAllCategoryComponents(templatesRootPath);
  const categoryComponents = extractCategoryComponentRefs(routerTemplateText);

  const results = [];
  for (const component of categoryComponents) {
    const templateFilePath = path.join(templatesRootPath, `${component}.html`);
    const exists = fs.existsSync(templateFilePath);

    const row = {
      component,
      template_path: path.relative(repoRoot, templateFilePath).replace(/\\/g, "/"),
      exists,
      step_heading_count: 0,
      flow_steps_count: 0,
      xp_step_count: 0,
      how_to_heading_count: 0,
      faq_schema_count: 0,
      howto_schema_count: 0,
      eligibility: "ineligible",
      recommended_action: exists ? "no_action" : "missing_template",
    };

    if (exists) {
      const html = fs.readFileSync(templateFilePath, "utf8");
      const signals = {
        stepHeadingCount: countMatches(html, /<h[1-6]\b[^>]*>\s*Step\s*\d+\s*:/gi),
        flowStepsCount: countMatches(html, /class=(["'])[^"']*\bflow-steps\b[^"']*\1/gi),
        xpStepCount: countMatches(html, /class=(["'])[^"']*\bxp-step\b[^"']*\1/gi),
        howToHeadingCount: countMatches(html, /<h[1-6]\b[^>]*>\s*How to\b/gi),
        faqSchemaCount: countMatches(html, /"@type"\s*:\s*"FAQPage"/g),
        howToSchemaCount: countMatches(html, /"@type"\s*:\s*"HowTo"/g),
      };
      const classification = classifySignals(signals);

      row.step_heading_count = signals.stepHeadingCount;
      row.flow_steps_count = signals.flowStepsCount;
      row.xp_step_count = signals.xpStepCount;
      row.how_to_heading_count = signals.howToHeadingCount;
      row.faq_schema_count = signals.faqSchemaCount;
      row.howto_schema_count = signals.howToSchemaCount;
      row.eligibility = classification.eligibility;
      row.recommended_action = classification.recommendedAction;
    }

    results.push(row);
  }

  const strictEligible = results.filter((row) => row.eligibility === "strict_eligible");
  const advisory = results.filter((row) => row.eligibility === "advisory");
  const ineligible = results.filter((row) => row.eligibility === "ineligible");

  const generatedAt = new Date().toISOString();

  const jsonPayload = {
    generated_at: generatedAt,
    date: today,
    policy: {
      objective: "ai_parsing_improvement",
      content_policy: "schema_only_no_copy_rewrites",
      eligibility_policy: "strict",
    },
    totals: {
      category_component_files_discovered: allCategoryComponents.length,
      router_bound_components: results.length,
      strict_eligible: strictEligible.length,
      advisory: advisory.length,
      ineligible: ineligible.length,
      existing_howto_schema_components: results.filter((row) => row.howto_schema_count > 0).length,
      existing_faq_schema_components: results.filter((row) => row.faq_schema_count > 0).length,
    },
    strict_eligible_components: strictEligible.map((row) => row.component),
    advisory_components: advisory.map((row) => row.component),
    ineligible_components: ineligible.map((row) => row.component),
    results,
  };

  const csvRows = results.map((row) => ({
    component: row.component,
    template_path: row.template_path,
    exists: row.exists ? "yes" : "no",
    step_heading_count: row.step_heading_count,
    flow_steps_count: row.flow_steps_count,
    xp_step_count: row.xp_step_count,
    how_to_heading_count: row.how_to_heading_count,
    faq_schema_count: row.faq_schema_count,
    howto_schema_count: row.howto_schema_count,
    eligibility: row.eligibility,
    recommended_action: row.recommended_action,
  }));

  const mdReport = buildMarkdown({
    generatedAt,
    routerTemplatePath: path.relative(repoRoot, routerTemplatePath).replace(/\\/g, "/"),
    templatesRootPath: path.relative(repoRoot, templatesRootPath).replace(/\\/g, "/"),
    allCategoryComponentCount: allCategoryComponents.length,
    results,
    strictEligible,
    advisory,
    ineligible,
  });

  ensureDir(outJsonPath);
  ensureDir(outCsvPath);
  ensureDir(outMdPath);

  fs.writeFileSync(outJsonPath, `${JSON.stringify(jsonPayload, null, 2)}\n`, "utf8");
  fs.writeFileSync(outCsvPath, `${toCsv(csvRows)}\n`, "utf8");
  fs.writeFileSync(outMdPath, `${mdReport}\n`, "utf8");

  console.log(`HowTo scan JSON: ${outJsonPath}`);
  console.log(`HowTo scan CSV: ${outCsvPath}`);
  console.log(`HowTo scan MD : ${outMdPath}`);
  console.log(`Strict eligible: ${strictEligible.length}`);
  console.log(`Advisory: ${advisory.length}`);
  console.log(`Ineligible: ${ineligible.length}`);
}

main();
