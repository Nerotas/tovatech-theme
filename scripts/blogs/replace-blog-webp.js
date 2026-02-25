const fs = require("fs");
const path = require("path");
const { apiRequest } = require("../bc-service");

const defaults = {
  outPath: path.resolve(__dirname, "../../exports/blog-webp.upsert.json"),
  reportPath: path.resolve(__dirname, "../../exports/blog-webp-report.csv"),
  limit: 250,
  dryRun: true,
  tag: null,
  onlyId: null,
  onlyUrl: null,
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
    } else if (arg === "--no-summary") {
      opts.includeSummary = false;
    }
  }
  return opts;
}

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function matchesTag(post, tag) {
  if (!tag) return true;
  const tags = Array.isArray(post.tags) ? post.tags : [];
  return tags.map((t) => String(t).toLowerCase()).includes(String(tag).toLowerCase());
}

function replaceWebp(html) {
  if (!html) return { html, replacements: 0 };
  let replacements = 0;
  const updated = String(html).replace(/\.webp(?=["'\s,?&#)])/gi, () => {
    replacements += 1;
    return ".png";
  });
  return { html: updated, replacements };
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

    const bodyResult = replaceWebp(post.body);
    const summaryResult = opts.includeSummary
      ? replaceWebp(post.summary)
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

  console.log(`Prepared ${updates.length} blog webp updates.`);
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
