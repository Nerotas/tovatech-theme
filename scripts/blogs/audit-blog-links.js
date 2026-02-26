const fs = require("fs");
const path = require("path");
const { apiRequest } = require("../bc-service");

const defaults = {
  outJson: path.resolve(__dirname, "../../exports/blog-links.internal.json"),
  outCsv: path.resolve(__dirname, "../../exports/blog-links.internal.csv"),
  limit: 250,
  tag: null,
  domains: ["tovatech.com", "www.tovatech.com"],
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
    } else if (arg === "--limit") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw > 0) opts.limit = raw;
      i += 1;
    } else if (arg === "--tag") {
      opts.tag = args[i + 1];
      i += 1;
    } else if (arg === "--domain") {
      opts.domains = opts.domains || [];
      opts.domains.push(args[i + 1]);
      i += 1;
    }
  }
  return opts;
}

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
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

function normalizeInternalUrl(raw, domains) {
  if (!raw) return null;
  const value = String(raw).trim();
  if (!value || /^(mailto:|tel:|#|javascript:)/i.test(value)) return null;

  if (value.startsWith("/")) {
    return value;
  }

  if (value.startsWith("./") || value.startsWith("../")) {
    return value;
  }

  try {
    const parsed = value.startsWith("//")
      ? new URL(`https:${value}`)
      : new URL(value);
    const host = parsed.hostname.toLowerCase();
    if (!domains.includes(host)) return null;
    return `${parsed.pathname}${parsed.search || ""}${parsed.hash || ""}`;
  } catch (err) {
    return value;
  }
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
  const domains = (opts.domains || []).map((d) => d.toLowerCase());

  const posts = await fetchAllPosts(opts.limit);
  const links = new Map();

  posts.forEach((post) => {
    if (!matchesTag(post, opts.tag)) return;
    const urls = [...extractLinks(post.body), ...extractLinks(post.summary)];
    urls.forEach((url) => {
      const normalized = normalizeInternalUrl(url, domains);
      if (!normalized) return;
      if (!links.has(normalized)) {
        links.set(normalized, {
          url: normalized,
          count: 0,
          example_url: url,
          example_post_id: post.id,
          example_title: post.title,
        });
      }
      links.get(normalized).count += 1;
    });
  });

  const rows = Array.from(links.values()).sort((a, b) => b.count - a.count);
  const csvRows = [
    ["url", "count", "example_url", "example_post_id", "example_title"].join(","),
    ...rows.map((row) =>
      [
        `"${row.url.replace(/"/g, '""')}"`,
        row.count,
        `"${String(row.example_url).replace(/"/g, '""')}"`,
        row.example_post_id,
        `"${String(row.example_title).replace(/"/g, '""')}"`,
      ].join(",")
    ),
  ];

  ensureDir(opts.outJson);
  ensureDir(opts.outCsv);
  fs.writeFileSync(opts.outJson, JSON.stringify(rows, null, 2));
  fs.writeFileSync(opts.outCsv, `${csvRows.join("\n")}\n`);

  console.log(`Found ${rows.length} unique internal links.`);
  console.log(`JSON: ${opts.outJson}`);
  console.log(`CSV: ${opts.outCsv}`);
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
