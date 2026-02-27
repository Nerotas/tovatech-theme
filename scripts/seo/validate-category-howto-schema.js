#!/usr/bin/env node
/* eslint-disable no-console */

const fs = require("fs");
const path = require("path");

const today = new Date().toISOString().slice(0, 10);

const DEFAULTS = {
  routerTemplate: "../../tovatech-theme/templates/pages/category.html",
  templatesRoot: "../../tovatech-theme/templates",
  localOrigin: "http://localhost:3000",
  timeoutMs: 20000,
  skipUrlCheck: false,
  failOnError: false,
  outJson: `../../exports/category-howto-validation-${today}.json`,
  outMd: `../../reports/category/CATEGORY-HOWTO-VALIDATION-${today}.md`,
};

const STRICT_CHECK_URLS = [
  "/moisture-analyzers/",
  "/hplc-flow-meters/",
  "/flammable-solvent-cleaning/beaker-kits/",
  "/flammable-solvent-cleaning/elmasolvex/",
  "/flammable-solvent-cleaning/sol-xp/",
];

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
    } else if (arg === "--local-origin") {
      opts.localOrigin = String(args[i + 1] || opts.localOrigin).trim();
      i += 1;
    } else if (arg === "--timeout-ms") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n > 0) opts.timeoutMs = Math.floor(n);
      i += 1;
    } else if (arg === "--skip-url-check") {
      opts.skipUrlCheck = true;
    } else if (arg === "--fail-on-error") {
      opts.failOnError = true;
    } else if (arg === "--out-json") {
      opts.outJson = String(args[i + 1] || opts.outJson).trim();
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
  return strictEligible ? "strict_eligible" : advisory ? "advisory" : "ineligible";
}

function extractJsonLdBlocks(html) {
  const blocks = [];
  const re = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match = re.exec(html);
  while (match) {
    blocks.push(String(match[1] || "").trim());
    match = re.exec(html);
  }
  return blocks;
}

function hasType(typeValue, targetType) {
  if (!typeValue) return false;
  if (Array.isArray(typeValue)) return typeValue.some((item) => String(item) === targetType);
  return String(typeValue) === targetType;
}

function collectTypedNodes(node, targetType, out) {
  if (Array.isArray(node)) {
    node.forEach((item) => collectTypedNodes(item, targetType, out));
    return;
  }
  if (!node || typeof node !== "object") return;
  if (hasType(node["@type"], targetType)) out.push(node);
  for (const value of Object.values(node)) collectTypedNodes(value, targetType, out);
}

function collectIds(node, out) {
  if (Array.isArray(node)) {
    node.forEach((item) => collectIds(item, out));
    return;
  }
  if (!node || typeof node !== "object") return;
  if (typeof node["@id"] === "string" && node["@id"].trim()) out.push(node["@id"].trim());
  for (const value of Object.values(node)) collectIds(value, out);
}

function parseSchemaFromHtml(html) {
  const blocks = extractJsonLdBlocks(html);
  const parsed = [];
  const parseErrors = [];
  blocks.forEach((block, index) => {
    try {
      parsed.push(JSON.parse(block));
    } catch (err) {
      parseErrors.push({ block_index: index, message: err.message });
    }
  });

  const howToNodes = [];
  parsed.forEach((doc) => collectTypedNodes(doc, "HowTo", howToNodes));

  const allIds = [];
  parsed.forEach((doc) => collectIds(doc, allIds));
  const idCounts = new Map();
  allIds.forEach((id) => idCounts.set(id, (idCounts.get(id) || 0) + 1));
  const duplicateIds = [...idCounts.entries()]
    .filter(([, count]) => count > 1)
    .map(([id, count]) => ({ id, count }));

  return {
    jsonLdBlockCount: blocks.length,
    parsedJsonLdCount: parsed.length,
    parseErrors,
    howToNodes,
    duplicateIds,
  };
}

