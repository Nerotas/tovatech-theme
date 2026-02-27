#!/usr/bin/env node

/*
 * Compare SEO/AEO/AI-readability signals between:
 * - Live site: https://tovatech.com
 * - Local new site: http://localhost:3000
 *
 * Outputs:
 * - CSV with page-level metrics
 * - Markdown summary report
 */

const fs = require("fs");
const path = require("path");

const LIVE_ORIGIN = "https://tovatech.com";
const LOCAL_ORIGIN = "http://localhost:3000";

const DEFAULTS = {
  maxPages: 320,
  maxDepth: 5,
  requestTimeoutMs: 20000,
  concurrency: 4,
  minMatchScore: 0.24,
  outCsv: "../../exports/live-vs-local-seo-aeo-comparison-2026-02-24.csv",
  outMd: "../../reports/seo/LIVE-VS-LOCAL-SEO-AEO-REPORT-2026-02-24.md",
};

const MANUAL_LIVE_PATH_MAP = {
  "/flammable-solvent-cleaning/sol-xp/":
    "/ultrasonic-cleaners/tovatech-sol-xp-series-explosion-proof-ultrasonic-cleaner/",
  "/flammable-solvent-cleaning/elmasolvex/":
    "/ultrasonic-cleaners/elmasolvex-va-explosion-proof-tabletop-ultrasonic-cleaner/",
  "/learning-center/glossary/": "/learning-center/ultrasonic-cleaner-copy/",
  "/learning-center/ultrasonic-cleaners-faq/": "/ultrasonic-cleaners/faqs/",
  "/learning-center/video-tutorials/": "/learning-center/ultrasonic-cleaner/",
  "/clearance-units/": "/discount-ultrasonic-cleaners/",
  "/contact-us/": "/contact/",
  "/elmasonic/": "/ultrasonic-cleaners/about-elma-ultrasonic/",
};

const EXPECTED_NEW_ONLY_PATHS = new Set([
  "/industries/",
  "/aerospace/",
  "/automotive-industry/",
  "/electronics-industry/",
  "/firearms-industry/",
  "/industrial-mro/",
  "/laboratory-industry/",
  "/medical-device-manufacturing-industry/",
  "/medical-instrument-cleaning/",
  "/optics-industry/",
  "/pharmaceutical-and-biotech/",
  "/plastics-injection-molding-industry/",
  "/precision-machining-and-tooling/",
  "/tovatech/",
  "/crest/",
  "/l-r/",
  "/sonicator/",
]);

const TOKEN_STOPWORDS = new Set([
  "the",
  "and",
  "for",
  "with",
  "from",
  "your",
  "our",
  "about",
  "page",
  "blog",
  "category",
  "learning",
  "center",
  "products",
  "product",
  "shop",
  "store",
  "lab",
  "labs",
  "ultrasonic",
  "cleaner",
  "cleaners",
  "cleaning",
  "industrial",
  "benchtop",
  "tovatech",
]);

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };
  for (let i = 0; i < args.length; i += 1) {
    const a = args[i];
    if (a === "--max-pages") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n > 0) opts.maxPages = n;
      i += 1;
    } else if (a === "--max-depth") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n >= 0) opts.maxDepth = n;
      i += 1;
    } else if (a === "--timeout-ms") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n > 0) opts.requestTimeoutMs = n;
      i += 1;
    } else if (a === "--concurrency") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n > 0) opts.concurrency = n;
      i += 1;
    } else if (a === "--min-match-score") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n >= 0 && n <= 1) opts.minMatchScore = n;
      i += 1;
    } else if (a === "--out-csv") {
      opts.outCsv = args[i + 1];
      i += 1;
    } else if (a === "--out-md") {
      opts.outMd = args[i + 1];
      i += 1;
    }
  }
  return opts;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function decodeHtmlEntities(text) {
  if (!text) return "";
  return text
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
    input
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
      .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  );
}

function normalizePath(rawPath) {
  if (!rawPath) return "/";
  let p = rawPath.trim();
  if (!p.startsWith("/")) p = `/${p}`;
  p = p.replace(/\/{2,}/g, "/");
  if (p.length > 1 && !p.endsWith("/") && !/\.[a-z0-9]{2,5}$/i.test(p) && !p.endsWith(".php")) {
    p += "/";
  }
  return p;
}

function getManualLivePath(localPath) {
  const normalizedLocal = normalizePath(localPath);
  const mapped = MANUAL_LIVE_PATH_MAP[normalizedLocal];
  return mapped ? normalizePath(mapped) : "";
}

function isLikelyMediaOrAsset(p) {
  return /\.(jpg|jpeg|png|gif|svg|webp|css|js|pdf|zip|mp4|webm|woff2?|ttf|eot|xml)$/i.test(p);
}

