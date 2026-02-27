#!/usr/bin/env node
/* eslint-disable no-console */

const fs = require("fs");
const path = require("path");
const { apiRequest } = require("../bc-service");

const repoRoot = path.resolve(__dirname, "../..");
const exportsDir = path.resolve(__dirname, "../../exports");
const today = new Date().toISOString().slice(0, 10);

const DEFAULTS = {
  origin: "http://localhost:3000",
  limit: 250,
  concurrency: 6,
  timeoutMs: 20000,
  cookie: "",
  tag: null,
  includeUnpublished: false,
  maxPosts: null,
  outJson: path.resolve(exportsDir, `blog-grading-${today}.json`),
  outCsv: path.resolve(exportsDir, `blog-grading-${today}.csv`),
  outMd: path.resolve(repoRoot, `reports/blogs/BLOG-GRADING-REPORT-${today}.md`),
};

const INTERNAL_DOMAINS = new Set([
  "tovatech.com",
  "www.tovatech.com",
  "localhost",
  "127.0.0.1",
]);

const COMMERCIAL_PATH_RE = /^\/(ultrasonic-cleaners|cleaning-with-flammable-solvents|digital-scales|moisture-analyzers|steam-jet-cleaners|contact-us|contact|request-a-quote|quote|sonicator|steam-jet-cleaners|accessories)\//i;

const INFORMATIONAL_ROOTS = new Set([
  "/",
  "/blog/",
  "/learning-center/",
  "/about-us/",
  "/industries/",
  "/privacy-policy/",
  "/terms-and-conditions/",
  "/terms-of-use/",
  "/returns/",
  "/shipping/",
  "/warranty/",
  "/sitemap.php",
  "/contact-us/",
]);

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--origin") {
      opts.origin = String(args[i + 1] || opts.origin).trim();
      i += 1;
    } else if (arg === "--limit") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw > 0) opts.limit = raw;
      i += 1;
    } else if (arg === "--concurrency") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw > 0) opts.concurrency = Math.floor(raw);
      i += 1;
    } else if (arg === "--timeout-ms") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw > 0) opts.timeoutMs = Math.floor(raw);
      i += 1;
    } else if (arg === "--cookie") {
      opts.cookie = String(args[i + 1] || "");
      i += 1;
    } else if (arg === "--tag") {
      const value = String(args[i + 1] || "").trim();
      opts.tag = value || null;
      i += 1;
    } else if (arg === "--no-tag-filter") {
      opts.tag = null;
    } else if (arg === "--include-unpublished") {
      opts.includeUnpublished = true;
    } else if (arg === "--max-posts") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw > 0) opts.maxPosts = Math.floor(raw);
      i += 1;
    } else if (arg === "--out-json") {
      opts.outJson = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--out-csv") {
      opts.outCsv = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--out-md") {
      opts.outMd = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    }
  }

  return opts;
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

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function decodeHtmlEntities(text) {
  if (!text) return "";
  return String(text)
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
}

