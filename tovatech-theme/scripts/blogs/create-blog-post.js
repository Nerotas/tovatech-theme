const fs = require("fs");
const path = require("path");
const { apiRequest } = require("../bc-service");

const defaults = {
  title: "URL Path Test Blog Post",
  url: "",
  author: "Tovatech",
  bodyFile: null,
  tags: null,
  body: "<p>Test blog post to validate custom URL paths.</p>",
  summary: "",
  metaDescription: "",
  metaKeywords: "",
  isPublished: false,
  publishedDate: null,
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...defaults };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--title") {
      opts.title = args[i + 1];
      i += 1;
    } else if (arg === "--url") {
      opts.url = args[i + 1];
      i += 1;
    } else if (arg === "--author") {
      opts.author = args[i + 1];
      i += 1;
    } else if (arg === "--body-file") {
      opts.bodyFile = args[i + 1];
      i += 1;
    } else if (arg === "--summary") {
      opts.summary = args[i + 1];
      i += 1;
    } else if (arg === "--tags") {
      opts.tags = args[i + 1];
      i += 1;
    } else if (arg === "--meta-description") {
      opts.metaDescription = args[i + 1];
      i += 1;
    } else if (arg === "--meta-keywords") {
      opts.metaKeywords = args[i + 1];
      i += 1;
    } else if (arg === "--published") {
      opts.isPublished = true;
    } else if (arg === "--published-date") {
      opts.publishedDate = args[i + 1];
      i += 1;
    }
  }
  return opts;
}

function loadBody(bodyFile, fallback) {
  if (!bodyFile) return fallback;
  const resolved = path.isAbsolute(bodyFile) ? bodyFile : path.resolve(process.cwd(), bodyFile);
  if (!fs.existsSync(resolved)) {
    throw new Error(`Body file not found: ${resolved}`);
  }
  return fs.readFileSync(resolved, "utf8");
}

async function main() {
  const opts = parseArgs();
  const body = loadBody(opts.bodyFile, opts.body);

  const payload = {
    title: opts.title,
    body,
    author: opts.author,
    is_published: opts.isPublished,
  };

  if (opts.summary) payload.summary = opts.summary;
  if (opts.metaDescription) payload.meta_description = opts.metaDescription;
  if (opts.metaKeywords) payload.meta_keywords = opts.metaKeywords;
  if (opts.url) payload.url = opts.url;
  if (opts.publishedDate) payload.published_date = opts.publishedDate;
  if (opts.tags) {
    const tags = opts.tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
    if (tags.length > 0) payload.tags = tags;
  }

  const resp = await apiRequest("POST", "/v2/blog/posts", payload);
  console.log(JSON.stringify(resp, null, 2));
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