function toError(kind, scope, message, details = undefined) {
  return {
    kind,
    scope,
    message,
    ...(details ? { details } : {}),
  };
}

async function fetchHtml(url, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent": "CategoryHowToValidator/1.0",
        Accept: "text/html,application/xhtml+xml",
      },
    });
    const html = await response.text();
    return { status: response.status, html };
  } catch (err) {
    return { status: 0, html: "", error: err.message };
  } finally {
    clearTimeout(timer);
  }
}

function buildMarkdown({
  generatedAt,
  templateChecks,
  urlChecks,
  errors,
  skipUrlCheck,
  localOrigin,
  repoRoot,
  routerTemplatePath,
  templatesRootPath,
}) {
  const strictRows = templateChecks.filter((row) => row.eligibility === "strict_eligible");
  const advisoryRows = templateChecks.filter((row) => row.eligibility === "advisory");
  const ineligibleRows = templateChecks.filter((row) => row.eligibility === "ineligible");

  const lines = [];
  lines.push("# Category HowTo Validation Report");
  lines.push("");
  lines.push(`Generated: ${generatedAt}`);
  lines.push(`Router template: \`${path.relative(repoRoot, routerTemplatePath).replace(/\\/g, "/")}\``);
  lines.push(`Templates root: \`${path.relative(repoRoot, templatesRootPath).replace(/\\/g, "/")}\``);
  lines.push(`Local origin: \`${localOrigin}\``);
  lines.push("");
  lines.push("## Summary");
  lines.push(`- Template checks: **${templateChecks.length}**`);
  lines.push(`- Strict eligible templates: **${strictRows.length}**`);
  lines.push(`- Advisory templates: **${advisoryRows.length}**`);
  lines.push(`- Ineligible templates: **${ineligibleRows.length}**`);
  lines.push(`- Errors: **${errors.length}**`);
  lines.push(`- URL checks: **${skipUrlCheck ? "skipped" : String(urlChecks.length)}**`);
  lines.push("");

  lines.push("## Strict Templates");
  if (!strictRows.length) {
    lines.push("- None.");
  } else {
    lines.push("| Template | HowTo Count | Step Count(s) | Duplicate `@id` |");
    lines.push("|---|---:|---|---:|");
    strictRows.forEach((row) => {
      const stepCounts = row.howto_step_counts.length ? row.howto_step_counts.join("|") : "0";
      lines.push(
        `| \`${row.template_path}\` | ${row.howto_count} | ${stepCounts} | ${row.duplicate_id_count} |`,
      );
    });
  }
  lines.push("");

  if (!skipUrlCheck) {
    lines.push("## Local URL Checks");
    if (!urlChecks.length) {
      lines.push("- No URL checks were run.");
    } else {
      lines.push("| URL Path | HTTP | HowTo Count | Parse Errors |");
      lines.push("|---|---:|---:|---:|");
      urlChecks.forEach((row) => {
        lines.push(`| \`${row.path}\` | ${row.http_status} | ${row.howto_count} | ${row.parse_error_count} |`);
      });
    }
    lines.push("");
  }

  lines.push("## Errors");
  if (!errors.length) {
    lines.push("- None.");
  } else {
    errors.forEach((error) => {
      lines.push(`- [${error.kind}] ${error.scope}: ${error.message}`);
    });
  }
  lines.push("");

  return lines.join("\n");
}