function stripHtml(input) {
  if (!input) return "";
  return decodeHtmlEntities(
    String(input)
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
      .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
}

function truncate(value, maxLen = 220) {
  const text = String(value || "");
  if (text.length <= maxLen) return text;
  return `${text.slice(0, maxLen - 1)}…`;
}

function titleWords(title) {
  return String(title || "")
    .toLowerCase()
    .split(/[^a-z0-9]+/g)
    .filter((token) => token.length >= 4)
    .slice(0, 8);
}

function countWords(text) {
  const cleaned = String(text || "").trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

function splitSentences(text) {
  return String(text || "")
    .replace(/\s+/g, " ")
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function countSyllablesWord(rawWord) {
  const word = String(rawWord || "")
    .toLowerCase()
    .replace(/[^a-z]/g, "");
  if (!word) return 0;
  if (word.length <= 3) return 1;

  const cleaned = word
    .replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/i, "")
    .replace(/^y/, "");
  const groups = cleaned.match(/[aeiouy]{1,2}/g);
  return Math.max(1, groups ? groups.length : 1);
}

function countSyllablesText(text) {
  return String(text || "")
    .split(/\s+/)
    .reduce((sum, token) => sum + countSyllablesWord(token), 0);
}

function toFleschReadingEase(wordCount, sentenceCount, syllableCount) {
  if (!wordCount || !sentenceCount) return 0;
  return 206.835 - 1.015 * (wordCount / sentenceCount) - 84.6 * (syllableCount / wordCount);
}

function toFleschKincaidGrade(wordCount, sentenceCount, syllableCount) {
  if (!wordCount || !sentenceCount) return 0;
  return 0.39 * (wordCount / sentenceCount) + 11.8 * (syllableCount / wordCount) - 15.59;
}

function extractFirstMatch(html, regex) {
  const m = String(html || "").match(regex);
  return m ? decodeHtmlEntities(stripHtml(m[1] || "")).trim() : "";
}

function extractMetaByName(html, name) {
  const key = escapeRegExp(name);
  const re1 = new RegExp(`<meta\\b[^>]*name=["']${key}["'][^>]*content=["']([^"']*)["'][^>]*>`, "i");
  const re2 = new RegExp(`<meta\\b[^>]*content=["']([^"']*)["'][^>]*name=["']${key}["'][^>]*>`, "i");
  return extractFirstMatch(html, re1) || extractFirstMatch(html, re2);
}

function extractMetaByProperty(html, propName) {
  const key = escapeRegExp(propName);
  const re1 = new RegExp(
    `<meta\\b[^>]*property=["']${key}["'][^>]*content=["']([^"']*)["'][^>]*>`,
    "i"
  );
  const re2 = new RegExp(
    `<meta\\b[^>]*content=["']([^"']*)["'][^>]*property=["']${key}["'][^>]*>`,
    "i"
  );
  return extractFirstMatch(html, re1) || extractFirstMatch(html, re2);
}

function extractCanonical(html) {
  const re1 = /<link\b[^>]*rel=["'][^"']*canonical[^"']*["'][^>]*href=["']([^"']+)["'][^>]*>/i;
  const re2 = /<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["'][^"']*canonical[^"']*["'][^>]*>/i;
  return extractFirstMatch(html, re1) || extractFirstMatch(html, re2);
}

function parseJsonLdBlocks(html) {
  const blocks = [];
  const re = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match = re.exec(String(html || ""));
  while (match) {
    const raw = String(match[1] || "").trim();
    if (raw) blocks.push(raw);
    match = re.exec(String(html || ""));
  }
  return blocks;
}

function gatherJsonObjects(node, out) {
  if (!node) return;
  if (Array.isArray(node)) {
    node.forEach((item) => gatherJsonObjects(item, out));
    return;
  }
  if (typeof node !== "object") return;
  out.push(node);
  Object.values(node).forEach((value) => gatherJsonObjects(value, out));
}

function nodeTypes(node) {
  if (!node || typeof node !== "object") return [];
  const t = node["@type"];
  if (Array.isArray(t)) return t.map((x) => String(x || "").trim()).filter(Boolean);
  if (typeof t === "string") return [t.trim()];
  return [];
}

function schemaTypeSet(parsedBlocks) {
  const out = new Set();
  parsedBlocks.forEach((block) => {
    const objs = [];
    gatherJsonObjects(block, objs);
    objs.forEach((obj) => {
      nodeTypes(obj).forEach((t) => out.add(t));
    });
  });
  return out;
}

function hasAnyType(typeSet, targetTypes) {
  const lower = new Set(Array.from(typeSet).map((x) => x.toLowerCase()));
  return targetTypes.some((t) => lower.has(String(t).toLowerCase()));
}

function findPrimaryArticleNode(parsedBlocks) {
  const targets = new Set(["blogposting", "article", "newsarticle"]);
  for (const block of parsedBlocks) {
    const objs = [];
    gatherJsonObjects(block, objs);
    for (const obj of objs) {
      const types = nodeTypes(obj).map((t) => t.toLowerCase());
      if (types.some((t) => targets.has(t))) return obj;
    }
  }
  return null;
}

function schemaCompleteness(articleNode) {
  if (!articleNode || typeof articleNode !== "object") return { present: 0, total: 7 };
  const checks = [
    Boolean(articleNode.headline || articleNode.name),
    Boolean(articleNode.datePublished),
    Boolean(articleNode.dateModified),
    Boolean(articleNode.author),
    Boolean(articleNode.publisher),
    Boolean(articleNode.mainEntityOfPage || articleNode.url),
    Boolean(articleNode.image),
  ];
  return { present: checks.filter(Boolean).length, total: checks.length };
}

function extractParagraphTexts(html) {
  const out = [];
  const re = /<p\b[^>]*>([\s\S]*?)<\/p>/gi;
  let m = re.exec(String(html || ""));
  while (m) {
    const text = stripHtml(m[1] || "");
    if (text) out.push(text);
    m = re.exec(String(html || ""));
  }
  return out;
}

function extractLinksFromHtml(html, origin) {
  const links = [];
  const re = /<a\b[^>]*\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi;
  let match = re.exec(String(html || ""));
  while (match) {
    const href = (match[1] || match[2] || match[3] || "").trim();
    if (!href || /^#|^mailto:|^tel:|^javascript:/i.test(href)) {
      match = re.exec(String(html || ""));
      continue;
    }

    try {
      const absolute = new URL(href, origin);
      const host = absolute.hostname.toLowerCase();
      const isInternal =
        host === new URL(origin).hostname.toLowerCase() ||
        INTERNAL_DOMAINS.has(host) ||
        host.endsWith(".mybigcommerce.com");
      links.push({
        href,
        absolute: absolute.toString(),
        host,
        isInternal,
        path: normalizePath(absolute.pathname),
      });
    } catch (err) {
      links.push({
        href,
        absolute: "",
        host: "",
        isInternal: false,
        path: "",
      });
    }

    match = re.exec(String(html || ""));
  }
  return links;
}

function imageAltCoverage(html) {
  const imgs = [];
  const re = /<img\b([^>]*)>/gi;
  let match = re.exec(String(html || ""));
  while (match) {
    const attrs = match[1] || "";
    const altMatch =
      attrs.match(/\balt\s*=\s*"([^"]*)"/i) ||
      attrs.match(/\balt\s*=\s*'([^']*)'/i) ||
      attrs.match(/\balt\s*=\s*([^\s"'>]+)/i);
    const alt = altMatch ? String(altMatch[1] || "").trim() : "";
    imgs.push({ alt });
    match = re.exec(String(html || ""));
  }

  if (!imgs.length) return { imageCount: 0, altCount: 0, altCoverage: 1 };
  const altCount = imgs.filter((img) => img.alt.length > 0).length;
  return {
    imageCount: imgs.length,
    altCount,
    altCoverage: altCount / imgs.length,
  };
}

function extractQuestionAnswerPairs(html) {
  const matches =
    String(html || "").match(/<h[2-4]\b[^>]*>[^<\n\r]{8,180}\?<\/h[2-4]>\s*<p\b[^>]*>[\s\S]{30,900}?<\/p>/gi) || [];
  return matches.length;
}

function daysOld(isoDate) {
  if (!isoDate) return null;
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return null;
  return Math.floor((Date.now() - parsed.getTime()) / (24 * 60 * 60 * 1000));
}

function normalizeDateValue(value) {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (typeof value === "object" && value.date) return String(value.date);
  return String(value);
}

function likelyCommercialPath(pathName) {
  const p = normalizePath(pathName);
  if (COMMERCIAL_PATH_RE.test(p)) return true;
  if (INFORMATIONAL_ROOTS.has(p)) return false;

  const root = `/${p.split("/").filter(Boolean)[0] || ""}/`;
  if (INFORMATIONAL_ROOTS.has(root)) return false;
  if (root === "/blog/" || root === "/learning-center/" || root === "/about-us/" || root === "/industries/") {
    return false;
  }

  // For top-level slugs that are not explicitly informational, treat as likely commercial.
  return p.split("/").filter(Boolean).length <= 2;
}

function resolvePostPath(post) {
  const raw = String(post.url || post.preview_url || "").trim();
  if (!raw) return "";
  try {
    if (/^https?:\/\//i.test(raw)) return normalizePath(new URL(raw).pathname);
    return normalizePath(raw);
  } catch (err) {
    return "";
  }
}

function matchesTag(post, tag) {
  if (!tag) return true;
  const tags = Array.isArray(post.tags) ? post.tags : [];
  const target = String(tag).toLowerCase();
  return tags.map((t) => String(t).toLowerCase()).includes(target);
}

async function fetchUrl(url, timeoutMs, cookieHeader = "") {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; TovatechBlogGrader/1.0)",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        ...(cookieHeader ? { Cookie: cookieHeader } : {}),
      },
    });
    const html = await res.text();
    return {
      ok: res.ok,
      status: res.status,
      finalUrl: res.url,
      html,
      error: "",
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      finalUrl: url,
      html: "",
      error: err.message || String(err),
    };
  } finally {
    clearTimeout(timer);
  }
}

