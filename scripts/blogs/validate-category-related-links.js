#!/usr/bin/env node
/* eslint-disable no-console */

const fs = require("fs");
const path = require("path");

const today = new Date().toISOString().slice(0, 10);

const DEFAULTS = {
  mapJson: "",
  mapTemplate: "../../tovatech-theme/templates/components/category/related-articles-map.html",
  categoryTemplate: "../../tovatech-theme/templates/pages/category.html",
  outJson: `../../exports/category-related-links-validation-${today}.json`,
  outMd: `../../reports/category/CATEGORY-RELATED-LINKS-VALIDATION-${today}.md`,
  failOnError: false,
};

const REQUIRED_FIRST_WAVE_URLS = [
  "/ultrasonic-cleaners/",
  "/ultrasonic-cleaners/benchtop/",
  "/ultrasonic-cleaners/industrial/",
  "/ultrasonic-cleaners/ultrasonic-cleaning-solutions/",
  "/cleaning-with-flammable-solvents/",
  "/flammable-solvent-cleaning/",
  "/flammable-solvent-cleaning/sol-xp/",
  "/flammable-solvent-cleaning/elmasolvex/",
  "/flammable-solvent-cleaning/beaker-kits/",
];

const FIRST_WAVE_COMPONENT_FILES = [
  "../../tovatech-theme/templates/components/category/ultrasonic-cleaners.html",
  "../../tovatech-theme/templates/components/category/ultrasonic-cleaners/benchtop.html",
  "../../tovatech-theme/templates/components/category/ultrasonic-cleaners/industrial.html",
  "../../tovatech-theme/templates/components/category/cleaner-solutions.html",
  "../../tovatech-theme/templates/components/category/flammable-solvents.html",
  "../../tovatech-theme/templates/components/category/flammable-solvents/sol-xp.html",
  "../../tovatech-theme/templates/components/category/flammable-solvents/elmasolvex.html",
  "../../tovatech-theme/templates/components/category/flammable-solvents/beaker-kit.html",
];

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--map-json") {
      opts.mapJson = String(args[i + 1] || "").trim();
      i += 1;
    } else if (arg === "--map-template") {
      opts.mapTemplate = String(args[i + 1] || opts.mapTemplate).trim();
      i += 1;
    } else if (arg === "--category-template") {
      opts.categoryTemplate = String(args[i + 1] || opts.categoryTemplate).trim();
      i += 1;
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
  if (!rawPath) return "/";
  let p = String(rawPath).trim();
  if (!p.startsWith("/")) p = `/${p}`;
  p = p.replace(/\/{2,}/g, "/");
  if (p.length > 1 && !p.endsWith("/") && !/\.[a-z0-9]{2,5}$/i.test(p)) p = `${p}/`;
  return p;
}

function getLatestExportFile(pattern) {
  const exportsDir = path.resolve(__dirname, "../../exports");
  if (!fs.existsSync(exportsDir)) return "";

  const matches = fs
    .readdirSync(exportsDir)
    .filter((name) => pattern.test(name))
    .map((name) => {
      const full = path.join(exportsDir, name);
      return { full, mtime: fs.statSync(full).mtimeMs };
    })
    .sort((a, b) => b.mtime - a.mtime);

  return matches.length ? matches[0].full : "";
}

function toCsvPath(filePath) {
  return path.relative(path.resolve(__dirname, "../.."), filePath).replace(/\\/g, "/");
}

