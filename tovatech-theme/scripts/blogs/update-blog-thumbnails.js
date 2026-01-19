const fs = require("fs");
const path = require("path");
const { apiRequest } = require("../bc-service");

const defaults = {
  inPath: path.resolve(__dirname, "../../exports/blog_thumbnails.upsert.json"),
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...defaults };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--in") {
      opts.inPath = path.resolve(process.cwd(), args[i + 1]);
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
    throw new Error("Input JSON must be an array of thumbnail patches");
  }

  for (const update of updates) {
    const id = Number(update.id);
    if (!Number.isFinite(id) || id <= 0) {
      console.log(`Skipping invalid id: ${update.id}`);
      continue;
    }

    const patch = { thumbnail_path: update.thumbnail_path };
    if (!patch.thumbnail_path) {
      console.log(`Skipping ${id}: missing thumbnail_path`);
      continue;
    }

    try {
      const resp = await apiRequest("PUT", `/v2/blog/posts/${id}`, patch);
      console.log(`Updated blog ${id}${resp && resp.title ? ` (${resp.title})` : ""}`);
    } catch (err) {
      console.error(`Error updating blog ${id}:`, err.message);
      process.exit(1);
    }
  }
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