async function asyncPool(concurrency, items, mapper) {
  if (!items.length) return [];
  const results = new Array(items.length);
  let idx = 0;

  async function worker() {
    while (true) {
      const current = idx;
      idx += 1;
      if (current >= items.length) return;
      // eslint-disable-next-line no-await-in-loop
      results[current] = await mapper(items[current], current);
    }
  }

  const workers = [];
  const n = Math.min(Math.max(1, concurrency), items.length);
  for (let i = 0; i < n; i += 1) workers.push(worker());
  await Promise.all(workers);
  return results;
}

function scoreSeo(metrics) {
  let score = 0;
  if (metrics.status === 200) score += 10;
  if (!metrics.noindex) score += 8;
  if (metrics.titleLen > 0) score += 8;
  if (metrics.titleLen >= 35 && metrics.titleLen <= 65) score += 8;
  else if (metrics.titleLen >= 25 && metrics.titleLen <= 75) score += 4;

  if (metrics.metaDescriptionLen > 0) score += 8;
  if (metrics.metaDescriptionLen >= 120 && metrics.metaDescriptionLen <= 160) score += 8;
  else if (metrics.metaDescriptionLen >= 90 && metrics.metaDescriptionLen <= 180) score += 4;

  if (metrics.hasCanonical) score += 8;

  if (metrics.h1Count === 1) score += 8;
  else if (metrics.h1Count > 1) score += 4;

  if (metrics.wordCount >= 800) score += 10;
  else if (metrics.wordCount >= 500) score += 7;
  else if (metrics.wordCount >= 300) score += 4;

  if (metrics.internalLinkCount >= 4) score += 6;
  else if (metrics.internalLinkCount >= 2) score += 3;

  if (metrics.imageCount === 0) score += 4;
  else if (metrics.imageAltCoverage >= 0.9) score += 8;
  else if (metrics.imageAltCoverage >= 0.7) score += 4;

  if (metrics.hasOgTitle && metrics.hasOgDescription && metrics.hasTwitterCard) score += 10;
  else if (metrics.hasOgTitle || metrics.hasTwitterCard) score += 5;

  return Math.min(100, Math.max(0, Math.round(score)));
}