function buildMarkdown({ generatedAt, mapJsonPath, mapTemplatePath, categoryTemplatePath, errors, warnings, checks }) {
  const lines = [];
  lines.push("# Category Related Articles Validation");
  lines.push("");
  lines.push(`Generated: ${generatedAt}`);
  lines.push("");
  lines.push("## Inputs");
  lines.push(`- Mapping JSON: \`${toCsvPath(mapJsonPath)}\``);
  lines.push(`- Map template: \`${toCsvPath(mapTemplatePath)}\``);
  lines.push(`- Category template: \`${toCsvPath(categoryTemplatePath)}\``);
  lines.push("");
  lines.push("## Summary");
  lines.push(`- Checks run: **${checks.length}**`);
  lines.push(`- Errors: **${errors.length}**`);
  lines.push(`- Warnings: **${warnings.length}**`);
  lines.push("");

  lines.push("## Check Results");
  lines.push("| Check | Status | Detail |");
  lines.push("|---|---|---|");
  checks.forEach((check) => {
    lines.push(`| ${check.name} | ${check.status} | ${check.detail} |`);
  });
  lines.push("");

  lines.push("## Errors");
  if (!errors.length) {
    lines.push("- None.");
  } else {
    errors.forEach((err) => lines.push(`- ${err}`));
  }
  lines.push("");

  lines.push("## Warnings");
  if (!warnings.length) {
    lines.push("- None.");
  } else {
    warnings.forEach((warning) => lines.push(`- ${warning}`));
  }
  lines.push("");

  return lines.join("\n");
}

function addCheck(checks, name, pass, detail) {
  checks.push({
    name,
    status: pass ? "pass" : "fail",
    detail,
  });
}

