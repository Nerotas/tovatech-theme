const fs = require("fs");
const path = require("path");
const { apiRequest } = require("../bc-service");

const defaults = {
  outJson: path.resolve(__dirname, "../../exports/blog-posts.json"),
  outCsv: path.resolve(__dirname, "../../exports/blog-posts.csv"),
  limit: 250,
  includeBody: false,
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
    } else if (arg === "--include-body") {
      opts.includeBody = true;
    }
  }

  return opts;
}

function ensureDir(filePath) {
  const dir = path.dirname(filePath);
  fs.mkdirSync(dir, { recursive: true });
}

function csvEscape(value) {
  const str = value == null ? "" : String(value);
  return `"${str.replace(/"/g, '""')}"`;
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

  ensureDir(opts.outJson);
  ensureDir(opts.outCsv);

  const jsonOut = opts.includeBody
    ? posts
    : posts.map((post) => {
        const copy = { ...post };
        delete copy.body;
        delete copy.summary;
        return copy;
      });

  fs.writeFileSync(opts.outJson, JSON.stringify(jsonOut, null, 2));

  const csvRows = [
    [
      "id",
      "title",
      "url",
      "preview_url",
      "author",
      "is_published",
      "published_date",
      "updated_date",
      "meta_keywords",
      "meta_description",
      "tags",
    ].join(","),
  ];

  posts.forEach((post) => {
    const tags = Array.isArray(post.tags) ? post.tags.join("|") : post.tags || "";
    csvRows.push(
      [
        post.id,
        csvEscape(post.title),
        csvEscape(post.url),
        csvEscape(post.preview_url),
        csvEscape(post.author),
        post.is_published,
        csvEscape(post.published_date),
        csvEscape(post.updated_date),
        csvEscape(post.meta_keywords),
        csvEscape(post.meta_description),
        csvEscape(tags),
      ].join(",")
    );
  });

  fs.writeFileSync(opts.outCsv, csvRows.join("\n"));

  console.log(`Exported ${posts.length} blog posts.`);
  console.log(`JSON: ${opts.outJson}`);
  console.log(`CSV: ${opts.outCsv}`);
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
