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
  outDir: path.resolve(repoRoot, "sandbox-for-page-builder/blogs"),
  perPage: 100,
  timeoutMs: 20000,
  replace: false,
  maxPosts: null,
  outJson: path.resolve(exportsDir, `wp-blog-export-manifest-${today}.json`),
  outCsv: path.resolve(exportsDir, `wp-blog-export-manifest-${today}.csv`),
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--wp-origin") {
      opts.wpOrigin = String(args[i + 1] || opts.wpOrigin).trim();
      i += 1;
    } else if (arg === "--out-dir") {
      opts.outDir = path.resolve(process.cwd(), String(args[i + 1] || ""));
      i += 1;
    } else if (arg === "--per-page") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw > 0 && raw <= 100) opts.perPage = Math.floor(raw);
      i += 1;
    } else if (arg === "--timeout-ms") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw > 0) opts.timeoutMs = Math.floor(raw);
      i += 1;
    } else if (arg === "--replace") {
      opts.replace = true;
    } else if (arg === "--max-posts") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw > 0) opts.maxPosts = Math.floor(raw);
      i += 1;
    } else if (arg === "--out-json") {
      opts.outJson = path.resolve(process.cwd(), String(args[i + 1] || ""));
      i += 1;
    } else if (arg === "--out-csv") {
      opts.outCsv = path.resolve(process.cwd(), String(args[i + 1] || ""));
      i += 1;
    }
  }

  return opts;
}

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function ensureDirectory(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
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

function countWords(text) {
  const clean = String(text || "").trim();
  if (!clean) return 0;
  return clean.split(/\s+/).filter(Boolean).length;
}

function normalizePath(rawPath) {
  if (!rawPath) return "/";
  let p = String(rawPath).trim();
  if (!p.startsWith("/")) p = `/${p}`;
  p = p.replace(/\/{2,}/g, "/");
  if (p.length > 1 && !p.endsWith("/")) p = `${p}/`;
  return p;
}

function sanitizeFileBase(value) {
  const ascii = String(value || "")
    .normalize("NFKD")
    .replace(/[^\x00-\x7F]/g, "");
  const cleaned = ascii.replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  return (cleaned || "blog_post").slice(0, 90);
}

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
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
  rows.forEach((row) => {
    lines.push(headers.map((header) => csvEscape(row[header])).join(","));
  });
  return lines.join("\n");
}

function hashText(text) {
  return crypto.createHash("sha256").update(String(text || "")).digest("hex");
}

async function fetchJson(url, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        "User-Agent": "Mozilla/5.0 (compatible; TovatechWpSync/1.0)",
      },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} for ${url}`);
    }
    const body = await res.json();
    return { body, headers: res.headers };
  } finally {
    clearTimeout(timer);
  }
}

async function fetchAllPosts(opts) {
  const fields = [
    "id",
    "date",
    "modified",
    "slug",
    "status",
    "link",
    "title",
    "content",
  ].join(",");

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

  return {
    total,
    pages,
    posts: all,
  };
}

function clearHtmlFiles(dirPath) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  entries.forEach((entry) => {
    if (entry.isFile() && entry.name.toLowerCase().endsWith(".html")) {
      fs.unlinkSync(path.join(dirPath, entry.name));
    }
  });
}

function resolveUniqueFilename(baseName, postId, usedNames, dirPath) {
  const preferred = `${baseName}.html`;
  if (!usedNames.has(preferred) && !fs.existsSync(path.join(dirPath, preferred))) {
    usedNames.add(preferred);
    return preferred;
  }

  let index = 1;
  while (true) {
    const candidate = `${baseName}_${postId}_${index}.html`;
    if (!usedNames.has(candidate) && !fs.existsSync(path.join(dirPath, candidate))) {
      usedNames.add(candidate);
      return candidate;
    }
    index += 1;
  }
}

function normalizeWpPost(post) {
  const title = stripHtml(post?.title?.rendered || post?.slug || "");
  const bodyHtml = String(post?.content?.rendered || "").trim();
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
    status: String(post?.status || "").trim(),
    date: String(post?.date || "").trim(),
    modified: String(post?.modified || "").trim(),
    title,
    url: String(post?.link || "").trim(),
    path: pathName,
    bodyHtml,
  };
}

async function main() {
  const opts = parseArgs();
  const origin = new URL(opts.wpOrigin).origin;
  opts.wpOrigin = origin;

  ensureDirectory(opts.outDir);
  ensureDir(opts.outJson);
  ensureDir(opts.outCsv);

  console.log(`Fetching WordPress posts from ${opts.wpOrigin} ...`);
  const pulled = await fetchAllPosts(opts);
  let posts = pulled.posts.map(normalizeWpPost).filter((post) => post.id && post.url);
  posts.sort((a, b) => a.id - b.id);

  if (opts.maxPosts) {
    posts = posts.slice(0, opts.maxPosts);
  }

  if (opts.replace) {
    console.log(`Replacing existing HTML files in ${opts.outDir} ...`);
    clearHtmlFiles(opts.outDir);
  }

  const usedNames = new Set();
  const manifest = posts.map((post) => {
    const fileBase = sanitizeFileBase(post.title || post.slug || `blog_post_${post.id}`);
    const fileName = resolveUniqueFilename(fileBase, post.id, usedNames, opts.outDir);
    const filePath = path.join(opts.outDir, fileName);

    const wrappedHtml = `<h1>${escapeHtml(post.title || post.slug || `Post ${post.id}`)}</h1>\n\n${post.bodyHtml}\n`;
    fs.writeFileSync(filePath, wrappedHtml, "utf8");

    const text = stripHtml(wrappedHtml).toLowerCase();
    return {
      id: post.id,
      title: post.title,
      slug: post.slug,
      status: post.status,
      date: post.date,
      modified: post.modified,
      url: post.url,
      path: post.path,
      file_name: fileName,
      file_path: path.relative(repoRoot, filePath),
      word_count: countWords(text),
      content_hash: hashText(text),
    };
  });

  fs.writeFileSync(opts.outJson, JSON.stringify(manifest, null, 2));
  fs.writeFileSync(opts.outCsv, toCsv(manifest));

  console.log(`Fetched posts: ${pulled.total} (pages: ${pulled.pages})`);
  console.log(`Written files: ${manifest.length}`);
  console.log(`Output dir: ${opts.outDir}`);
  console.log(`Manifest JSON: ${opts.outJson}`);
  console.log(`Manifest CSV: ${opts.outCsv}`);
}

main().catch((err) => {
  console.error(`Error: ${err.message}`);
  process.exit(1);
});
