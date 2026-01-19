const fs = require("fs");
const path = require("path");
const { apiRequest } = require("../bc-service");

const defaults = {
  mapPath: path.resolve(__dirname, "../../exports/blog-links.map.json"),
  outPath: path.resolve(__dirname, "../../exports/blog-links.upsert.json"),
  reportPath: path.resolve(__dirname, "../../exports/blog-links-report.csv"),
  limit: 250,
  dryRun: true,
  tag: null,
  onlyId: null,
  onlyUrl: null,
  domains: ["tovatech.com", "www.tovatech.com"],
  includeSummary: true,
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...defaults };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--map") {
      opts.mapPath = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--out") {
      opts.outPath = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--report") {
      opts.reportPath = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--limit") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw > 0) opts.limit = raw;
      i += 1;
    } else if (arg === "--apply") {
      opts.dryRun = false;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    } else if (arg === "--tag") {
      opts.tag = args[i + 1];
      i += 1;
    } else if (arg === "--only-id") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw)) opts.onlyId = raw;
      i += 1;
    } else if (arg === "--only-url") {
      opts.onlyUrl = args[i + 1];
      i += 1;
    } else if (arg === "--domain") {
      opts.domains = opts.domains || [];
      opts.domains.push(args[i + 1]);
      i += 1;
    } else if (arg === "--no-summary") {
      opts.includeSummary = false;
    }
  }
  return opts;
}

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function normalizePath(raw) {
  if (!raw) return "/";
  let value = String(raw).trim();
  if (!value) return "/";
  if (!value.startsWith("/")) value = `/${value}`;
  return value;
}

function splitUrlParts(raw) {
  if (!raw) return { base: "", query: "", hash: "" };
  const value = String(raw);
  const [beforeHash, hashPart] = value.split("#");
  const [basePart, queryPart] = beforeHash.split("?");
  return {
    base: basePart,
    query: queryPart ? `?${queryPart}` : "",
    hash: hashPart ? `#${hashPart}` : "",
  };
}

function normalizeMapValue(raw, domains, isTarget = false) {
  if (!raw) return null;
  const value = String(raw).trim();
  if (!value) return null;

  if (value.startsWith("/") || value.startsWith("./") || value.startsWith("../")) {
    return value;
  }

  if (value.startsWith("//") || /^https?:\/\//i.test(value)) {
    try {
      const parsed = new URL(value.startsWith("//") ? `https:${value}` : value);
      const host = parsed.hostname.toLowerCase();
      if (domains.includes(host)) {
        return normalizePath(parsed.pathname);
      }
      return isTarget ? value : null;
    } catch (err) {
      return isTarget ? value : null;
    }
  }

  return value;
}

function normalizeMap(mapInput, domains) {
  const pairs = [];
  if (Array.isArray(mapInput)) {
    mapInput.forEach((entry) => {
      if (entry && entry.from && entry.to) {
        pairs.push({ from: entry.from, to: entry.to });
      }
    });
  } else if (mapInput && typeof mapInput === "object") {
    Object.entries(mapInput).forEach(([from, to]) => {
      pairs.push({ from, to });
    });
  }

  const map = new Map();
  pairs.forEach((pair) => {
    const fromValue = normalizeMapValue(pair.from, domains, false);
    const toValue = normalizeMapValue(pair.to, domains, true);
    if (!fromValue || !toValue) return;

    if (fromValue.startsWith("/") && !fromValue.startsWith("//")) {
      const fromPath = normalizePath(fromValue);
      const variants = new Set([
        fromPath,
        fromPath.endsWith("/") ? fromPath.slice(0, -1) : `${fromPath}/`,
      ]);
      variants.forEach((variant) => {
        map.set(variant, toValue);
      });
    } else {
      map.set(fromValue, toValue);
      if (!fromValue.endsWith("/") && !fromValue.startsWith("http") && !fromValue.startsWith("//")) {
        map.set(`${fromValue}/`, toValue);
      }
    }
  });
  return map;
}

