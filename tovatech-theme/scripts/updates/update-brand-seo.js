const fs = require("fs");
const path = require("path");
const { apiRequest } = require("../bc-service");

// Load .env early so BC_* is available.
try {
  require("dotenv").config({ path: path.join(__dirname, "../.env") });
} catch (e) {
  // dotenv not installed; assume env vars already set
}

function usage() {
  console.log(
    [
      "Usage:",
      "  node scripts/updates/update-brand-seo.js <jsonPath>",
      "",
      "Example:",
      "  node scripts/updates/update-brand-seo.js ./exports/brand_seo.upsert.json",
    ].join("\n")
  );
}

function loadEntries(filePath) {
  const resolved = path.isAbsolute(filePath) ? filePath : path.resolve(process.cwd(), filePath);
  if (!fs.existsSync(resolved)) {
    throw new Error(`File not found: ${resolved}`);
  }
  const raw = fs.readFileSync(resolved, "utf8");
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed)) {
    throw new Error("Input JSON must be an array of brand objects");
  }
  return parsed;
}

function buildPatch(entry) {
  const patch = {};
  if (typeof entry.page_title === "string") patch.page_title = entry.page_title;
  if (typeof entry.meta_description === "string") patch.meta_description = entry.meta_description;
  if (typeof entry.search_keywords === "string") patch.search_keywords = entry.search_keywords;
  if (Array.isArray(entry.meta_keywords)) patch.meta_keywords = entry.meta_keywords;
  return patch;
}

async function main() {
  const [, , fileArg] = process.argv;

  if (!fileArg) {
    usage();
    process.exit(1);
  }

  const entries = loadEntries(fileArg);

  for (const entry of entries) {
    const id = Number(entry.id);
    if (!Number.isFinite(id) || id <= 0) {
      console.log(`Skipping entry with invalid id: ${entry.id}`);
      continue;
    }

    const patch = buildPatch(entry);
    if (Object.keys(patch).length === 0) {
      console.log(`Skipping brand ${id}: no SEO fields provided`);
      continue;
    }

    try {
      const resp = await apiRequest("PUT", `/v3/catalog/brands/${id}`, patch);
      const updated = resp && resp.data ? resp.data : resp;
      console.log(`Updated brand ${id}${updated && updated.name ? ` (${updated.name})` : ""}`);
    } catch (err) {
      console.error(`Error updating brand ${id}:`, err.message);
      process.exit(1);
    }
  }
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
