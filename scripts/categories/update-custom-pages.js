#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { apiRequest } = require("../bc-service");

const repoRoot = path.resolve(__dirname, "../..");

const CUSTOM_PAGES = [
  {
    id: 68,
    file: "custom-units.html",
    url: "/custom-ultrasonic-cleaners/",
    name: "Custom Industrial Ultrasonic Cleaners",
    isVisible: true,
    metaTitle: "Custom Industrial Ultrasonic Cleaners - Tovatech",
    metaDescription:
      "Custom industrial ultrasonic cleaners built for your cleaning application. We build systems to your specifications. Find out how.",
  },
];

const defaults = {
  dir: path.resolve(repoRoot, "sandbox-for-page-builder"),
  channelId: 1785306,
  dryRun: true,
  backupDir: path.resolve(repoRoot, "gitignorethis/page-backups/custom-pages"),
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

function normalizeString(value) {
  return String(value || "").trim();
}

function normalizeState(state) {
  return {
    body: normalizeHtml(state.body),
    url: normalizeString(state.url),
    name: normalizeString(state.name),
    is_visible: Boolean(state.is_visible),
    meta_title: normalizeString(state.meta_title),
    meta_description: normalizeString(state.meta_description),
  };
}

function sha256(value) {
  return crypto.createHash("sha256").update(String(value || ""), "utf8").digest("hex");
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseOnlyFilter(value) {
  if (!value) return null;
  const parts = value
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);
  return parts.length ? new Set(parts) : null;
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
    } else if (arg === "--only") {
      opts.only = args[i + 1];
      i += 1;
    } else if (arg === "--show-checksums") {
      opts.showChecksums = true;
    }
  }

  return opts;
}

function shouldIncludeEntry(entry, onlySet) {
  if (!onlySet) return true;
  const keys = [String(entry.id), entry.file, entry.url, entry.name].map((v) => String(v || ""));
  return keys.some((key) => onlySet.has(key));
}

async function fetchPageById(pageId) {
  try {
    const resp = await apiRequest("GET", `/v3/content/pages/${pageId}?include=body`);
    return resp && resp.data ? resp.data : resp;
  } catch (err) {
    const message = String(err && err.message ? err.message : err);
    if (/API\s+404:/i.test(message)) return null;
    throw err;
  }
}

async function main() {
  const opts = parseArgs();

  if (opts.channelId !== 1785306) {
    throw new Error("This script is locked to channel 1785306. Remove --channel or set it to 1785306.");
  }

  if (!fs.existsSync(opts.dir)) {
    throw new Error(`Custom pages directory not found: ${opts.dir}`);
  }

  const onlySet = parseOnlyFilter(opts.only);

  const results = {
    updated: [],
    unchanged: [],
    skippedMissingPage: [],
    skippedMissingFile: [],
    skippedWrongChannel: [],
    skippedFiltered: [],
  };

  for (const entry of CUSTOM_PAGES) {
    if (!shouldIncludeEntry(entry, onlySet)) {
      results.skippedFiltered.push(entry);
      continue;
    }

    const filePath = path.join(opts.dir, entry.file);
    if (!fs.existsSync(filePath)) {
      results.skippedMissingFile.push(entry);
      continue;
    }

    const body = fs.readFileSync(filePath, "utf8");
    const page = await fetchPageById(entry.id);
    if (!page) {
      results.skippedMissingPage.push(entry);
      continue;
    }

    if (Number(page.channel_id) !== opts.channelId) {
      results.skippedWrongChannel.push({ ...entry, actualChannel: page.channel_id });
      continue;
    }

    const desiredState = normalizeState({
      body,
      url: entry.url,
      name: entry.name,
      is_visible: entry.isVisible,
      meta_title: entry.metaTitle,
      meta_description: entry.metaDescription,
    });

    const remoteState = normalizeState({
      body: page.body,
      url: page.url,
      name: page.name,
      is_visible: page.is_visible,
      meta_title: page.meta_title,
      meta_description: page.meta_description,
    });

    const localChecksum = sha256(JSON.stringify(desiredState));
    const remoteChecksum = sha256(JSON.stringify(remoteState));

    if (localChecksum === remoteChecksum) {
      results.unchanged.push({ ...entry, localChecksum, remoteChecksum });
      continue;
    }

    if (opts.dryRun) {
      results.updated.push({ ...entry, dryRun: true, localChecksum, remoteChecksum });
      continue;
    }

    fs.mkdirSync(opts.backupDir, { recursive: true });
    const backupFile = path.join(
      opts.backupDir,
      `page-${entry.id}-${slugify(entry.url)}-${Date.now()}.json`
    );
    fs.writeFileSync(backupFile, JSON.stringify(page, null, 2));

    await apiRequest("PUT", `/v3/content/pages/${entry.id}`, {
      channel_id: opts.channelId,
      body,
      url: entry.url,
      name: entry.name,
      is_visible: entry.isVisible,
      meta_title: entry.metaTitle,
      meta_description: entry.metaDescription,
    });

    results.updated.push({ ...entry, backup: backupFile, localChecksum, remoteChecksum });
  }

  console.log(`Channel ${opts.channelId} custom pages update ${opts.dryRun ? "(dry-run)" : ""}`);
  console.log(`Updated: ${results.updated.length}`);
  if (results.updated.length) {
    console.log("Updated pages:");
    results.updated.forEach((entry) => console.log(`  - ${entry.url} (${entry.file})`));
  }

  console.log(`Unchanged: ${results.unchanged.length}`);
  if (results.unchanged.length) {
    results.unchanged.forEach((entry) => console.log(`  - ${entry.url} (${entry.file})`));
  }

  if (opts.showChecksums && results.updated.length) {
    console.log("Checksum mismatches:");
    results.updated.forEach((entry) =>
      console.log(`  - ${entry.url} local=${entry.localChecksum} remote=${entry.remoteChecksum}`)
    );
  }

  if (results.skippedMissingPage.length) {
    console.log(`Missing pages: ${results.skippedMissingPage.length}`);
    results.skippedMissingPage.forEach((entry) => console.log(`  - ${entry.id} (${entry.file})`));
  }

  if (results.skippedMissingFile.length) {
    console.log(`Missing files: ${results.skippedMissingFile.length}`);
    results.skippedMissingFile.forEach((entry) => console.log(`  - ${entry.file} (${entry.id})`));
  }

  if (results.skippedWrongChannel.length) {
    console.log(`Wrong channel pages: ${results.skippedWrongChannel.length}`);
    results.skippedWrongChannel.forEach((entry) =>
      console.log(`  - ${entry.id} expected=${opts.channelId} actual=${entry.actualChannel}`)
    );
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
