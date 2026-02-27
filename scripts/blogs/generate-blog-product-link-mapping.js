#!/usr/bin/env node
/* eslint-disable no-console */

const fs = require("fs");
const path = require("path");

const today = new Date().toISOString().slice(0, 10);
const repoRoot = path.resolve(__dirname, "../..");
const exportsDir = path.resolve(repoRoot, "exports");

const DEFAULTS = {
  postsJson: "",
  productsJson: "",
  categoriesJson: "",
  outCsv: path.resolve(exportsDir, `blog-product-link-mapping-${today}.csv`),
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--posts-json") {
      opts.postsJson = String(args[i + 1] || "").trim();
      i += 1;
    } else if (arg === "--products-json") {
      opts.productsJson = String(args[i + 1] || "").trim();
      i += 1;
    } else if (arg === "--categories-json") {
      opts.categoriesJson = String(args[i + 1] || "").trim();
      i += 1;
    } else if (arg === "--out-csv") {
      opts.outCsv = String(args[i + 1] || "").trim();
      i += 1;
    }
  }

  return opts;
}

function resolvePath(raw) {
  if (!raw) return "";
  if (path.isAbsolute(raw)) return raw;
  if (raw.startsWith("./") || raw.startsWith("../")) return path.resolve(__dirname, raw);
  return path.resolve(process.cwd(), raw);
}

