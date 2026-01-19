const fs = require("fs");
const path = require("path");
const { apiRequest } = require("../bc-service");

const defaults = {
  inPath: path.resolve(__dirname, "../../exports/blog_tags.current.upsert.json"),
  limit: null,
  offset: 0,
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...defaults };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--in") {
      opts.inPath = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--limit") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw > 0) opts.limit = raw;
      i += 1;
    } else if (arg === "--offset") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw >= 0) opts.offset = raw;
      i += 1;
    }
  }
  return opts;
}

async function main() {
  const opts = parseArgs();
  if (!fs.existsSync(opts.inPath)) {
    throw new Error(`Input not found: ${opts.inPath}`);
  }

  const updates = JSON.parse(fs.readFileSync(opts.inPath, "utf8"));
  if (!Array.isArray(updates)) {
    throw new Error("Input JSON must be an array of tag patches");
  }

  let filtered = updates;
  if (opts.offset) filtered = filtered.slice(opts.offset);
  if (opts.limit) filtered = filtered.slice(0, opts.limit);

  if (filtered.length === 0) {
    console.log("No updates to apply with the current offset/limit.");
    return;
  }

  for (const update of filtered) {
    const id = Number(update.id);
    if (!Number.isFinite(id) || id <= 0) {
      console.log(`Skipping invalid id: ${update.id}`);
      continue;
    }
    if (!Array.isArray(update.tags) || update.tags.length === 0) {
      console.log(`Skipping ${id}: missing tags`);
      continue;
    }
    try {
      const resp = await apiRequest("PUT", `/v2/blog/posts/${id}`, { tags: update.tags });
      console.log(`Updated blog ${id}${resp && resp.title ? ` (${resp.title})` : ""}`);
    } catch (err) {
      console.error(`Error updating blog ${id}:`, err.message);
      process.exit(1);
    }
  }

  console.log(`Updated ${filtered.length} blog posts.`);
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
