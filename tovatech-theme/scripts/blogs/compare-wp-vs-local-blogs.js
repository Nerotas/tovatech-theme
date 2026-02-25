#!/usr/bin/env node
/* eslint-disable no-console */

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const repoRoot = path.resolve(__dirname, "../../..");
const exportsDir = path.resolve(__dirname, "../../exports");
const today = new Date().toISOString().slice(0, 10);

const DEFAULTS = {
  wpOrigin: "https://tovatech.com",
  localOrigin: "http://localhost:3000",
  localCookie: "",
  perPage: 100,
  timeoutMs: 20000,
  concurrency: 6,
  maxPosts: null,
  threshold: 0.98,
  failOnMismatch: false,
  outJson: path.resolve(exportsDir, `wp-vs-local-blog-content-${today}.json`),
  outCsv: path.resolve(exportsDir, `wp-vs-local-blog-content-${today}.csv`),
  outMd: path.resolve(repoRoot, `reports/WP-VS-LOCAL-BLOG-CONTENT-REPORT-${today}.md`),
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--wp-origin") {
      opts.wpOrigin = String(args[i + 1] || opts.wpOrigin).trim();
      i += 1;
    } else if (arg === "--local-origin") {
      opts.localOrigin = String(args[i + 1] || opts.localOrigin).trim();
      i += 1;
    } else if (arg === "--local-cookie") {
      opts.localCookie = String(args[i + 1] || "");
      i += 1;
    } else if (arg === "--per-page") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw > 0 && raw <= 100) opts.perPage = Math.floor(raw);
      i += 1;
    } else if (arg === "--timeout-ms") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw > 0) opts.timeoutMs = Math.floor(raw);
      i += 1;
    } else if (arg === "--concurrency") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw > 0) opts.concurrency = Math.floor(raw);
      i += 1;
    } else if (arg === "--max-posts") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw > 0) opts.maxPosts = Math.floor(raw);
      i += 1;
    } else if (arg === "--threshold") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw >= 0.5 && raw <= 1.0) opts.threshold = raw;
      i += 1;
    } else if (arg === "--fail-on-mismatch") {
      opts.failOnMismatch = true;
    } else if (arg === "--out-json") {
      opts.outJson = path.resolve(process.cwd(), String(args[i + 1] || ""));
      i += 1;
    } else if (arg === "--out-csv") {
      opts.outCsv = path.resolve(process.cwd(), String(args[i + 1] || ""));
      i += 1;
    } else if (arg === "--out-md") {
      opts.outMd = path.resolve(process.cwd(), String(args[i + 1] || ""));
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
  if (p.length > 1 && !p.endsWith("/")) p = `${p}/`;
  return p;
}