function scoreSchema(metrics) {
  let score = 0;
  if (metrics.jsonLdBlocks > 0) score += 15;
  if (metrics.jsonLdBlocks > 0) {
    score += Math.round((metrics.parsedJsonLdBlocks / metrics.jsonLdBlocks) * 20);
  }
  if (metrics.hasArticleSchema) score += 20;
  if (metrics.hasBreadcrumbSchema) score += 10;
  if (metrics.hasPublisherSchema) score += 10;
  if (metrics.hasAnswerSchema) score += 10;
  score += Math.round((metrics.articleSchemaFieldCompleteness / metrics.articleSchemaFieldTotal) * 15);
  return Math.min(100, Math.max(0, Math.round(score)));
}

function scoreAeo(metrics) {
  let score = 0;
  if (metrics.hasAnswerSchema) score += 12;

  if (metrics.qaPairs >= 2) score += 12;
  else if (metrics.qaPairs >= 1) score += 6;

  if (metrics.questionHeadingCount >= 2) score += 8;
  else if (metrics.questionHeadingCount >= 1) score += 4;

  if (metrics.answerReadyIntro) score += 8;

  if (metrics.shortAnswerParagraphCount >= 3) score += 8;
  else if (metrics.shortAnswerParagraphCount >= 1) score += 4;

  if (metrics.h2Count >= 3) score += 8;
  else if (metrics.h2Count >= 1) score += 4;

  if (metrics.listCount >= 2) score += 8;
  else if (metrics.listCount >= 1) score += 4;

  if (metrics.tableCount >= 1) score += 4;

  if (metrics.commercialLinkCount >= 2) score += 12;
  else if (metrics.commercialLinkCount >= 1) score += 6;

  if (metrics.hasAuthor) score += 6;

  if (metrics.daysSinceUpdate !== null) {
    if (metrics.daysSinceUpdate <= 365) score += 14;
    else if (metrics.daysSinceUpdate <= 730) score += 10;
    else if (metrics.daysSinceUpdate <= 1095) score += 6;
    else if (metrics.daysSinceUpdate <= 1460) score += 3;
  }

  return Math.min(100, Math.max(0, Math.round(score)));
}

function scoreReadability(metrics) {
  let score = 0;

  if (metrics.wordCount >= 700 && metrics.wordCount <= 2500) score += 25;
  else if (metrics.wordCount >= 450) score += 18;
  else if (metrics.wordCount >= 250) score += 10;

  if (metrics.avgSentenceWords >= 12 && metrics.avgSentenceWords <= 22) score += 20;
  else if (metrics.avgSentenceWords >= 9 && metrics.avgSentenceWords <= 28) score += 10;

  if (metrics.fleschReadingEase >= 45 && metrics.fleschReadingEase <= 70) score += 20;
  else if (metrics.fleschReadingEase >= 35 && metrics.fleschReadingEase <= 80) score += 12;

  if (metrics.fkGradeLevel >= 7 && metrics.fkGradeLevel <= 12) score += 15;
  else if (metrics.fkGradeLevel >= 6 && metrics.fkGradeLevel <= 14) score += 8;

  if (metrics.paragraphCount >= 6) score += 8;
  else if (metrics.paragraphCount >= 4) score += 4;

  if (metrics.maxParagraphWords <= 140) score += 7;
  else if (metrics.maxParagraphWords <= 220) score += 3;

  if (metrics.h2Count >= 3) score += 5;

  return Math.min(100, Math.max(0, Math.round(score)));
}

function weightedOverall(seoScore, aeoScore, schemaScore, readabilityScore) {
  return Math.round(seoScore * 0.35 + aeoScore * 0.25 + schemaScore * 0.25 + readabilityScore * 0.15);
}

function letterGrade(overall) {
  if (overall >= 90) return "A";
  if (overall >= 80) return "B";
  if (overall >= 70) return "C";
  if (overall >= 60) return "D";
  return "F";
}

function computeIssues(metrics) {
  const issues = [];
  if (metrics.status !== 200) issues.push(`render_status_${metrics.status || 0}`);
  if (metrics.noindex) issues.push("noindex");
  if (metrics.titleLen === 0) issues.push("missing_title");
  if (metrics.metaDescriptionLen === 0) issues.push("missing_meta_description");
  if (!metrics.hasCanonical) issues.push("missing_canonical");
  if (metrics.h1Count === 0) issues.push("missing_h1");
  if (metrics.h1Count > 1) issues.push("multiple_h1");
  if (!metrics.hasOgTitle || !metrics.hasTwitterCard) issues.push("missing_social_tags");
  if (metrics.jsonLdBlocks === 0) issues.push("missing_jsonld");
  if (metrics.parsedJsonLdBlocks < metrics.jsonLdBlocks) issues.push("invalid_jsonld_blocks");
  if (!metrics.hasArticleSchema) issues.push("missing_article_schema");
  if (metrics.wordCount < 300) issues.push("thin_content");
  if (metrics.internalLinkCount < 2) issues.push("low_internal_linking");
  if (metrics.imageCount > 0 && metrics.imageAltCoverage < 0.7) issues.push("low_image_alt_coverage");
  if (metrics.readabilityScore < 60) issues.push("low_readability");
  if (metrics.aeoScore < 60) issues.push("low_aeo_readiness");
  return issues;
}

