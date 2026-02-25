#!/usr/bin/env node
// Download all WordPress media images to a local folder via WP REST API
const fs = require("fs");
const path = require("path");
const https = require("https");

const args = process.argv.slice(2);

function parseArgs() {
  const out = { site: null, outDir: "downloads/wp-media", concurrency: 4 };
  for (let i = 0; i < args.length; i += 1) {
    const key = args[i];
    const val = args[i + 1];
    if (key === "--site" && val) out.site = val.replace(/\/$/, "");
    if (key === "--out" && val) out.outDir = val;
    if (key === "--concurrency" && val) out.concurrency = Number(val) || out.concurrency;
  }
  if (!out.site) {
    console.error(
      "Usage: node scripts/media/download-wp-media.js --site https://example.com [--out path] [--concurrency 4]"
    );
    process.exit(1);
  }
  return out;
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { "User-Agent": "wp-media-downloader" } }, (res) => {
        let body = "";
        res.on("data", (chunk) => {
          body += chunk;
        });
        res.on("end", () => {
          if (res.statusCode && res.statusCode >= 200 && res.statusCode < 300) {
            try {
              const json = JSON.parse(body);
              resolve({ json, headers: res.headers });
            } catch (err) {
              reject(err);
            }
          } else if (res.statusCode === 400 || res.statusCode === 404) {
            resolve({ json: [], headers: res.headers }); // no more pages
          } else {
            reject(new Error(`Request failed ${res.statusCode}: ${body}`));
          }
        });
      })
      .on("error", reject);
  });
}

function downloadFile(fileUrl, destPath) {
  return new Promise((resolve, reject) => {
    const fileStream = fs.createWriteStream(destPath);
    https
      .get(fileUrl, { headers: { "User-Agent": "wp-media-downloader" } }, (res) => {
        if (
          res.statusCode &&
          res.statusCode >= 300 &&
          res.statusCode < 400 &&
          res.headers.location
        ) {
          // follow redirect
          downloadFile(res.headers.location, destPath).then(resolve).catch(reject);
          return;
        }
        if (!res.statusCode || res.statusCode < 200 || res.statusCode >= 300) {
          reject(new Error(`Download failed ${res.statusCode || "no status"} for ${fileUrl}`));
          return;
        }
        res.pipe(fileStream);
        fileStream.on("finish", () => {
          fileStream.close(resolve);
        });
      })
      .on("error", (err) => {
        fs.unlink(destPath, () => reject(err));
      });
  });
}

async function getAllMedia(site) {
  const items = [];
  let page = 1;
  while (true) {
    const url = `${site}/wp-json/wp/v2/media?media_type=image&per_page=100&page=${page}&_fields=id,slug,source_url`;
    const { json } = await fetchJson(url);
    if (!Array.isArray(json) || json.length === 0) break;
    items.push(...json);
    page += 1;
  }
  return items;
}

function uniqueName(name, seen) {
  if (!seen[name]) {
    seen[name] = 1;
    return name;
  }
  const count = seen[name];
  seen[name] += 1;
  const ext = path.extname(name);
  const base = path.basename(name, ext);
  return `${base}_${count}${ext}`;
}

async function main() {
  const opts = parseArgs();
  ensureDir(opts.outDir);

  console.log(`Fetching media from ${opts.site} ...`);
  const media = await getAllMedia(opts.site);
  console.log(`Found ${media.length} image items`);

  const seen = {};
  const queue = media.map((item) => {
    const url = item.source_url;
    const fileName = uniqueName(path.basename(new URL(url).pathname), seen);
    const dest = path.join(opts.outDir, fileName);
    return { url, dest };
  });

  let active = 0;
  let idx = 0;
  let completed = 0;
  const total = queue.length;

  await new Promise((resolve, reject) => {
    const next = () => {
      if (completed === total) {
        resolve();
        return;
      }
      while (active < opts.concurrency && idx < total) {
        const { url, dest } = queue[idx++];
        active += 1;
        downloadFile(url, dest)
          .then(() => {
            completed += 1;
            process.stdout.write(`\rDownloaded ${completed}/${total}`);
          })
          .catch((err) => {
            console.error(`\nFailed ${url}: ${err.message}`);
          })
          .finally(() => {
            active -= 1;
            next();
          });
      }
    };
    next();
  });

  console.log(`\nDone. Files saved to ${opts.outDir}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