async function main() {
  const opts = parseArgs();
  const repoRoot = path.resolve(__dirname, "..", "..");
  const routerTemplatePath = resolveCliPath(opts.routerTemplate);
  const templatesRootPath = resolveCliPath(opts.templatesRoot);
  const outJsonPath = resolveCliPath(opts.outJson);
  const outMdPath = resolveCliPath(opts.outMd);

  if (!fs.existsSync(routerTemplatePath)) {
    throw new Error(`Router template not found: ${routerTemplatePath}`);
  }
  if (!fs.existsSync(templatesRootPath)) {
    throw new Error(`Templates root not found: ${templatesRootPath}`);
  }

  const routerTemplateText = fs.readFileSync(routerTemplatePath, "utf8");
  const categoryComponents = extractCategoryComponentRefs(routerTemplateText);

  const templateChecks = [];
  const errors = [];

  for (const component of categoryComponents) {
    const templateFilePath = path.join(templatesRootPath, `${component}.html`);
    const exists = fs.existsSync(templateFilePath);
    const templatePathRelative = path.relative(repoRoot, templateFilePath).replace(/\\/g, "/");

    const checkRow = {
      component,
      template_path: templatePathRelative,
      exists,
      eligibility: "ineligible",
      step_heading_count: 0,
      flow_steps_count: 0,
      xp_step_count: 0,
      how_to_heading_count: 0,
      howto_count: 0,
      howto_step_counts: [],
      duplicate_id_count: 0,
      parse_error_count: 0,
    };

    if (!exists) {
      errors.push(toError("missing_template", templatePathRelative, "Router-bound category template file is missing."));
      templateChecks.push(checkRow);
      continue;
    }

    const html = fs.readFileSync(templateFilePath, "utf8");
    const signals = {
      stepHeadingCount: countMatches(html, /<h[1-6]\b[^>]*>\s*Step\s*\d+\s*:/gi),
      flowStepsCount: countMatches(html, /class=(["'])[^"']*\bflow-steps\b[^"']*\1/gi),
      xpStepCount: countMatches(html, /class=(["'])[^"']*\bxp-step\b[^"']*\1/gi),
      howToHeadingCount: countMatches(html, /<h[1-6]\b[^>]*>\s*How to\b/gi),
    };
    const eligibility = classifySignals(signals);

    const schema = parseSchemaFromHtml(html);
    const howToStepCounts = schema.howToNodes.map((node) => {
      const step = Array.isArray(node.step) ? node.step : node.step ? [node.step] : [];
      return step.length;
    });

    checkRow.eligibility = eligibility;
    checkRow.step_heading_count = signals.stepHeadingCount;
    checkRow.flow_steps_count = signals.flowStepsCount;
    checkRow.xp_step_count = signals.xpStepCount;
    checkRow.how_to_heading_count = signals.howToHeadingCount;
    checkRow.howto_count = schema.howToNodes.length;
    checkRow.howto_step_counts = howToStepCounts;
    checkRow.duplicate_id_count = schema.duplicateIds.length;
    checkRow.parse_error_count = schema.parseErrors.length;

    if (schema.parseErrors.length) {
      errors.push(
        toError(
          "schema_parse_error",
          templatePathRelative,
          `Found ${schema.parseErrors.length} JSON-LD parse error(s).`,
          schema.parseErrors,
        ),
      );
    }

    if (eligibility === "strict_eligible" && schema.howToNodes.length !== 1) {
      errors.push(
        toError(
          "strict_howto_count",
          templatePathRelative,
          `Strict-eligible template requires exactly 1 HowTo block; found ${schema.howToNodes.length}.`,
        ),
      );
    }

    if ((eligibility === "advisory" || eligibility === "ineligible") && schema.howToNodes.length > 0) {
      errors.push(
        toError(
          "non_strict_howto_present",
          templatePathRelative,
          `Non-strict template should not include HowTo; found ${schema.howToNodes.length}.`,
        ),
      );
    }

    schema.howToNodes.forEach((howToNode, howToIndex) => {
      const steps = Array.isArray(howToNode.step) ? howToNode.step : howToNode.step ? [howToNode.step] : [];

      if (steps.length < 3) {
        errors.push(
          toError(
            "howto_steps_too_short",
            templatePathRelative,
            `HowTo[${howToIndex}] has ${steps.length} step(s); minimum is 3.`,
          ),
        );
      }

      steps.forEach((step, stepIndex) => {
        const stepName = step && typeof step === "object" ? String(step.name || "").trim() : "";
        const stepText = step && typeof step === "object" ? String(step.text || "").trim() : "";
        const expectedPosition = stepIndex + 1;
        const position = step && typeof step === "object" ? Number(step.position) : NaN;

        if (!stepName) {
          errors.push(
            toError(
              "howto_step_missing_name",
              templatePathRelative,
              `HowTo[${howToIndex}] step ${expectedPosition} is missing a non-empty name.`,
            ),
          );
        }
        if (!stepText) {
          errors.push(
            toError(
              "howto_step_missing_text",
              templatePathRelative,
              `HowTo[${howToIndex}] step ${expectedPosition} is missing a non-empty text.`,
            ),
          );
        }
        if (!Number.isFinite(position) || position !== expectedPosition) {
          errors.push(
            toError(
              "howto_step_position",
              templatePathRelative,
              `HowTo[${howToIndex}] step ${expectedPosition} has invalid position (${Number.isFinite(position) ? position : "missing"}).`,
            ),
          );
        }
      });
    });

    if (schema.duplicateIds.length) {
      errors.push(
        toError(
          "duplicate_schema_ids",
          templatePathRelative,
          `Found ${schema.duplicateIds.length} duplicate @id value(s).`,
          schema.duplicateIds,
        ),
      );
    }

    templateChecks.push(checkRow);
  }

  const urlChecks = [];
  if (!opts.skipUrlCheck) {
    for (const urlPath of STRICT_CHECK_URLS) {
      const url = new URL(urlPath, opts.localOrigin).toString();
      const response = await fetchHtml(url, opts.timeoutMs);
      const urlCheck = {
        path: urlPath,
        url,
        http_status: response.status,
        howto_count: 0,
        parse_error_count: 0,
      };

      if (response.status < 200 || response.status >= 300 || !response.html) {
        errors.push(
          toError(
            "url_fetch_failure",
            urlPath,
            `Failed to fetch local page (status ${response.status}${response.error ? `, ${response.error}` : ""}).`,
          ),
        );
        urlChecks.push(urlCheck);
        continue;
      }

      const schema = parseSchemaFromHtml(response.html);
      urlCheck.howto_count = schema.howToNodes.length;
      urlCheck.parse_error_count = schema.parseErrors.length;

      if (schema.parseErrors.length) {
        errors.push(
          toError("url_schema_parse_error", urlPath, `Rendered page has ${schema.parseErrors.length} JSON-LD parse error(s).`),
        );
      }
      if (schema.howToNodes.length !== 1) {
        errors.push(
          toError(
            "url_howto_count",
            urlPath,
            `Rendered strict page requires exactly 1 HowTo block; found ${schema.howToNodes.length}.`,
          ),
        );
      }
      urlChecks.push(urlCheck);
    }
  }

  const generatedAt = new Date().toISOString();
  const pass = errors.length === 0;

  const payload = {
    generated_at: generatedAt,
    date: today,
    pass,
    options: {
      local_origin: opts.localOrigin,
      skip_url_check: opts.skipUrlCheck,
      timeout_ms: opts.timeoutMs,
    },
    template_checks: templateChecks,
    url_checks: urlChecks,
    errors,
  };

  const mdReport = buildMarkdown({
    generatedAt,
    templateChecks,
    urlChecks,
    errors,
    skipUrlCheck: opts.skipUrlCheck,
    localOrigin: opts.localOrigin,
    repoRoot,
    routerTemplatePath,
    templatesRootPath,
  });

  ensureDir(outJsonPath);
  ensureDir(outMdPath);
  fs.writeFileSync(outJsonPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  fs.writeFileSync(outMdPath, `${mdReport}\n`, "utf8");

  console.log(`HowTo validation JSON: ${outJsonPath}`);
  console.log(`HowTo validation MD  : ${outMdPath}`);
  console.log(`Validation status: ${pass ? "PASS" : "FAIL"} (${errors.length} error(s))`);

  if (!pass && opts.failOnError) process.exit(1);
}

main();
