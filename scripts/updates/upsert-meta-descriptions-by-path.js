#!/usr/bin/env node

/**
 * Upsert meta descriptions by URL path from a CSV file.
 *
 * Input CSV columns expected:
 * - path
 * - proposed_meta
 *
 * Resolution order by path:
 * 1) Catalog category (v3)
 * 2) Content page (v3)
 * 3) Legacy page (v2)
 *
 * Usage:
 *   node scripts/updates/upsert-meta-descriptions-by-path.js --file ./exports/meta-description-improvements-2026-02-24.csv --dry-run
 *   node scripts/updates/upsert-meta-descriptions-by-path.js --file ./exports/meta-description-improvements-2026-02-24.csv
 */

const fs = require("fs");
const path = require("path");
const {
  getAllCategories,
  getAllContentPages,
  getAllPages,
  getCategoryTreeIdForChannel,
  getCategoryTreeCategories,
  getCategoryById,
  apiRequest,
  updateCategory,
  updateContentPage,
  updatePage,
} = require("../bc-service");

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = {
    file: "./exports/meta-description-improvements-2026-02-24.csv",
    mappingFile: "./exports/live-vs-local-seo-aeo-comparison-2026-02-24.csv",
    dryRun: false,
    concurrency: 6,
    report: null,
  };

  for (let i = 0; i < args.length; i += 1) {
    const a = args[i];
    if (a === "--file") {
      opts.file = args[i + 1];
      i += 1;
    } else if (a === "--mapping-file") {
      opts.mappingFile = args[i + 1];
      i += 1;
    } else if (a === "--dry-run") {
      opts.dryRun = true;
    } else if (a === "--concurrency") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n > 0) opts.concurrency = Math.max(1, Math.floor(n));
      i += 1;
    } else if (a === "--report") {
      opts.report = args[i + 1];
      i += 1;
    }
  }

  return opts;
}

function normalizePath(raw) {
  let p = String(raw || "").trim();
  if (!p) return "/";
  if (!p.startsWith("/")) p = `/${p}`;
  p = p.replace(/\/{2,}/g, "/");
  if (p.length > 1 && !p.endsWith("/")) p += "/";
  return p;
}

function parseCsvLine(line) {
  const out = [];
  let cur = "";
  let q = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (q) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i += 1;
      } else if (ch === '"') {
        q = false;
      } else {
        cur += ch;
      }
    } else if (ch === ",") {
      out.push(cur);
      cur = "";
    } else if (ch === '"') {
      q = true;
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

function parseCsv(text) {
  const lines = text.split(/\r?\n/).filter((l) => l.trim() !== "");
  if (!lines.length) return [];
  const headers = parseCsvLine(lines[0]).map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const vals = parseCsvLine(line);
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = vals[i] ?? "";
    });
    return obj;
  });
}

