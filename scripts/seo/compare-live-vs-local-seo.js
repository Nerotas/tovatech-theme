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
  localOrigin: LOCAL_ORIGIN,
  liveOrigin: LIVE_ORIGIN,
  maxPages: 320,
  maxDepth: 5,
  requestTimeoutMs: 20000,
  concurrency: 4,
  minMatchScore: 0.24,
  maxRedirects: 8,
  trafficCsv: "",
  trafficWeightColumn: "",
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

const KEYWORD_TOKEN_STOPWORDS = new Set([
  "the",
  "and",
  "for",
  "with",
  "from",
  "your",
  "our",
  "about",
  "this",
  "that",
  "these",
  "those",
  "page",
  "pages",
  "category",
  "categories",
  "line",
  "model",
  "models",
  "new",
  "best",
  "top",
  "shop",
  "buy",
  "view",
  "learn",
  "guide",
  "resource",
]);

const CTA_KEYWORDS = [
  "contact",
  "call",
  "quote",
  "shop",
  "buy",
  "view",
  "learn",
  "request",
  "get started",
  "talk",
  "schedule",
  "download",
];

const TRAFFIC_WEIGHT_COLUMN_PRIORITY = [
  "business_weight",
  "revenue",
  "orders",
  "transactions",
  "conversions",
  "sessions",
  "clicks",
  "impressions",
];

const TRAFFIC_PATH_COLUMN_CANDIDATES = [
  "path",
  "url",
  "page",
  "landing_page",
  "landing page",
  "pathname",
];

