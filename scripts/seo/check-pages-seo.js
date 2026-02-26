#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const { getAllPages, getAllContentPages } = require("../bc-service");

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = {
    out: null,
    includeHidden: false,
    includeBody: false,
    missingOnly: true,
    failOnMissing: false,
    requirePageTitle: false,
    types: ["page"],
    source: "v3",
    channelId: null,
  };

  for (let i = 0; i < args.length; i += 1) {
    const a = args[i];
    if (a === "--out") {
      opts.out = args[i + 1];
      i += 1;
    } else if (a === "--include-hidden") {
      opts.includeHidden = true;
    } else if (a === "--include-body") {
      opts.includeBody = true;
    } else if (a === "--all") {
      opts.missingOnly = false;
    } else if (a === "--fail-on-missing") {
      opts.failOnMissing = true;
    } else if (a === "--require-page-title") {
      opts.requirePageTitle = true;
    } else if (a === "--include-non-page") {
      opts.types = null;
    } else if (a === "--source") {
      const raw = args[i + 1];
      if (raw === "v2" || raw === "v3") {
        opts.source = raw;
      }
      i += 1;
    } else if (a === "--types") {
      const raw = args[i + 1];
      if (raw) {
        opts.types = raw
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean);
      }
      i += 1;
    } else if (a === "--channel") {
      const raw = args[i + 1];
      const idNum = Number(raw);
      if (Number.isFinite(idNum)) {
        opts.channelId = idNum;
      }
      i += 1;
    }
  }

  return opts;
}

function normalizeText(v) {
  return typeof v === "string" ? v.trim() : "";
}

async function main() {
  const opts = parseArgs();
  const pages = opts.source === "v2" ? await getAllPages() : await getAllContentPages();

  const withVisibility = opts.includeHidden ? pages : pages.filter((p) => p && p.is_visible !== false);
  const withType = opts.types
    ? withVisibility.filter((p) => p && opts.types.includes(String(p.type || "")))
    : withVisibility;
  const filtered = Number.isFinite(opts.channelId)
    ? withType.filter((p) => Number(p.channel_id) === opts.channelId)
    : withType;

  const results = filtered.map((p) => {
    const metaTitle = normalizeText(p.meta_title);
    const metaDescription = normalizeText(p.meta_description);
    const pageTitle = normalizeText(p.page_title);
    const metaKeywords = normalizeText(p.meta_keywords);

    const missing = [];
    if (opts.requirePageTitle && Object.prototype.hasOwnProperty.call(p, "page_title") && !pageTitle) {
      missing.push("page_title");
    }
    if (!metaTitle) missing.push("meta_title");
    if (!metaDescription) missing.push("meta_description");

    const base = {
      id: p.id,
      channel_id: p.channel_id,
      name: p.name,
      type: p.type,
      url: p.url,
      is_visible: p.is_visible,
      page_title: pageTitle,
      meta_title: metaTitle,
      meta_description: metaDescription,
      meta_keywords: metaKeywords,
      missing,
    };

    if (opts.includeBody) base.body = p.body || "";
    return base;
  });

  const output = opts.missingOnly ? results.filter((r) => r.missing.length > 0) : results;

  const json = JSON.stringify(output, null, 2);
  if (opts.out) {
    const outPath = path.resolve(opts.out);
    fs.writeFileSync(outPath, json);
  } else {
    console.log(json);
  }

  if (opts.failOnMissing && output.length > 0) {
    process.exit(2);
  }
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