function getLatestExportFile(pattern) {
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

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function decodeHtmlEntities(text) {
  return String(text || "")
    .replace(/&#8211;|&#x2013;/gi, "-")
    .replace(/&#8212;|&#x2014;/gi, "-")
    .replace(/&#8217;|&#x2019;/gi, "'")
    .replace(/&#8220;|&#x201c;/gi, '"')
    .replace(/&#8221;|&#x201d;/gi, '"')
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
}

function stripHtml(html) {
  return decodeHtmlEntities(
    String(html || "")
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
}

function toTagNames(tags) {
  if (!Array.isArray(tags)) return [];
  return tags
    .map((tag) => {
      if (typeof tag === "string") return tag.trim();
      return String(tag && tag.name ? tag.name : "").trim();
    })
    .filter(Boolean);
}

function normalizePath(raw) {
  const value = String(raw || "").trim();
  if (!value) return "";
  if (value.startsWith("mailto:") || value.startsWith("tel:") || value.startsWith("#")) return "";
  if (value.startsWith("javascript:")) return "";

  let pathValue = value;
  try {
    const url = new URL(value, "https://tovatech.com");
    const host = (url.hostname || "").toLowerCase();
    if (
      host &&
      host !== "tovatech.com" &&
      host !== "www.tovatech.com" &&
      host !== "localhost" &&
      host !== "127.0.0.1"
    ) {
      return "";
    }
    pathValue = `${url.pathname || "/"}`;
  } catch (err) {
    pathValue = value;
  }

  if (!pathValue.startsWith("/")) pathValue = `/${pathValue}`;
  pathValue = pathValue.split("#")[0].split("?")[0];
  pathValue = pathValue.replace(/\/{2,}/g, "/");
  if (pathValue.length > 1 && !pathValue.endsWith("/") && !/\.[a-z0-9]{2,5}$/i.test(pathValue)) {
    pathValue = `${pathValue}/`;
  }
  return pathValue;
}

function truncate(value, len) {
  const text = String(value || "");
  if (text.length <= len) return text;
  return `${text.slice(0, Math.max(0, len - 1))}…`;
}

function toCsv(rows, columns) {
  const escape = (value) => {
    const str = String(value == null ? "" : value);
    if (/[",\n]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
    return str;
  };

  const lines = [columns.join(",")];
  for (const row of rows) {
    lines.push(columns.map((col) => escape(row[col])).join(","));
  }
  return `${lines.join("\n")}\n`;
}

function linkZone(index, totalLength) {
  if (!totalLength || totalLength <= 0) return "mid";
  const ratio = index / totalLength;
  if (ratio < 0.33) return "top";
  if (ratio > 0.66) return "bottom";
  return "mid";
}

function inferDefaultSuggestion(post) {
  const url = String(post.url || "").toLowerCase();
  if (url.includes("/ultrasonic-cleaner-blogs/")) return "/ultrasonic-cleaners/";
  if (url.includes("/explosion-proof-ultrasonic-cleaners/")) return "/ultrasonic-cleaners/";
  if (url.includes("/digital-scales/")) return "/digital-scales/";
  if (url.includes("/moisture-analyzers/")) return "/moisture-analyzers/";
  if (url.includes("/hplc-flow-meter/")) return "/hplc-flow-meters/";
  if (url.includes("/analytical-balance/")) return "/digital-scales/";
  return "";
}

function main() {
  const opts = parseArgs();

  const postsPath =
    resolvePath(opts.postsJson) || getLatestExportFile(/^blog-posts-pre-wp-sync-.*\.json$/i);
  const productsPath =
    resolvePath(opts.productsJson) || getLatestExportFile(/^products-.*\.json$/i);
  const categoriesPath =
    resolvePath(opts.categoriesJson) ||
    getLatestExportFile(/^categories-channel-.*\.json$/i);
  const outCsvPath = resolvePath(opts.outCsv) || DEFAULTS.outCsv;

  if (!postsPath || !fs.existsSync(postsPath)) {
    throw new Error("Could not find posts JSON. Pass --posts-json.");
  }
  if (!productsPath || !fs.existsSync(productsPath)) {
    throw new Error("Could not find products JSON. Pass --products-json.");
  }
  if (!categoriesPath || !fs.existsSync(categoriesPath)) {
    throw new Error("Could not find categories JSON. Pass --categories-json.");
  }

  const postsRaw = JSON.parse(fs.readFileSync(postsPath, "utf8"));
  const productsRaw = JSON.parse(fs.readFileSync(productsPath, "utf8"));
  const categoriesRaw = JSON.parse(fs.readFileSync(categoriesPath, "utf8"));

  const categories = Array.isArray(categoriesRaw)
    ? categoriesRaw
    : Array.isArray(categoriesRaw.data)
      ? categoriesRaw.data
      : [];

  const productPathSet = new Set();
  for (const product of Array.isArray(productsRaw) ? productsRaw : []) {
    const p = normalizePath(product && product.custom_url && product.custom_url.url);
    if (p) productPathSet.add(p);
  }

  const categoryPathSet = new Set();
  for (const category of categories) {
    const p = normalizePath(category && category.custom_url && category.custom_url.url);
    if (p) categoryPathSet.add(p);
  }

  const categoryRoots = [...categoryPathSet]
    .filter((p) => p && p !== "/")
    .sort((a, b) => b.length - a.length);

  const posts = (Array.isArray(postsRaw) ? postsRaw : [])
    .filter((post) => post && post.is_published !== false)
    .filter((post) => {
      const tags = toTagNames(post.tags).map((tag) => tag.toLowerCase());
      return tags.includes("tovatech") && !tags.includes("iultrasonic");
    })
    .sort((a, b) => String(a.title || "").localeCompare(String(b.title || "")));

  const rows = [];

  for (const post of posts) {
    const body = String(post.body || "");
    const summary = truncate(stripHtml(post.summary || ""), 220);
    const fullUrl = `https://tovatech.com${normalizePath(post.url)}`.replace(/\/$/, "");

    const anchorRe = /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
    const commerceLinks = [];
    let m = anchorRe.exec(body);
    while (m) {
      const href = String(m[1] || "");
      const linkText = truncate(stripHtml(m[2] || ""), 100);
      const hrefPath = normalizePath(href);

      if (hrefPath) {
        const exactProduct = productPathSet.has(hrefPath);
        const matchingCategoryRoot = categoryRoots.find(
          (root) => hrefPath === root || hrefPath.startsWith(root)
        );
        const isCategory = !exactProduct && Boolean(matchingCategoryRoot);

        if (exactProduct || isCategory) {
          const zone = linkZone(m.index, body.length);
          commerceLinks.push({
            type: exactProduct ? "product" : "category",
            text: linkText || "[no anchor text]",
            path: hrefPath,
            zone,
          });
        }
      }

      m = anchorRe.exec(body);
    }

    const currentDetail = commerceLinks.length
      ? commerceLinks
          .map((link) => `${link.text} -> ${link.path} (${link.type}, ${link.zone})`)
          .join(" | ")
      : "None";

    const allText = `${post.title || ""} ${stripHtml(post.summary || "")} ${stripHtml(body)}`;
    const mentionsUltrasonic = /ultrasonic cleaner|ultrasonic cleaning/i.test(allText);
    const hasUltrasonicCommerceLink = commerceLinks.some((link) =>
      link.path.startsWith("/ultrasonic-cleaners/")
    );

    const suggestions = [];

    if (mentionsUltrasonic && !hasUltrasonicCommerceLink) {
      suggestions.push("/ultrasonic-cleaners/");
    }

    if (commerceLinks.length === 0) {
      const inferred = inferDefaultSuggestion(post);
      if (inferred && !suggestions.includes(inferred)) suggestions.push(inferred);
    }

    rows.push({
      blog_title: String(post.title || "").trim(),
      blog_link: fullUrl,
      short_summary: summary,
      currently_linking_products_location: currentDetail,
      suggestion_for_links: suggestions.join(" | "),
    });
  }

  ensureDir(outCsvPath);
  const columns = [
    "blog_title",
    "blog_link",
    "short_summary",
    "currently_linking_products_location",
    "suggestion_for_links",
  ];
  fs.writeFileSync(outCsvPath, toCsv(rows, columns), "utf8");

  const withSuggestions = rows.filter((row) => row.suggestion_for_links).length;
  console.log(`Generated ${rows.length} rows.`);
  console.log(`Rows with suggestions: ${withSuggestions}.`);
  console.log(`CSV: ${outCsvPath}`);
}

main();

