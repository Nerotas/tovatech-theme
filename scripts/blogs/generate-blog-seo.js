const fs = require("fs");
const path = require("path");
const { apiRequest } = require("../bc-service");

const defaults = {
  outJson: path.resolve(__dirname, "../../exports/blog_seo.upsert.json"),
  outCsv: path.resolve(__dirname, "../../exports/blog-seo-report.csv"),
  maxDescription: 155,
  maxKeywords: 10,
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...defaults };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--out") {
      opts.outJson = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--csv") {
      opts.outCsv = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--max-description") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw > 0) opts.maxDescription = raw;
      i += 1;
    } else if (arg === "--max-keywords") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw > 0) opts.maxKeywords = raw;
      i += 1;
    }
  }
  return opts;
}

function stripHtml(value) {
  return String(value || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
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

function truncateAtWord(value, maxLen) {
  if (value.length <= maxLen) return value;
  const sliced = value.slice(0, maxLen);
  const trimmed = sliced.replace(/\s+\S*$/, "").trim();
  return trimmed.length >= 80 ? trimmed : sliced.trim();
}

function buildMetaDescription(post, maxLen) {
  const summary = stripHtml(post.summary || "");
  const body = stripHtml(post.body || "");
  const source = summary || body || post.title || "";
  const normalized = normalizeAscii(source);
  return truncateAtWord(normalized, maxLen);
}

function buildKeywords(post, maxKeywords) {
  const tags = Array.isArray(post.tags) ? post.tags : [];
  const keywords = [];

  tags.forEach((tag) => {
    const cleaned = normalizeAscii(stripHtml(tag));
    if (cleaned && !keywords.includes(cleaned)) keywords.push(cleaned);
  });

  if (keywords.length < maxKeywords) {
    const stopwords = new Set([
      "the",
      "and",
      "or",
      "for",
      "with",
      "from",
      "your",
      "our",
      "how",
      "why",
      "what",
      "best",
      "guide",
      "tips",
      "to",
      "in",
      "on",
      "of",
      "a",
      "an",
      "is",
      "are",
      "by",
      "using",
      "use",
      "using",
    ]);
    const titleTokens = normalizeAscii(post.title || "")
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((word) => word.length >= 3 && !stopwords.has(word));

    titleTokens.forEach((word) => {
      if (keywords.length >= maxKeywords) return;
      if (!keywords.includes(word)) keywords.push(word);
    });
  }

  return keywords.slice(0, maxKeywords).join(", ");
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
  const posts = await fetchAllPosts();

  const updates = [];
  const csvRows = [
    ["id", "title", "url", "meta_description", "meta_keywords", "updated_fields"].join(","),
  ];

  posts.forEach((post) => {
    const missingDescription = !post.meta_description || String(post.meta_description).trim() === "";
    const missingKeywords = !post.meta_keywords || String(post.meta_keywords).trim() === "";

    if (!missingDescription && !missingKeywords) return;

    const patch = { id: post.id };
    const updatedFields = [];

    if (missingDescription) {
      patch.meta_description = buildMetaDescription(post, opts.maxDescription);
      updatedFields.push("meta_description");
    }
    if (missingKeywords) {
      patch.meta_keywords = buildKeywords(post, opts.maxKeywords);
      updatedFields.push("meta_keywords");
    }

    updates.push(patch);

    csvRows.push(
      [
        post.id,
        csvEscape(post.title),
        csvEscape(post.url),
        csvEscape(patch.meta_description || post.meta_description || ""),
        csvEscape(patch.meta_keywords || post.meta_keywords || ""),
        csvEscape(updatedFields.join("|")),
      ].join(",")
    );
  });

  fs.writeFileSync(opts.outJson, JSON.stringify(updates, null, 2));
  fs.writeFileSync(opts.outCsv, csvRows.join("\n"));

  console.log(`Prepared ${updates.length} blog SEO updates.`);
  console.log(`JSON: ${opts.outJson}`);
  console.log(`CSV: ${opts.outCsv}`);
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