function decodeHtmlEntities(text) {
  return String(text || "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
}

function stripHtml(input) {
  return decodeHtmlEntities(
    String(input || "")
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
      .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  );
}

function normalizeLexicalText(input) {
  return stripHtml(input)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function wordCount(input) {
  const text = normalizeLexicalText(input);
  if (!text) return 0;
  return text.split(/\s+/).filter(Boolean).length;
}

function tokenSet(input) {
  return new Set(
    normalizeLexicalText(input)
      .split(/\s+/)
      .map((token) => token.trim())
      .filter((token) => token.length >= 3),
  );
}

function hashText(input) {
  return crypto.createHash("sha256").update(String(input || "")).digest("hex");
}

function setMetrics(sourceSet, targetSet) {
  let intersection = 0;
  sourceSet.forEach((token) => {
    if (targetSet.has(token)) intersection += 1;
  });
  const union = sourceSet.size + targetSet.size - intersection;
  return {
    intersection,
    union,
    sourceCoverage: sourceSet.size ? intersection / sourceSet.size : 1,
    targetCoverage: targetSet.size ? intersection / targetSet.size : 1,
    jaccard: union ? intersection / union : 1,
  };
}

function extractDivBlockByClass(html, className, endMarkers) {
  const source = String(html || "");
  const openRe = new RegExp(
    `<div\\b[^>]*class=["'][^"']*\\b${className}\\b[^"']*["'][^>]*>`,
    "i",
  );
  const openMatch = openRe.exec(source);
  if (!openMatch) return "";

  const openEnd = source.indexOf(">", openMatch.index);
  if (openEnd < 0) return "";

  const contentStart = openEnd + 1;
  const candidates = endMarkers
    .map((marker) => source.indexOf(marker, contentStart))
    .filter((index) => index > contentStart);

  if (!candidates.length) return source.slice(contentStart);
  return source.slice(contentStart, Math.min(...candidates));
}

function extractLocalBlogBodyHtml(html) {
  const source = String(html || "");

  const blogPostBlock = extractDivBlockByClass(source, "blog-post", [
    '<ul class="tags"',
    '<section class="blog-cta"',
    "</article>",
    '<div id="modal"',
  ]);
  if (blogPostBlock) return blogPostBlock;

  const articleWithBlogClass =
    source.match(/<article\b[^>]*class=["'][^"']*\bblog\b[^"']*["'][^>]*>([\s\S]*?)<\/article>/i)?.[1] ||
    "";
  if (articleWithBlogClass) return articleWithBlogClass;

  const genericArticle = source.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i)?.[1] || "";
  if (genericArticle) return genericArticle;

  const main = source.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || "";
  if (main) return main;

  const body = source.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] || "";
  return body || source;
}

function csvEscape(value) {
  const text = value == null ? "" : String(value);
  if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

function toCsv(rows) {
  if (!rows.length) return "";
  const headers = Object.keys(rows[0]);
  const lines = [headers.join(",")];
  rows.forEach((row) => lines.push(headers.map((header) => csvEscape(row[header])).join(",")));
  return lines.join("\n");
}

function format(value, digits = 1) {
  return Number.isFinite(value) ? Number(value).toFixed(digits) : "0.0";
}

function truncate(text, maxLen = 140) {
  const value = String(text || "");
  if (value.length <= maxLen) return value;
  return `${value.slice(0, maxLen - 1)}…`;
}

async function fetchJson(url, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        "User-Agent": "Mozilla/5.0 (compatible; WpVsLocalBlogCompare/1.0)",
      },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    const body = await res.json();
    return { body, headers: res.headers };
  } finally {
    clearTimeout(timer);
  }
}

async function fetchUrl(url, timeoutMs, cookieHeader = "") {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      redirect: "follow",
      headers: {
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "User-Agent": "Mozilla/5.0 (compatible; WpVsLocalBlogCompare/1.0)",
        ...(cookieHeader ? { Cookie: cookieHeader } : {}),
      },
    });
    return {
      ok: res.ok,
      status: res.status,
      finalUrl: res.url,
      html: await res.text(),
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

async function fetchWpPosts(opts) {
  const fields = ["id", "date", "modified", "slug", "status", "link", "title", "content"].join(",");
  const base =
    `${opts.wpOrigin.replace(/\/+$/, "")}/wp-json/wp/v2/posts` +
    `?per_page=${opts.perPage}&orderby=id&order=asc&_fields=${fields}`;

  const first = await fetchJson(base, opts.timeoutMs);
  const pages = Number(first.headers.get("x-wp-totalpages") || 1);
  const total = Number(first.headers.get("x-wp-total") || (Array.isArray(first.body) ? first.body.length : 0));

  const all = Array.isArray(first.body) ? [...first.body] : [];
  for (let page = 2; page <= pages; page += 1) {
    // eslint-disable-next-line no-await-in-loop
    const next = await fetchJson(`${base}&page=${page}`, opts.timeoutMs);
    if (Array.isArray(next.body)) all.push(...next.body);
  }

  const normalized = all
    .map((post) => {
      const pathName = (() => {
        try {
          return normalizePath(new URL(String(post?.link || "")).pathname);
        } catch (err) {
          return "";
        }
      })();
      return {
        id: Number(post?.id || 0),
        slug: String(post?.slug || "").trim(),
        title: stripHtml(post?.title?.rendered || post?.slug || ""),
        status: String(post?.status || "").trim(),
        date: String(post?.date || "").trim(),
        modified: String(post?.modified || "").trim(),
        url: String(post?.link || "").trim(),
        path: pathName,
        bodyHtml: String(post?.content?.rendered || "").trim(),
      };
    })
    .filter((post) => post.id && post.path && post.url);

  normalized.sort((a, b) => a.id - b.id);
  return {
    total,
    pages,
    posts: opts.maxPosts ? normalized.slice(0, opts.maxPosts) : normalized,
  };
}

async function asyncPool(concurrency, items, mapper) {
  if (!items.length) return [];
  const out = new Array(items.length);
  let index = 0;

  async function worker() {
    while (true) {
      const current = index;
      index += 1;
      if (current >= items.length) return;
      // eslint-disable-next-line no-await-in-loop
      out[current] = await mapper(items[current], current);
    }
  }

  const workers = [];
  const count = Math.min(Math.max(1, concurrency), items.length);
  for (let i = 0; i < count; i += 1) workers.push(worker());
  await Promise.all(workers);
  return out;
}

function statusLabel(row, threshold) {
  if (row.local_status !== 200) return "MissingLocal";
  if (row.hash_match === "yes") return "Exact";
  if (row.wp_coverage_in_local >= threshold && row.local_coverage_in_wp >= threshold) return "MatchThreshold";
  return "Mismatch";
}

function buildMarkdownReport({ opts, stats, rows }) {
  const exact = rows.filter((row) => row.comparison_status === "Exact");
  const thresholdPass = rows.filter((row) => row.comparison_status === "MatchThreshold");
  const mismatch = rows.filter((row) => row.comparison_status === "Mismatch");
  const missingLocal = rows.filter((row) => row.comparison_status === "MissingLocal");

  const avgWpCoverage =
    rows.reduce((sum, row) => sum + Number(row.wp_coverage_in_local || 0), 0) / (rows.length || 1);
  const avgLocalCoverage =
    rows.reduce((sum, row) => sum + Number(row.local_coverage_in_wp || 0), 0) / (rows.length || 1);
  const avgJaccard = rows.reduce((sum, row) => sum + Number(row.jaccard_similarity || 0), 0) / (rows.length || 1);

  const worstRows = rows
    .filter((row) => row.comparison_status === "Mismatch")
    .slice()
    .sort((a, b) => a.wp_coverage_in_local - b.wp_coverage_in_local)
    .slice(0, 30);

  const lines = [];
  lines.push("# WP vs Local Blog Content Parity Report");
  lines.push("");
  lines.push(`Date: ${today}`);
  lines.push(`WordPress origin: \`${opts.wpOrigin}\``);
  lines.push(`Local origin: \`${opts.localOrigin}\``);
  lines.push(`Threshold: **${format(opts.threshold, 3)}** (both directional coverages)`);
  lines.push("");
  lines.push("## Scope");
  lines.push(`- WordPress posts fetched: **${stats.wpTotal}**`);
  lines.push(`- WP API pages: **${stats.wpPages}**`);
  lines.push(`- Posts compared: **${rows.length}**`);
  lines.push("");
  lines.push("## Result");
  lines.push(`- Exact matches (hash): **${exact.length}**`);
  lines.push(`- Threshold matches: **${thresholdPass.length}**`);
  lines.push(`- Mismatches: **${mismatch.length}**`);
  lines.push(`- Missing on localhost (non-200): **${missingLocal.length}**`);
  lines.push(`- Overall pass rate (Exact + Threshold): **${format(((exact.length + thresholdPass.length) / (rows.length || 1)) * 100, 1)}%**`);
  lines.push("");
  lines.push("## Similarity Averages");
  lines.push(`- WP coverage in local: **${format(avgWpCoverage * 100, 1)}%**`);
  lines.push(`- Local coverage in WP: **${format(avgLocalCoverage * 100, 1)}%**`);
  lines.push(`- Jaccard similarity: **${format(avgJaccard * 100, 1)}%**`);
  lines.push("");
  lines.push("## Worst Mismatches");
  if (!worstRows.length) {
    lines.push("- None.");
  } else {
    lines.push("| ID | Title | Path | Local Status | WP->Local | Local->WP | Jaccard | WP Words | Local Words |");
    lines.push("|---:|---|---|---:|---:|---:|---:|---:|---:|");
    worstRows.forEach((row) => {
      lines.push(
        `| ${row.id} | ${truncate(row.title, 70)} | \`${row.path}\` | ${row.local_status} | ${format(row.wp_coverage_in_local * 100, 1)}% | ${format(row.local_coverage_in_wp * 100, 1)}% | ${format(row.jaccard_similarity * 100, 1)}% | ${row.wp_word_count} | ${row.local_word_count} |`,
      );
    });
  }
  lines.push("");
  lines.push("## Artifacts");
  lines.push(`- CSV: \`${path.relative(repoRoot, opts.outCsv)}\``);
  lines.push(`- JSON: \`${path.relative(repoRoot, opts.outJson)}\``);
  lines.push(`- Report: \`${path.relative(repoRoot, opts.outMd)}\``);
  lines.push("");
  lines.push("## Notes");
  lines.push("- Comparison targets blog body content only (`.blog-post` first, then article/main fallbacks).");
  lines.push("- This check is technical parity only; it does not rewrite content.");

  return lines.join("\n");
}

async function main() {
  const opts = parseArgs();
  opts.wpOrigin = new URL(opts.wpOrigin).origin;
  opts.localOrigin = new URL(opts.localOrigin).origin;

  ensureDir(opts.outJson);
  ensureDir(opts.outCsv);
  ensureDir(opts.outMd);

  console.log(`Fetching WordPress posts from ${opts.wpOrigin} ...`);
  const wp = await fetchWpPosts(opts);
  console.log(`Comparing ${wp.posts.length} WP posts against ${opts.localOrigin} ...`);

  const rows = await asyncPool(opts.concurrency, wp.posts, async (post) => {
    const targetUrl = `${opts.localOrigin}${post.path}`;
    const fetched = await fetchUrl(targetUrl, opts.timeoutMs, opts.localCookie);
    const finalPath = (() => {
      try {
        return normalizePath(new URL(fetched.finalUrl).pathname);
      } catch (err) {
        return post.path;
      }
    })();

    const wpNorm = normalizeLexicalText(post.bodyHtml);
    const wpHash = hashText(wpNorm);
    const wpSet = tokenSet(post.bodyHtml);
    const wpWords = wordCount(post.bodyHtml);

    let localNorm = "";
    let localHash = "";
    let localWords = 0;
    let wpCoverageInLocal = 0;
    let localCoverageInWp = 0;
    let jaccardSimilarity = 0;
    let hashMatch = "no";

    if (fetched.status === 200 && fetched.html) {
      const localBodyHtml = extractLocalBlogBodyHtml(fetched.html);
      localNorm = normalizeLexicalText(localBodyHtml);
      localHash = hashText(localNorm);
      localWords = wordCount(localBodyHtml);
      const localSet = tokenSet(localBodyHtml);
      const similarity = setMetrics(wpSet, localSet);
      wpCoverageInLocal = Number(similarity.sourceCoverage.toFixed(4));
      localCoverageInWp = Number(similarity.targetCoverage.toFixed(4));
      jaccardSimilarity = Number(similarity.jaccard.toFixed(4));
      hashMatch = wpHash === localHash ? "yes" : "no";
    }

    const row = {
      id: post.id,
      title: post.title,
      path: post.path,
      wp_url: post.url,
      local_url: targetUrl,
      local_status: fetched.status,
      local_final_path: finalPath,
      local_slug_exact: finalPath === post.path ? "yes" : "no",
      wp_word_count: wpWords,
      local_word_count: localWords,
      delta_word_count: localWords - wpWords,
      wp_hash: wpHash,
      local_hash: localHash,
      hash_match: hashMatch,
      wp_coverage_in_local: wpCoverageInLocal,
      local_coverage_in_wp: localCoverageInWp,
      jaccard_similarity: jaccardSimilarity,
      local_error: fetched.error || "",
    };

    row.comparison_status = statusLabel(row, opts.threshold);
    return row;
  });

  fs.writeFileSync(opts.outJson, JSON.stringify(rows, null, 2));
  fs.writeFileSync(opts.outCsv, toCsv(rows));

  const markdown = buildMarkdownReport({
    opts,
    stats: { wpTotal: wp.total, wpPages: wp.pages },
    rows,
  });
  fs.writeFileSync(opts.outMd, `${markdown}\n`);

  const mismatchCount = rows.filter((row) => row.comparison_status === "Mismatch").length;
  const missingCount = rows.filter((row) => row.comparison_status === "MissingLocal").length;
  const exactCount = rows.filter((row) => row.comparison_status === "Exact").length;
  const thresholdCount = rows.filter((row) => row.comparison_status === "MatchThreshold").length;

  console.log(`WP total: ${wp.total} (pages: ${wp.pages})`);
  console.log(`Compared: ${rows.length}`);
  console.log(`Exact: ${exactCount}`);
  console.log(`Threshold matches: ${thresholdCount}`);
  console.log(`Mismatches: ${mismatchCount}`);
  console.log(`Missing local: ${missingCount}`);
  console.log(`JSON: ${opts.outJson}`);
  console.log(`CSV: ${opts.outCsv}`);
  console.log(`Report: ${opts.outMd}`);

  if (opts.failOnMismatch && (mismatchCount > 0 || missingCount > 0)) {
    process.exitCode = 2;
  }
}

main().catch((err) => {
  console.error(`Error: ${err.message}`);
  process.exit(1);
});
