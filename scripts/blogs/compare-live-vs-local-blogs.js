#!/usr/bin/env node
/* eslint-disable no-console */

const fs = require("fs");
const path = require("path");
const { apiRequest } = require("../bc-service");

const repoRoot = path.resolve(__dirname, "../..");
const exportsDir = path.resolve(__dirname, "../../exports");
const today = new Date().toISOString().slice(0, 10);

const DELTA_THRESHOLD = 5;

const DEFAULTS = {
  localOrigin: "http://localhost:3000",
  liveOrigin: "https://tovatech.com",
  localCookie: "",
  liveCookie: "",
  tag: "tovatech",
  includeUnpublished: false,
  limit: 250,
  concurrency: 6,
  timeoutMs: 20000,
  maxPosts: null,
  failOnRegression: false,
  failOnLowerOverall: false,
  outJson: path.resolve(exportsDir, `blog-live-vs-local-comparison-${today}.json`),
  outCsv: path.resolve(exportsDir, `blog-live-vs-local-comparison-${today}.csv`),
  outMd: path.resolve(repoRoot, `reports/blogs/BLOG-LIVE-VS-LOCAL-REPORT-${today}.md`),
};

const INTERNAL_DOMAINS = new Set([
  "tovatech.com",
  "www.tovatech.com",
  "localhost",
  "127.0.0.1",
]);