function priorityBucket(metrics) {
  if (metrics.status !== 200 || metrics.noindex || metrics.titleLen === 0 || metrics.metaDescriptionLen === 0 || !metrics.hasCanonical) {
    return "P0";
  }
  if (metrics.h1Count === 0 || metrics.overallScore < 70 || metrics.schemaScore < 60 || metrics.seoScore < 65) {
    return "P1";
  }
  if (metrics.overallScore < 80) return "P2";
  return "P3";
}

function csvEscape(value) {
  const text = value == null ? "" : String(value);
  if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

function toCsv(rows) {
  if (!rows.length) return "";
  const headers = Object.keys(rows[0]);
  const output = [headers.join(",")];
  rows.forEach((row) => {
    output.push(headers.map((header) => csvEscape(row[header])).join(","));
  });
  return output.join("\n");
}

function avg(values) {
  if (!values.length) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function format(num, digits = 1) {
  return Number.isFinite(num) ? num.toFixed(digits) : "0.0";
}

function buildMarkdownReport({ opts, stats, rows, reportPath, csvPath, jsonPath }) {
  const scores = rows.map((row) => row.overall_score);
  const seo = rows.map((row) => row.seo_score);
  const aeo = rows.map((row) => row.aeo_score);
  const schema = rows.map((row) => row.schema_score);
  const readability = rows.map((row) => row.readability_score);

  const byPriority = {
    P0: rows.filter((row) => row.priority === "P0"),
    P1: rows.filter((row) => row.priority === "P1"),
    P2: rows.filter((row) => row.priority === "P2"),
    P3: rows.filter((row) => row.priority === "P3"),
  };

  const gradeCounts = rows.reduce(
    (acc, row) => {
      acc[row.grade] = (acc[row.grade] || 0) + 1;
      return acc;
    },
    { A: 0, B: 0, C: 0, D: 0, F: 0 }
  );

  const issueCounts = new Map();
  rows.forEach((row) => {
    String(row.issues || "")
      .split("|")
      .map((x) => x.trim())
      .filter(Boolean)
      .forEach((issue) => issueCounts.set(issue, (issueCounts.get(issue) || 0) + 1));
  });

  const topIssues = Array.from(issueCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 18);

  const lowest = rows.slice().sort((a, b) => a.overall_score - b.overall_score).slice(0, 25);
  const highest = rows.slice().sort((a, b) => b.overall_score - a.overall_score).slice(0, 10);

  const status200 = rows.filter((row) => row.render_status === 200).length;
  const noindexCount = rows.filter((row) => row.noindex === "yes").length;

  const lines = [];
  lines.push(`# Blog SEO/AEO/Schema/Readability Grading Report`);
  lines.push("");
  lines.push(`Date: ${today}`);
  lines.push(`Target origin: \`${opts.origin}\``);
  lines.push("");
  lines.push("## Coverage");
  lines.push(`- Posts fetched from API: **${stats.fetchedCount}**`);
  lines.push(`- Posts with resolvable path: **${stats.withPathCount}**`);
  lines.push(`- Published filter: **${opts.includeUnpublished ? "disabled" : "enabled"}**`);
  lines.push(`- Tag filter: **${opts.tag ? `enabled (\`${opts.tag}\`)` : "disabled"}**`);
  lines.push(`- Blog posts graded: **${rows.length}**`);
  lines.push(`- Rendered successfully (HTTP 200): **${status200}**`);
  lines.push(`- Noindex pages: **${noindexCount}**`);
  lines.push(`- Avg overall score: **${format(avg(scores), 1)}**`);
  lines.push(`- Avg SEO score: **${format(avg(seo), 1)}**`);
  lines.push(`- Avg AEO score: **${format(avg(aeo), 1)}**`);
  lines.push(`- Avg schema score: **${format(avg(schema), 1)}**`);
  lines.push(`- Avg readability score: **${format(avg(readability), 1)}**`);
  lines.push("");
  lines.push("## Priority Buckets");
  lines.push(`- P0: **${byPriority.P0.length}**`);
  lines.push(`- P1: **${byPriority.P1.length}**`);
  lines.push(`- P2: **${byPriority.P2.length}**`);
  lines.push(`- P3: **${byPriority.P3.length}**`);
  lines.push("");
  lines.push("## Grade Distribution");
  lines.push(`- A: **${gradeCounts.A || 0}**`);
  lines.push(`- B: **${gradeCounts.B || 0}**`);
  lines.push(`- C: **${gradeCounts.C || 0}**`);
  lines.push(`- D: **${gradeCounts.D || 0}**`);
  lines.push(`- F: **${gradeCounts.F || 0}**`);
  lines.push("");
  lines.push("## Most Common Issues");
  if (!topIssues.length) {
    lines.push("- None detected.");
  } else {
    topIssues.forEach(([issue, count]) => lines.push(`- ${issue}: **${count}**`));
  }
  lines.push("");
  lines.push("## Lowest-Scoring Posts");
  if (!lowest.length) {
    lines.push("- None.");
  } else {
    lines.push("| ID | Title | Path | Priority | Overall | SEO | AEO | Schema | Readability | Top Issues |");
    lines.push("|---:|---|---|---|---:|---:|---:|---:|---:|---|");
    lowest.forEach((row) => {
      lines.push(
        `| ${row.id} | ${truncate(row.title, 80)} | \`${row.path}\` | ${row.priority} | ${row.overall_score} | ${row.seo_score} | ${row.aeo_score} | ${row.schema_score} | ${row.readability_score} | ${truncate(
          row.issues,
          100
        )} |`
      );
    });
  }
  lines.push("");
  lines.push("## Strongest Posts");
  if (!highest.length) {
    lines.push("- None.");
  } else {
    lines.push("| ID | Title | Path | Overall | SEO | AEO | Schema | Readability |");
    lines.push("|---:|---|---|---:|---:|---:|---:|---:|");
    highest.forEach((row) => {
      lines.push(
        `| ${row.id} | ${truncate(row.title, 80)} | \`${row.path}\` | ${row.overall_score} | ${row.seo_score} | ${row.aeo_score} | ${row.schema_score} | ${row.readability_score} |`
      );
    });
  }
  lines.push("");
  lines.push("## Scoring Model");
  lines.push("- Overall score = 35% SEO + 25% AEO + 25% schema + 15% readability.");
  lines.push("- SEO checks include title/meta/canonical/indexability/H1/content depth/social tags/image alt coverage.");
  lines.push("- AEO checks include Q&A structure, answer-ready formatting, heading structure, and commercial CTA signals.");
  lines.push("- Schema checks include JSON-LD coverage/validity/type completeness for article pages.");
  lines.push("- Readability checks include word count, sentence complexity, Flesch/FK, and paragraph structure.");
  lines.push("");
  lines.push("## Artifacts");
  lines.push(`- CSV: \`${path.relative(repoRoot, csvPath)}\``);
  lines.push(`- JSON: \`${path.relative(repoRoot, jsonPath)}\``);
  lines.push(`- Report: \`${path.relative(repoRoot, reportPath)}\``);
  lines.push("");

  return lines.join("\n");
}

