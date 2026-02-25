const fs = require("fs");
const path = require("path");
const { apiRequest } = require("../bc-service");

const defaults = {
  manifestPath: path.resolve(__dirname, "../../..", "gitignorethis/blogs/migration/blog-manifest.json"),
  outJson: path.resolve(__dirname, "../../exports/blog_thumbnails.upsert.json"),
  outCsv: path.resolve(__dirname, "../../exports/blog-thumbnails-report.csv"),
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...defaults };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--manifest") {
      opts.manifestPath = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--out") {
      opts.outJson = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--csv") {
      opts.outCsv = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    }
  }
  return opts;
}

function stripDomain(url) {
  if (!url) return "";
  return url.replace(/^https?:\/\/[^/]+/i, "");
}

function firstImageFromManifest(entry) {
  if (!entry || !Array.isArray(entry.images) || entry.images.length === 0) return "";
  return entry.images[0].cdn_url || "";
}

async function fetchAllPosts(limit = 250) {
  const all = [];
  let page = 1;
  while (true) {
    const resp = await apiRequest("GET", `/v2/blog/posts?limit=${limit}&page=${page}`);
    if (!Array.isArray(resp) || resp.length === 0) break;
    all.push(...resp);
    if (resp.length < limit) break;
    page += 1;
  }
  return all;
}

function csvEscape(value) {
  const str = value == null ? "" : String(value);
  return `"${str.replace(/"/g, '""')}"`;
}

async function main() {
  const opts = parseArgs();
  if (!fs.existsSync(opts.manifestPath)) {
    throw new Error(`Manifest not found: ${opts.manifestPath}`);
  }

  const manifest = JSON.parse(fs.readFileSync(opts.manifestPath, "utf8"));
  const byUrl = new Map();
  manifest.forEach((entry) => {
    const urlPath = stripDomain(entry.url);
    if (urlPath) byUrl.set(urlPath, entry);
  });

  const posts = await fetchAllPosts();
  const updates = [];
  const csvRows = [
    ["id", "title", "url", "thumbnail_path", "source_image", "status"].join(","),
  ];

  posts.forEach((post) => {
    const urlPath = post.url || "";
    const entry = byUrl.get(urlPath);
    const existingThumb = String(post.thumbnail_path || "").trim();
    if (existingThumb) {
      csvRows.push(
        [post.id, csvEscape(post.title), csvEscape(urlPath), csvEscape(existingThumb), "", "skipped"]
          .join(",")
      );
      return;
    }
    if (!entry) {
      csvRows.push([post.id, csvEscape(post.title), csvEscape(urlPath), "", "", "no-match"].join(","));
      return;
    }

    const thumb = firstImageFromManifest(entry);
    if (!thumb) {
      csvRows.push([post.id, csvEscape(post.title), csvEscape(urlPath), "", "", "no-image"].join(","));
      return;
    }

    updates.push({ id: post.id, thumbnail_path: thumb });
    csvRows.push(
      [post.id, csvEscape(post.title), csvEscape(urlPath), csvEscape(thumb), csvEscape(thumb), "queued"].join(",")
    );
  });

  fs.writeFileSync(opts.outJson, JSON.stringify(updates, null, 2));
  fs.writeFileSync(opts.outCsv, csvRows.join("\n"));

  console.log(`Prepared ${updates.length} thumbnail updates.`);
  console.log(`JSON: ${opts.outJson}`);
  console.log(`CSV: ${opts.outCsv}`);
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
