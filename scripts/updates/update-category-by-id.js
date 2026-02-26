const fs = require("fs");
const path = require("path");
const {
  updateCategory,
  getCategoryTreeIdForChannel,
  getCategoryTreeCategories,
  collectCategoryIdsFromTreeNodes,
} = require("../bc-service");

// Load .env early so BC_CHANNEL_ID is available before we branch logic.
try {
  require("dotenv").config({ path: path.join(__dirname, "../.env") });
} catch (e) {
  // dotenv not installed; assume env vars already set
}

function usage() {
  console.log(
    [
      "Usage:",
      "  node scripts/update-category-by-id.js <ID> <patch>",
      "",
      "Where <patch> is either:",
      "  - Inline JSON (wrap in single quotes)",
      "      node scripts/update-category-by-id.js 25 '{\"description\":\"<p>Hi</p>\"}'",
      "  - A path to a JSON file",
      "      node scripts/update-category-by-id.js 25 ./exports/category-patch.json",
    ].join("\n")
  );
}

function readPatchArg(arg) {
  if (!arg) return null;

  const trimmed = String(arg).trim();

  // Inline JSON
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
    return JSON.parse(trimmed);
  }

  // File path
  const resolved = path.isAbsolute(trimmed) ? trimmed : path.resolve(process.cwd(), trimmed);
  if (!fs.existsSync(resolved)) {
    throw new Error(`Patch file not found: ${resolved}`);
  }
  const contents = fs.readFileSync(resolved, "utf8");
  return JSON.parse(contents);
}

async function main() {
  const [, , idArg, patchArg] = process.argv;

  if (!idArg || !patchArg) {
    usage();
    process.exit(1);
  }

  const id = Number(idArg);
  if (!Number.isFinite(id) || id <= 0) {
    throw new Error(`Invalid ID: ${idArg}`);
  }

  // If a channel is configured, only allow updates to categories that are in that channel's tree.
  const channelId = process.env.BC_CHANNEL_ID ? Number(process.env.BC_CHANNEL_ID) : null;
  if (channelId) {
    const treeId = await getCategoryTreeIdForChannel(channelId);
    const treeCats = await getCategoryTreeCategories(treeId);
    const allowedIds = new Set(collectCategoryIdsFromTreeNodes(treeCats));
    if (!allowedIds.has(id)) {
      console.error(
        `Refusing to update category ${id}: not found in channel ${channelId} category tree (tree_id=${treeId})`
      );
      process.exit(1);
    }
  }

  let patch;
  try {
    patch = readPatchArg(patchArg);
  } catch (err) {
    console.error("Error parsing patch:", err.message);
    process.exit(1);
  }

  if (!patch || typeof patch !== "object") {
    console.error("Patch must be a JSON object");
    process.exit(1);
  }

  try {
    const resp = await updateCategory(id, patch);
    console.log(JSON.stringify(resp, null, 2));
  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}