function main() {
  const opts = parseArgs();

  const mapJsonPath = opts.mapJson
    ? resolveCliPath(opts.mapJson)
    : getLatestExportFile(/^category-related-links-.*\.json$/i);
  const mapTemplatePath = resolveCliPath(opts.mapTemplate);
  const categoryTemplatePath = resolveCliPath(opts.categoryTemplate);
  const outJsonPath = resolveCliPath(opts.outJson);
  const outMdPath = resolveCliPath(opts.outMd);

  const errors = [];
  const warnings = [];
  const checks = [];

  if (!mapJsonPath || !fs.existsSync(mapJsonPath)) {
    throw new Error("Missing category-related-links JSON export. Run npm run category:blogs:build first.");
  }

  const payload = JSON.parse(fs.readFileSync(mapJsonPath, "utf8"));
  const categories = Array.isArray(payload && payload.categories) ? payload.categories : [];

  const linksByUrl = new Map();
  categories.forEach((category) => {
    const links = Array.isArray(category.selected_links) ? category.selected_links : [];
    const urls = [...new Set([...(category.category_urls || []), category.canonical_url].filter(Boolean).map(normalizePath))];
    urls.forEach((url) => {
      linksByUrl.set(url, links);
    });
  });

  REQUIRED_FIRST_WAVE_URLS.forEach((categoryUrl) => {
    const normalizedUrl = normalizePath(categoryUrl);
    const links = linksByUrl.get(normalizedUrl);
    if (!links) {
      errors.push(`Missing mapped links for required category: ${normalizedUrl}`);
      return;
    }

    if (links.length !== 2) {
      errors.push(`Category ${normalizedUrl} has ${links.length} links (expected 2).`);
    }

    const seen = new Set();
    links.forEach((link, index) => {
      const pathName = normalizePath(link.path || "");
      if (!pathName.startsWith("/blog/")) {
        errors.push(`Category ${normalizedUrl} link ${index + 1} is not internal /blog path: ${pathName}`);
      }
      if (/^https?:\/\//i.test(String(link.path || ""))) {
        errors.push(`Category ${normalizedUrl} link ${index + 1} is absolute URL, expected relative path: ${link.path}`);
      }
      if (!["A", "B"].includes(String(link.grade || "").toUpperCase())) {
        errors.push(`Category ${normalizedUrl} link ${index + 1} has invalid grade: ${link.grade}`);
      }
      if (seen.has(pathName)) {
        errors.push(`Category ${normalizedUrl} has duplicate blog path: ${pathName}`);
      }
      seen.add(pathName);
    });
  });

  addCheck(
    checks,
    "Required first-wave categories mapped",
    REQUIRED_FIRST_WAVE_URLS.every((url) => linksByUrl.has(normalizePath(url))),
    `${REQUIRED_FIRST_WAVE_URLS.length} required URLs checked`,
  );

  if (!fs.existsSync(mapTemplatePath)) {
    errors.push(`Missing related-articles map template: ${toCsvPath(mapTemplatePath)}`);
  } else {
    const mapTemplate = fs.readFileSync(mapTemplatePath, "utf8");

    REQUIRED_FIRST_WAVE_URLS.forEach((categoryUrl) => {
      const needle = `category.url '===' '${normalizePath(categoryUrl)}'`;
      if (!mapTemplate.includes(needle)) {
        errors.push(`Map template missing branch for ${normalizePath(categoryUrl)}`);
      }
    });

    if (!/"@type"\s*:\s*"ItemList"/i.test(mapTemplate)) {
      errors.push("Map template does not include ItemList JSON-LD.");
    }

    if (/https?:\/\/(www\.)?tovatech\.com\/blog\//i.test(mapTemplate)) {
      errors.push("Map template contains hardcoded absolute tovatech.com/blog links.");
    }
  }

  addCheck(
    checks,
    "Map template branches + ItemList",
    fs.existsSync(mapTemplatePath) && !errors.some((err) => err.includes("Map template")),
    "Verified branch coverage, ItemList, and internal links",
  );

  if (!fs.existsSync(categoryTemplatePath)) {
    errors.push(`Missing category template: ${toCsvPath(categoryTemplatePath)}`);
  } else {
    const categoryTemplate = fs.readFileSync(categoryTemplatePath, "utf8");
    if (!categoryTemplate.includes("{{> components/category/related-articles}}")) {
      errors.push("Category template is missing related-articles partial include.");
    }
  }

  addCheck(
    checks,
    "Category template include",
    fs.existsSync(categoryTemplatePath) && !errors.some((err) => err.includes("Category template")),
    "Verified related-articles include in category page router",
  );

  FIRST_WAVE_COMPONENT_FILES.forEach((filePath) => {
    const absolutePath = resolveCliPath(filePath);
    if (!fs.existsSync(absolutePath)) {
      warnings.push(`Component file not found (skipped): ${toCsvPath(absolutePath)}`);
      return;
    }

    const html = fs.readFileSync(absolutePath, "utf8");
    if (/https?:\/\/(www\.)?tovatech\.com\/blog\//i.test(html)) {
      errors.push(`Hardcoded absolute blog URL found in ${toCsvPath(absolutePath)}`);
    }
  });

  addCheck(
    checks,
    "No hardcoded absolute blog links in first-wave modules",
    !errors.some((err) => err.startsWith("Hardcoded absolute blog URL")),
    `${FIRST_WAVE_COMPONENT_FILES.length} component files scanned`,
  );

  const generatedAt = new Date().toISOString();
  const report = {
    generated_at: generatedAt,
    pass: errors.length === 0,
    inputs: {
      map_json: mapJsonPath,
      map_template: mapTemplatePath,
      category_template: categoryTemplatePath,
    },
    checks,
    errors,
    warnings,
  };

  const md = buildMarkdown({
    generatedAt,
    mapJsonPath,
    mapTemplatePath,
    categoryTemplatePath,
    errors,
    warnings,
    checks,
  });

  ensureDir(outJsonPath);
  ensureDir(outMdPath);

  fs.writeFileSync(outJsonPath, `${JSON.stringify(report, null, 2)}\n`);
  fs.writeFileSync(outMdPath, `${md}\n`);

  console.log(`Saved validation JSON: ${outJsonPath}`);
  console.log(`Saved validation report: ${outMdPath}`);
  console.log(`Validation status: ${report.pass ? "PASS" : "FAIL"}`);

  if (!report.pass && opts.failOnError) {
    process.exit(1);
  }
}

try {
  main();
} catch (err) {
  console.error(`Error: ${err.message}`);
  process.exit(1);
}