function shouldSkipPath(pathname) {
  if (!pathname) return true;
  const blockedPrefixes = [
    "/stencil/",
    "/content/",
    "/product_images/",
    "/wp-content/",
    "/wp-includes/",
    "/cdn-cgi/",
    "/refrigerators/",
    "/xmlrpc.php",
    "/wp-json/",
  ];
  if (blockedPrefixes.some((p) => pathname.startsWith(p))) return true;

  const blockedExact = new Set([
    "/cart.php",
    "/login.php",
    "/checkout",
    "/wishlist.php",
    "/compare",
    "/giftcertificates.php",
    "/account.php",
    "/order.php",
    "/feed",
  ]);
  if (blockedExact.has(pathname.replace(/\/$/, ""))) return true;

  if (/[?](sort|limit|mode|_bc_fsnf|page=|amp|add-to-cart)/i.test(pathname)) return true;
  if (isLikelyMediaOrAsset(pathname)) return true;
  return false;
}

function parseLinks(html, origin) {
  const links = new Set();
  const re = /<a\b[^>]*\bhref\s*=\s*["']([^"']+)["'][^>]*>/gi;
  let m = re.exec(html);
  while (m) {
    const href = m[1].trim();
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
      m = re.exec(html);
      continue;
    }
    try {
      const u = new URL(href, origin);
      const o = new URL(origin);
      if (u.hostname !== o.hostname) {
        m = re.exec(html);
        continue;
      }
      const pathname = normalizePath(u.pathname);
      if (!shouldSkipPath(pathname)) links.add(pathname);
    } catch (err) {
      // Ignore malformed links.
    }
    m = re.exec(html);
  }
  return [...links];
}

function parseXmlLocs(xml) {
  const out = [];
  const re = /<loc>([^<]+)<\/loc>/gi;
  let m = re.exec(xml);
  while (m) {
    const url = (m[1] || "").trim();
    if (url) out.push(url);
    m = re.exec(xml);
  }
  return out;
}

async function fetchUrl(url, timeoutMs, acceptHeader = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8") {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; SEOAuditBot/1.0; +https://tovatech.com)",
        Accept: acceptHeader,
      },
    });
    const body = await res.text();
    return {
      ok: res.ok,
      status: res.status,
      finalUrl: res.url,
      html: body,
      error: null,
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
    clearTimeout(t);
  }
}

function loadCategorySeedPathsFromExport() {
  try {
    const exportsDir = path.resolve(__dirname, "../../exports");
    if (!fs.existsSync(exportsDir)) return [];
    const files = fs
      .readdirSync(exportsDir)
      .filter((f) => /^categories-channel-.*\.json$/i.test(f))
      .map((f) => ({
        name: f,
        full: path.join(exportsDir, f),
        mtime: fs.statSync(path.join(exportsDir, f)).mtimeMs,
      }))
      .sort((a, b) => b.mtime - a.mtime);
    if (!files.length) return [];

    const raw = fs.readFileSync(files[0].full, "utf8");
    const parsed = JSON.parse(raw);
    const data = Array.isArray(parsed && parsed.data) ? parsed.data : [];
    const paths = data
      .filter((c) => c && c.is_visible !== false && c.custom_url && c.custom_url.url)
      .map((c) => normalizePath(c.custom_url.url))
      .filter((p) => p && !shouldSkipPath(p));
    return [...new Set(paths)];
  } catch (err) {
    return [];
  }
}

async function crawlLocalPaths(opts) {
  const baseSeeds = ["/", "/sitemap.php", "/ultrasonic-cleaners/", "/cleaning-with-flammable-solvents/"];
  const categorySeeds = loadCategorySeedPathsFromExport();
  const seeds = [...new Set([...baseSeeds, ...categorySeeds].map((p) => normalizePath(p)))];
  const queue = seeds.map((p) => ({ path: normalizePath(p), depth: 0 }));
  const seen = new Set(queue.map((q) => q.path));
  const good = new Set();
  const bad = new Set();

  while (queue.length > 0 && seen.size < opts.maxPages) {
    const batch = queue.splice(0, opts.concurrency);
    const results = await Promise.all(
      batch.map(async (item) => {
        const url = `${LOCAL_ORIGIN}${item.path}`;
        const data = await fetchUrl(url, opts.requestTimeoutMs);
        return { item, data };
      }),
    );

    for (const { item, data } of results) {
      const isHtml = /<html/i.test(data.html);
      if (data.status >= 200 && data.status < 300 && isHtml) {
        good.add(item.path);
      } else {
        bad.add(item.path);
      }

      if (item.depth >= opts.maxDepth || !isHtml || !data.html) continue;
      const links = parseLinks(data.html, LOCAL_ORIGIN);
      for (const linkPath of links) {
        if (seen.size >= opts.maxPages) break;
        if (seen.has(linkPath)) continue;
        seen.add(linkPath);
        queue.push({ path: linkPath, depth: item.depth + 1 });
      }
    }

    await sleep(90);
  }

  return {
    goodPaths: [...good].sort(),
    badPaths: [...bad].sort(),
    discovered: seen.size,
  };
}

