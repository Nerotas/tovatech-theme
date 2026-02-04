const fs = require("fs");
const path = require("path");

const repoRoot = path.resolve(__dirname, "../../..");

const defaults = {
  matchesPath: path.resolve(repoRoot, "gitignorethis/blogs/migration/broken-image-matches.csv"),
  htmlDir: path.resolve(repoRoot, "sandbox-for-page-builder/blogs"),
  thumbnailsPath: path.resolve(repoRoot, "gitignorethis/blogs/migration/blog-thumbnails.json"),
  contentPagesPath: path.resolve(repoRoot, "gitignorethis/blogs/migration/content-pages.json"),
  outThumbUpdates: path.resolve(repoRoot, "tovatech-theme/exports/blog_thumbnails.upsert.json"),
  dryRun: false,
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...defaults };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--matches") {
      opts.matchesPath = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--html-dir") {
      opts.htmlDir = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--thumbnails") {
      opts.thumbnailsPath = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--out") {
      opts.outThumbUpdates = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--content-pages") {
      opts.contentPagesPath = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    }
  }
  return opts;
}

function splitCsvLine(line) {
  return line.split(/,(?=(?:[^\"]*\"[^\"]*\")*[^\"]*$)/).map((part) => part.replace(/^"|"$/g, ""));
}

function readCsv(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`CSV not found: ${filePath}`);
  }
  const raw = fs.readFileSync(filePath, "utf8").trim();
  if (!raw) return [];
  const [headerLine, ...lines] = raw.split(/\r?\n/);
  const headers = splitCsvLine(headerLine);
  return lines
    .filter((line) => line.trim())
    .map((line) => {
      const parts = splitCsvLine(line);
      const entry = {};
      headers.forEach((header, idx) => {
        entry[header] = parts[idx] || "";
      });
      return entry;
    });
}

function listHtmlFiles(dir) {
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

function extractFilename(url) {
  if (!url) return "";
  const clean = url.split("?")[0];
  const parts = clean.split("/");
  return parts[parts.length - 1] || "";
}

function hasHashPrefix(filename) {
  return /^[0-9a-f]{6,}-/.test(filename || "");
}

function pickCandidate(urlList) {
  if (!Array.isArray(urlList) || urlList.length === 0) return "";
  const hashed = urlList.find((url) => hasHashPrefix(extractFilename(url)));
  return hashed || urlList[0];
}

function buildMappings(rows) {
  const urlMap = new Map();
  const fileMap = new Map();

  rows.forEach((row) => {
    const brokenUrl = row.broken_url || "";
    const candidatesRaw = row.candidate_urls || "";
    if (!brokenUrl || !candidatesRaw) return;
    const candidates = candidatesRaw.split(";").map((value) => value.trim()).filter(Boolean);
    const chosen = pickCandidate(candidates);
    if (!chosen) return;
    urlMap.set(brokenUrl, chosen);

    const brokenFile = extractFilename(brokenUrl);
    const newFile = extractFilename(chosen);
    if (brokenFile && newFile && brokenFile !== newFile) {
      fileMap.set(brokenFile, newFile);
    }
  });

  return { urlMap, fileMap };
}

function applyReplacements(content, urlMap, fileMap) {
  let updated = content;
  let changes = 0;

  urlMap.forEach((replacement, target) => {
    if (updated.includes(target)) {
      const before = updated;
      updated = updated.split(target).join(replacement);
      if (updated !== before) changes += 1;
    }
  });

  fileMap.forEach((replacement, target) => {
    const relTarget = `/image-manager/${target}`;
    const relReplacement = `/image-manager/${replacement}`;
    if (updated.includes(relTarget)) {
      const before = updated;
      updated = updated.split(relTarget).join(relReplacement);
      if (updated !== before) changes += 1;
    }
  });

  return { updated, changes };
}

function updateHtmlFiles(htmlDir, urlMap, fileMap, dryRun) {
  const files = listHtmlFiles(htmlDir);
  let touched = 0;
  let totalChanges = 0;

  files.forEach((filePath) => {
    const original = fs.readFileSync(filePath, "utf8");
    const { updated, changes } = applyReplacements(original, urlMap, fileMap);
    if (changes > 0 && updated !== original) {
      touched += 1;
      totalChanges += changes;
      if (!dryRun) {
        fs.writeFileSync(filePath, updated);
      }
    }
  });

  return { filesScanned: files.length, filesUpdated: touched, replacementsApplied: totalChanges };
}

function updateThumbnails(thumbnailsPath, urlMap, fileMap, outThumbUpdates, dryRun) {
  if (!fs.existsSync(thumbnailsPath)) {
    return { updates: [], entriesUpdated: 0 };
  }

  const thumbnails = JSON.parse(fs.readFileSync(thumbnailsPath, "utf8"));
  if (!Array.isArray(thumbnails)) {
    throw new Error("Thumbnail JSON must be an array");
  }

  const updates = [];
  let entriesUpdated = 0;

  thumbnails.forEach((entry) => {
    const original = entry.thumbnail_path || "";
    if (!original) return;
    const { updated } = applyReplacements(original, urlMap, fileMap);
    if (updated !== original) {
      entriesUpdated += 1;
      entry.thumbnail_path = updated;
      updates.push({ id: entry.id, thumbnail_path: updated });
    }
  });

  if (!dryRun) {
    fs.writeFileSync(thumbnailsPath, JSON.stringify(thumbnails, null, 2));
    fs.mkdirSync(path.dirname(outThumbUpdates), { recursive: true });
    fs.writeFileSync(outThumbUpdates, JSON.stringify(updates, null, 2));
  }

  return { updates, entriesUpdated };
}

function updateContentPages(contentPagesPath, urlMap, fileMap, dryRun) {
  if (!fs.existsSync(contentPagesPath)) {
    return { entriesUpdated: 0 };
  }
  const pages = JSON.parse(fs.readFileSync(contentPagesPath, "utf8"));
  if (!Array.isArray(pages)) {
    throw new Error("Content pages JSON must be an array");
  }

  let entriesUpdated = 0;
  pages.forEach((page) => {
    if (!page || typeof page.body !== "string") return;
    const { updated } = applyReplacements(page.body, urlMap, fileMap);
    if (updated !== page.body) {
      page.body = updated;
      entriesUpdated += 1;
    }
  });

  if (!dryRun && entriesUpdated > 0) {
    fs.writeFileSync(contentPagesPath, JSON.stringify(pages, null, 2));
  }

  return { entriesUpdated };
}

function main() {
  const opts = parseArgs();
  const rows = readCsv(opts.matchesPath);
  const { urlMap, fileMap } = buildMappings(rows);

  if (urlMap.size === 0 && fileMap.size === 0) {
    console.log("No mappings found. Nothing to update.");
    return;
  }

  const htmlResult = updateHtmlFiles(opts.htmlDir, urlMap, fileMap, opts.dryRun);
  const thumbResult = updateThumbnails(
    opts.thumbnailsPath,
    urlMap,
    fileMap,
    opts.outThumbUpdates,
    opts.dryRun
  );
  const contentResult = updateContentPages(opts.contentPagesPath, urlMap, fileMap, opts.dryRun);

  console.log(`HTML scanned: ${htmlResult.filesScanned}`);
  console.log(`HTML updated: ${htmlResult.filesUpdated}`);
  console.log(`Replacements applied: ${htmlResult.replacementsApplied}`);
  console.log(`Thumbnail entries updated: ${thumbResult.entriesUpdated}`);
  console.log(`Content pages updated: ${contentResult.entriesUpdated}`);
  if (!opts.dryRun) {
    console.log(`Thumbnail updates JSON: ${opts.outThumbUpdates}`);
  }
}

main();