function extractLinks(html) {
  if (!html) return [];
  const out = [];
  const regex = /href=(["'])([^"']*)\1/gi;
  let match;
  while ((match = regex.exec(html)) !== null) {
    out.push(match[2]);
  }
  return out;
}

function shouldSkipUrl(raw) {
  if (!raw) return true;
  return /^(mailto:|tel:|#|javascript:)/i.test(raw.trim());
}

function normalizeInternalPath(raw, domains) {
  if (!raw) return null;
  const value = String(raw).trim();
  if (!value || shouldSkipUrl(value)) return null;

  if (value.startsWith("/")) {
    return { path: normalizePath(value), isRelative: true, protocolRelative: false, host: null, original: value };
  }

  if (value.startsWith("./") || value.startsWith("../")) {
    return {
      path: value,
      isRelative: true,
      protocolRelative: false,
      host: null,
      original: value,
      parsed: null,
    };
  }

  try {
    const parsed = value.startsWith("//") ? new URL(`https:${value}`) : new URL(value);
    const host = parsed.hostname.toLowerCase();
    if (!domains.includes(host)) return null;
    return {
      path: normalizePath(parsed.pathname),
      isRelative: false,
      protocolRelative: value.startsWith("//"),
      host,
      original: value,
      parsed,
    };
  } catch (err) {
    return {
      path: value,
      isRelative: true,
      protocolRelative: false,
      host: null,
      original: value,
      parsed: null,
    };
  }
}

function updateUrl(raw, map, domains) {
  if (!raw || shouldSkipUrl(raw)) return { url: raw, changed: false };

  const directMatch = map.get(raw);
  if (directMatch) {
    const targetParts = splitUrlParts(directMatch);
    const originalParts = splitUrlParts(raw);
    const query = targetParts.query || originalParts.query;
    const hash = targetParts.hash || originalParts.hash;
    const next = `${targetParts.base}${query}${hash}`;
    return { url: next, changed: next !== raw };
  }

  if (!raw.startsWith("/") && !raw.startsWith("./") && !raw.startsWith("../") && !/^https?:\/\//i.test(raw) && !raw.startsWith("//")) {
    const rootCandidate = normalizePath(raw);
    const rootMatch = map.get(rootCandidate);
    if (rootMatch) {
      const targetParts = splitUrlParts(rootMatch);
      const originalParts = splitUrlParts(raw);
      const query = targetParts.query || originalParts.query;
      const hash = targetParts.hash || originalParts.hash;
      const next = `${targetParts.base}${query}${hash}`;
      return { url: next, changed: next !== raw };
    }
  }

  const normalized = normalizeInternalPath(raw, domains);
  if (!normalized) return { url: raw, changed: false };

  const targetPath = map.get(normalized.path);
  if (!targetPath) return { url: raw, changed: false };

  const parsed = normalized.parsed || new URL(raw, "https://example.com");
  const targetParts = splitUrlParts(targetPath);
  const query = targetParts.query || parsed.search || "";
  const hash = targetParts.hash || parsed.hash || "";
  const combined = `${targetParts.base}${query}${hash}`;

  let next;
  if (targetPath.startsWith("http://") || targetPath.startsWith("https://") || targetPath.startsWith("//")) {
    next = combined;
  } else if (normalized.protocolRelative) {
    next = `//${parsed.host}${combined}`;
  } else if (normalized.isRelative) {
    next = raw.startsWith("/") ? combined : combined.replace(/^\//, "");
  } else {
    next = `${parsed.protocol}//${parsed.host}${combined}`;
  }

  return { url: next, changed: next !== raw };
}

function replaceLinks(html, map, domains) {
  if (!html) return { html, replacements: 0 };
  let replacements = 0;
  const updated = String(html).replace(/href=(["'])([^"']*)\1/gi, (match, quote, url) => {
    const { url: nextUrl, changed } = updateUrl(url, map, domains);
    if (changed) replacements += 1;
    return `href=${quote}${nextUrl}${quote}`;
  });
  return { html: updated, replacements };
}

function matchesTag(post, tag) {
  if (!tag) return true;
  const tags = Array.isArray(post.tags) ? post.tags : [];
  return tags.map((t) => String(t).toLowerCase()).includes(String(tag).toLowerCase());
}

async function fetchAllPosts(limit) {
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
  if (!fs.existsSync(opts.mapPath)) {
    throw new Error(`Map file not found: ${opts.mapPath}`);
  }

  const mapRaw = JSON.parse(fs.readFileSync(opts.mapPath, "utf8"));
  const domains = (opts.domains || []).map((d) => d.toLowerCase());
  const map = normalizeMap(mapRaw, domains);
  if (map.size === 0) {
    throw new Error("Map file is empty or invalid.");
  }

  const posts = await fetchAllPosts(opts.limit);
  const updates = [];
  const reportRows = [["id", "title", "url", "status", "replacements"].join(",")];

  for (const post of posts) {
    if (opts.onlyId && Number(post.id) !== Number(opts.onlyId)) continue;
    if (opts.onlyUrl && post.url !== opts.onlyUrl) continue;
    if (!matchesTag(post, opts.tag)) {
      reportRows.push([post.id, post.title, post.url, "skipped_tag", 0].join(","));
      continue;
    }

    const bodyResult = replaceLinks(post.body, map, domains);
    const summaryResult = opts.includeSummary ? replaceLinks(post.summary, map, domains) : { html: post.summary, replacements: 0 };
    const replacements = bodyResult.replacements + summaryResult.replacements;

    if (replacements === 0) {
      reportRows.push([post.id, post.title, post.url, "unchanged", 0].join(","));
      continue;
    }

    const patch = { id: post.id };
    if (bodyResult.replacements) patch.body = bodyResult.html;
    if (summaryResult.replacements) patch.summary = summaryResult.html;

    updates.push(patch);
    reportRows.push([post.id, post.title, post.url, "updated", replacements].join(","));

    if (!opts.dryRun) {
      const updatePayload = { ...patch };
      delete updatePayload.id;
      await apiRequest("PUT", `/v2/blog/posts/${post.id}`, updatePayload);
    }
  }

  ensureDir(opts.outPath);
  ensureDir(opts.reportPath);
  fs.writeFileSync(opts.outPath, JSON.stringify(updates, null, 2));
  fs.writeFileSync(opts.reportPath, `${reportRows.join("\n")}\n`);

  console.log(`Prepared ${updates.length} blog link updates.`);
  console.log(`JSON: ${opts.outPath}`);
  console.log(`Report: ${opts.reportPath}`);
  if (opts.dryRun) {
    console.log("Dry run only. Re-run with --apply to update posts.");
  }
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
