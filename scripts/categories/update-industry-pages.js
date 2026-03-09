#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { apiRequest } = require("../bc-service");

const repoRoot = path.resolve(__dirname, "../..");

const INDUSTRY_PAGES = [
  { file: "landing-page.html", url: "/industries/" },
  { file: "aerospace-defense.html", url: "/aerospace/" },
  { file: "automotive-powertrain.html", url: "/automotive-industry/" },
  { file: "electronics-pcb.html", url: "/electronics-industry/" },
  { file: "firearms.html", url: "/firearms-industry/" },
  { file: "industrial-mro.html", url: "/industrial-mro/" },
  { file: "laboratory-research.html", url: "/laboratory-industry/" },
  { file: "medical-device-manufacturing.html", url: "/medical-device-manufacturing-industry/" },
  { file: "medical-instrument-cleaning.html", url: "/medical-instrument-cleaning/" },
  { file: "optics-photonics.html", url: "/optics-industry/" },
  { file: "pharmaceutical-biotech.html", url: "/pharmaceutical-and-biotech/" },
  { file: "plastics-injection-molding.html", url: "/plastics-injection-molding-industry/" },
  { file: "precision-machining-tooling.html", url: "/precision-machining-and-tooling/" },
];

const defaults = {
  dir: path.resolve(repoRoot, "sandbox-for-page-builder/industries"),
  channelId: 1785306,
  dryRun: true,
  backupDir: path.resolve(repoRoot, "gitignorethis/page-backups/industries"),
  pagesIndexPath: null,
  only: null,
  showChecksums: false,
};

function normalizeHtml(html) {
  return String(html || "")
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.replace(/\s+$/g, ""))
    .join("\n")
    .trim();
}

function sha256(value) {
  return crypto.createHash("sha256").update(String(value || ""), "utf8").digest("hex");
}

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...defaults };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--dir") {
      opts.dir = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--channel") {
      opts.channelId = Number(args[i + 1]);
      i += 1;
    } else if (arg === "--apply") {
      opts.dryRun = false;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    } else if (arg === "--backup-dir") {
      opts.backupDir = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--pages-index") {
      opts.pagesIndexPath = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--only") {
      opts.only = args[i + 1];
      i += 1;
    } else if (arg === "--show-checksums") {
      opts.showChecksums = true;
    }
  }
  return opts;
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function fetchAllPages(limit = 250) {
  const items = [];
  let page = 1;
  while (true) {
    const resp = await apiRequest("GET", `/v3/content/pages?limit=${limit}&page=${page}`);
    const data = resp && resp.data ? resp.data : [];
    if (!Array.isArray(data) || data.length === 0) break;
    items.push(...data);
    if (data.length < limit) break;
    page += 1;
  }
  return items;
}

function loadPagesFromIndex(indexPath) {
  if (!indexPath || !fs.existsSync(indexPath)) return null;
  const raw = JSON.parse(fs.readFileSync(indexPath, "utf8"));
  if (Array.isArray(raw)) return raw;
  if (Array.isArray(raw.pages)) return raw.pages;
  if (Array.isArray(raw.data)) return raw.data;
  return null;
}

function parseOnlyFilter(value) {
  if (!value) return null;
  const parts = value
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);
  return parts.length ? new Set(parts) : null;
}

async function main() {
  const opts = parseArgs();

  if (opts.channelId !== 1785306) {
    throw new Error("This script is locked to channel 1785306. Remove --channel or set it to 1785306.");
  }

  if (!fs.existsSync(opts.dir)) {
    throw new Error(`Industries directory not found: ${opts.dir}`);
  }

  const onlySet = parseOnlyFilter(opts.only);

  const indexed = loadPagesFromIndex(opts.pagesIndexPath);
  const pages = indexed || (await fetchAllPages());
  const channelPages = pages.filter((p) => Number(p.channel_id) === opts.channelId);
  const pagesByUrl = new Map(channelPages.map((p) => [p.url, p]));

  const results = {
    updated: [],
    unchanged: [],
    skippedMissingPage: [],
    skippedMissingFile: [],
    skippedFiltered: [],
  };

  for (const entry of INDUSTRY_PAGES) {
    if (onlySet && !onlySet.has(entry.file) && !onlySet.has(entry.url)) {
      results.skippedFiltered.push(entry);
      continue;
    }

    const filePath = path.join(opts.dir, entry.file);
    if (!fs.existsSync(filePath)) {
      results.skippedMissingFile.push(entry);
      continue;
    }

    const page = pagesByUrl.get(entry.url);
    if (!page) {
      results.skippedMissingPage.push(entry);
      continue;
    }

    const body = fs.readFileSync(filePath, "utf8");

    const full = await apiRequest("GET", `/v3/content/pages/${page.id}?include=body`);
    const payload = full && full.data ? full.data : full;
    const remoteBody = payload && typeof payload.body === "string" ? payload.body : "";

    const localNormalized = normalizeHtml(body);
    const remoteNormalized = normalizeHtml(remoteBody);
    const localChecksum = sha256(localNormalized);
    const remoteChecksum = sha256(remoteNormalized);

    if (localChecksum === remoteChecksum) {
      results.unchanged.push({ ...entry, id: page.id, localChecksum, remoteChecksum });
      continue;
    }

    if (opts.dryRun) {
      results.updated.push({ ...entry, id: page.id, dryRun: true, localChecksum, remoteChecksum });
      continue;
    }

    fs.mkdirSync(opts.backupDir, { recursive: true });
    const backupFile = path.join(
      opts.backupDir,
      `page-${page.id}-${slugify(entry.url)}-${Date.now()}.json`
    );
    fs.writeFileSync(backupFile, JSON.stringify(payload, null, 2));

    await apiRequest("PUT", `/v3/content/pages/${page.id}`, {
      channel_id: opts.channelId,
      body,
    });

    results.updated.push({ ...entry, id: page.id, backup: backupFile, localChecksum, remoteChecksum });
  }

  console.log(`Channel ${opts.channelId} industry pages update ${opts.dryRun ? "(dry-run)" : ""}`);
  console.log(`Updated: ${results.updated.length}`);
  if (results.updated.length) {
    console.log("Updated pages:");
    results.updated.forEach((e) => console.log(`  - ${e.url} (${e.file})`));
  }
  console.log(`Unchanged: ${results.unchanged.length}`);
  if (opts.showChecksums && results.updated.length) {
    console.log("Checksum mismatches:");
    results.updated.forEach((e) =>
      console.log(`  - ${e.url} local=${e.localChecksum} remote=${e.remoteChecksum}`)
    );
  }
  if (results.unchanged.length) {
    results.unchanged.forEach((e) => console.log(`  - ${e.url} (${e.file})`));
  }
  if (results.skippedMissingPage.length) {
    console.log(`Missing pages: ${results.skippedMissingPage.length}`);
    results.skippedMissingPage.forEach((e) => console.log(`  - ${e.url} (${e.file})`));
  }
  if (results.skippedMissingFile.length) {
    console.log(`Missing files: ${results.skippedMissingFile.length}`);
    results.skippedMissingFile.forEach((e) => console.log(`  - ${e.file} (${e.url})`));
  }
  if (results.skippedFiltered.length) {
    console.log(`Filtered out: ${results.skippedFiltered.length}`);
  }

  if (opts.dryRun) {
    console.log("Dry-run complete. Re-run with --apply to push updates.");
  }
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
