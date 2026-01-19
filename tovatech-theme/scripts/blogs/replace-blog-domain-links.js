const fs = require("fs");
const path = require("path");
const { apiRequest } = require("../bc-service");

const defaults = {
  outPath: path.resolve(__dirname, "../../exports/blog-domain-links.upsert.json"),
  reportPath: path.resolve(__dirname, "../../exports/blog-domain-links-report.csv"),
  limit: 250,
  dryRun: true,
  tag: null,
  onlyId: null,
  onlyUrl: null,
  fromDomain: "iultrasonic.com",
  toDomain: "www.tovatech.com",
  toProtocol: "https:",
  includeSummary: true,
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...defaults };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--out") {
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
    } else if (arg === "--from-domain") {
      opts.fromDomain = args[i + 1];
      i += 1;
    } else if (arg === "--to-domain") {
      opts.toDomain = args[i + 1];
      i += 1;
    } else if (arg === "--to-protocol") {
      opts.toProtocol = args[i + 1];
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

function shouldSkipUrl(raw) {
  if (!raw) return true;
  return /^(mailto:|tel:|#|javascript:)/i.test(raw.trim());
}

function normalizeHost(host) {
  return String(host || "").trim().toLowerCase().replace(/^www\./, "");
}

function updateDomain(raw, fromDomain, toDomain, toProtocol) {
  if (!raw || shouldSkipUrl(raw)) return { url: raw, changed: false };
  const value = String(raw).trim();

  let parsed;
  let protocolRelative = false;
  try {
    if (value.startsWith("//")) {
      protocolRelative = true;
      parsed = new URL(`https:${value}`);
    } else if (/^[a-z][a-z0-9+.-]*:\/\//i.test(value)) {
      parsed = new URL(value);
    } else if (/^[^/]+\//.test(value) || value.includes(".")) {
      parsed = new URL(`https://${value}`);
    } else {
      return { url: raw, changed: false };
    }
  } catch (err) {
    return { url: raw, changed: false };
  }

  const fromHost = normalizeHost(fromDomain);
  const toHost = normalizeHost(toDomain);
  if (normalizeHost(parsed.hostname) !== fromHost) {
    return { url: raw, changed: false };
  }

  parsed.hostname = toHost;
  parsed.protocol = toProtocol || "https:";

  const next = protocolRelative
    ? `//${parsed.host}${parsed.pathname}${parsed.search || ""}${parsed.hash || ""}`
    : parsed.toString();

  return { url: next, changed: next !== raw };
}

function replaceLinks(html, fromDomain, toDomain, toProtocol) {
  if (!html) return { html, replacements: 0 };
  let replacements = 0;
  const updated = String(html).replace(/href=(["'])([^"']*)\1/gi, (match, quote, url) => {
    const { url: nextUrl, changed } = updateDomain(url, fromDomain, toDomain, toProtocol);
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

    const bodyResult = replaceLinks(post.body, opts.fromDomain, opts.toDomain, opts.toProtocol);
    const summaryResult = opts.includeSummary
      ? replaceLinks(post.summary, opts.fromDomain, opts.toDomain, opts.toProtocol)
      : { html: post.summary, replacements: 0 };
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

  console.log(`Prepared ${updates.length} blog domain updates.`);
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
