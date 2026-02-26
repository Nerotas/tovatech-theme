#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const http = require("http");
const https = require("https");

function loadEnv() {
  try {
    require("dotenv").config({ path: path.join(__dirname, "../../.env") });
  } catch (e) {
    // ignore if dotenv not available
  }
}

const repoRoot = path.resolve(__dirname, "../..");

const defaults = {
  dir: path.resolve(repoRoot, "sandbox-for-page-builder/category-hero-headers"),
  out: null,
  baseUrl: null,
  cdnBase: null,
  timeoutMs: 15000,
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...defaults };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--dir") {
      opts.dir = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--out") {
      opts.out = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--base-url") {
      opts.baseUrl = args[i + 1];
      i += 1;
    } else if (arg === "--cdn-base") {
      opts.cdnBase = args[i + 1];
      i += 1;
    } else if (arg === "--timeout") {
      opts.timeoutMs = Number(args[i + 1]);
      i += 1;
    }
  }
  return opts;
}

function listHtmlFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  entries.forEach((entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...listHtmlFiles(fullPath));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".html")) {
      files.push(fullPath);
    }
  });
  return files;
}

function extractUrls(html) {
  const urls = new Set();
  const patterns = [
    /src=["']([^"']+)["']/gi,
    /url\\(([^)]+)\\)/gi,
  ];
  patterns.forEach((re) => {
    let match;
    while ((match = re.exec(html))) {
      const raw = match[1].trim().replace(/^["']|["']$/g, "");
      if (!raw) continue;
      urls.add(raw);
    }
  });
  return Array.from(urls);
}

function normalizeBaseUrl(value) {
  if (!value) return null;
  let base = String(value).trim();
  if (!base) return null;
  if (base.endsWith("/")) base = base.slice(0, -1);
  return base;
}

function resolveUrl(url, opts) {
  if (!url) return null;
  if (/^https?:\/\//i.test(url)) return url;

  if (url.startsWith("/image-manager/") && opts.cdnBase) {
    return `${opts.cdnBase}${url}`;
  }

  if (url.startsWith("/") && opts.baseUrl) {
    return `${opts.baseUrl}${url}`;
  }

  return null;
}

function requestUrl(url, method, timeoutMs) {
  return new Promise((resolve) => {
    const isHttps = url.startsWith("https://");
    const lib = isHttps ? https : http;
    const req = lib.request(url, { method }, (res) => {
      res.resume();
      resolve({ status: res.statusCode, ok: res.statusCode >= 200 && res.statusCode < 300 });
    });
    req.on("error", (err) => resolve({ error: err.message }));
    req.setTimeout(timeoutMs, () => {
      req.destroy(new Error("timeout"));
    });
    req.end();
  });
}

async function checkUrl(url, timeoutMs) {
  let result = await requestUrl(url, "HEAD", timeoutMs);
  if (result && result.status && (result.status === 403 || result.status === 405)) {
    result = await requestUrl(url, "GET", timeoutMs);
  }
  return result;
}

async function main() {
  loadEnv();
  const opts = parseArgs();

  const storeHash = process.env.BC_STORE_HASH;
  const cdnBase =
    normalizeBaseUrl(opts.cdnBase) ||
    (storeHash ? `https://cdn11.bigcommerce.com/s-${storeHash}/images/stencil/original` : null);

  const baseUrl = normalizeBaseUrl(opts.baseUrl);

  const files = listHtmlFiles(opts.dir);
  if (!files.length) {
    console.log(`No HTML files found in ${opts.dir}`);
    return;
  }

  const urlUsage = new Map();
  const unresolved = new Map();

  files.forEach((filePath) => {
    const html = fs.readFileSync(filePath, "utf8");
    const urls = extractUrls(html);
    urls.forEach((url) => {
      const resolved = resolveUrl(url, { cdnBase, baseUrl });
      if (!resolved) {
        if (!unresolved.has(url)) unresolved.set(url, new Set());
        unresolved.get(url).add(filePath);
        return;
      }
      if (!urlUsage.has(resolved)) urlUsage.set(resolved, new Set());
      urlUsage.get(resolved).add(filePath);
    });
  });

  const results = [];
  for (const [url, filesSet] of urlUsage.entries()) {
    const res = await checkUrl(url, opts.timeoutMs);
    results.push({
      url,
      status: res.status || null,
      ok: !!res.ok,
      error: res.error || null,
      files: Array.from(filesSet),
    });
  }

  const broken = results.filter((r) => !r.ok);
  const summary = {
    files_scanned: files.length,
    urls_checked: results.length,
    broken_count: broken.length,
    unresolved_count: unresolved.size,
  };

  if (opts.out) {
    const payload = {
      summary,
      broken,
      unresolved: Array.from(unresolved.entries()).map(([url, filesSet]) => ({
        url,
        files: Array.from(filesSet),
      })),
      results,
    };
    fs.writeFileSync(opts.out, JSON.stringify(payload, null, 2));
    console.log(`Wrote report: ${opts.out}`);
  }

  console.log(`Files scanned: ${summary.files_scanned}`);
  console.log(`URLs checked: ${summary.urls_checked}`);
  console.log(`Broken URLs: ${summary.broken_count}`);
  console.log(`Unresolved URLs: ${summary.unresolved_count}`);

  if (broken.length) {
    console.log("Broken:");
    broken.forEach((b) => {
      console.log(`- ${b.status || "ERR"} ${b.url}`);
    });
  }

  if (unresolved.size) {
    console.log("Unresolved (relative or unknown base):");
    Array.from(unresolved.keys()).forEach((url) => console.log(`- ${url}`));
  }
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