const SCHEMA_REQUIRED_FIELDS = {
  FAQPage: ["mainEntity"],
  HowTo: ["name", "step"],
  Product: ["name", "description", "image", "offers"],
  CollectionPage: ["name"],
  ItemList: ["itemListElement"],
  BreadcrumbList: ["itemListElement"],
  WebSite: ["name", "url"],
  WebPage: ["name", "url"],
  Organization: ["name", "url"],
  Article: ["headline", "datePublished"],
  BlogPosting: ["headline", "datePublished"],
  NewsArticle: ["headline", "datePublished"],
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };
  for (let i = 0; i < args.length; i += 1) {
    const a = args[i];
    if (a === "--local-origin") {
      const value = String(args[i + 1] || "").trim();
      if (value) opts.localOrigin = value.replace(/\/$/, "");
      i += 1;
    } else if (a === "--live-origin") {
      const value = String(args[i + 1] || "").trim();
      if (value) opts.liveOrigin = value.replace(/\/$/, "");
      i += 1;
    } else if (a === "--max-pages") {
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
    } else if (a === "--max-redirects") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n >= 0 && n <= 20) opts.maxRedirects = n;
      i += 1;
    } else if (a === "--traffic-csv") {
      opts.trafficCsv = args[i + 1] || "";
      i += 1;
    } else if (a === "--traffic-weight-column") {
      opts.trafficWeightColumn = args[i + 1] || "";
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

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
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

function escapeRegex(text) {
  return String(text || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function uniqueInOrder(values) {
  const out = [];
  const seen = new Set();
  for (const value of values) {
    const key = String(value || "").trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(key);
  }
  return out;
}

function tokenizeKeywordText(input) {
  if (!input) return [];
  return decodeHtmlEntities(String(input))
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((token) => token && token.length >= 3 && !KEYWORD_TOKEN_STOPWORDS.has(token));
}

function tokenExistsInText(text, token) {
  if (!text || !token) return false;
  const re = new RegExp(`\\b${escapeRegex(token)}\\b`, "i");
  return re.test(text);
}

function countTokenOccurrences(text, token) {
  if (!text || !token) return 0;
  const re = new RegExp(`\\b${escapeRegex(token)}\\b`, "gi");
  const matches = text.match(re);
  return matches ? matches.length : 0;
}

function extractPrimaryKeywordTokens(pathName, title, firstH1) {
  const normalized = normalizePath(pathName || "/");
  const pathParts = normalized.split("/").filter(Boolean);
  const lastSlug = pathParts.length ? pathParts[pathParts.length - 1] : "";

  let tokens = tokenizeKeywordText(lastSlug.replace(/-/g, " "));
  if (!tokens.length) {
    tokens = tokenizeKeywordText(pathParts.join(" "));
  }
  if (!tokens.length) {
    tokens = tokenizeKeywordText(`${title || ""} ${firstH1 || ""}`);
  }

  return uniqueInOrder(tokens).slice(0, 4);
}

function buildKeywordMetrics({ pathName, title, firstH1, metaDescription, visibleText }) {
  const keywordTokens = extractPrimaryKeywordTokens(pathName, title, firstH1);
  const tokenCount = keywordTokens.length;

  if (!tokenCount) {
    return {
      keywordPhrase: "",
      keywordTokenCount: 0,
      keywordTitleHits: 0,
      keywordH1Hits: 0,
      keywordMetaHits: 0,
      keywordBodyTokenHits: 0,
      keywordBodyOccurrences: 0,
      keywordCoverageRatio: 0,
      keywordStrengthScore: 0,
    };
  }

  const titleText = String(title || "");
  const h1Text = String(firstH1 || "");
  const metaText = String(metaDescription || "");
  const bodyText = String(visibleText || "");

  let keywordTitleHits = 0;
  let keywordH1Hits = 0;
  let keywordMetaHits = 0;
  let keywordBodyTokenHits = 0;
  let keywordBodyOccurrences = 0;

  for (const token of keywordTokens) {
    if (tokenExistsInText(titleText, token)) keywordTitleHits += 1;
    if (tokenExistsInText(h1Text, token)) keywordH1Hits += 1;
    if (tokenExistsInText(metaText, token)) keywordMetaHits += 1;
    if (tokenExistsInText(bodyText, token)) keywordBodyTokenHits += 1;
    keywordBodyOccurrences += countTokenOccurrences(bodyText, token);
  }

  const keywordCoverageRatio = tokenCount > 0 ? keywordBodyTokenHits / tokenCount : 0;

  let keywordStrengthScore = 0;
  keywordStrengthScore += Math.round((keywordTitleHits / tokenCount) * 30);
  keywordStrengthScore += Math.round((keywordH1Hits / tokenCount) * 30);
  keywordStrengthScore += Math.round((keywordMetaHits / tokenCount) * 20);
  keywordStrengthScore += Math.round(
    clamp(keywordBodyOccurrences / Math.max(1, tokenCount * 4), 0, 1) * 20,
  );
  keywordStrengthScore = clamp(keywordStrengthScore, 0, 100);

  return {
    keywordPhrase: keywordTokens.join(" "),
    keywordTokenCount: tokenCount,
    keywordTitleHits,
    keywordH1Hits,
    keywordMetaHits,
    keywordBodyTokenHits,
    keywordBodyOccurrences,
    keywordCoverageRatio,
    keywordStrengthScore,
  };
}

function extractImageAltMetrics(html) {
  const imgTags = String(html || "").match(/<img\b[^>]*>/gi) || [];
  let imageAltCount = 0;
  for (const tag of imgTags) {
    const m = tag.match(/\balt\s*=\s*["']([^"']*)["']/i);
    if (m && String(m[1] || "").trim()) imageAltCount += 1;
  }
  const imageCount = imgTags.length;
  const imageAltCoverage = imageCount > 0 ? imageAltCount / imageCount : 1;
  return { imageCount, imageAltCount, imageAltCoverage };
}

function countCtaSignals(html) {
  const source = String(html || "");
  let count = 0;
  const re = /<(a|button)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let m = re.exec(source);
  while (m) {
    const text = stripHtml(m[2] || "").toLowerCase();
    if (!text) {
      m = re.exec(source);
      continue;
    }
    if (CTA_KEYWORDS.some((kw) => text.includes(kw))) count += 1;
    m = re.exec(source);
  }
  return count;
}

function buildUxMetrics({ html, h1Count, h2Count, internalLinks, wordCount }) {
  const imageMetrics = extractImageAltMetrics(html);
  const paragraphCount = (String(html || "").match(/<p\b/gi) || []).length;
  const listCount = (String(html || "").match(/<(ul|ol)\b/gi) || []).length;
  const ctaCount = countCtaSignals(html);
  const avgParagraphWords = paragraphCount > 0 ? wordCount / paragraphCount : 0;

  let uxScore = 0;
  if (h1Count === 1) uxScore += 15;
  else if (h1Count > 0) uxScore += 8;

  if (h2Count >= 3) uxScore += 10;
  else if (h2Count >= 1) uxScore += 5;

  if (internalLinks >= 10) uxScore += 15;
  else if (internalLinks >= 6) uxScore += 10;
  else if (internalLinks >= 3) uxScore += 6;

  if (imageMetrics.imageCount === 0) uxScore += 10;
  else if (imageMetrics.imageAltCoverage >= 0.9) uxScore += 15;
  else if (imageMetrics.imageAltCoverage >= 0.75) uxScore += 10;
  else if (imageMetrics.imageAltCoverage >= 0.5) uxScore += 5;

  if (paragraphCount >= 6) uxScore += 10;
  else if (paragraphCount >= 3) uxScore += 6;
  else if (paragraphCount >= 1) uxScore += 3;

  if (avgParagraphWords >= 20 && avgParagraphWords <= 100) uxScore += 10;
  else if (avgParagraphWords >= 12 && avgParagraphWords <= 140) uxScore += 5;

  if (listCount >= 1) uxScore += 10;

  if (ctaCount >= 2) uxScore += 15;
  else if (ctaCount >= 1) uxScore += 8;

  uxScore = clamp(uxScore, 0, 100);

  return {
    imageCount: imageMetrics.imageCount,
    imageAltCount: imageMetrics.imageAltCount,
    imageAltCoverage: imageMetrics.imageAltCoverage,
    paragraphCount,
    listCount,
    ctaCount,
    avgParagraphWords,
    uxScore,
  };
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

function parseCsvRows(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuote = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (inQuote) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else {
          inQuote = false;
        }
      } else {
        cell += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuote = true;
    } else if (ch === ",") {
      row.push(cell);
      cell = "";
    } else if (ch === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else if (ch !== "\r") {
      cell += ch;
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

function parseTrafficValue(raw) {
  if (raw === null || raw === undefined) return 0;
  const cleaned = String(raw).replace(/[$,%\s]/g, "").replace(/,/g, "");
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return 0;
  return n > 0 ? n : 0;
}

function normalizeTrafficPath(value) {
  if (!value) return "";
  const raw = String(value).trim();
  if (!raw) return "";

  try {
    const asUrl = new URL(raw);
    return normalizePath(asUrl.pathname || "/");
  } catch (err) {
    // Not a full URL.
  }

  const cleaned = raw.split("?")[0].split("#")[0];
  if (!cleaned) return "";
  return normalizePath(cleaned);
}

function loadTrafficWeights(opts, repoRoot) {
  const sourceFile = opts.trafficCsv ? path.resolve(process.cwd(), opts.trafficCsv) : "";
  if (!sourceFile || !fs.existsSync(sourceFile)) {
    return {
      byPath: new Map(),
      sourceFile: "",
      pathColumn: "",
      weightColumn: "",
      loadedRows: 0,
    };
  }

  try {
    const raw = fs.readFileSync(sourceFile, "utf8");
    const parsed = parseCsvRows(raw);
    if (!parsed.length) {
      return {
        byPath: new Map(),
        sourceFile: path.relative(repoRoot, sourceFile),
        pathColumn: "",
        weightColumn: "",
        loadedRows: 0,
      };
    }

    const header = parsed[0].map((h) => String(h || "").trim());
    const headerLc = header.map((h) => h.toLowerCase());

    let pathIdx = -1;
    for (const candidate of TRAFFIC_PATH_COLUMN_CANDIDATES) {
      const idx = headerLc.indexOf(candidate);
      if (idx >= 0) {
        pathIdx = idx;
        break;
      }
    }
    if (pathIdx < 0) {
      return {
        byPath: new Map(),
        sourceFile: path.relative(repoRoot, sourceFile),
        pathColumn: "",
        weightColumn: "",
        loadedRows: 0,
      };
    }

    const requested = (opts.trafficWeightColumn || "").trim().toLowerCase();
    let weightIdx = -1;
    if (requested) weightIdx = headerLc.indexOf(requested);
    if (weightIdx < 0) {
      for (const candidate of TRAFFIC_WEIGHT_COLUMN_PRIORITY) {
        const idx = headerLc.indexOf(candidate);
        if (idx >= 0) {
          weightIdx = idx;
          break;
        }
      }
    }
    if (weightIdx < 0) {
      return {
        byPath: new Map(),
        sourceFile: path.relative(repoRoot, sourceFile),
        pathColumn: header[pathIdx] || "",
        weightColumn: "",
        loadedRows: 0,
      };
    }

    const byPath = new Map();
    let loadedRows = 0;

    for (let i = 1; i < parsed.length; i += 1) {
      const row = parsed[i];
      if (!row || !row.length) continue;
      const p = normalizeTrafficPath(row[pathIdx] || "");
      if (!p) continue;
      const w = parseTrafficValue(row[weightIdx]);
      if (!Number.isFinite(w) || w <= 0) continue;
      byPath.set(p, (byPath.get(p) || 0) + w);
      loadedRows += 1;
    }

    return {
      byPath,
      sourceFile: path.relative(repoRoot, sourceFile),
      pathColumn: header[pathIdx] || "",
      weightColumn: header[weightIdx] || "",
      loadedRows,
    };
  } catch (err) {
    return {
      byPath: new Map(),
      sourceFile: path.relative(repoRoot, sourceFile),
      pathColumn: "",
      weightColumn: "",
      loadedRows: 0,
    };
  }
}

function headersToObject(headers) {
  const out = {};
  headers.forEach((value, key) => {
    out[String(key).toLowerCase()] = String(value || "");
  });
  return out;
}

function isRedirectStatus(status) {
  return status === 301 || status === 302 || status === 303 || status === 307 || status === 308;
}

async function fetchUrl(
  url,
  timeoutMs,
  acceptHeader = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  maxRedirects = DEFAULTS.maxRedirects,
) {
  const redirectChain = [];
  let currentUrl = url;
  let redirectHops = 0;
  const seen = new Set();

  try {
    while (true) {
      const controller = new AbortController();
      const t = setTimeout(() => controller.abort(), timeoutMs);

      let res;
      try {
        res = await fetch(currentUrl, {
          redirect: "manual",
          signal: controller.signal,
          headers: {
            "User-Agent": "Mozilla/5.0 (compatible; SEOAuditBot/1.0; +https://tovatech.com)",
            Accept: acceptHeader,
          },
        });
      } finally {
        clearTimeout(t);
      }

      const headers = headersToObject(res.headers);
      const location = headers.location || "";
      if (isRedirectStatus(res.status) && location) {
        if (redirectHops >= maxRedirects) {
          return {
            ok: false,
            status: res.status,
            finalUrl: currentUrl,
            html: "",
            error: `Redirect limit exceeded (${maxRedirects})`,
            headers,
            redirectHops,
            redirectChain,
          };
        }

        let nextUrl = "";
        try {
          nextUrl = new URL(location, currentUrl).toString();
        } catch (err) {
          return {
            ok: false,
            status: res.status,
            finalUrl: currentUrl,
            html: "",
            error: `Invalid redirect location: ${location}`,
            headers,
            redirectHops,
            redirectChain,
          };
        }

        if (seen.has(nextUrl)) {
          return {
            ok: false,
            status: res.status,
            finalUrl: currentUrl,
            html: "",
            error: `Redirect loop detected at ${nextUrl}`,
            headers,
            redirectHops,
            redirectChain,
          };
        }

        redirectChain.push({
          from: currentUrl,
          status: res.status,
          to: nextUrl,
        });
        seen.add(nextUrl);
        currentUrl = nextUrl;
        redirectHops += 1;
        continue;
      }

      const body = await res.text();
      return {
        ok: res.ok,
        status: res.status,
        finalUrl: currentUrl,
        html: body,
        error: null,
        headers,
        redirectHops,
        redirectChain,
      };
    }
  } catch (err) {
    return {
      ok: false,
      status: 0,
      finalUrl: currentUrl,
      html: "",
      error: err.message || String(err),
      headers: {},
      redirectHops,
      redirectChain,
    };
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

async function crawlLocalPaths(opts, localOrigin) {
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
        const url = `${localOrigin}${item.path}`;
        const data = await fetchUrl(url, opts.requestTimeoutMs, undefined, opts.maxRedirects);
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
      const links = parseLinks(data.html, localOrigin);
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

function looksLikeSitemapUrl(urlString) {
  try {
    const u = new URL(urlString);
    return /sitemap/i.test(u.pathname) || /\.xml$/i.test(u.pathname);
  } catch (err) {
    return false;
  }
}

async function getSitemapPaths(origin, opts, seedPaths = []) {
  const host = new URL(origin).hostname;
  const queue = [
    `${origin}/sitemap_index.xml`,
    `${origin}/sitemap.xml`,
  ];
  const visitedSitemaps = new Set();
  const collected = new Set(seedPaths.map((p) => normalizePath(p)));

  while (queue.length > 0 && visitedSitemaps.size < 20) {
    const sitemapUrl = queue.shift();
    if (!sitemapUrl || visitedSitemaps.has(sitemapUrl)) continue;
    visitedSitemaps.add(sitemapUrl);

    const resp = await fetchUrl(
      sitemapUrl,
      opts.requestTimeoutMs,
      "application/xml,text/xml,*/*;q=0.8",
      opts.maxRedirects,
    );
    if (resp.status !== 200 || !resp.html || !/<loc>/i.test(resp.html)) continue;

    const locs = parseXmlLocs(resp.html);
    for (const loc of locs) {
      try {
        const u = new URL(loc);
        if (u.hostname !== host) continue;
        const normalizedPath = normalizePath(u.pathname);
        if (looksLikeSitemapUrl(loc)) {
          if (!visitedSitemaps.has(u.toString()) && queue.length + visitedSitemaps.size < 40) {
            queue.push(u.toString());
          }
          continue;
        }
        if (!shouldSkipPath(normalizedPath)) collected.add(normalizedPath);
      } catch (err) {
        // Ignore malformed URL.
      }
    }
  }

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

function getSchemaTypeList(node) {
  if (!node || typeof node !== "object") return [];
  const t = node["@type"];
  if (typeof t === "string") return [t];
  if (Array.isArray(t)) return t.filter((v) => typeof v === "string");
  return [];
}

function collectSchemaTypes(node, out) {
  if (!node) return;
  if (Array.isArray(node)) {
    for (const n of node) collectSchemaTypes(n, out);
    return;
  }
  if (typeof node !== "object") return;

  for (const t of getSchemaTypeList(node)) out.add(t);
  for (const v of Object.values(node)) collectSchemaTypes(v, out);
}

function collectSchemaEntities(node, out) {
  if (!node) return;
  if (Array.isArray(node)) {
    for (const n of node) collectSchemaEntities(n, out);
    return;
  }
  if (typeof node !== "object") return;

  if (getSchemaTypeList(node).length) out.push(node);
  for (const v of Object.values(node)) collectSchemaEntities(v, out);
}

function hasMeaningfulSchemaValue(value) {
  if (value === null || value === undefined) return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (typeof value === "number" || typeof value === "boolean") return true;
  if (Array.isArray(value)) return value.some((item) => hasMeaningfulSchemaValue(item));
  if (typeof value === "object") return Object.keys(value).length > 0;
  return false;
}

function evaluateSchemaQuality(schemaEntities) {
  let requiredTotal = 0;
  let requiredPresent = 0;
  let qualityIssueCount = 0;
  let entitiesChecked = 0;

  for (const entity of schemaEntities) {
    const types = getSchemaTypeList(entity);
    for (const type of types) {
      const required = SCHEMA_REQUIRED_FIELDS[type];
      if (!required || !required.length) continue;

      entitiesChecked += 1;
      let presentForType = 0;
      for (const field of required) {
        requiredTotal += 1;
        if (hasMeaningfulSchemaValue(entity[field])) {
          requiredPresent += 1;
          presentForType += 1;
        }
      }
      if (presentForType < required.length) qualityIssueCount += 1;
    }
  }

  const coverage = requiredTotal > 0 ? requiredPresent / requiredTotal : 1;
  return {
    entitiesChecked,
    requiredTotal,
    requiredPresent,
    requiredCoverage: coverage,
    qualityIssueCount,
  };
}

function directiveHasNoindex(value) {
  const text = String(value || "").toLowerCase();
  return /(?:^|[,\s;])noindex(?:$|[,\s;])/.test(text) || /(?:^|[,\s;])none(?:$|[,\s;])/.test(text);
}

function resolveCanonicalUrl(canonical, baseUrl) {
  if (!canonical) return "";
  try {
    return new URL(canonical, baseUrl).toString();
  } catch (err) {
    return "";
  }
}

function getNormalizedPathFromUrl(rawUrl, fallback = "/") {
  try {
    const u = new URL(rawUrl);
    return normalizePath(u.pathname || "/");
  } catch (err) {
    return normalizePath(fallback);
  }
}

function parseRobotsTxt(content) {
  if (!content) return [];
  const groups = [];
  let current = { agents: [], rules: [] };

  const lines = content.split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.replace(/#.*$/, "").trim();
    if (!line) continue;
    const sep = line.indexOf(":");
    if (sep < 0) continue;
    const key = line.slice(0, sep).trim().toLowerCase();
    const value = line.slice(sep + 1).trim();
    if (!value && key !== "disallow") continue;

    if (key === "user-agent") {
      if (current.agents.length > 0 && current.rules.length > 0) {
        groups.push(current);
        current = { agents: [], rules: [] };
      }
      current.agents.push(value.toLowerCase());
      continue;
    }

    if (key === "allow" || key === "disallow") {
      if (!current.agents.length) continue;
      current.rules.push({
        type: key,
        pattern: value,
      });
    }
  }

  if (current.agents.length > 0) groups.push(current);
  return groups;
}

function getUserAgentMatchLen(agentToken, ua) {
  if (!agentToken) return -1;
  if (agentToken === "*") return 0;
  return ua.includes(agentToken) ? agentToken.length : -1;
}

function robotsPatternMatches(pathname, pattern) {
  if (pattern === undefined || pattern === null) return false;
  if (pattern === "") return false;
  const raw = String(pattern);
  const hasEndAnchor = raw.endsWith("$");
  const core = hasEndAnchor ? raw.slice(0, -1) : raw;
  const escaped = core
    .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
    .replace(/\*/g, ".*");
  const withAnchor = hasEndAnchor ? `${escaped}$` : `${escaped}.*`;
  const re = new RegExp(`^${withAnchor}`);
  return re.test(pathname);
}

function buildRobotsChecker(robotsTxt) {
  const groups = parseRobotsTxt(robotsTxt);
  if (!groups.length) return null;

  return {
    isAllowed(pathname, userAgent = "SEOAuditBot") {
      const ua = String(userAgent || "").toLowerCase();
      const pathToCheck = normalizePath(pathname || "/");

      let bestAgentLen = -1;
      const candidateRules = [];
      for (const group of groups) {
        let matchLen = -1;
        for (const token of group.agents) {
          const len = getUserAgentMatchLen(token, ua);
          if (len > matchLen) matchLen = len;
        }
        if (matchLen < 0) continue;
        if (matchLen > bestAgentLen) {
          bestAgentLen = matchLen;
          candidateRules.length = 0;
        }
        if (matchLen === bestAgentLen) candidateRules.push(...group.rules);
      }

      if (!candidateRules.length) return true;

      let winner = null;
      for (const rule of candidateRules) {
        if (!robotsPatternMatches(pathToCheck, rule.pattern)) continue;
        const specificity = String(rule.pattern || "").length;
        if (!winner) {
          winner = { ...rule, specificity };
          continue;
        }
        if (specificity > winner.specificity) {
          winner = { ...rule, specificity };
          continue;
        }
        if (specificity === winner.specificity && winner.type === "disallow" && rule.type === "allow") {
          winner = { ...rule, specificity };
        }
      }

      if (!winner) return true;
      return winner.type === "allow";
    },
  };
}

function analyzeHtml(html, origin, pathName, pageContext = {}) {
  const response = pageContext.response || {};
  const robotsChecker = pageContext.robotsChecker || null;
  const sitemapSet = pageContext.sitemapSet || null;
  const ignoreRobotsTxt = Boolean(pageContext.ignoreRobotsTxt);

  const finalUrl = response.finalUrl || `${origin}${normalizePath(pathName)}`;
  const finalPath = getNormalizedPathFromUrl(finalUrl, pathName);
  const title = extractFirstMatch(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
  const metaDescription = extractMeta(html, "description");
  const robots = extractMeta(html, "robots").toLowerCase();
  const xRobotsTag = String((response.headers && response.headers["x-robots-tag"]) || "");
  const canonical = extractCanonical(html);
  const canonicalResolved = resolveCanonicalUrl(canonical, finalUrl || origin);
  const canonicalPath = canonicalResolved ? getNormalizedPathFromUrl(canonicalResolved, finalPath) : "";

  const h1Count = (html.match(/<h1\b/gi) || []).length;
  const h2Count = (html.match(/<h2\b/gi) || []).length;
  const firstH1 = extractFirstMatch(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/i);

  const visibleText = stripHtml(html);
  const wordCount = visibleText ? visibleText.split(/\s+/).filter(Boolean).length : 0;

  const internalLinks = parseLinks(html, origin).length;
  const keywordMetrics = buildKeywordMetrics({
    pathName,
    title,
    firstH1,
    metaDescription,
    visibleText,
  });
  const uxMetrics = buildUxMetrics({
    html,
    h1Count,
    h2Count,
    internalLinks,
    wordCount,
  });

  const jsonLdBlocks = parseJsonLdBlocks(html);
  const schemaTypes = new Set();
  const schemaEntities = [];
  let parsedJsonLd = 0;
  for (const b of jsonLdBlocks) {
    try {
      const parsed = JSON.parse(b);
      parsedJsonLd += 1;
      collectSchemaTypes(parsed, schemaTypes);
      collectSchemaEntities(parsed, schemaEntities);
    } catch (err) {
      // Ignore invalid JSON-LD blocks.
    }
  }
  const schemaQuality = evaluateSchemaQuality(schemaEntities);
  const invalidJsonLdBlocks = Math.max(0, jsonLdBlocks.length - parsedJsonLd);

  const hasFaqHeading = /frequently asked questions|faq|common questions/i.test(html);
  const qaPairs = (
    html.match(/<h[2-4]\b[^>]*>[^<\n\r]{8,130}\?<\/h[2-4]>\s*<p\b[^>]*>[\s\S]{30,650}?<\/p>/gi) ||
    []
  ).length;

  const metaNoindex = directiveHasNoindex(robots);
  const headerNoindex = directiveHasNoindex(xRobotsTag);
  const robotsTxtAllowed = robotsChecker ? robotsChecker.isAllowed(finalPath, "SEOAuditBot") : true;
  const indexable = !metaNoindex && !headerNoindex && robotsTxtAllowed;
  const indexableForScoring = !metaNoindex && !headerNoindex && (ignoreRobotsTxt || robotsTxtAllowed);
  const inSitemap = sitemapSet instanceof Set ? sitemapSet.has(finalPath) : false;
  const canonicalIsSelf = Boolean(canonicalPath) && canonicalPath === finalPath;

  let seoScore = 0;
  if (title) seoScore += title.length >= 35 && title.length <= 65 ? 10 : 5;
  if (metaDescription) seoScore += metaDescription.length >= 120 && metaDescription.length <= 160 ? 10 : 5;
  if (h1Count === 1) seoScore += 8;
  else if (h1Count > 0) seoScore += 4;
  if (canonical) seoScore += 8;
  if (indexableForScoring) seoScore += 6;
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
    canonicalResolved,
    canonicalPath,
    canonicalIsSelf,
    robotsMeta: robots,
    xRobotsTag,
    metaNoindex,
    headerNoindex,
    robotsTxtAllowed,
    ignoreRobotsTxt,
    inSitemap,
    finalUrl,
    finalPath,
    redirectHops: Number(response.redirectHops || 0),
    indexable,
    indexableForScoring,
    h1Count,
    h2Count,
    firstH1,
    wordCount,
    internalLinks,
    keywordPhrase: keywordMetrics.keywordPhrase,
    keywordTokenCount: keywordMetrics.keywordTokenCount,
    keywordTitleHits: keywordMetrics.keywordTitleHits,
    keywordH1Hits: keywordMetrics.keywordH1Hits,
    keywordMetaHits: keywordMetrics.keywordMetaHits,
    keywordBodyTokenHits: keywordMetrics.keywordBodyTokenHits,
    keywordBodyOccurrences: keywordMetrics.keywordBodyOccurrences,
    keywordCoverageRatio: keywordMetrics.keywordCoverageRatio,
    keywordStrengthScore: keywordMetrics.keywordStrengthScore,
    uxScore: uxMetrics.uxScore,
    ctaCount: uxMetrics.ctaCount,
    paragraphCount: uxMetrics.paragraphCount,
    listCount: uxMetrics.listCount,
    avgParagraphWords: uxMetrics.avgParagraphWords,
    imageCount: uxMetrics.imageCount,
    imageAltCount: uxMetrics.imageAltCount,
    imageAltCoverage: uxMetrics.imageAltCoverage,
    jsonLdBlockCount: jsonLdBlocks.length,
    parsedJsonLdCount: parsedJsonLd,
    invalidJsonLdBlocks,
    schemaTypes: [...schemaTypes].sort(),
    schemaEntitiesChecked: schemaQuality.entitiesChecked,
    schemaRequiredTotal: schemaQuality.requiredTotal,
    schemaRequiredPresent: schemaQuality.requiredPresent,
    schemaRequiredCoverage: schemaQuality.requiredCoverage,
    schemaQualityIssueCount: schemaQuality.qualityIssueCount,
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

function fmtSigned(n, d = 1) {
  if (!Number.isFinite(n)) return "0.0";
  const v = n.toFixed(d);
  return n > 0 ? `+${v}` : v;
}

function classifyDelta(d) {
  if (d >= 8) return "Improved";
  if (d <= -8) return "Regressed";
  return "Neutral";
}

function weightedAvg(values, valueSelector, weightSelector) {
  let weightedSum = 0;
  let totalWeight = 0;
  for (const item of values) {
    const value = Number(valueSelector(item));
    const weight = Number(weightSelector(item));
    if (!Number.isFinite(value) || !Number.isFinite(weight) || weight <= 0) continue;
    weightedSum += value * weight;
    totalWeight += weight;
  }
  return totalWeight > 0 ? weightedSum / totalWeight : 0;
}

function getConfidenceWeight(matchType, mappingSource, matchScore) {
  if (matchType === "exact") return 1;
  if (matchType !== "mapped") return 0;
  if (mappingSource === "manual") return 0.9;
  const score = Number(matchScore);
  if (!Number.isFinite(score)) return 0.35;
  return clamp(0.25 + score * 0.65, 0.25, 0.9);
}

async function loadRobotsChecker(origin, opts, fetchCached) {
  try {
    const robotsUrl = `${origin}/robots.txt`;
    const resp = await fetchCached(robotsUrl, "text/plain,*/*;q=0.8");
    if (resp.status < 200 || resp.status >= 400 || !resp.html) {
      return { checker: null, status: resp.status || 0 };
    }
    return {
      checker: buildRobotsChecker(resp.html),
      status: resp.status || 0,
    };
  } catch (err) {
    return { checker: null, status: 0 };
  }
}

async function evaluateCanonicalTarget(metrics, fetchCached) {
  if (!metrics || !metrics.canonicalResolved) {
    return {
      targetStatus: "",
      targetFinalUrl: "",
      targetRedirectHops: "",
      targetIndexable: "",
      targetNoindex: "",
    };
  }

  const resp = await fetchCached(metrics.canonicalResolved);
  if (!resp || !Number.isFinite(resp.status) || resp.status <= 0) {
    return {
      targetStatus: resp && Number.isFinite(resp.status) ? resp.status : 0,
      targetFinalUrl: resp && resp.finalUrl ? resp.finalUrl : metrics.canonicalResolved,
      targetRedirectHops: resp && Number.isFinite(resp.redirectHops) ? resp.redirectHops : "",
      targetIndexable: "no",
      targetNoindex: "",
    };
  }

  const xRobots = String((resp.headers && resp.headers["x-robots-tag"]) || "");
  let metaRobotsNoindex = false;
  if (resp.html && /<html/i.test(resp.html)) {
    const robotsMeta = extractMeta(resp.html, "robots").toLowerCase();
    metaRobotsNoindex = directiveHasNoindex(robotsMeta);
  }
  const headerNoindex = directiveHasNoindex(xRobots);
  const targetIndexable = resp.status >= 200 && resp.status < 300 && !metaRobotsNoindex && !headerNoindex;

  return {
    targetStatus: resp.status,
    targetFinalUrl: resp.finalUrl || metrics.canonicalResolved,
    targetRedirectHops: Number(resp.redirectHops || 0),
    targetIndexable: targetIndexable ? "yes" : "no",
    targetNoindex: metaRobotsNoindex || headerNoindex ? "yes" : "no",
  };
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
  trafficWeights,
  localRobotsStatus,
  liveRobotsStatus,
  csvDisplayPath,
  mdDisplayPath,
}) {
  const localTotals = comparedRows.map((r) => Number(r.local_total_score));
  const liveTotals = comparedRows.map((r) => Number(r.live_total_score));
  const localSeo = comparedRows.map((r) => Number(r.local_seo_score));
  const liveSeo = comparedRows.map((r) => Number(r.live_seo_score));
  const localAeo = comparedRows.map((r) => Number(r.local_aeo_score));
  const liveAeo = comparedRows.map((r) => Number(r.live_aeo_score));
  const localKeywordStrength = comparedRows.map((r) => Number(r.local_keyword_strength_score || 0));
  const liveKeywordStrength = comparedRows.map((r) => Number(r.live_keyword_strength_score || 0));
  const localUxScores = comparedRows.map((r) => Number(r.local_ux_score || 0));
  const liveUxScores = comparedRows.map((r) => Number(r.live_ux_score || 0));
  const exactOnlyRows = comparedRows.filter((r) => r.match_type === "exact");

  const confidenceWeightedDelta = weightedAvg(
    comparedRows,
    (r) => Number(r.delta_total_score || 0),
    (r) => Number(r.confidence_weight || 0),
  );
  const confidenceWeightedLocalTotal = weightedAvg(
    comparedRows,
    (r) => Number(r.local_total_score || 0),
    (r) => Number(r.confidence_weight || 0),
  );
  const confidenceWeightedLiveTotal = weightedAvg(
    comparedRows,
    (r) => Number(r.live_total_score || 0),
    (r) => Number(r.confidence_weight || 0),
  );

  const exactOnlyDelta = avg(exactOnlyRows.map((r) => Number(r.delta_total_score || 0)));
  const exactOnlyLocalTotal = avg(exactOnlyRows.map((r) => Number(r.local_total_score || 0)));
  const exactOnlyLiveTotal = avg(exactOnlyRows.map((r) => Number(r.live_total_score || 0)));

  const businessWeightedDelta = weightedAvg(
    comparedRows,
    (r) => Number(r.delta_total_score || 0),
    (r) => Number(r.traffic_weight || 0) * Number(r.confidence_weight || 0),
  );
  const businessWeightedLocalTotal = weightedAvg(
    comparedRows,
    (r) => Number(r.local_total_score || 0),
    (r) => Number(r.traffic_weight || 0) * Number(r.confidence_weight || 0),
  );
  const businessWeightedLiveTotal = weightedAvg(
    comparedRows,
    (r) => Number(r.live_total_score || 0),
    (r) => Number(r.traffic_weight || 0) * Number(r.confidence_weight || 0),
  );
  const trafficWeightedRows = comparedRows.filter((r) => Number(r.traffic_weight || 0) > 0);
  const trafficCoverageCount = comparedRows.filter((r) => r.traffic_weight_source === "csv").length;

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

  const localIndexablePages = comparedRows.filter((r) => r.local_indexable_effective === "yes").length;
  const liveIndexablePages = comparedRows.filter((r) => r.live_indexable_effective === "yes").length;
  const localIndexableScoring = comparedRows.filter((r) => r.local_indexable_scoring === "yes").length;
  const liveIndexableScoring = comparedRows.filter((r) => r.live_indexable_scoring === "yes").length;
  const localRobotsBlocked = comparedRows.filter((r) => r.local_robots_txt_allowed === "no").length;
  const liveRobotsBlocked = comparedRows.filter((r) => r.live_robots_txt_allowed === "no").length;
  const localXRobotsNoindex = comparedRows.filter((r) => r.local_x_robots_noindex === "yes").length;
  const liveXRobotsNoindex = comparedRows.filter((r) => r.live_x_robots_noindex === "yes").length;
  const localInSitemap = comparedRows.filter((r) => r.local_in_sitemap === "yes").length;
  const liveInSitemap = comparedRows.filter((r) => r.live_in_sitemap === "yes").length;

  const localCanonicalSelf = comparedRows.filter((r) => r.local_canonical_self === "yes").length;
  const liveCanonicalSelf = comparedRows.filter((r) => r.live_canonical_self === "yes").length;
  const localCanonicalTargetIndexable = comparedRows.filter(
    (r) => r.local_canonical_target_indexable === "yes",
  ).length;
  const liveCanonicalTargetIndexable = comparedRows.filter(
    (r) => r.live_canonical_target_indexable === "yes",
  ).length;
  const localRedirectAvg = avg(comparedRows.map((r) => Number(r.local_redirect_hops || 0)));
  const liveRedirectAvg = avg(comparedRows.map((r) => Number(r.live_redirect_hops || 0)));

  const localSchemaCoverage = avg(comparedRows.map((r) => Number(r.local_schema_required_coverage || 0)));
  const liveSchemaCoverage = avg(comparedRows.map((r) => Number(r.live_schema_required_coverage || 0)));
  const localSchemaIssues = comparedRows.reduce(
    (sum, r) => sum + Number(r.local_schema_quality_issues || 0),
    0,
  );
  const liveSchemaIssues = comparedRows.reduce(
    (sum, r) => sum + Number(r.live_schema_quality_issues || 0),
    0,
  );
  const localInvalidJsonLd = comparedRows.reduce(
    (sum, r) => sum + Number(r.local_invalid_jsonld_blocks || 0),
    0,
  );
  const liveInvalidJsonLd = comparedRows.reduce(
    (sum, r) => sum + Number(r.live_invalid_jsonld_blocks || 0),
    0,
  );
  const localAvgImageAltCoverage = avg(
    comparedRows.map((r) => Number(r.local_image_alt_coverage || 0)),
  );
  const liveAvgImageAltCoverage = avg(
    comparedRows.map((r) => Number(r.live_image_alt_coverage || 0)),
  );
  const localAvgCtas = avg(comparedRows.map((r) => Number(r.local_cta_count || 0)));
  const liveAvgCtas = avg(comparedRows.map((r) => Number(r.live_cta_count || 0)));
  const localAvgKeywordCoverage = avg(
    comparedRows.map((r) => Number(r.local_keyword_coverage_ratio || 0)),
  );
  const liveAvgKeywordCoverage = avg(
    comparedRows.map((r) => Number(r.live_keyword_coverage_ratio || 0)),
  );
  const localKeywordPhrasePages = comparedRows.filter(
    (r) => String(r.local_keyword_phrase || "").trim().length > 0,
  ).length;
  const liveKeywordPhrasePages = comparedRows.filter(
    (r) => String(r.live_keyword_phrase || "").trim().length > 0,
  ).length;

  const topSalesImpact = [...comparedRows]
    .filter((r) => Number(r.weighted_impact_score || 0) !== 0)
    .sort((a, b) => Number(b.weighted_impact_score || 0) - Number(a.weighted_impact_score || 0))
    .slice(0, 12);

  const topSalesRisk = [...comparedRows]
    .filter((r) => Number(r.weighted_impact_score || 0) < 0)
    .sort((a, b) => Number(a.weighted_impact_score || 0) - Number(b.weighted_impact_score || 0))
    .slice(0, 10);

  const lines = [];
  lines.push("# Live vs New Site SEO/AEO/AI Comparison Report");
  lines.push("");
  lines.push(`Date: ${(new Date()).toISOString().slice(0, 10)}`);
  lines.push(`Live site: \`${opts.liveOrigin}\``);
  lines.push(`New site: \`${opts.localOrigin}\``);
  lines.push("");
  lines.push("## Executive Scorecard");
  lines.push("| Category | New Site | Live Site | Delta |");
  lines.push("|---|---:|---:|---:|");
  lines.push(
    `| Overall Site Score (Avg Total) | ${fmt(avg(localTotals), 1)} | ${fmt(avg(liveTotals), 1)} | ${fmtSigned(avg(localTotals) - avg(liveTotals), 1)} |`,
  );
  lines.push(
    `| SEO Score (Avg) | ${fmt(avg(localSeo), 1)} | ${fmt(avg(liveSeo), 1)} | ${fmtSigned(avg(localSeo) - avg(liveSeo), 1)} |`,
  );
  lines.push(
    `| AEO Score (Avg) | ${fmt(avg(localAeo), 1)} | ${fmt(avg(liveAeo), 1)} | ${fmtSigned(avg(localAeo) - avg(liveAeo), 1)} |`,
  );
  lines.push(
    `| Keyword Strength (Avg) | ${fmt(avg(localKeywordStrength), 1)} | ${fmt(avg(liveKeywordStrength), 1)} | ${fmtSigned(avg(localKeywordStrength) - avg(liveKeywordStrength), 1)} |`,
  );
  lines.push(
    `| UX Heuristic Score (Avg) | ${fmt(avg(localUxScores), 1)} | ${fmt(avg(liveUxScores), 1)} | ${fmtSigned(avg(localUxScores) - avg(liveUxScores), 1)} |`,
  );
  lines.push(
    `| Confidence-Weighted Site Score | ${fmt(confidenceWeightedLocalTotal, 2)} | ${fmt(
      confidenceWeightedLiveTotal,
      2,
    )} | ${fmtSigned(confidenceWeightedDelta, 2)} |`,
  );
  lines.push(
    `| Exact-Path-Only Site Score | ${fmt(exactOnlyLocalTotal, 2)} | ${fmt(
      exactOnlyLiveTotal,
      2,
    )} | ${fmtSigned(exactOnlyDelta, 2)} |`,
  );
  lines.push(
    `| Business-Weighted Site Score | ${fmt(businessWeightedLocalTotal, 2)} | ${fmt(
      businessWeightedLiveTotal,
      2,
    )} | ${fmtSigned(businessWeightedDelta, 2)} |`,
  );
  lines.push(
    `| Improved / Neutral / Regressed | ${improved.length} / ${neutral.length} / ${regressed.length} | - | - |`,
  );
  lines.push("");
  lines.push("## Score Definitions");
  lines.push("### Overall Site Score (Avg Total)");
  lines.push("- What it is: The average of each page's `total_score` for all compared pages.");
  lines.push("- How it is scored: `total_score = seo_score + aeo_score` per page, then averaged across the compared set.");
  lines.push("- Why it is valuable: It is the clearest single quality KPI for migration-readiness across the whole site.");
  lines.push("");
  lines.push("### SEO Score (Avg)");
  lines.push("- What it is: The average technical/on-page SEO score across compared pages.");
  lines.push("- How it is scored: Per page, max 60 points from title length, meta description length, H1 usage, canonical, indexability, content depth, internal links, and structured-data presence.");
  lines.push("- Why it is valuable: It reflects crawl/index and relevance fundamentals needed for stable organic rankings.");
  lines.push("");
  lines.push("### AEO Score (Avg)");
  lines.push("- What it is: The average answer-engine optimization score across compared pages.");
  lines.push("- How it is scored: Per page, max 40 points from FAQ/HowTo/Product/ItemList-style schema signals plus FAQ/QA and heading extractability patterns.");
  lines.push("- Why it is valuable: It indicates how well pages are structured for AI/search answer extraction and richer SERP visibility.");
  lines.push("");
  lines.push("### Keyword Strength (Avg)");
  lines.push("- What it is: The average on-page keyword alignment score across compared pages.");
  lines.push("- How it is scored: Per page, 0-100 from primary keyword token coverage in title, H1, meta description, and body occurrences.");
  lines.push("- Why it is valuable: It shows whether primary intent terms are consistently reinforced in high-signal fields.");
  lines.push("");
  lines.push("### UX Heuristic Score (Avg)");
  lines.push("- What it is: The average content-UX quality score derived from page HTML structure.");
  lines.push("- How it is scored: Per page, 0-100 from heading structure, internal linking depth, image alt coverage, paragraph/list scannability, and CTA presence.");
  lines.push("- Why it is valuable: It provides a repeatable UX proxy for content discoverability and conversion readiness.");
  lines.push("");
  lines.push("### Confidence-Weighted Site Score");
  lines.push("- What it is: Average site score adjusted by comparison confidence.");
  lines.push("- How it is scored: Weighted average using `confidence_weight` where exact matches are `1.0`, manual mappings are `0.9`, and heuristic mappings scale from `0.25` to `0.9` by `match_score`.");
  lines.push("- Why it is valuable: It reduces overconfidence from weak URL matches and gives a more defensible migration signal.");
  lines.push("");
  lines.push("### Exact-Path-Only Site Score");
  lines.push("- What it is: Average score using only exact path matches between new and live.");
  lines.push("- How it is scored: Simple averages on the exact-match subset only (no mapped rows).");
  lines.push("- Why it is valuable: It is the highest-confidence apples-to-apples benchmark.");
  lines.push("");
  lines.push("### Business-Weighted Site Score");
  lines.push("- What it is: Average score adjusted by confidence and business traffic weight.");
  lines.push("- How it is scored: Weighted average using `confidence_weight * traffic_weight`; if no traffic CSV is provided, weights default to `1.0`.");
  lines.push("- Why it is valuable: It prioritizes performance where SEO changes most affect ultrasonic-cleaner traffic and revenue.");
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
  lines.push("- Added diagnostics: keyword-strength signals, UX-heuristic signals, redirect/final URL behavior, robots/meta/x-robots indexability, canonical target checks, sitemap inclusion, schema required-field coverage.");
  if (trafficWeights && trafficWeights.byPath && trafficWeights.byPath.size > 0) {
    lines.push(
      `- Traffic weighting enabled from \`${trafficWeights.sourceFile}\` using column \`${trafficWeights.weightColumn}\` (matched rows: ${trafficCoverageCount}/${comparedRows.length}).`,
    );
  } else {
    lines.push("- Traffic weighting not provided (all rows use default weight 1.0).");
  }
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
  lines.push(`- Robots.txt fetch status: local **${localRobotsStatus || 0}**, live **${liveRobotsStatus || 0}**`);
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
  lines.push(
    `- Avg keyword strength: new site **${fmt(avg(localKeywordStrength))}** vs live **${fmt(avg(liveKeywordStrength))}** (delta **${fmt(avg(localKeywordStrength) - avg(liveKeywordStrength))}**)`,
  );
  lines.push(
    `- Avg UX heuristic score: new site **${fmt(avg(localUxScores))}** vs live **${fmt(avg(liveUxScores))}** (delta **${fmt(avg(localUxScores) - avg(liveUxScores))}**)`,
  );
  lines.push(`- Confidence-weighted avg total delta: **${fmt(confidenceWeightedDelta, 2)}**`);
  lines.push(`- Exact-path-only avg total delta: **${fmt(exactOnlyDelta, 2)}**`);
  lines.push(`- Business-weighted avg total delta: **${fmt(businessWeightedDelta, 2)}**`);
  lines.push(`- Rows with business weight > 0: **${trafficWeightedRows.length}**`);
  lines.push("");
  lines.push("## Crawl + Indexability Snapshot");
  lines.push(`- Effective indexable pages: local **${localIndexablePages}** vs live **${liveIndexablePages}**`);
  lines.push(
    `- Indexable-for-scoring pages: local **${localIndexableScoring}** vs live **${liveIndexableScoring}**`,
  );
  lines.push(`- Robots.txt blocked pages: local **${localRobotsBlocked}** vs live **${liveRobotsBlocked}**`);
  lines.push(`- X-Robots noindex pages: local **${localXRobotsNoindex}** vs live **${liveXRobotsNoindex}**`);
  lines.push(`- In sitemap: local **${localInSitemap}** vs live **${liveInSitemap}**`);
  lines.push("");
  lines.push("## Canonical + Redirect Snapshot");
  lines.push(`- Avg redirect hops: local **${fmt(localRedirectAvg, 2)}** vs live **${fmt(liveRedirectAvg, 2)}**`);
  lines.push(`- Self-referencing canonicals: local **${localCanonicalSelf}** vs live **${liveCanonicalSelf}**`);
  lines.push(
    `- Canonical target indexable: local **${localCanonicalTargetIndexable}** vs live **${liveCanonicalTargetIndexable}**`,
  );
  lines.push("");
  lines.push("## Structured Data Snapshot (Compared Set)");
  lines.push(`- Pages with JSON-LD: new site **${localSchema}** vs live **${liveSchema}**`);
  lines.push(`- Pages with FAQPage schema: new site **${localFaq}** vs live **${liveFaq}**`);
  lines.push(`- Pages with HowTo schema: new site **${localHowTo}** vs live **${liveHowTo}**`);
  lines.push(`- Avg required-field schema coverage: local **${fmt(localSchemaCoverage, 1)}%** vs live **${fmt(liveSchemaCoverage, 1)}%**`);
  lines.push(`- Invalid JSON-LD blocks: local **${localInvalidJsonLd}** vs live **${liveInvalidJsonLd}**`);
  lines.push(`- Schema quality issues (missing required fields): local **${localSchemaIssues}** vs live **${liveSchemaIssues}**`);
  lines.push("");
  lines.push("## Keyword Snapshot");
  lines.push(`- Pages with extracted primary keyword phrase: local **${localKeywordPhrasePages}** vs live **${liveKeywordPhrasePages}**`);
  lines.push(`- Avg keyword body-token coverage: local **${fmt(localAvgKeywordCoverage * 100, 1)}%** vs live **${fmt(liveAvgKeywordCoverage * 100, 1)}%**`);
  lines.push(`- Avg keyword strength score: local **${fmt(avg(localKeywordStrength), 1)}** vs live **${fmt(avg(liveKeywordStrength), 1)}**`);
  lines.push("");
  lines.push("## UX Snapshot");
  lines.push(`- Avg UX heuristic score: local **${fmt(avg(localUxScores), 1)}** vs live **${fmt(avg(liveUxScores), 1)}**`);
  lines.push(`- Avg image alt coverage: local **${fmt(localAvgImageAltCoverage, 1)}%** vs live **${fmt(liveAvgImageAltCoverage, 1)}%**`);
  lines.push(`- Avg CTA elements per page: local **${fmt(localAvgCtas, 1)}** vs live **${fmt(liveAvgCtas, 1)}**`);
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
  lines.push("## Sales-Weighted Impact");
  if (!topSalesImpact.length) {
    lines.push("- No weighted impact rows were available.");
  } else {
    lines.push("| Path | Match Type | Confidence | Traffic Weight | Delta | Weighted Impact |");
    lines.push("|---|---|---:|---:|---:|---:|");
    for (const r of topSalesImpact) {
      lines.push(
        `| \`${r.path}\` | ${r.match_type} | ${r.confidence_weight} | ${r.traffic_weight} | ${r.delta_total_score} | ${r.weighted_impact_score} |`,
      );
    }
  }
  lines.push("");
  lines.push("## Sales-Weighted Risks");
  if (!topSalesRisk.length) {
    lines.push("- No weighted regression risks were detected.");
  } else {
    lines.push("| Path | Match Type | Confidence | Traffic Weight | Delta | Weighted Impact |");
    lines.push("|---|---|---:|---:|---:|---:|");
    for (const r of topSalesRisk) {
      lines.push(
        `| \`${r.path}\` | ${r.match_type} | ${r.confidence_weight} | ${r.traffic_weight} | ${r.delta_total_score} | ${r.weighted_impact_score} |`,
      );
    }
  }
  lines.push("");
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
  lines.push("- `Keyword Strength` and `UX Heuristic` are deterministic HTML/content proxies, not rank-position or Core Web Vitals metrics.");
  lines.push("- Mapped-url rows are useful for migration benchmarking but carry lower certainty than exact path matches.");
  lines.push("- Use confidence-weighted and sales-weighted impact rows to prioritize pages most likely to affect ultrasonic cleaner traffic and revenue.");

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
      fetchCache.set(k, fetchUrl(url, opts.requestTimeoutMs, accept, opts.maxRedirects));
    }
    return fetchCache.get(k);
  }

  console.log("Crawling local paths...");
  const crawl = await crawlLocalPaths(opts, opts.localOrigin);
  const candidatePaths = crawl.goodPaths;
  console.log(`Discovered paths: ${crawl.discovered}`);
  console.log(`Candidate HTML paths: ${candidatePaths.length}`);

  console.log("Loading sitemap paths...");
  const liveSitemapPaths = await getSitemapPaths(opts.liveOrigin, opts, [
    "/",
    "/ultrasonic-cleaners/",
    "/ultrasonic-cleaners/benchtop/",
    "/ultrasonic-cleaners/accessories/",
    "/ultrasonic-cleaners/industrial/",
  ]);
  const localSitemapPaths = await getSitemapPaths(opts.localOrigin, opts, ["/", "/ultrasonic-cleaners/"]);
  const liveSitemapSet = new Set(liveSitemapPaths);
  const localSitemapSet = new Set(localSitemapPaths);
  const liveEntries = buildLiveEntries(liveSitemapPaths);
  console.log(`Live sitemap paths: ${liveSitemapPaths.length}`);
  console.log(`Local sitemap paths: ${localSitemapPaths.length}`);

  console.log("Loading robots policies...");
  const localRobots = await loadRobotsChecker(opts.localOrigin, opts, fetchCached);
  const liveRobots = await loadRobotsChecker(opts.liveOrigin, opts, fetchCached);
  console.log(`Local robots.txt status: ${localRobots.status || 0}`);
  console.log(`Live robots.txt status: ${liveRobots.status || 0}`);

  const trafficWeights = loadTrafficWeights(opts, repoRoot);
  if (trafficWeights.byPath.size > 0) {
    console.log(
      `Loaded traffic weights: ${trafficWeights.byPath.size} paths from ${trafficWeights.sourceFile} (${trafficWeights.weightColumn})`,
    );
  } else if (opts.trafficCsv) {
    console.log(`No usable traffic weights found from ${opts.trafficCsv}; using unweighted defaults.`);
  }

  console.log("Comparing pages...");
  let errors = 0;

  const analyzed = await mapWithConcurrency(candidatePaths, opts.concurrency, async (localPath) => {
    const localUrl = `${opts.localOrigin}${localPath}`;
    const exactLiveUrl = `${opts.liveOrigin}${localPath}`;

    const localResp = await fetchCached(localUrl);
    if (localResp.status === 0) errors += 1;

    const localIsHtml = localResp.status >= 200 && localResp.status < 300 && /<html/i.test(localResp.html);
    const localMetrics = localIsHtml
      ? analyzeHtml(localResp.html, opts.localOrigin, localPath, {
          response: localResp,
          robotsChecker: localRobots.checker,
          sitemapSet: localSitemapSet,
          ignoreRobotsTxt: true,
        })
      : null;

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
        const manualLiveUrl = `${opts.liveOrigin}${manualLivePath}`;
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
          const candidateLiveUrl = `${opts.liveOrigin}${match.path}`;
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
        ? analyzeHtml(liveResp.html, opts.liveOrigin, liveMatchedPath || localPath, {
            response: liveResp,
            robotsChecker: liveRobots.checker,
            sitemapSet: liveSitemapSet,
          })
        : null;

    const localCanonical = localMetrics ? await evaluateCanonicalTarget(localMetrics, fetchCached) : null;
    const liveCanonical = liveMetrics ? await evaluateCanonicalTarget(liveMetrics, fetchCached) : null;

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
      local_canonical: localCanonical,
      live_canonical: liveCanonical,
    };
  });

  const rows = [];
  const comparedRows = [];
  const unmatchedRows = [];
  const hasTrafficWeights = trafficWeights.byPath.size > 0;

  for (const r of analyzed) {
    const lm = r.local_metrics;
    const vm = r.live_metrics;
    const localCanonical = r.local_canonical;
    const liveCanonical = r.live_canonical;
    const confidenceWeight = getConfidenceWeight(r.match_type, r.mapping_source, r.match_score);
    const trafficWeight = hasTrafficWeights ? Number(trafficWeights.byPath.get(r.path) || 0) : 1;
    const trafficWeightSource = hasTrafficWeights
      ? (trafficWeights.byPath.has(r.path) ? "csv" : "none")
      : "default";
    const deltaTotal = lm && vm ? lm.totalScore - vm.totalScore : "";
    const deltaKeywordStrength =
      lm && vm ? lm.keywordStrengthScore - vm.keywordStrengthScore : "";
    const deltaUxScore = lm && vm ? lm.uxScore - vm.uxScore : "";
    const weightedImpactScore =
      lm && vm ? Number((deltaTotal * confidenceWeight * trafficWeight).toFixed(4)) : "";

    const row = {
      path: r.path,
      match_type: r.match_type,
      match_score: r.match_score,
      confidence_weight: Number(confidenceWeight.toFixed(3)),
      mapping_source: r.mapping_source,
      traffic_weight: Number(trafficWeight.toFixed(4)),
      traffic_weight_source: trafficWeightSource,
      weighted_impact_score: weightedImpactScore,
      live_matched_path: r.live_matched_path,
      local_status: r.local_status,
      live_exact_status: r.live_exact_status,
      live_matched_status: r.live_matched_status,
      local_final_url: lm ? lm.finalUrl : "",
      live_final_url: vm ? vm.finalUrl : "",
      local_redirect_hops: lm ? lm.redirectHops : "",
      live_redirect_hops: vm ? vm.redirectHops : "",
      local_total_score: lm ? lm.totalScore : "",
      live_total_score: vm ? vm.totalScore : "",
      delta_total_score: deltaTotal,
      status: lm && vm ? classifyDelta(deltaTotal) : "Unmatched",
      local_seo_score: lm ? lm.seoScore : "",
      live_seo_score: vm ? vm.seoScore : "",
      local_aeo_score: lm ? lm.aeoScore : "",
      live_aeo_score: vm ? vm.aeoScore : "",
      local_keyword_phrase: lm ? lm.keywordPhrase : "",
      live_keyword_phrase: vm ? vm.keywordPhrase : "",
      local_keyword_token_count: lm ? lm.keywordTokenCount : "",
      live_keyword_token_count: vm ? vm.keywordTokenCount : "",
      local_keyword_strength_score: lm ? lm.keywordStrengthScore : "",
      live_keyword_strength_score: vm ? vm.keywordStrengthScore : "",
      delta_keyword_strength_score: deltaKeywordStrength,
      local_keyword_title_hits: lm ? lm.keywordTitleHits : "",
      live_keyword_title_hits: vm ? vm.keywordTitleHits : "",
      local_keyword_h1_hits: lm ? lm.keywordH1Hits : "",
      live_keyword_h1_hits: vm ? vm.keywordH1Hits : "",
      local_keyword_meta_hits: lm ? lm.keywordMetaHits : "",
      live_keyword_meta_hits: vm ? vm.keywordMetaHits : "",
      local_keyword_body_occurrences: lm ? lm.keywordBodyOccurrences : "",
      live_keyword_body_occurrences: vm ? vm.keywordBodyOccurrences : "",
      local_keyword_coverage_ratio: lm ? Number(lm.keywordCoverageRatio.toFixed(3)) : "",
      live_keyword_coverage_ratio: vm ? Number(vm.keywordCoverageRatio.toFixed(3)) : "",
      local_ux_score: lm ? lm.uxScore : "",
      live_ux_score: vm ? vm.uxScore : "",
      delta_ux_score: deltaUxScore,
      local_cta_count: lm ? lm.ctaCount : "",
      live_cta_count: vm ? vm.ctaCount : "",
      local_paragraph_count: lm ? lm.paragraphCount : "",
      live_paragraph_count: vm ? vm.paragraphCount : "",
      local_list_count: lm ? lm.listCount : "",
      live_list_count: vm ? vm.listCount : "",
      local_avg_paragraph_words: lm ? Number(lm.avgParagraphWords.toFixed(2)) : "",
      live_avg_paragraph_words: vm ? Number(vm.avgParagraphWords.toFixed(2)) : "",
      local_image_count: lm ? lm.imageCount : "",
      live_image_count: vm ? vm.imageCount : "",
      local_image_alt_count: lm ? lm.imageAltCount : "",
      live_image_alt_count: vm ? vm.imageAltCount : "",
      local_image_alt_coverage: lm ? Number((lm.imageAltCoverage * 100).toFixed(1)) : "",
      live_image_alt_coverage: vm ? Number((vm.imageAltCoverage * 100).toFixed(1)) : "",
      local_robots_txt_allowed: lm ? (lm.robotsTxtAllowed ? "yes" : "no") : "",
      live_robots_txt_allowed: vm ? (vm.robotsTxtAllowed ? "yes" : "no") : "",
      local_x_robots_noindex: lm ? (lm.headerNoindex ? "yes" : "no") : "",
      live_x_robots_noindex: vm ? (vm.headerNoindex ? "yes" : "no") : "",
      local_meta_noindex: lm ? (lm.metaNoindex ? "yes" : "no") : "",
      live_meta_noindex: vm ? (vm.metaNoindex ? "yes" : "no") : "",
      local_indexable_effective: lm ? (lm.indexable ? "yes" : "no") : "",
      live_indexable_effective: vm ? (vm.indexable ? "yes" : "no") : "",
      local_indexable_scoring: lm ? (lm.indexableForScoring ? "yes" : "no") : "",
      live_indexable_scoring: vm ? (vm.indexableForScoring ? "yes" : "no") : "",
      local_in_sitemap: lm ? (lm.inSitemap ? "yes" : "no") : "",
      live_in_sitemap: vm ? (vm.inSitemap ? "yes" : "no") : "",
      local_canonical: lm ? lm.canonical : "",
      live_canonical: vm ? vm.canonical : "",
      local_canonical_resolved: lm ? lm.canonicalResolved : "",
      live_canonical_resolved: vm ? vm.canonicalResolved : "",
      local_canonical_self: lm ? (lm.canonicalIsSelf ? "yes" : "no") : "",
      live_canonical_self: vm ? (vm.canonicalIsSelf ? "yes" : "no") : "",
      local_canonical_target_status: localCanonical ? localCanonical.targetStatus : "",
      live_canonical_target_status: liveCanonical ? liveCanonical.targetStatus : "",
      local_canonical_target_url: localCanonical ? localCanonical.targetFinalUrl : "",
      live_canonical_target_url: liveCanonical ? liveCanonical.targetFinalUrl : "",
      local_canonical_target_indexable: localCanonical ? localCanonical.targetIndexable : "",
      live_canonical_target_indexable: liveCanonical ? liveCanonical.targetIndexable : "",
      local_canonical_target_noindex: localCanonical ? localCanonical.targetNoindex : "",
      live_canonical_target_noindex: liveCanonical ? liveCanonical.targetNoindex : "",
      local_canonical_target_redirect_hops: localCanonical ? localCanonical.targetRedirectHops : "",
      live_canonical_target_redirect_hops: liveCanonical ? liveCanonical.targetRedirectHops : "",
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
      local_invalid_jsonld_blocks: lm ? lm.invalidJsonLdBlocks : "",
      live_invalid_jsonld_blocks: vm ? vm.invalidJsonLdBlocks : "",
      local_schema_required_total: lm ? lm.schemaRequiredTotal : "",
      live_schema_required_total: vm ? vm.schemaRequiredTotal : "",
      local_schema_required_present: lm ? lm.schemaRequiredPresent : "",
      live_schema_required_present: vm ? vm.schemaRequiredPresent : "",
      local_schema_required_coverage: lm ? Number((lm.schemaRequiredCoverage * 100).toFixed(1)) : "",
      live_schema_required_coverage: vm ? Number((vm.schemaRequiredCoverage * 100).toFixed(1)) : "",
      local_schema_entities_checked: lm ? lm.schemaEntitiesChecked : "",
      live_schema_entities_checked: vm ? vm.schemaEntitiesChecked : "",
      local_schema_quality_issues: lm ? lm.schemaQualityIssueCount : "",
      live_schema_quality_issues: vm ? vm.schemaQualityIssueCount : "",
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
    trafficWeights,
    localRobotsStatus: localRobots.status,
    liveRobotsStatus: liveRobots.status,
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
