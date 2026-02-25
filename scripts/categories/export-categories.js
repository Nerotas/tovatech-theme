const fs = require("fs");
const path = require("path");
const {
  getAllCategories,
  getCategoryById,
  getCategoryTreeIdForChannel,
  getCategoryTreeCategories,
  collectCategoryIdsFromTreeNodes,
} = require("../bc-service");

// Load .env early so BC_CHANNEL_ID is available before we branch logic.
try {
  require("dotenv").config({ path: path.join(__dirname, "../../.env") });
} catch (e) {
  // dotenv not installed; assume env vars already set
}

function safeTimestamp() {
  // 2026-01-06T14-03-22Z
  return new Date().toISOString().replace(/[:.]/g, "-");
}

async function main() {
  try {
    const channelId = process.env.BC_CHANNEL_ID ? Number(process.env.BC_CHANNEL_ID) : null;

    async function fetchCategoryDetailsByIds(ids, batchSize = 10) {
      const results = [];
      for (let i = 0; i < ids.length; i += batchSize) {
        const batch = ids.slice(i, i + batchSize);
        const chunk = await Promise.all(batch.map((id) => getCategoryById(id)));
        results.push(...chunk);
      }
      return results;
    }

    let payload;
    if (channelId) {
      console.log(`Fetching category tree for channel ${channelId}...`);
      const treeId = await getCategoryTreeIdForChannel(channelId);
      const treeCategories = await getCategoryTreeCategories(treeId);

      const idList = collectCategoryIdsFromTreeNodes(treeCategories).sort((a, b) => a - b);
      console.log(
        `Fetched ${idList.length} categories from channel tree (tree_id=${treeId})`
      );

      // Export full category objects by ID. The list endpoint `/v3/catalog/categories`
      // does not return categories from non-default catalog trees.
      const categories = await fetchCategoryDetailsByIds(idList);

      // Sort by parent then sort_order then name for stable diffs
      categories.sort((a, b) => {
        const ap = a.parent_id ?? 0;
        const bp = b.parent_id ?? 0;
        if (ap !== bp) return ap - bp;
        const aso = a.sort_order ?? 0;
        const bso = b.sort_order ?? 0;
        if (aso !== bso) return aso - bso;
        return String(a.name || "").localeCompare(String(b.name || ""));
      });

      payload = {
        exported_at: new Date().toISOString(),
        channel_id: channelId,
        category_tree_id: treeId,
        data: categories,
      };
    } else {
      console.log("Fetching all categories from BigCommerce...");
      const categories = await getAllCategories();
      console.log(`Fetched ${categories.length} categories`);

      categories.sort((a, b) => {
        const ap = a.parent_id ?? 0;
        const bp = b.parent_id ?? 0;
        if (ap !== bp) return ap - bp;
        const aso = a.sort_order ?? 0;
        const bso = b.sort_order ?? 0;
        if (aso !== bso) return aso - bso;
        return String(a.name || "").localeCompare(String(b.name || ""));
      });

      payload = {
        exported_at: new Date().toISOString(),
        channel_id: null,
        category_tree_id: null,
        data: categories,
      };
    }

    const outputDir = path.join(__dirname, "../../exports");
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const stamp = safeTimestamp();
    const channelSuffix = payload.channel_id ? `channel-${payload.channel_id}-` : "";
    const outPath = path.join(outputDir, `categories-${channelSuffix}${stamp}.json`);
    fs.writeFileSync(outPath, JSON.stringify(payload, null, 2));

    console.log(`Saved: ${outPath}`);
  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}