const COMMERCIAL_PATH_RE =
  /^\/(ultrasonic-cleaners|cleaning-with-flammable-solvents|digital-scales|moisture-analyzers|steam-jet-cleaners|contact-us|contact|request-a-quote|quote|sonicator|accessories)\//i;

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
    if (arg === "--local-origin") {
      opts.localOrigin = String(args[i + 1] || opts.localOrigin).trim();
      i += 1;
    } else if (arg === "--live-origin") {
      opts.liveOrigin = String(args[i + 1] || opts.liveOrigin).trim();
      i += 1;
    } else if (arg === "--local-cookie") {
      opts.localCookie = String(args[i + 1] || "");
      i += 1;
    } else if (arg === "--live-cookie") {
      opts.liveCookie = String(args[i + 1] || "");
      i += 1;
    } else if (arg === "--tag") {
      const value = String(args[i + 1] || "").trim();
      opts.tag = value || null;
      i += 1;
    } else if (arg === "--no-tag-filter") {
      opts.tag = null;
    } else if (arg === "--include-unpublished") {
      opts.includeUnpublished = true;
    } else if (arg === "--limit") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw > 0) opts.limit = Math.floor(raw);
      i += 1;
    } else if (arg === "--concurrency") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw > 0) opts.concurrency = Math.floor(raw);
      i += 1;
    } else if (arg === "--timeout-ms") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw > 0) opts.timeoutMs = Math.floor(raw);
      i += 1;
    } else if (arg === "--max-posts") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw > 0) opts.maxPosts = Math.floor(raw);
      i += 1;
    } else if (arg === "--fail-on-regression") {
      opts.failOnRegression = true;
    } else if (arg === "--fail-on-lower-overall") {
      opts.failOnLowerOverall = true;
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
      .trim(),
  );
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
    "i",
  );
  const re2 = new RegExp(
    `<meta\\b[^>]*content=["']([^"']*)["'][^>]*property=["']${key}["'][^>]*>`,
    "i",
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

function extractContentHtml(html) {
  const src = String(html || "");
  const patterns = [
    /<article\b[^>]*class=["'][^"']*blog[^"']*["'][^>]*>([\s\S]*?)<\/article>/i,
    /<article\b[^>]*>([\s\S]*?)<\/article>/i,
    /<main\b[^>]*>([\s\S]*?)<\/main>/i,
    /<body\b[^>]*>([\s\S]*?)<\/body>/i,
  ];
  for (const pattern of patterns) {
    const m = src.match(pattern);
    if (m && m[1]) return m[1];
  }
  return src;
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

function extractLinksFromHtml(html, origin, internalHosts) {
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
      const isInternal = internalHosts.has(host) || host.endsWith(".mybigcommerce.com");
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
    String(html || "").match(
      /<h[2-4]\b[^>]*>[^<\n\r]{8,180}\?<\/h[2-4]>\s*<p\b[^>]*>[\s\S]{30,900}?<\/p>/gi,
    ) || [];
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

function titleWords(title) {
  return String(title || "")
    .toLowerCase()
    .split(/[^a-z0-9]+/g)
    .filter((token) => token.length >= 4)
    .slice(0, 8);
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

  return p.split("/").filter(Boolean).length <= 2;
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
  if (!metrics.slugExact) issues.push("slug_redirect");
  if (metrics.channelHidden) issues.push("channel_hidden");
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
        "User-Agent": "Mozilla/5.0 (compatible; TovatechBlogCompare/1.0)",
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

function analyzeRenderedPage({
  post,
  targetPath,
  origin,
  html,
  status,
  finalUrl,
  renderError,
  internalHosts,
}) {
  const finalPath = (() => {
    try {
      return normalizePath(new URL(finalUrl || `${origin}${targetPath}`).pathname);
    } catch (err) {
      return targetPath;
    }
  })();
  const slugExact = finalPath === targetPath;
  const renderOk = status >= 200 && status < 300 && /<html/i.test(String(html || ""));
  const channelHidden = /this blog post is not available in this channel/i.test(String(html || ""));

  const contentHtml = extractContentHtml(html);
  const contentText = stripHtml(contentHtml);

  const title = extractFirstMatch(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
  const metaDescription = extractMetaByName(html, "description");
  const robots = extractMetaByName(html, "robots").toLowerCase();
  const noindex = robots.includes("noindex");
  const canonical = extractCanonical(html);

  const h1Count = (String(html).match(/<h1\b/gi) || []).length;
  const h2Count = (String(contentHtml).match(/<h2\b/gi) || []).length;
  const questionHeadingCount =
    String(contentHtml).match(/<h[2-4]\b[^>]*>[^<\n\r]{8,180}\?<\/h[2-4]>/gi)?.length || 0;
  const qaPairs = extractQuestionAnswerPairs(contentHtml);
  const listCount = (String(contentHtml).match(/<(ul|ol)\b/gi) || []).length;
  const tableCount = (String(contentHtml).match(/<table\b/gi) || []).length;

  const wordCount = countWords(contentText);
  const sentences = splitSentences(contentText);
  const sentenceCount = sentences.length || 1;
  const avgSentenceWords = sentenceCount ? wordCount / sentenceCount : 0;
  const syllableCount = countSyllablesText(contentText);
  const fleschReadingEase = toFleschReadingEase(wordCount, sentenceCount, syllableCount);
  const fkGradeLevel = toFleschKincaidGrade(wordCount, sentenceCount, syllableCount);

  const paragraphTexts = extractParagraphTexts(contentHtml);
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

  const links = extractLinksFromHtml(contentHtml, origin, internalHosts);
  const internalLinks = links.filter((link) => link.isInternal && link.path);
  const externalLinks = links.filter((link) => !link.isInternal && link.absolute);
  const internalLinkCount = internalLinks.length;
  const externalLinkCount = externalLinks.length;
  const commercialLinkCount = internalLinks.filter((link) => likelyCommercialPath(link.path)).length;

  const imageMetrics = imageAltCoverage(contentHtml);

  const jsonLdBlocks = parseJsonLdBlocks(html);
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

  const hasOgTitle = Boolean(extractMetaByProperty(html, "og:title"));
  const hasOgDescription = Boolean(extractMetaByProperty(html, "og:description"));
  const hasTwitterCard = Boolean(extractMetaByName(html, "twitter:card"));

  const metrics = {
    status,
    renderOk,
    renderError,
    finalPath,
    slugExact,
    channelHidden,
    noindex,
    titleLen: title.length,
    metaDescriptionLen: metaDescription.length,
    hasCanonical: Boolean(canonical),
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
    daysSinceUpdate: daysOld(normalizeDateValue(post.updated_date)),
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
    metrics.readabilityScore,
  );
  metrics.grade = letterGrade(metrics.overallScore);
  metrics.issues = computeIssues(metrics);

  return metrics;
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

function truncate(value, maxLen = 140) {
  const text = String(value || "");
  if (text.length <= maxLen) return text;
  return `${text.slice(0, maxLen - 1)}…`;
}

function classifyComparison(localScore, liveScore, bothRenderable) {
  if (!bothRenderable) return "Unmatched";
  const delta = localScore - liveScore;
  if (delta >= DELTA_THRESHOLD) return "Improved";
  if (delta <= -DELTA_THRESHOLD) return "Regressed";
  return "Neutral";
}

function buildMarkdownReport({ opts, stats, rows, reportPath, csvPath, jsonPath }) {
  const comparable = rows.filter((row) => row.local_render_ok === "yes" && row.live_render_ok === "yes");
  const improved = comparable.filter((row) => row.comparison_status === "Improved");
  const neutral = comparable.filter((row) => row.comparison_status === "Neutral");
  const regressed = comparable.filter((row) => row.comparison_status === "Regressed");

  const localMissing = rows.filter((row) => row.local_render_ok !== "yes" && row.live_render_ok === "yes");
  const liveMissing = rows.filter((row) => row.local_render_ok === "yes" && row.live_render_ok !== "yes");
  const bothMissing = rows.filter((row) => row.local_render_ok !== "yes" && row.live_render_ok !== "yes");

  const localSlugExact = rows.filter((row) => row.local_slug_exact === "yes").length;
  const liveSlugExact = rows.filter((row) => row.live_slug_exact === "yes").length;
  const slugMismatchRows = rows.filter((row) => row.local_slug_exact !== "yes" || row.live_slug_exact !== "yes");

  const localOverall = comparable.map((row) => row.local_overall_score);
  const liveOverall = comparable.map((row) => row.live_overall_score);
  const localSeo = comparable.map((row) => row.local_seo_score);
  const liveSeo = comparable.map((row) => row.live_seo_score);
  const localAeo = comparable.map((row) => row.local_aeo_score);
  const liveAeo = comparable.map((row) => row.live_aeo_score);
  const localSchema = comparable.map((row) => row.local_schema_score);
  const liveSchema = comparable.map((row) => row.live_schema_score);
  const localReadability = comparable.map((row) => row.local_readability_score);
  const liveReadability = comparable.map((row) => row.live_readability_score);

  const localBetterOrEqual = comparable.filter((row) => row.delta_overall_score >= 0).length;

  const topRegressed = regressed
    .slice()
    .sort((a, b) => a.delta_overall_score - b.delta_overall_score)
    .slice(0, 20);
  const topImproved = improved
    .slice()
    .sort((a, b) => b.delta_overall_score - a.delta_overall_score)
    .slice(0, 20);

  const lines = [];
  lines.push("# Blog Live vs Local Comparison Report");
  lines.push("");
  lines.push(`Date: ${today}`);
  lines.push(`Live origin: \`${opts.liveOrigin}\``);
  lines.push(`Local origin: \`${opts.localOrigin}\``);
  lines.push("");
  lines.push("## Scope");
  lines.push(`- Posts fetched from API: **${stats.fetchedCount}**`);
  lines.push(`- Posts with resolvable path: **${stats.withPathCount}**`);
  lines.push(`- Published filter: **${opts.includeUnpublished ? "disabled" : "enabled"}**`);
  lines.push(`- Tag filter: **${opts.tag ? `enabled (\`${opts.tag}\`)` : "disabled"}**`);
  lines.push(`- Blog slugs compared: **${rows.length}**`);
  lines.push(`- Slug rule: compared on the same path on both sites (\`/blog/.../\`).`);
  lines.push("");
  lines.push("## Coverage");
  lines.push(`- Comparable (both renderable): **${comparable.length}**`);
  lines.push(`- Local missing while live renders: **${localMissing.length}**`);
  lines.push(`- Live missing while local renders: **${liveMissing.length}**`);
  lines.push(`- Both missing/unrenderable: **${bothMissing.length}**`);
  lines.push("");
  lines.push("## Slug Integrity");
  lines.push(`- Local exact slug (no redirect drift): **${localSlugExact}/${rows.length}**`);
  lines.push(`- Live exact slug (no redirect drift): **${liveSlugExact}/${rows.length}**`);
  lines.push(`- Slug mismatches/redirects: **${slugMismatchRows.length}**`);
  lines.push("");
  lines.push("## Headline Result");
  lines.push(`- Improved: **${improved.length}**`);
  lines.push(`- Neutral: **${neutral.length}**`);
  lines.push(`- Regressed: **${regressed.length}**`);
  lines.push(
    `- Local >= live on overall score: **${localBetterOrEqual}/${comparable.length || 0}** (${comparable.length ? format((localBetterOrEqual / comparable.length) * 100, 1) : "0.0"}%)`,
  );
  lines.push(`- Improvement threshold: **${DELTA_THRESHOLD}+** points overall.`);
  lines.push("");
  lines.push("## Average Scores (Comparable Set)");
  lines.push(
    `- Overall: local **${format(avg(localOverall), 1)}** vs live **${format(avg(liveOverall), 1)}** (delta **${format(avg(localOverall) - avg(liveOverall), 1)}**)`,
  );
  lines.push(
    `- SEO: local **${format(avg(localSeo), 1)}** vs live **${format(avg(liveSeo), 1)}** (delta **${format(avg(localSeo) - avg(liveSeo), 1)}**)`,
  );
  lines.push(
    `- AEO: local **${format(avg(localAeo), 1)}** vs live **${format(avg(liveAeo), 1)}** (delta **${format(avg(localAeo) - avg(liveAeo), 1)}**)`,
  );
  lines.push(
    `- Schema: local **${format(avg(localSchema), 1)}** vs live **${format(avg(liveSchema), 1)}** (delta **${format(avg(localSchema) - avg(liveSchema), 1)}**)`,
  );
  lines.push(
    `- Readability: local **${format(avg(localReadability), 1)}** vs live **${format(avg(liveReadability), 1)}** (delta **${format(avg(localReadability) - avg(liveReadability), 1)}**)`,
  );
  lines.push("");
  lines.push("## Top Regressions");
  if (!topRegressed.length) {
    lines.push("- None.");
  } else {
    lines.push("| ID | Title | Path | Local | Live | Delta | Local Issues |");
    lines.push("|---:|---|---|---:|---:|---:|---|");
    topRegressed.forEach((row) => {
      lines.push(
        `| ${row.id} | ${truncate(row.title, 70)} | \`${row.path}\` | ${row.local_overall_score} | ${row.live_overall_score} | ${row.delta_overall_score} | ${truncate(row.local_issues, 90)} |`,
      );
    });
  }
  lines.push("");
  lines.push("## Top Improvements");
  if (!topImproved.length) {
    lines.push("- None.");
  } else {
    lines.push("| ID | Title | Path | Local | Live | Delta |");
    lines.push("|---:|---|---|---:|---:|---:|");
    topImproved.forEach((row) => {
      lines.push(
        `| ${row.id} | ${truncate(row.title, 70)} | \`${row.path}\` | ${row.local_overall_score} | ${row.live_overall_score} | ${row.delta_overall_score} |`,
      );
    });
  }
  lines.push("");
  lines.push("## Missing on One Side");
  if (!localMissing.length && !liveMissing.length) {
    lines.push("- None.");
  } else {
    const sample = [...localMissing, ...liveMissing].slice(0, 40);
    sample.forEach((row) => {
      lines.push(
        `- \`${row.path}\` (local: ${row.local_status}, live: ${row.live_status}, local issues: ${truncate(row.local_issues, 80)}, live issues: ${truncate(row.live_issues, 80)})`,
      );
    });
    if (localMissing.length + liveMissing.length > sample.length) {
      lines.push(`- ... plus ${localMissing.length + liveMissing.length - sample.length} more (see CSV).`);
    }
  }
  lines.push("");
  lines.push("## Artifacts");
  lines.push(`- CSV: \`${path.relative(repoRoot, csvPath)}\``);
  lines.push(`- JSON: \`${path.relative(repoRoot, jsonPath)}\``);
  lines.push(`- Report: \`${path.relative(repoRoot, reportPath)}\``);
  lines.push("");
  lines.push("## Notes");
  lines.push("- This is rendered-page comparison on identical blog slugs.");
  lines.push("- If either side fails to render, the row is marked `Unmatched` and excluded from score deltas.");

  return lines.join("\n");
}

function toNumericOrBlank(value, digits = 2) {
  if (!Number.isFinite(value)) return "";
  return Number(value.toFixed(digits));
}

async function main() {
  const opts = parseArgs();
  let localOrigin;
  let liveOrigin;
  try {
    localOrigin = new URL(opts.localOrigin).origin;
    liveOrigin = new URL(opts.liveOrigin).origin;
  } catch (err) {
    throw new Error(`Invalid origin value(s): --local-origin=${opts.localOrigin} --live-origin=${opts.liveOrigin}`);
  }

  const internalHosts = new Set(INTERNAL_DOMAINS);
  internalHosts.add(new URL(localOrigin).hostname.toLowerCase());
  internalHosts.add(new URL(liveOrigin).hostname.toLowerCase());

  console.log("Fetching blog posts from BigCommerce...");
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

  console.log(`Posts selected for comparison: ${posts.length}`);
  console.log(`Local origin: ${localOrigin}`);
  console.log(`Live origin: ${liveOrigin}`);
  if (opts.tag) {
    console.log(`Tag filter: ${opts.tag}`);
  }

  const analyzed = await asyncPool(opts.concurrency, posts, async (post, idx) => {
    const postPath = resolvePostPath(post);
    const localUrl = `${localOrigin}${postPath}`;
    const liveUrl = `${liveOrigin}${postPath}`;

    const [localResp, liveResp] = await Promise.all([
      fetchUrl(localUrl, opts.timeoutMs, opts.localCookie),
      fetchUrl(liveUrl, opts.timeoutMs, opts.liveCookie),
    ]);

    const localMetrics = analyzeRenderedPage({
      post,
      targetPath: postPath,
      origin: localOrigin,
      html: localResp.html || "",
      status: localResp.status,
      finalUrl: localResp.finalUrl,
      renderError: localResp.error || "",
      internalHosts,
    });

    const liveMetrics = analyzeRenderedPage({
      post,
      targetPath: postPath,
      origin: liveOrigin,
      html: liveResp.html || "",
      status: liveResp.status,
      finalUrl: liveResp.finalUrl,
      renderError: liveResp.error || "",
      internalHosts,
    });

    if ((idx + 1) % 20 === 0 || idx + 1 === posts.length) {
      console.log(`Processed ${idx + 1}/${posts.length}`);
    }

    return { post, postPath, localMetrics, liveMetrics };
  });

  const rows = analyzed
    .map(({ post, postPath, localMetrics, liveMetrics }) => {
      const bothRenderable = localMetrics.renderOk && liveMetrics.renderOk;
      const deltaOverall = bothRenderable ? localMetrics.overallScore - liveMetrics.overallScore : null;
      const comparisonStatus = classifyComparison(localMetrics.overallScore, liveMetrics.overallScore, bothRenderable);

      return {
        id: post.id,
        title: post.title || "",
        path: postPath,
        author: post.author || "",
        published_date: normalizeDateValue(post.published_date),
        updated_date: normalizeDateValue(post.updated_date),
        local_status: localMetrics.status,
        live_status: liveMetrics.status,
        local_render_ok: localMetrics.renderOk ? "yes" : "no",
        live_render_ok: liveMetrics.renderOk ? "yes" : "no",
        local_final_path: localMetrics.finalPath,
        live_final_path: liveMetrics.finalPath,
        local_slug_exact: localMetrics.slugExact ? "yes" : "no",
        live_slug_exact: liveMetrics.slugExact ? "yes" : "no",
        local_grade: localMetrics.grade,
        live_grade: liveMetrics.grade,
        local_overall_score: localMetrics.overallScore,
        live_overall_score: liveMetrics.overallScore,
        delta_overall_score: deltaOverall == null ? "" : deltaOverall,
        comparison_status: comparisonStatus,
        local_seo_score: localMetrics.seoScore,
        live_seo_score: liveMetrics.seoScore,
        local_aeo_score: localMetrics.aeoScore,
        live_aeo_score: liveMetrics.aeoScore,
        local_schema_score: localMetrics.schemaScore,
        live_schema_score: liveMetrics.schemaScore,
        local_readability_score: localMetrics.readabilityScore,
        live_readability_score: liveMetrics.readabilityScore,
        local_h1_count: localMetrics.h1Count,
        live_h1_count: liveMetrics.h1Count,
        local_h2_count: localMetrics.h2Count,
        live_h2_count: liveMetrics.h2Count,
        local_word_count: localMetrics.wordCount,
        live_word_count: liveMetrics.wordCount,
        local_internal_link_count: localMetrics.internalLinkCount,
        live_internal_link_count: liveMetrics.internalLinkCount,
        local_image_alt_coverage: toNumericOrBlank(localMetrics.imageAltCoverage, 3),
        live_image_alt_coverage: toNumericOrBlank(liveMetrics.imageAltCoverage, 3),
        local_jsonld_blocks: localMetrics.jsonLdBlocks,
        live_jsonld_blocks: liveMetrics.jsonLdBlocks,
        local_has_article_schema: localMetrics.hasArticleSchema ? "yes" : "no",
        live_has_article_schema: liveMetrics.hasArticleSchema ? "yes" : "no",
        local_has_og_title: localMetrics.hasOgTitle ? "yes" : "no",
        live_has_og_title: liveMetrics.hasOgTitle ? "yes" : "no",
        local_has_twitter_card: localMetrics.hasTwitterCard ? "yes" : "no",
        live_has_twitter_card: liveMetrics.hasTwitterCard ? "yes" : "no",
        local_issues: localMetrics.issues.join("|"),
        live_issues: liveMetrics.issues.join("|"),
        local_render_error: localMetrics.renderError,
        live_render_error: liveMetrics.renderError,
      };
    })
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

  const comparable = rows.filter((row) => row.local_render_ok === "yes" && row.live_render_ok === "yes");
  const improved = comparable.filter((row) => row.comparison_status === "Improved").length;
  const regressed = comparable.filter((row) => row.comparison_status === "Regressed").length;
  const lowerOverallCount = comparable.filter((row) => Number(row.delta_overall_score) < 0).length;

  console.log("Blog comparison complete.");
  console.log(`Comparable slugs: ${comparable.length}/${rows.length}`);
  console.log(`Improved: ${improved}, Regressed: ${regressed}`);
  console.log(`Local lower overall than live: ${lowerOverallCount}`);
  console.log(`JSON: ${opts.outJson}`);
  console.log(`CSV: ${opts.outCsv}`);
  console.log(`Report: ${opts.outMd}`);

  if (opts.failOnRegression && regressed > 0) {
    console.error(
      `Failing due to --fail-on-regression: found ${regressed} blog slug(s) with delta <= -${DELTA_THRESHOLD}.`,
    );
    process.exit(2);
  }

  if (opts.failOnLowerOverall && lowerOverallCount > 0) {
    console.error(
      `Failing due to --fail-on-lower-overall: found ${lowerOverallCount} blog slug(s) where local overall < live overall.`,
    );
    process.exit(3);
  }
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