async function getLiveSitemapPaths(opts) {
  const sitemapIndexUrl = `${LIVE_ORIGIN}/sitemap_index.xml`;
  const indexResp = await fetchUrl(sitemapIndexUrl, opts.requestTimeoutMs, "application/xml,text/xml,*/*;q=0.8");
  if (!indexResp.html || indexResp.status !== 200) return [];

  const sitemapUrls = parseXmlLocs(indexResp.html)
    .filter((u) => /sitemap\.xml$/i.test(u))
    .slice(0, 12);

  const collected = new Set();
  for (const sm of sitemapUrls) {
    const resp = await fetchUrl(sm, opts.requestTimeoutMs, "application/xml,text/xml,*/*;q=0.8");
    if (resp.status !== 200 || !resp.html) continue;
    const locs = parseXmlLocs(resp.html);
    for (const loc of locs) {
      try {
        const u = new URL(loc);
        if (u.hostname !== new URL(LIVE_ORIGIN).hostname) continue;
        const p = normalizePath(u.pathname);
        if (!shouldSkipPath(p)) collected.add(p);
      } catch (err) {
        // Ignore malformed URL.
      }
    }
  }

  // Add a few guaranteed roots even if not in sitemap.
  collected.add("/");
  collected.add("/ultrasonic-cleaners/");
  collected.add("/ultrasonic-cleaners/benchtop/");
  collected.add("/ultrasonic-cleaners/accessories/");
  collected.add("/ultrasonic-cleaners/industrial/");

  return [...collected].sort();
}

function tokenizePath(p) {
  return normalizePath(p)
    .split("/")
    .filter(Boolean)
    .flatMap((s) => s.toLowerCase().split(/[^a-z0-9]+/))
    .filter((t) => t && t.length > 1 && !TOKEN_STOPWORDS.has(t));
}

function jaccard(aArr, bArr) {
  const a = new Set(aArr);
  const b = new Set(bArr);
  if (!a.size && !b.size) return 0;
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const v of a) if (b.has(v)) inter += 1;
  const union = a.size + b.size - inter;
  return union ? inter / union : 0;
}

function getLastSlug(pathName) {
  const parts = normalizePath(pathName).split("/").filter(Boolean);
  return parts.length ? parts[parts.length - 1].toLowerCase() : "";
}

function normalizeSlugForCompare(slug) {
  return slug.replace(/^elmasonic-/, "elma-");
}

function buildLiveEntries(paths) {
  return paths.map((p) => {
    const tokens = tokenizePath(p);
    const lastSlug = getLastSlug(p);
    return {
      path: p,
      tokens,
      lastSlug,
      lastSlugNorm: normalizeSlugForCompare(lastSlug),
    };
  });
}

function scorePathMatch(localPath, localTokens, localLastSlug, entry) {
  const localSlugNorm = normalizeSlugForCompare(localLastSlug);
  const jac = jaccard(localTokens, entry.tokens);

  let score = jac;
  if (localLastSlug && entry.lastSlug === localLastSlug) score += 0.55;
  else if (localSlugNorm && entry.lastSlugNorm === localSlugNorm) score += 0.45;
  else if (localLastSlug && entry.path.includes(localLastSlug)) score += 0.24;
  else if (localSlugNorm && entry.path.includes(localSlugNorm)) score += 0.2;

  // Reward same first path segment (example: /ultrasonic-cleaners/...)
  const localTop = normalizePath(localPath).split("/").filter(Boolean)[0] || "";
  const liveTop = normalizePath(entry.path).split("/").filter(Boolean)[0] || "";
  if (localTop && liveTop && localTop === liveTop) score += 0.1;
  else if (localTop && liveTop && localTop !== liveTop) score -= 0.35;

  return Math.max(-1, Math.min(1, score));
}

function findBestLiveMatch(localPath, liveEntries, minMatchScore) {
  const localTokens = tokenizePath(localPath);
  const localLastSlug = getLastSlug(localPath);

  let best = null;
  for (const entry of liveEntries) {
    const score = scorePathMatch(localPath, localTokens, localLastSlug, entry);
    if (!best || score > best.score) {
      best = {
        path: entry.path,
        score,
      };
    }
  }

  if (!best || best.score < minMatchScore) return null;
  return best;
}

function extractFirstMatch(html, regex) {
  const m = html.match(regex);
  return m ? stripHtml(m[1] || "").trim() : "";
}

