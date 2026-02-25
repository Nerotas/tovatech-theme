#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const { updateContentPage } = require("../bc-service");

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = {
    in: "./exports/page_seo.upsert.json",
    dryRun: false,
    concurrency: 6,
  };

  for (let i = 0; i < args.length; i += 1) {
    const a = args[i];
    if (a === "--in") {
      opts.in = args[i + 1];
      i += 1;
    } else if (a === "--dry-run") {
      opts.dryRun = true;
    } else if (a === "--concurrency") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n > 0) opts.concurrency = Math.max(1, Math.floor(n));
      i += 1;
    }
  }

  return opts;
}

async function asyncPool(concurrency, items, mapper) {
  const results = new Array(items.length);
  let idx = 0;

  async function worker() {
    while (idx < items.length) {
      const current = idx;
      idx += 1;
      results[current] = await mapper(items[current], current);
    }
  }

  const workers = [];
  for (let i = 0; i < Math.min(concurrency, items.length); i += 1) workers.push(worker());
  await Promise.all(workers);
  return results;
}

async function main() {
  const opts = parseArgs();
  const inPath = path.resolve(process.cwd(), opts.in);

  if (!fs.existsSync(inPath)) {
    throw new Error(`Input file not found: ${inPath}`);
  }

  const payload = JSON.parse(fs.readFileSync(inPath, "utf8"));
  const pages = Array.isArray(payload) ? payload : payload.pages;
  if (!Array.isArray(pages)) {
    throw new Error("Input must be an array OR an object with a 'pages' array.");
  }

  const items = pages
    .map((p) => ({
      id: Number(p.id),
      patch: {
        meta_title: p.meta_title,
        meta_description: p.meta_description,
        meta_keywords: p.meta_keywords,
      },
      name: p.name,
      url: p.url,
    }))
    .filter((p) => Number.isFinite(p.id));

  const cleaned = items.map((it) => {
    const patch = {};
    for (const [k, v] of Object.entries(it.patch)) {
      if (typeof v === "string" && v.trim() !== "") patch[k] = v.trim();
    }
    return { ...it, patch };
  });

  const toUpdate = cleaned.filter((x) => Object.keys(x.patch).length > 0);
  if (toUpdate.length === 0) {
    console.log("No updates to apply.");
    return;
  }

  const results = await asyncPool(opts.concurrency, toUpdate, async (item) => {
    if (opts.dryRun) {
      return { id: item.id, ok: true, dryRun: true, patch: item.patch, name: item.name, url: item.url };
    }

    try {
      const resp = await updateContentPage(item.id, item.patch);
      return { id: item.id, ok: true, patch: item.patch, name: item.name, url: item.url, resp };
    } catch (e) {
      return { id: item.id, ok: false, patch: item.patch, name: item.name, url: item.url, error: e.message };
    }
  });

  const failed = results.filter((r) => !r.ok);
  console.log(`Applied ${results.length - failed.length}/${results.length} updates${opts.dryRun ? " (dry-run)" : ""}.`);

  if (failed.length) {
    console.error("Failures:");
    for (const f of failed) {
      console.error(`- ${f.id} ${f.url || ""}: ${f.error}`);
    }
    process.exit(2);
  }
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