async function fetchAllPosts(limit) {
  const all = [];
  let page = 1;
  while (true) {
    // eslint-disable-next-line no-await-in-loop
    const resp = await apiRequest("GET", `/v2/blog/posts?limit=${limit}&page=${page}`);
    if (!Array.isArray(resp) || !resp.length) break;
    all.push(...resp);
    if (resp.length < limit) break;
    page += 1;
  }
  return all;
}

function analyzePost({ post, renderHtml, renderStatus, renderError, origin }) {
  const title = extractFirstMatch(renderHtml, /<title[^>]*>([\s\S]*?)<\/title>/i);
  const metaDescription = extractMetaByName(renderHtml, "description");
  const robots = extractMetaByName(renderHtml, "robots").toLowerCase();
  const noindex = robots.includes("noindex");
  const canonical = extractCanonical(renderHtml);
  const h1Count = (String(renderHtml).match(/<h1\b/gi) || []).length;
  const h2Count = (String(renderHtml).match(/<h2\b/gi) || []).length;
  const questionHeadingCount =
    String(renderHtml).match(/<h[2-4]\b[^>]*>[^<\n\r]{8,180}\?<\/h[2-4]>/gi)?.length || 0;
  const qaPairs = extractQuestionAnswerPairs(renderHtml);
  const listCount = (String(renderHtml).match(/<(ul|ol)\b/gi) || []).length;
  const tableCount = (String(renderHtml).match(/<table\b/gi) || []).length;

  const bodyHtml = [post.summary || "", post.body || ""].join("\n");
  const bodyText = stripHtml(bodyHtml);
  const wordCount = countWords(bodyText);
  const sentences = splitSentences(bodyText);
  const sentenceCount = sentences.length || 1;
  const avgSentenceWords = sentenceCount ? wordCount / sentenceCount : 0;
  const syllableCount = countSyllablesText(bodyText);
  const fleschReadingEase = toFleschReadingEase(wordCount, sentenceCount, syllableCount);
  const fkGradeLevel = toFleschKincaidGrade(wordCount, sentenceCount, syllableCount);

  const paragraphTexts = extractParagraphTexts(bodyHtml);
  const paragraphWordCounts = paragraphTexts.map((paragraph) => countWords(paragraph));
  const paragraphCount = paragraphWordCounts.length;
  const maxParagraphWords = paragraphWordCounts.length ? Math.max(...paragraphWordCounts) : 0;

  const firstParagraph = paragraphTexts.find((p) => countWords(p) > 5) || "";
  const firstParagraphWords = countWords(firstParagraph);
  const questionTokens = titleWords(post.title);
  const answerReadyIntro =
    firstParagraphWords >= 35 &&
    firstParagraphWords <= 130 &&
    questionTokens.some((token) => firstParagraph.toLowerCase().includes(token));

  const shortAnswerParagraphCount = paragraphWordCounts.filter((count) => count >= 35 && count <= 120).length;

  const links = extractLinksFromHtml(bodyHtml, origin);
  const internalLinks = links.filter((link) => link.isInternal && link.path);
  const externalLinks = links.filter((link) => !link.isInternal && link.absolute);
  const internalLinkCount = internalLinks.length;
  const externalLinkCount = externalLinks.length;
  const commercialLinkCount = internalLinks.filter((link) => likelyCommercialPath(link.path)).length;

  const imageMetrics = imageAltCoverage(bodyHtml);

  const jsonLdBlocks = parseJsonLdBlocks(renderHtml);
  const parsedJsonLd = [];
  let invalidJsonLdBlocks = 0;
  jsonLdBlocks.forEach((raw) => {
    try {
      parsedJsonLd.push(JSON.parse(raw));
    } catch (err) {
      invalidJsonLdBlocks += 1;
    }
  });

  const schemaTypes = schemaTypeSet(parsedJsonLd);
  const articleNode = findPrimaryArticleNode(parsedJsonLd);
  const completeness = schemaCompleteness(articleNode);

  const hasArticleSchema = hasAnyType(schemaTypes, ["BlogPosting", "Article", "NewsArticle"]);
  const hasAnswerSchema = hasAnyType(schemaTypes, ["FAQPage", "QAPage", "HowTo"]);
  const hasBreadcrumbSchema = hasAnyType(schemaTypes, ["BreadcrumbList"]);
  const hasPublisherSchema = hasAnyType(schemaTypes, ["Organization", "WebSite"]);

  const hasOgTitle = Boolean(extractMetaByProperty(renderHtml, "og:title"));
  const hasOgDescription = Boolean(extractMetaByProperty(renderHtml, "og:description"));
  const hasTwitterCard = Boolean(extractMetaByName(renderHtml, "twitter:card"));

  const metrics = {
    id: post.id,
    title: post.title || "",
    path: resolvePostPath(post),
    author: post.author || "",
    published_date: normalizeDateValue(post.published_date),
    updated_date: normalizeDateValue(post.updated_date),
    daysSinceUpdate: daysOld(normalizeDateValue(post.updated_date)),
    renderStatus,
    renderError,
    status: renderStatus,
    titleLen: title.length,
    metaDescriptionLen: metaDescription.length,
    hasCanonical: Boolean(canonical),
    noindex,
    h1Count,
    h2Count,
    questionHeadingCount,
    qaPairs,
    listCount,
    tableCount,
    wordCount,
    sentenceCount,
    avgSentenceWords,
    fleschReadingEase,
    fkGradeLevel,
    paragraphCount,
    maxParagraphWords,
    answerReadyIntro,
    shortAnswerParagraphCount,
    internalLinkCount,
    externalLinkCount,
    commercialLinkCount,
    imageCount: imageMetrics.imageCount,
    imageAltCoverage: imageMetrics.altCoverage,
    hasAuthor: Boolean(post.author),
    hasOgTitle,
    hasOgDescription,
    hasTwitterCard,
    jsonLdBlocks: jsonLdBlocks.length,
    parsedJsonLdBlocks: parsedJsonLd.length,
    invalidJsonLdBlocks,
    schemaTypes: Array.from(schemaTypes).sort(),
    hasArticleSchema,
    hasAnswerSchema,
    hasBreadcrumbSchema,
    hasPublisherSchema,
    articleSchemaFieldCompleteness: completeness.present,
    articleSchemaFieldTotal: completeness.total,
  };

  metrics.seoScore = scoreSeo(metrics);
  metrics.aeoScore = scoreAeo(metrics);
  metrics.schemaScore = scoreSchema(metrics);
  metrics.readabilityScore = scoreReadability(metrics);
  metrics.overallScore = weightedOverall(
    metrics.seoScore,
    metrics.aeoScore,
    metrics.schemaScore,
    metrics.readabilityScore
  );
  metrics.grade = letterGrade(metrics.overallScore);
  metrics.issues = computeIssues(metrics);
  metrics.priority = priorityBucket(metrics);

  return metrics;
}

