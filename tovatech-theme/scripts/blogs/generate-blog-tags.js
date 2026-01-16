const fs = require("fs");
const path = require("path");
const { apiRequest } = require("../bc-service");

const repoRoot = path.resolve(__dirname, "../../..");
const defaults = {
  xmlPath: path.resolve(repoRoot, "gitignorethis/blogs/WP-blog/tovatech.WordPress.2025-11-19.xml"),
  manifestPath: path.resolve(repoRoot, "gitignorethis/blogs/migration/blog-manifest.json"),
  outNewPath: path.resolve(repoRoot, "gitignorethis/blogs/migration/blog-tags.new.json"),
  outCurrentPath: path.resolve(__dirname, "../../exports/blog_tags.current.upsert.json"),
  outReportPath: path.resolve(__dirname, "../../exports/blog-tags-report.csv"),
  newTag: "tovatech",
  currentTag: "iUltrasonic",
  includeCategories: true,
  includePostTags: true,
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...defaults };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--xml") {
      opts.xmlPath = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--manifest") {
      opts.manifestPath = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--out-new") {
      opts.outNewPath = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--out-current") {
      opts.outCurrentPath = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--report") {
      opts.outReportPath = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--new-tag") {
      opts.newTag = args[i + 1];
      i += 1;
    } else if (arg === "--current-tag") {
      opts.currentTag = args[i + 1];
      i += 1;
    } else if (arg === "--no-categories") {
      opts.includeCategories = false;
    } else if (arg === "--no-post-tags") {
      opts.includePostTags = false;
    }
  }
  return opts;
}

function stripCdata(value) {
  if (!value) return "";
  return value
    .replace(/^<!\[CDATA\[/, "")
    .replace(/\]\]>$/, "")
    .trim();
}

function decodeHtmlEntities(value) {
  if (!value) return "";
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function normalizeAscii(value) {
  return String(value || "")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[–—]/g, "-")
    .replace(/\u00a0/g, " ")
    .replace(/[^\x00-\x7F]/g, "")
    .trim();
}

function normalizeTag(value) {
  return normalizeAscii(decodeHtmlEntities(value))
    .replace(/\s+/g, " ")
    .trim();
}

function addTag(tags, tag, seen) {
  const cleaned = normalizeTag(tag);
  if (!cleaned) return;
  const key = cleaned.toLowerCase();
  if (seen.has(key)) return;
  tags.push(cleaned);
  seen.add(key);
}

function parseXmlPosts(xmlText, includeCategories, includePostTags) {
  const posts = new Map();
  const itemRe = /<item>([\s\S]*?)<\/item>/g;
  let match;
  while ((match = itemRe.exec(xmlText))) {
    const item = match[1];
    const status = extractTagValue(item, "wp:status");
    const postType = extractTagValue(item, "wp:post_type");
    if (status !== "publish" || postType !== "post") continue;
    const postId = extractTagValue(item, "wp:post_id");
    if (!postId) continue;

    const tags = [];
    const seen = new Set();
    const catRe = /<category[^>]*domain="([^"]+)"[^>]*>([\s\S]*?)<\/category>/g;
    let catMatch;
    while ((catMatch = catRe.exec(item))) {
      const domain = catMatch[1];
      const value = stripCdata(catMatch[2]);
      if (!value) continue;
      if (domain === "category" && includeCategories) {
        addTag(tags, value, seen);
      } else if (domain === "post_tag" && includePostTags) {
        addTag(tags, value, seen);
      }
    }

    posts.set(postId, tags);
  }

  return posts;
}

function extractTagValue(block, tag) {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i");
  const match = block.match(re);
  if (!match) return "";
  return stripCdata(match[1] || "");
}

function stripDomain(url) {
  if (!url) return "";
  return url.replace(/^https?:\/\/[^/]+/i, "");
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

function csvEscape(value) {
  const str = value == null ? "" : String(value);
  return `"${str.replace(/"/g, '""')}"`;
}

async function main() {
  const opts = parseArgs();
  const xml = fs.readFileSync(opts.xmlPath, "utf8");
  const manifest = JSON.parse(fs.readFileSync(opts.manifestPath, "utf8"));

  const tagsByPostId = parseXmlPosts(xml, opts.includeCategories, opts.includePostTags);
  const newTags = [];

  manifest.forEach((entry) => {
    if (!entry.post_id) return;
    const baseTags = tagsByPostId.get(entry.post_id) || [];
    const tags = [];
    const seen = new Set();
    baseTags.forEach((tag) => addTag(tags, tag, seen));
    addTag(tags, opts.newTag, seen);
    newTags.push({
      url: stripDomain(entry.url),
      title: entry.title,
      post_id: entry.post_id,
      tags,
    });
  });

  fs.writeFileSync(opts.outNewPath, JSON.stringify(newTags, null, 2));

  const existingPosts = await fetchAllPosts();
  const currentUpdates = [];
  const csvRows = [
    ["id", "title", "url", "tags_before", "tags_after", "status"].join(","),
  ];

  existingPosts.forEach((post) => {
    const tags = Array.isArray(post.tags) ? post.tags.slice() : [];
    const seen = new Set(tags.map((t) => String(t).toLowerCase()));
    const before = tags.slice();
    if (!seen.has(opts.currentTag.toLowerCase())) {
      tags.push(opts.currentTag);
      currentUpdates.push({ id: post.id, tags });
      csvRows.push(
        [
          post.id,
          csvEscape(post.title),
          csvEscape(post.url),
          csvEscape(before.join("|")),
          csvEscape(tags.join("|")),
          "queued",
        ].join(",")
      );
    } else {
      csvRows.push(
        [
          post.id,
          csvEscape(post.title),
          csvEscape(post.url),
          csvEscape(before.join("|")),
          csvEscape(before.join("|")),
          "skipped",
        ].join(",")
      );
    }
  });

  fs.writeFileSync(opts.outCurrentPath, JSON.stringify(currentUpdates, null, 2));
  fs.writeFileSync(opts.outReportPath, csvRows.join("\n"));

  console.log(`Prepared new blog tags: ${newTags.length}`);
  console.log(`Prepared current blog tag updates: ${currentUpdates.length}`);
  console.log(`New tags JSON: ${opts.outNewPath}`);
  console.log(`Current tags JSON: ${opts.outCurrentPath}`);
  console.log(`Report CSV: ${opts.outReportPath}`);
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
