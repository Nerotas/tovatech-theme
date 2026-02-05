const fs = require("fs");
const path = require("path");
const { apiRequest } = require("../bc-service");

const repoRoot = path.resolve(__dirname, "../../..");
const defaults = {
  inPath: path.resolve(repoRoot, "gitignorethis/blogs/migration/content-pages.json"),
  manifestPath: path.resolve(repoRoot, "gitignorethis/blogs/migration/blog-manifest.json"),
  tagsPath: path.resolve(repoRoot, "gitignorethis/blogs/migration/blog-tags.new.json"),
  logPath: path.resolve(repoRoot, "gitignorethis/blogs/migration/blog-upload-log.jsonl"),
  dryRun: true,
  author: "Tovatech",
  onlyUrl: null,
  onlyTitle: null,
  limit: null,
  fetchExisting: true,
  updateExisting: false,
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...defaults };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--in") {
      opts.inPath = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--manifest") {
      opts.manifestPath = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--tags") {
      opts.tagsPath = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--log") {
      opts.logPath = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--apply") {
      opts.dryRun = false;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    } else if (arg === "--author") {
      opts.author = args[i + 1];
      i += 1;
    } else if (arg === "--only-url") {
      opts.onlyUrl = args[i + 1];
      i += 1;
    } else if (arg === "--only-title") {
      opts.onlyTitle = args[i + 1];
      i += 1;
    } else if (arg === "--limit") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw)) opts.limit = raw;
      i += 1;
    } else if (arg === "--no-fetch-existing") {
      opts.fetchExisting = false;
    } else if (arg === "--update-existing") {
      opts.updateExisting = true;
    }
  }
  return opts;
}

function stripDomain(url) {
  if (!url) return "";
  return url.replace(/^https?:\/\/[^/]+/i, "");
}

function toRfc2822(value) {
  if (!value) return "";
  const raw = String(value).trim();
  if (!raw) return "";
  const iso = raw.includes("T") ? raw : raw.replace(" ", "T");
  const withZone = /[zZ]|[+-]\d{2}:?\d{2}$/.test(iso) ? iso : `${iso}Z`;
  const date = new Date(withZone);
  if (Number.isNaN(date.getTime())) return "";
  return date.toUTCString();
}

function appendLog(logPath, entry) {
  fs.appendFileSync(logPath, `${JSON.stringify(entry)}\n`);
}

function loadJson(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Input not found: ${filePath}`);
  }
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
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

async function main() {
  const opts = parseArgs();
  const pages = loadJson(opts.inPath);
  const manifest = loadJson(opts.manifestPath);
  const tagsList = fs.existsSync(opts.tagsPath) ? loadJson(opts.tagsPath) : [];

  if (!Array.isArray(pages)) {
    throw new Error("Content pages input must be an array");
  }
  if (!Array.isArray(manifest)) {
    throw new Error("Manifest input must be an array");
  }

  const manifestByUrl = new Map();
  manifest.forEach((entry) => {
    const urlPath = stripDomain(entry.url);
    if (urlPath) manifestByUrl.set(urlPath, entry);
  });

  const tagsByUrl = new Map();
  if (Array.isArray(tagsList)) {
    tagsList.forEach((entry) => {
      const urlPath = stripDomain(entry.url);
      if (!urlPath || !Array.isArray(entry.tags)) return;
      tagsByUrl.set(urlPath, entry.tags);
    });
  }

  let existingByUrl = new Map();
  if (opts.fetchExisting) {
    const existing = await fetchAllPosts();
    existingByUrl = new Map(existing.map((post) => [stripDomain(post.url), post]));
  }

  let filtered = pages;
  if (opts.onlyUrl) {
    filtered = filtered.filter((page) => stripDomain(page.url) === stripDomain(opts.onlyUrl));
  }
  if (opts.onlyTitle) {
    filtered = filtered.filter((page) => page.name === opts.onlyTitle);
  }
  if (opts.limit && opts.limit > 0) {
    filtered = filtered.slice(0, opts.limit);
  }

  if (filtered.length === 0) {
    throw new Error("No pages matched the provided filters.");
  }

  for (const page of filtered) {
    const urlPath = stripDomain(page.url);
    const entry = manifestByUrl.get(urlPath);
    const postDate = entry ? entry.post_date : null;

    const logEntry = {
      timestamp: new Date().toISOString(),
      dry_run: opts.dryRun,
      title: page.name,
      url: urlPath,
      status: "skipped",
      blog_id: null,
      reason: null,
    };

    if (!urlPath) {
      logEntry.reason = "missing_url";
      appendLog(opts.logPath, logEntry);
      continue;
    }

    const existing = existingByUrl.get(urlPath);
    if (existing) {
      if (!opts.updateExisting) {
        logEntry.reason = "exists";
        appendLog(opts.logPath, logEntry);
        continue;
      }

      const newBody = page.body || "";
      if (typeof existing.body === "string" && existing.body.trim() === newBody.trim()) {
        logEntry.reason = "no_change";
        appendLog(opts.logPath, logEntry);
        continue;
      }

      if (opts.dryRun) {
        logEntry.status = "dry_run_update";
        logEntry.blog_id = existing.id || null;
        appendLog(opts.logPath, logEntry);
        continue;
      }

      try {
        await apiRequest("PUT", `/v2/blog/posts/${existing.id}`, { body: newBody });
        logEntry.status = "updated";
        logEntry.blog_id = existing.id || null;
        appendLog(opts.logPath, logEntry);
        continue;
      } catch (err) {
        logEntry.status = "error";
        logEntry.reason = err.message;
        appendLog(opts.logPath, logEntry);
        throw err;
      }
    }

    if (opts.updateExisting) {
      logEntry.reason = "missing";
      appendLog(opts.logPath, logEntry);
      continue;
    }

    const payload = {
      title: page.name,
      body: page.body || "",
      author: opts.author,
      is_published: false,
      url: urlPath,
    };

    if (page.meta_description) payload.meta_description = page.meta_description;
    if (page.meta_keywords) payload.meta_keywords = page.meta_keywords;
    if (postDate) {
      const rfcDate = toRfc2822(postDate);
      if (rfcDate) payload.published_date = rfcDate;
    }
    const tagList = tagsByUrl.get(urlPath);
    if (Array.isArray(tagList) && tagList.length > 0) {
      payload.tags = tagList;
    }

    if (opts.dryRun) {
      logEntry.status = "dry_run";
      appendLog(opts.logPath, logEntry);
      continue;
    }

    try {
      const resp = await apiRequest("POST", "/v2/blog/posts", payload);
      logEntry.status = "created";
      logEntry.blog_id = resp && resp.id ? resp.id : null;
      appendLog(opts.logPath, logEntry);
    } catch (err) {
      logEntry.status = "error";
      logEntry.reason = err.message;
      appendLog(opts.logPath, logEntry);
      throw err;
    }
  }

  console.log(`Processed ${filtered.length} blog posts. Log: ${opts.logPath}`);
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