function csvEscape(v) {
  const s = String(v == null ? "" : v);
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function toCsv(rows) {
  if (!rows.length) return "";
  const headers = Object.keys(rows[0]);
  const out = [headers.join(",")];
  for (const row of rows) {
    out.push(headers.map((h) => csvEscape(row[h])).join(","));
  }
  return out.join("\n");
}

async function asyncPool(concurrency, items, mapper) {
  const results = new Array(items.length);
  let idx = 0;
  async function worker() {
    // eslint-disable-next-line no-constant-condition
    while (true) {
      const current = idx;
      idx += 1;
      if (current >= items.length) return;
      // eslint-disable-next-line no-await-in-loop
      results[current] = await mapper(items[current], current);
    }
  }
  const workers = [];
  const n = Math.min(concurrency, items.length);
  for (let i = 0; i < n; i += 1) workers.push(worker());
  await Promise.all(workers);
  return results;
}

function buildLookupMap(items, urlExtractor) {
  const m = new Map();
  for (const item of items) {
    const raw = urlExtractor(item);
    if (!raw) continue;
    const n = normalizePath(raw);
    if (!m.has(n)) m.set(n, []);
    m.get(n).push(item);
  }
  return m;
}

async function getAllBrands(limit = 250) {
  let page = 1;
  const items = [];
  while (true) {
    const resp = await apiRequest("GET", `/v3/catalog/brands?page=${page}&limit=${limit}`);
    const chunk = resp && resp.data ? resp.data : [];
    if (!chunk.length) break;
    items.push(...chunk);
    if (chunk.length < limit) break;
    page += 1;
  }
  return items;
}

function flattenTreeNodes(nodes) {
  const out = [];
  (function walk(list) {
    if (!Array.isArray(list)) return;
    for (const node of list) {
      if (node && typeof node === "object") out.push(node);
      if (node && Array.isArray(node.children) && node.children.length) {
        walk(node.children);
      }
    }
  })(nodes);
  return out;
}

function loadPathMapping(csvPath) {
  if (!csvPath || !fs.existsSync(csvPath)) return new Map();
  const rows = parseCsv(fs.readFileSync(csvPath, "utf8"));
  const m = new Map();
  for (const r of rows) {
    const from = normalizePath(r.path);
    const to = normalizePath(r.live_matched_path || "");
    if (!from || !to || from === "/" || to === "/") continue;
    if (!m.has(from)) m.set(from, to);
  }
  return m;
}

async function main() {
  const opts = parseArgs();
  const csvPath = path.resolve(process.cwd(), opts.file);
  if (!fs.existsSync(csvPath)) {
    throw new Error(`Input file not found: ${csvPath}`);
  }

  const rows = parseCsv(fs.readFileSync(csvPath, "utf8"));
  if (!rows.length) {
    console.log("No rows found in input CSV.");
    return;
  }

  const planned = rows
    .map((r) => ({
      path: normalizePath(r.path),
      proposed_meta: String(r.proposed_meta || "").trim(),
      current_meta_csv: String(r.current_meta || "").trim(),
    }))
    .filter((r) => r.path && r.proposed_meta);

  const dedupMap = new Map();
  for (const row of planned) dedupMap.set(row.path, row);
  const unique = [...dedupMap.values()];

  const mappingPath = opts.mappingFile
    ? path.resolve(process.cwd(), opts.mappingFile)
    : null;
  const pathMapping = loadPathMapping(mappingPath);

  console.log(`Loaded ${rows.length} CSV rows; ${unique.length} unique path updates.`);
  if (pathMapping.size) {
    console.log(`Loaded ${pathMapping.size} fallback path mappings from ${mappingPath}`);
  }
  console.log("Fetching entities from BigCommerce...");

  const [categories, contentPages, legacyPages] = await Promise.all([
    getAllCategories(),
    getAllContentPages(),
    getAllPages(),
  ]);
  const brands = await getAllBrands();

  // Load channel-tree categories (with nested children) to resolve channel-specific URLs.
  const channelIdRaw = process.env.BC_CHANNEL_ID;
  const channelId = Number(channelIdRaw);
  let channelTreeUrlMap = new Map();
  if (Number.isFinite(channelId)) {
    const treeId = await getCategoryTreeIdForChannel(channelId);
    const treeNodes = await getCategoryTreeCategories(treeId);
    const flatTree = flattenTreeNodes(treeNodes);
    const treeIds = [...new Set(flatTree.map((n) => Number(n.id)).filter((id) => Number.isFinite(id)))];

    const idToCategory = new Map();
    await asyncPool(8, treeIds, async (id) => {
      try {
        const cat = await getCategoryById(id);
        if (cat) idToCategory.set(Number(id), cat);
      } catch (err) {
        // Ignore missing categories; fallback lookup maps may still resolve.
      }
      return null;
    });

    channelTreeUrlMap = new Map();
    for (const node of flatTree) {
      const nPath = normalizePath(node && node.url);
      if (!nPath) continue;
      const idNum = Number(node.id);
      const full = idToCategory.get(idNum);
      const entry = {
        id: idNum,
        name: (full && full.name) || node.name || "",
        current_meta_live: String((full && full.meta_description) || "").trim(),
      };
      if (!channelTreeUrlMap.has(nPath)) channelTreeUrlMap.set(nPath, []);
      channelTreeUrlMap.get(nPath).push(entry);
    }

    console.log(
      `Loaded channel tree ${treeId} for channel ${channelId}: ${flatTree.length} nodes, ${channelTreeUrlMap.size} URL paths.`,
    );
  }

  const categoryMap = buildLookupMap(categories, (c) => c && c.custom_url && c.custom_url.url);
  const contentMap = buildLookupMap(contentPages, (p) => p && p.url);
  const legacyMap = buildLookupMap(legacyPages, (p) => p && p.url);
  const brandMap = buildLookupMap(brands, (b) => b && b.custom_url && b.custom_url.url);

  const work = unique.map((row) => {
    const candidatePaths = [row.path];
    const mapped = pathMapping.get(row.path);
    if (mapped && mapped !== row.path) candidatePaths.push(mapped);

    for (const candidatePath of candidatePaths) {
      const treeCats = channelTreeUrlMap.get(candidatePath) || [];
      const cat = categoryMap.get(candidatePath) || [];
      const cpage = contentMap.get(candidatePath) || [];
      const lpage = legacyMap.get(candidatePath) || [];
      const bpage = brandMap.get(candidatePath) || [];

      if (treeCats.length) {
        const target = treeCats[0];
        return {
          ...row,
          matched_path: candidatePath,
          matched_by: candidatePath === row.path ? "direct_channel_tree" : "fallback_live_path_channel_tree",
          entity_type: "category",
          id: Number(target.id),
          name: target.name || "",
          current_meta_live: String(target.current_meta_live || "").trim(),
        };
      }
      if (cat.length) {
        const target = cat[0];
        return {
          ...row,
          matched_path: candidatePath,
          matched_by: candidatePath === row.path ? "direct" : "fallback_live_path",
          entity_type: "category",
          id: Number(target.id),
          name: target.name || "",
          current_meta_live: String(target.meta_description || "").trim(),
        };
      }
      if (cpage.length) {
        const target = cpage[0];
        return {
          ...row,
          matched_path: candidatePath,
          matched_by: candidatePath === row.path ? "direct" : "fallback_live_path",
          entity_type: "content_page_v3",
          id: Number(target.id),
          name: target.name || "",
          current_meta_live: String(target.meta_description || "").trim(),
        };
      }
      if (lpage.length) {
        const target = lpage[0];
        return {
          ...row,
          matched_path: candidatePath,
          matched_by: candidatePath === row.path ? "direct" : "fallback_live_path",
          entity_type: "page_v2",
          id: Number(target.id),
          name: target.name || "",
          current_meta_live: String(target.meta_description || "").trim(),
        };
      }
      if (bpage.length) {
        const target = bpage[0];
        return {
          ...row,
          matched_path: candidatePath,
          matched_by: candidatePath === row.path ? "direct" : "fallback_live_path",
          entity_type: "brand",
          id: Number(target.id),
          name: target.name || "",
          current_meta_live: String(target.meta_description || "").trim(),
        };
      }
    }

    return {
      ...row,
      matched_path: "",
      matched_by: "",
      entity_type: "not_found",
      id: null,
      name: "",
      current_meta_live: "",
    };
  });

  const actionable = work.filter((w) => w.entity_type !== "not_found");
  const notFound = work.filter((w) => w.entity_type === "not_found");
  const unchanged = actionable.filter((w) => w.current_meta_live === w.proposed_meta);
  const toUpdate = actionable.filter((w) => w.current_meta_live !== w.proposed_meta);

  const resolvedViaFallback = actionable.filter((w) => w.matched_by === "fallback_live_path").length;

  console.log(`Resolved: ${actionable.length}/${work.length}`);
  console.log(`Resolved via fallback live path mapping: ${resolvedViaFallback}`);
  console.log(`Not found: ${notFound.length}`);
  console.log(`Unchanged (already matching): ${unchanged.length}`);
  console.log(`To update: ${toUpdate.length}`);

  const results = await asyncPool(opts.concurrency, toUpdate, async (item) => {
    if (opts.dryRun) {
      return {
        ...item,
        ok: true,
        dry_run: true,
        status: "would_update",
      };
    }

    try {
      if (item.entity_type === "category") {
        await updateCategory(item.id, { meta_description: item.proposed_meta });
      } else if (item.entity_type === "content_page_v3") {
        await updateContentPage(item.id, { meta_description: item.proposed_meta });
      } else if (item.entity_type === "page_v2") {
        await updatePage(item.id, { meta_description: item.proposed_meta });
      } else if (item.entity_type === "brand") {
        await apiRequest("PUT", `/v3/catalog/brands/${item.id}`, {
          meta_description: item.proposed_meta,
        });
      } else {
        throw new Error(`Unsupported entity type: ${item.entity_type}`);
      }
      return {
        ...item,
        ok: true,
        dry_run: false,
        status: "updated",
      };
    } catch (err) {
      return {
        ...item,
        ok: false,
        dry_run: false,
        status: "failed",
        error: err.message || String(err),
      };
    }
  });

  const failed = results.filter((r) => !r.ok);

  const reportRows = [
    ...results.map((r) => ({
      path: r.path,
      matched_path: r.matched_path || "",
      matched_by: r.matched_by || "",
      entity_type: r.entity_type,
      id: r.id,
      name: r.name,
      status: r.status,
      dry_run: r.dry_run ? "yes" : "no",
      current_meta_live: r.current_meta_live,
      proposed_meta: r.proposed_meta,
      error: r.error || "",
    })),
    ...unchanged.map((r) => ({
      path: r.path,
      matched_path: r.matched_path || "",
      matched_by: r.matched_by || "",
      entity_type: r.entity_type,
      id: r.id,
      name: r.name,
      status: "unchanged",
      dry_run: opts.dryRun ? "yes" : "no",
      current_meta_live: r.current_meta_live,
      proposed_meta: r.proposed_meta,
      error: "",
    })),
    ...notFound.map((r) => ({
      path: r.path,
      matched_path: "",
      matched_by: "",
      entity_type: "not_found",
      id: "",
      name: "",
      status: "not_found",
      dry_run: opts.dryRun ? "yes" : "no",
      current_meta_live: "",
      proposed_meta: r.proposed_meta,
      error: "",
    })),
  ].sort((a, b) => String(a.path).localeCompare(String(b.path)));

  const reportPath = opts.report
    ? path.resolve(process.cwd(), opts.report)
    : path.resolve(process.cwd(), "./exports/meta-description-upsert-results-2026-02-24.csv");
  fs.mkdirSync(path.dirname(reportPath), { recursive: true });
  fs.writeFileSync(reportPath, toCsv(reportRows));

  console.log(
    `${opts.dryRun ? "Dry run complete" : "Update complete"}: ${results.length - failed.length}/${results.length} ${opts.dryRun ? "would update" : "updated"}.`,
  );
  console.log(`Report written: ${reportPath}`);

  if (notFound.length) {
    console.log("Not found paths:");
    for (const r of notFound) console.log(`- ${r.path}`);
  }

  if (failed.length) {
    console.error("Failures:");
    for (const r of failed) {
      console.error(`- ${r.path} (${r.entity_type}:${r.id}): ${r.error}`);
    }
    process.exit(2);
  }
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