async function main() {
  const opts = parseArgs();
  let origin;
  try {
    origin = new URL(opts.origin).origin;
  } catch (err) {
    throw new Error(`Invalid --origin value: ${opts.origin}`);
  }

  console.log(`Fetching blog posts from BigCommerce...`);
  const allPosts = await fetchAllPosts(opts.limit);
  const fetchedCount = allPosts.length;
  let posts = allPosts.filter((post) => resolvePostPath(post));
  const withPathCount = posts.length;

  if (!opts.includeUnpublished) {
    posts = posts.filter((post) => post.is_published !== false);
  }
  if (opts.tag) {
    posts = posts.filter((post) => matchesTag(post, opts.tag));
  }
  if (Number.isFinite(opts.maxPosts) && opts.maxPosts > 0) {
    posts = posts.slice(0, opts.maxPosts);
  }

  console.log(`Posts selected for grading: ${posts.length}`);
  console.log(`Rendering against: ${origin}`);
  if (opts.tag) {
    console.log(`Tag filter: ${opts.tag}`);
  }

  const analyzed = await asyncPool(opts.concurrency, posts, async (post, idx) => {
    const postPath = resolvePostPath(post);
    const targetUrl = `${origin}${postPath}`;
    const resp = await fetchUrl(targetUrl, opts.timeoutMs, opts.cookie);
    const row = analyzePost({
      post,
      renderHtml: resp.html || "",
      renderStatus: resp.status,
      renderError: resp.error || "",
      origin,
    });
    if ((idx + 1) % 20 === 0 || idx + 1 === posts.length) {
      console.log(`Processed ${idx + 1}/${posts.length}`);
    }
    return row;
  });

  const rows = analyzed
    .map((m) => ({
      id: m.id,
      title: m.title,
      path: m.path,
      author: m.author,
      published_date: m.published_date,
      updated_date: m.updated_date,
      days_since_update: m.daysSinceUpdate,
      render_status: m.renderStatus,
      render_error: m.renderError,
      grade: m.grade,
      priority: m.priority,
      overall_score: m.overallScore,
      seo_score: m.seoScore,
      aeo_score: m.aeoScore,
      schema_score: m.schemaScore,
      readability_score: m.readabilityScore,
      title_length: m.titleLen,
      meta_description_length: m.metaDescriptionLen,
      has_canonical: m.hasCanonical ? "yes" : "no",
      noindex: m.noindex ? "yes" : "no",
      h1_count: m.h1Count,
      h2_count: m.h2Count,
      word_count: m.wordCount,
      sentence_count: m.sentenceCount,
      avg_sentence_words: Number(m.avgSentenceWords.toFixed(2)),
      flesch_reading_ease: Number(m.fleschReadingEase.toFixed(2)),
      fk_grade_level: Number(m.fkGradeLevel.toFixed(2)),
      paragraph_count: m.paragraphCount,
      max_paragraph_words: m.maxParagraphWords,
      internal_link_count: m.internalLinkCount,
      external_link_count: m.externalLinkCount,
      commercial_link_count: m.commercialLinkCount,
      image_count: m.imageCount,
      image_alt_coverage: Number(m.imageAltCoverage.toFixed(3)),
      has_og_title: m.hasOgTitle ? "yes" : "no",
      has_og_description: m.hasOgDescription ? "yes" : "no",
      has_twitter_card: m.hasTwitterCard ? "yes" : "no",
      jsonld_blocks: m.jsonLdBlocks,
      parsed_jsonld_blocks: m.parsedJsonLdBlocks,
      invalid_jsonld_blocks: m.invalidJsonLdBlocks,
      has_article_schema: m.hasArticleSchema ? "yes" : "no",
      has_answer_schema: m.hasAnswerSchema ? "yes" : "no",
      has_breadcrumb_schema: m.hasBreadcrumbSchema ? "yes" : "no",
      has_publisher_schema: m.hasPublisherSchema ? "yes" : "no",
      article_schema_field_completeness: `${m.articleSchemaFieldCompleteness}/${m.articleSchemaFieldTotal}`,
      schema_types: m.schemaTypes.join("|"),
      issues: m.issues.join("|"),
    }))
    .sort((a, b) => a.path.localeCompare(b.path));

  ensureDir(opts.outJson);
  ensureDir(opts.outCsv);
  ensureDir(opts.outMd);

  fs.writeFileSync(opts.outJson, JSON.stringify(rows, null, 2));
  fs.writeFileSync(opts.outCsv, `${toCsv(rows)}\n`);

  const md = buildMarkdownReport({
    opts,
    stats: {
      fetchedCount,
      withPathCount,
    },
    rows,
    reportPath: opts.outMd,
    csvPath: opts.outCsv,
    jsonPath: opts.outJson,
  });
  fs.writeFileSync(opts.outMd, `${md}\n`);

  const avgOverall = avg(rows.map((row) => row.overall_score));
  const p0 = rows.filter((row) => row.priority === "P0").length;
  const p1 = rows.filter((row) => row.priority === "P1").length;

  console.log(`Blog grading complete.`);
  console.log(`Average overall score: ${format(avgOverall, 1)}`);
  console.log(`P0 items: ${p0}, P1 items: ${p1}`);
  console.log(`JSON: ${opts.outJson}`);
  console.log(`CSV: ${opts.outCsv}`);
  console.log(`Report: ${opts.outMd}`);
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