function extractMeta(html, name) {
  const re1 = new RegExp(
    `<meta\\b[^>]*name=["']${name}["'][^>]*content=["']([^"']*)["'][^>]*>`,
    "i",
  );
  const re2 = new RegExp(
    `<meta\\b[^>]*content=["']([^"']*)["'][^>]*name=["']${name}["'][^>]*>`,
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
  let m = re.exec(html);
  while (m) {
    const raw = (m[1] || "").trim();
    if (raw) blocks.push(raw);
    m = re.exec(html);
  }
  return blocks;
}

function collectSchemaTypes(node, out) {
  if (!node) return;
  if (Array.isArray(node)) {
    for (const n of node) collectSchemaTypes(n, out);
    return;
  }
  if (typeof node !== "object") return;

  const t = node["@type"];
  if (typeof t === "string") out.add(t);
  else if (Array.isArray(t)) {
    for (const tt of t) if (typeof tt === "string") out.add(tt);
  }

  for (const v of Object.values(node)) collectSchemaTypes(v, out);
}

function analyzeHtml(html, origin, pathName) {
  const title = extractFirstMatch(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
  const metaDescription = extractMeta(html, "description");
  const robots = extractMeta(html, "robots").toLowerCase();
  const canonical = extractCanonical(html);

  const h1Count = (html.match(/<h1\b/gi) || []).length;
  const h2Count = (html.match(/<h2\b/gi) || []).length;
  const firstH1 = extractFirstMatch(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/i);

  const visibleText = stripHtml(html);
  const wordCount = visibleText ? visibleText.split(/\s+/).filter(Boolean).length : 0;

  const internalLinks = parseLinks(html, origin).length;

  const jsonLdBlocks = parseJsonLdBlocks(html);
  const schemaTypes = new Set();
  let parsedJsonLd = 0;
  for (const b of jsonLdBlocks) {
    try {
      const parsed = JSON.parse(b);
      parsedJsonLd += 1;
      collectSchemaTypes(parsed, schemaTypes);
    } catch (err) {
      // Ignore invalid JSON-LD blocks.
    }
  }

  const hasFaqHeading = /frequently asked questions|faq|common questions/i.test(html);
  const qaPairs = (
    html.match(/<h[2-4]\b[^>]*>[^<\n\r]{8,130}\?<\/h[2-4]>\s*<p\b[^>]*>[\s\S]{30,650}?<\/p>/gi) ||
    []
  ).length;

  let seoScore = 0;
  if (title) seoScore += title.length >= 35 && title.length <= 65 ? 10 : 5;
  if (metaDescription) seoScore += metaDescription.length >= 120 && metaDescription.length <= 160 ? 10 : 5;
  if (h1Count === 1) seoScore += 8;
  else if (h1Count > 0) seoScore += 4;
  if (canonical) seoScore += 8;
  if (!robots.includes("noindex")) seoScore += 6;
  if (wordCount >= 250) seoScore += 6;
  if (internalLinks >= 10) seoScore += 6;
  if (jsonLdBlocks.length > 0) seoScore += 6;

  let aeoScore = 0;
  if (schemaTypes.has("FAQPage")) aeoScore += 12;
  if (schemaTypes.has("ItemList") || schemaTypes.has("Product") || schemaTypes.has("CollectionPage")) {
    aeoScore += 8;
  }
  if (schemaTypes.has("HowTo")) aeoScore += 4;
  if (hasFaqHeading) aeoScore += 8;
  if (qaPairs >= 2) aeoScore += 6;
  else if (qaPairs >= 1) aeoScore += 3;
  if (h2Count >= 3) aeoScore += 6;

  return {
    path: pathName,
    title,
    titleLen: title.length,
    metaDescriptionLen: metaDescription.length,
    hasCanonical: Boolean(canonical),
    canonical,
    indexable: !robots.includes("noindex"),
    h1Count,
    h2Count,
    firstH1,
    wordCount,
    internalLinks,
    jsonLdBlockCount: jsonLdBlocks.length,
    parsedJsonLdCount: parsedJsonLd,
    schemaTypes: [...schemaTypes].sort(),
    hasFaqHeading,
    qaPairs,
    seoScore,
    aeoScore,
    totalScore: seoScore + aeoScore,
  };
}

function csvEscape(value) {
  if (value === null || value === undefined) return "";
  const s = String(value);
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function toCsv(rows) {
  if (!rows.length) return "";
  const headers = Object.keys(rows[0]);
  const out = [headers.join(",")];
  for (const row of rows) {
    out.push(headers.map((h) => csvEscape(row[h])).join(","));
  }
  return out.join("\n");
}

function avg(values) {
  if (!values.length) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

function fmt(n, d = 1) {
  if (!Number.isFinite(n)) return "0.0";
  return n.toFixed(d);
}

function classifyDelta(d) {
  if (d >= 8) return "Improved";
  if (d <= -8) return "Regressed";
  return "Neutral";
}

async function mapWithConcurrency(items, concurrency, worker) {
  const results = new Array(items.length);
  let idx = 0;

  async function runOne() {
    // eslint-disable-next-line no-constant-condition
    while (true) {
      const current = idx;
      idx += 1;
      if (current >= items.length) return;
      // eslint-disable-next-line no-await-in-loop
      results[current] = await worker(items[current], current);
    }
  }

  const runners = [];
  const n = Math.min(concurrency, items.length);
  for (let i = 0; i < n; i += 1) runners.push(runOne());
  await Promise.all(runners);
  return results;
}

function buildMdReport({
  opts,
  discoveredCount,
  candidatePaths,
  rows,
  comparedRows,
  unmatchedRows,
  exactMatchCount,
  mappedMatchCount,
  errors,
  csvDisplayPath,
  mdDisplayPath,
}) {
  const localTotals = comparedRows.map((r) => Number(r.local_total_score));
  const liveTotals = comparedRows.map((r) => Number(r.live_total_score));
  const localSeo = comparedRows.map((r) => Number(r.local_seo_score));
  const liveSeo = comparedRows.map((r) => Number(r.live_seo_score));
  const localAeo = comparedRows.map((r) => Number(r.local_aeo_score));
  const liveAeo = comparedRows.map((r) => Number(r.live_aeo_score));

  const improved = comparedRows.filter((r) => r.status === "Improved");
  const neutral = comparedRows.filter((r) => r.status === "Neutral");
  const regressed = comparedRows.filter((r) => r.status === "Regressed");

  const localFaq = comparedRows.filter((r) => r.local_has_faq_schema === "yes").length;
  const liveFaq = comparedRows.filter((r) => r.live_has_faq_schema === "yes").length;
  const localHowTo = comparedRows.filter((r) => r.local_has_howto_schema === "yes").length;
  const liveHowTo = comparedRows.filter((r) => r.live_has_howto_schema === "yes").length;

  const localSchema = comparedRows.filter((r) => Number(r.local_jsonld_blocks) > 0).length;
  const liveSchema = comparedRows.filter((r) => Number(r.live_jsonld_blocks) > 0).length;

  const topImproved = improved
    .filter((r) => r.match_type === "exact" || Number(r.match_score) >= 0.5)
    .sort((a, b) => Number(b.delta_total_score) - Number(a.delta_total_score))
    .slice(0, 20);

  const lowConfidenceImproved = improved
    .filter((r) => r.match_type === "mapped" && Number(r.match_score) < 0.5)
    .sort((a, b) => Number(b.delta_total_score) - Number(a.delta_total_score));

  const topRegressed = regressed
    .filter((r) => r.match_type === "exact" || Number(r.match_score) >= 0.5)
    .sort((a, b) => Number(a.delta_total_score) - Number(b.delta_total_score))
    .slice(0, 20);
  if (!topRegressed.length) {
    // If all regressions are low confidence mapped rows, keep one section for visibility.
    topRegressed.push(
      ...regressed
        .sort((a, b) => Number(a.delta_total_score) - Number(b.delta_total_score))
        .slice(0, 12),
    );
  }

  const mappedRows = comparedRows.filter((r) => r.match_type === "mapped");
  const manualMappedCount = comparedRows.filter((r) => r.mapping_source === "manual").length;
  const heuristicMappedCount = comparedRows.filter((r) => r.mapping_source === "heuristic").length;
  const exactRows = comparedRows
    .filter((r) => r.match_type === "exact")
    .sort((a, b) => Number(b.delta_total_score) - Number(a.delta_total_score));
  const mappedHigh = mappedRows.filter((r) => Number(r.match_score) >= 0.8).length;
  const mappedMedium = mappedRows.filter(
    (r) => Number(r.match_score) >= 0.5 && Number(r.match_score) < 0.8,
  ).length;
  const mappedLow = mappedRows.filter((r) => Number(r.match_score) < 0.5).length;
  const expectedNewOnlyUnmatched = unmatchedRows
    .map((r) => normalizePath(r.path))
    .filter((p) => EXPECTED_NEW_ONLY_PATHS.has(p))
    .sort();
  const expectedNewOnlyUnmatchedUnique = [...new Set(expectedNewOnlyUnmatched)];

  const lines = [];
  lines.push("# Live vs New Site SEO/AEO/AI Comparison Report");
  lines.push("");
  lines.push("Date: 2026-02-24");
  lines.push(`Live site: \`${LIVE_ORIGIN}\``);
  lines.push(`New site: \`${LOCAL_ORIGIN}\``);
  lines.push("");
  lines.push("## Scope and Method");
  lines.push(
    `- Crawled new-site links from \`/\` + sitemap seeds up to depth ${opts.maxDepth} with max ${opts.maxPages} discovered paths.`,
  );
  lines.push("- For each new-site page, checked exact path on live site first.");
  lines.push(
    `- Applied curated manual path mappings for known URL migrations (${Object.keys(MANUAL_LIVE_PATH_MAP).length} mappings configured).`,
  );
  lines.push("- If exact path was unavailable, matched to live sitemap URL by slug/token similarity (scored). ");
  lines.push("- Some pages are intentionally new on the new site and may remain unmatched against live.");
  lines.push("- Scoring: SEO (title/meta/h1/canonical/indexability/content/schema) + AEO/AI extractability (FAQ/HowTo/schema/QA readiness).");
  lines.push("- Classification: `Improved` >= +8, `Regressed` <= -8 total score delta.");
  lines.push("");
  lines.push("## Coverage");
  lines.push(`- New-site paths discovered: **${discoveredCount}**`);
  lines.push(`- Candidate new-site HTML paths: **${candidatePaths.length}**`);
  lines.push(`- Compared pages (new site + matched live): **${comparedRows.length}**`);
  lines.push(`- Exact path matches: **${exactMatchCount}**`);
  lines.push(`- Mapped URL matches: **${mappedMatchCount}**`);
  lines.push(`- Manual mapped comparisons: **${manualMappedCount}**`);
  lines.push(`- Similarity mapped comparisons: **${heuristicMappedCount}**`);
  lines.push(`- Unmatched new-site pages: **${unmatchedRows.length}**`);
  lines.push(`- Expected unmatched new-only pages: **${expectedNewOnlyUnmatchedUnique.length}**`);
  lines.push(`- Fetch/analyze errors: **${errors}**`);
  lines.push("");
  lines.push("## Confidence Bands");
  lines.push(`- High confidence: **${exactMatchCount} exact-path comparisons**.`);
  lines.push(`- Medium confidence: **${manualMappedCount} mapped comparisons** using curated path mappings.`);
  lines.push(
    `- Medium confidence: **${heuristicMappedCount} mapped comparisons** using slug/token similarity.`,
  );
  lines.push("- Low confidence: unmatched new-site paths are listed but not force-matched to unrelated live URLs.");
  lines.push("");
  if (expectedNewOnlyUnmatchedUnique.length) {
    lines.push("## Expected New-Only Pages");
    lines.push("- These paths are expected to be unmatched because they do not exist on the live site.");
    for (const p of expectedNewOnlyUnmatchedUnique) lines.push(`- \`${p}\``);
    lines.push("");
  }
  lines.push("## Mapping Quality");
  lines.push(`- High-confidence mapped rows (score >= 0.80): **${mappedHigh}**`);
  lines.push(`- Medium-confidence mapped rows (0.50 - 0.79): **${mappedMedium}**`);
  lines.push(`- Low-confidence mapped rows (< 0.50): **${mappedLow}**`);
  lines.push("");
  lines.push("## Headline Result");
  lines.push(`- Improved: **${improved.length}**`);
  lines.push(`- Neutral: **${neutral.length}**`);
  lines.push(`- Regressed: **${regressed.length}**`);
  lines.push(
    `- Avg total score: new site **${fmt(avg(localTotals))}** vs live **${fmt(avg(liveTotals))}** (delta **${fmt(avg(localTotals) - avg(liveTotals))}**)`,
  );
  lines.push(
    `- Avg SEO score: new site **${fmt(avg(localSeo))}** vs live **${fmt(avg(liveSeo))}** (delta **${fmt(avg(localSeo) - avg(liveSeo))}**)`,
  );
  lines.push(
    `- Avg AEO score: new site **${fmt(avg(localAeo))}** vs live **${fmt(avg(liveAeo))}** (delta **${fmt(avg(localAeo) - avg(liveAeo))}**)`,
  );
  lines.push("");
  lines.push("## Structured Data Snapshot (Compared Set)");
  lines.push(`- Pages with JSON-LD: new site **${localSchema}** vs live **${liveSchema}**`);
  lines.push(`- Pages with FAQPage schema: new site **${localFaq}** vs live **${liveFaq}**`);
  lines.push(`- Pages with HowTo schema: new site **${localHowTo}** vs live **${liveHowTo}**`);
  lines.push("");
  const landingRows = comparedRows
    .filter((r) => r.path === "/" || r.path === "/ultrasonic-cleaners/")
    .sort((a, b) => a.path.localeCompare(b.path));
  lines.push("## Landing Page Snapshot");
  if (!landingRows.length) {
    lines.push("- Landing pages were not included in this run sample.");
  } else {
    lines.push("| Path | New Site | Live | Delta | Match Type |");
    lines.push("|---|---:|---:|---:|---|");
    for (const r of landingRows) {
      lines.push(
        `| \`${r.path}\` | ${r.local_total_score} | ${r.live_total_score} | ${r.delta_total_score} | ${r.match_type} |`,
      );
    }
  }
  lines.push("");
  lines.push("## Exact-Path Snapshot (High Confidence)");
  if (!exactRows.length) {
    lines.push("- No exact-path matches in this run.");
  } else {
    lines.push("| Path | New Site | Live | Delta | Status |");
    lines.push("|---|---:|---:|---:|---|");
    for (const r of exactRows) {
      lines.push(
        `| \`${r.path}\` | ${r.local_total_score} | ${r.live_total_score} | ${r.delta_total_score} | ${r.status} |`,
      );
    }
  }
  lines.push("");
  lines.push("## Top Improved Paths");
  if (!topImproved.length) {
    lines.push("- No pages exceeded the improvement threshold.");
  } else {
    lines.push("| New Site Path | Matched Live Path | Match Type | Match Score | New Site | Live | Delta |");
    lines.push("|---|---|---|---:|---:|---:|---:|");
    for (const r of topImproved) {
      lines.push(
        `| \`${r.path}\` | \`${r.live_matched_path}\` | ${r.match_type} | ${r.match_score || "1.000"} | ${r.local_total_score} | ${r.live_total_score} | ${r.delta_total_score} |`,
      );
    }
  }
  lines.push("");
  if (lowConfidenceImproved.length) {
    lines.push(
      `Low-confidence mapped improvements (score < 0.50) were excluded from the table: **${lowConfidenceImproved.length}**.`,
    );
    lines.push("");
  }
  lines.push("## Regressed Paths (Review)");
  if (!topRegressed.length) {
    lines.push("- No meaningful regressions in this run.");
  } else {
    lines.push("| New Site Path | Matched Live Path | Match Type | Match Score | New Site | Live | Delta |");
    lines.push("|---|---|---|---:|---:|---:|---:|");
    for (const r of topRegressed) {
      lines.push(
        `| \`${r.path}\` | \`${r.live_matched_path}\` | ${r.match_type} | ${r.match_score || "1.000"} | ${r.local_total_score} | ${r.live_total_score} | ${r.delta_total_score} |`,
      );
    }
  }
  lines.push("");
  lines.push("## Unmatched New-Site Paths");
  if (!unmatchedRows.length) {
    lines.push("- None.");
  } else {
    const sample = unmatchedRows.slice(0, 30);
    for (const r of sample) {
      lines.push(`- \`${r.path}\``);
    }
    if (unmatchedRows.length > sample.length) {
      lines.push(`- ... plus ${unmatchedRows.length - sample.length} more (see CSV).`);
    }
  }
  lines.push("");
  lines.push("## Artifacts");
  lines.push(`- CSV: \`${csvDisplayPath}\``);
  lines.push(`- Report: \`${mdDisplayPath}\``);
  lines.push("");
  lines.push("## Notes");
  lines.push("- This is a rendered HTML comparison, not an organic rank report.");
  lines.push("- Mapped-url rows are useful for migration benchmarking but carry lower certainty than exact path matches.");

  return lines.join("\n");
}

async function main() {
  const opts = parseArgs();
  const scriptDir = __dirname;
  const repoRoot = path.resolve(scriptDir, "..", "..");
  const csvPath = path.resolve(scriptDir, opts.outCsv);
  const mdPath = path.resolve(scriptDir, opts.outMd);
  const csvDisplayPath = path.relative(repoRoot, csvPath) || path.basename(csvPath);
  const mdDisplayPath = path.relative(repoRoot, mdPath) || path.basename(mdPath);

  const fetchCache = new Map();
  function fetchCached(url, accept = undefined) {
    const k = `${url}::${accept || "default"}`;
    if (!fetchCache.has(k)) {
      fetchCache.set(k, fetchUrl(url, opts.requestTimeoutMs, accept));
    }
    return fetchCache.get(k);
  }

  console.log("Crawling local paths...");
  const crawl = await crawlLocalPaths(opts);
  const candidatePaths = crawl.goodPaths;
  console.log(`Discovered paths: ${crawl.discovered}`);
  console.log(`Candidate HTML paths: ${candidatePaths.length}`);

  console.log("Loading live sitemap paths...");
  const liveSitemapPaths = await getLiveSitemapPaths(opts);
  const liveSitemapSet = new Set(liveSitemapPaths);
  const liveEntries = buildLiveEntries(liveSitemapPaths);
  console.log(`Live sitemap paths: ${liveSitemapPaths.length}`);

  console.log("Comparing pages...");
  let errors = 0;

  const analyzed = await mapWithConcurrency(candidatePaths, opts.concurrency, async (localPath) => {
    const localUrl = `${LOCAL_ORIGIN}${localPath}`;
    const exactLiveUrl = `${LIVE_ORIGIN}${localPath}`;

    const localResp = await fetchCached(localUrl);
    if (localResp.status === 0) errors += 1;

    const localIsHtml = localResp.status >= 200 && localResp.status < 300 && /<html/i.test(localResp.html);
    const localMetrics = localIsHtml ? analyzeHtml(localResp.html, LOCAL_ORIGIN, localPath) : null;

    // Always test exact live path first.
    const liveExactResp = await fetchCached(exactLiveUrl);
    if (liveExactResp.status === 0) errors += 1;

    let matchType = "none";
    let matchScore = 0;
    let liveMatchedPath = "";
    let liveResp = null;
    let mappingSource = "none";

    const liveExactIsHtml =
      liveExactResp.status >= 200 && liveExactResp.status < 300 && /<html/i.test(liveExactResp.html);

    if (liveExactIsHtml) {
      matchType = "exact";
      matchScore = 1;
      liveMatchedPath = localPath;
      liveResp = liveExactResp;
      mappingSource = "exact";
    } else {
      const manualLivePath = getManualLivePath(localPath);
      if (manualLivePath) {
        const manualLiveUrl = `${LIVE_ORIGIN}${manualLivePath}`;
        const manualResp = await fetchCached(manualLiveUrl);
        const manualIsHtml =
          manualResp.status >= 200 && manualResp.status < 300 && /<html/i.test(manualResp.html);
        if (manualIsHtml) {
          matchType = "mapped";
          matchScore = 1;
          liveMatchedPath = manualLivePath;
          liveResp = manualResp;
          mappingSource = "manual";
        }
      }

      if (!liveResp) {
        let match = null;
        if (liveSitemapSet.has(localPath)) {
          match = { path: localPath, score: 0.95 };
        } else {
          match = findBestLiveMatch(localPath, liveEntries, opts.minMatchScore);
        }

        if (match) {
          const candidateLiveUrl = `${LIVE_ORIGIN}${match.path}`;
          const candidateResp = await fetchCached(candidateLiveUrl);
          const candidateIsHtml =
            candidateResp.status >= 200 && candidateResp.status < 300 && /<html/i.test(candidateResp.html);

          if (candidateIsHtml) {
            matchType = "mapped";
            matchScore = match.score;
            liveMatchedPath = match.path;
            liveResp = candidateResp;
            mappingSource = "heuristic";
          }
        }
      }
    }

    const liveMetrics =
      liveResp && liveResp.status >= 200 && liveResp.status < 300 && /<html/i.test(liveResp.html)
        ? analyzeHtml(liveResp.html, LIVE_ORIGIN, localPath)
        : null;

    return {
      path: localPath,
      local_status: localResp.status,
      live_exact_status: liveExactResp.status,
      live_matched_path: liveMatchedPath,
      live_matched_status: liveResp ? liveResp.status : "",
      match_type: matchType,
      match_score: matchScore ? Number(matchScore.toFixed(3)) : "",
      mapping_source: mappingSource,
      local_metrics: localMetrics,
      live_metrics: liveMetrics,
    };
  });

  const rows = [];
  const comparedRows = [];
  const unmatchedRows = [];

  for (const r of analyzed) {
    const lm = r.local_metrics;
    const vm = r.live_metrics;

    const row = {
      path: r.path,
      match_type: r.match_type,
      match_score: r.match_score,
      mapping_source: r.mapping_source,
      live_matched_path: r.live_matched_path,
      local_status: r.local_status,
      live_exact_status: r.live_exact_status,
      live_matched_status: r.live_matched_status,
      local_total_score: lm ? lm.totalScore : "",
      live_total_score: vm ? vm.totalScore : "",
      delta_total_score: lm && vm ? lm.totalScore - vm.totalScore : "",
      status: lm && vm ? classifyDelta(lm.totalScore - vm.totalScore) : "Unmatched",
      local_seo_score: lm ? lm.seoScore : "",
      live_seo_score: vm ? vm.seoScore : "",
      local_aeo_score: lm ? lm.aeoScore : "",
      live_aeo_score: vm ? vm.aeoScore : "",
      local_title_len: lm ? lm.titleLen : "",
      live_title_len: vm ? vm.titleLen : "",
      local_meta_desc_len: lm ? lm.metaDescriptionLen : "",
      live_meta_desc_len: vm ? vm.metaDescriptionLen : "",
      local_h1_count: lm ? lm.h1Count : "",
      live_h1_count: vm ? vm.h1Count : "",
      local_h2_count: lm ? lm.h2Count : "",
      live_h2_count: vm ? vm.h2Count : "",
      local_word_count: lm ? lm.wordCount : "",
      live_word_count: vm ? vm.wordCount : "",
      local_internal_links: lm ? lm.internalLinks : "",
      live_internal_links: vm ? vm.internalLinks : "",
      local_jsonld_blocks: lm ? lm.jsonLdBlockCount : "",
      live_jsonld_blocks: vm ? vm.jsonLdBlockCount : "",
      local_has_faq_schema: lm && lm.schemaTypes.includes("FAQPage") ? "yes" : "no",
      live_has_faq_schema: vm && vm.schemaTypes.includes("FAQPage") ? "yes" : "no",
      local_has_howto_schema: lm && lm.schemaTypes.includes("HowTo") ? "yes" : "no",
      live_has_howto_schema: vm && vm.schemaTypes.includes("HowTo") ? "yes" : "no",
      local_schema_types: lm ? lm.schemaTypes.join("|") : "",
      live_schema_types: vm ? vm.schemaTypes.join("|") : "",
      local_first_h1: lm ? lm.firstH1 : "",
      live_first_h1: vm ? vm.firstH1 : "",
    };

    rows.push(row);
    if (lm && vm) comparedRows.push(row);
    else unmatchedRows.push(row);
  }

  rows.sort((a, b) => a.path.localeCompare(b.path));

  const exactMatchCount = comparedRows.filter((r) => r.match_type === "exact").length;
  const mappedMatchCount = comparedRows.filter((r) => r.match_type === "mapped").length;

  fs.mkdirSync(path.dirname(csvPath), { recursive: true });
  fs.mkdirSync(path.dirname(mdPath), { recursive: true });
  fs.writeFileSync(csvPath, toCsv(rows));

  const md = buildMdReport({
    opts,
    discoveredCount: crawl.discovered,
    candidatePaths,
    rows,
    comparedRows,
    unmatchedRows,
    exactMatchCount,
    mappedMatchCount,
    errors,
    csvDisplayPath,
    mdDisplayPath,
  });
  fs.writeFileSync(mdPath, md);

  console.log(`CSV written: ${csvPath}`);
  console.log(`MD written: ${mdPath}`);
  console.log(`Compared pages: ${comparedRows.length}`);
  console.log(`Exact matches: ${exactMatchCount}`);
  console.log(`Mapped matches: ${mappedMatchCount}`);
  console.log(`Unmatched: ${unmatchedRows.length}`);
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
