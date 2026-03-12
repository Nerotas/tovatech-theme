#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const {
  apiRequest,
  getAllCategories,
  getCategoryById,
  getCategoryTreeIdForChannel,
  getCategoryTreeCategories,
} = require("../bc-service");

const repoRoot = path.resolve(__dirname, "../..");

const HOME_WIDGETS = [
  {
    label: "home:landing-page",
    templateFile: "pages/home",
    widgetUuid: "4034c60c-5d31-4505-9717-aa051e4a9ce6",
    file: path.resolve(repoRoot, "sandbox-for-page-builder/landing-page.html"),
  },
  {
    label: "home:landingpage-graphic",
    templateFile: "pages/home",
    widgetUuid: "29259cd8-3842-41d4-bc54-4c90de6bf4ed",
    file: path.resolve(repoRoot, "sandbox-for-page-builder/landingpage-graphic.html"),
  },
];

// Some legacy/renamed category routes do not resolve cleanly via catalog category URL lookup.
// Pin these header files to known category-page widget UUIDs so batch sync stays deterministic.
const CATEGORY_HEADER_WIDGET_OVERRIDES = {
  // Legacy sandbox header file with no matching live category URL.
  // Skip in batch mode to avoid ambiguous template scans.
  "beakers": { skipBatch: true },
  "beaker-kits": { widgetUuid: "594215a4-3cbb-4d98-ad74-48c347cd69c4" },
  "cleaning-with-flammable-solvents": { widgetUuid: "f4cc876a-f66f-4ac0-935c-31eea016551b" },
  "elmasolvex": { widgetUuid: "a05b89fa-409d-4d61-b8c4-314db2ceb118" },
  "sol-xp": {
    widgetUuid: "f7f842b5-5d2c-4125-bc5d-e0944eaccea9",
    categoryUrl: "/flammable-solvent-cleaning/sol-xp/",
  },
  // Line pages are pinned to the active Tovatech channel widgets.
  "elmasonic-e-plus": { widgetUuid: "5848de02-4ebc-4f02-8f9e-5ae3a5741989" },
  "elmasonic-p": { widgetUuid: "7fa60fa2-703e-4204-ad6d-c7c0ef01ce4b" },
  "elmasonic-select": { widgetUuid: "d6db2f73-b63d-4321-be64-eacb14b23520" },
  "elmasonic-sieve-cleaners": { widgetUuid: "9ce8879f-3e16-4a85-9aa9-95697a2644f8" },
  "elmasonic-xtra": { widgetUuid: "5ee01741-2259-4400-bebf-291dfeb7ac2b" },
  "elmasonic-xtra-tt": { widgetUuid: "63dd1bd0-34d4-45f2-be48-1fa1f5303cfc" },
  "elmasonic-xtra-st": { widgetUuid: "774651e5-cd52-45a9-ace0-52e5fc881a1b" },
  // The active channel renders this page via a custom category template.
  "ultrasonic-cleaners": {
    widgetUuid: "c8132cf2-656a-423b-977f-c5b652ce0d17",
    templateFile: "pages/custom/category/ultrasonic-cleaners",
    categoryUrl: "/ultrasonic-cleaners/",
  },
  // These headers are represented by legacy standalone HTML widgets that are
  // not reliably discoverable from slug-based category URL matching.
  // Pinning widget UUIDs keeps batch sync deterministic.
  "lids": { widgetUuid: "df11066e-59d9-42d9-ba98-7095dcb74591" },
  "moisture-analyzers": { widgetUuid: "2bcad3af-5376-46a3-99c8-0a8b17320bf5" },
  "solid-pans-and-tubs": { widgetUuid: "656c5c82-c1b6-4695-8dde-91c1316209a8" },
  "sonicator": { widgetUuid: "c85f3f45-08e7-4886-9466-40d0d5706f38" },
  "steam-jet-cleaners": { widgetUuid: "d65500fb-0b4c-44a2-8c8a-1b37fc20942e" },
  "ultrasonic-cleaning-solutions": { widgetUuid: "7dbeaa8f-29b7-481e-8fbb-5f0db505bb02" },
};

const defaults = {
  headersDir: path.resolve(repoRoot, "sandbox-for-page-builder/category-hero-headers"),
  brandsDir: path.resolve(repoRoot, "sandbox-for-page-builder/brands"),
  templateFile: "pages/category",
  region: null,
  dryRun: true,
  mode: "pull",
  categoryUrl: null,
  categoryId: null,
  widgetUuid: null,
  file: null,
  matchFile: null,
  writeAll: false,
  force: false,
  createMissing: false,
  batchMode: null,
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...defaults };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--headers-dir") {
      opts.headersDir = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--brands-dir") {
      opts.brandsDir = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--template-file") {
      opts.templateFile = args[i + 1];
      i += 1;
    } else if (arg === "--region") {
      opts.region = args[i + 1];
      i += 1;
    } else if (arg === "--category-url") {
      opts.categoryUrl = args[i + 1];
      i += 1;
    } else if (arg === "--category-id") {
      opts.categoryId = Number(args[i + 1]);
      i += 1;
    } else if (arg === "--widget-uuid") {
      opts.widgetUuid = args[i + 1];
      i += 1;
    } else if (arg === "--file") {
      opts.file = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--match-file") {
      opts.matchFile = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--pull") {
      opts.mode = "pull";
    } else if (arg === "--push") {
      opts.mode = "push";
    } else if (arg === "--apply") {
      opts.dryRun = false;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    } else if (arg === "--all") {
      opts.writeAll = true;
    } else if (arg === "--force") {
      opts.force = true;
    } else if (arg === "--create-missing") {
      opts.createMissing = true;
    } else if (arg === "--no-create-missing") {
      opts.createMissing = false;
    } else if (arg === "--headers") {
      opts.batchMode = "headers";
      opts.mode = "push";
      opts.createMissing = true;
      opts.region = "category_below_header";
    } else if (arg === "--home") {
      opts.batchMode = "home";
      opts.mode = "push";
    } else if (arg === "--brands") {
      opts.batchMode = "brands";
      opts.mode = "push";
      opts.templateFile = "pages/brand";
      opts.region = "brand_below_header";
      opts.createMissing = false;
    }
  }
  return opts;
}

function normalizeUrl(value) {
  if (!value) return "";
  let url = String(value).trim();
  if (!url) return "";
  if (/^https?:\/\//i.test(url)) {
    try {
      url = new URL(url).pathname;
    } catch (e) {
      // fall through
    }
  }
  if (!url.startsWith("/")) url = `/${url}`;
  if (!url.endsWith("/")) url = `${url}/`;
  return url;
}

function slugFromUrl(url) {
  const normalized = normalizeUrl(url);
  return normalized.replace(/^\/|\/$/g, "").toLowerCase();
}

function normalizeHtml(html) {
  return String(html || "")
    .replace(/\r\n/g, "\n")
    .replace(/\s+/g, "")
    .trim();
}

function normalizeCompare(html) {
  return String(html || "")
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.replace(/\s+$/g, ""))
    .join("\n")
    .trim();
}

function getWidgetConfig(widget) {
  if (!widget) return {};
  if (widget.config) return widget.config;
  if (widget.widget_configuration) return widget.widget_configuration;
  return {};
}

function extractHtml(widget) {
  const cfg = getWidgetConfig(widget);
  if (typeof cfg.htmlCode === "string") return cfg.htmlCode;
  if (typeof cfg.html === "string") return cfg.html;
  if (typeof cfg.content === "string") return cfg.content;
  if (typeof cfg.body === "string") return cfg.body;
  if (typeof widget.body === "string") return widget.body;
  if (typeof widget.html === "string") return widget.html;
  return null;
}

function isHtmlWidget(widget) {
  const type = String(widget && widget.widget_type ? widget.widget_type : "").toLowerCase();
  const name = String(widget && widget.name ? widget.name : "").toLowerCase();
  if (type.includes("html")) return true;
  if (name.includes("html")) return true;
  const cfg = getWidgetConfig(widget);
  if (typeof cfg.htmlCode === "string") return true;
  if (typeof cfg.html === "string") return true;
  if (typeof cfg.content === "string") return true;
  if (typeof cfg.body === "string") return true;
  return false;
}

function withUpdatedHtmlConfig(widget, localHtml) {
  const updatedConfig = { ...getWidgetConfig(widget) };
  if (typeof updatedConfig.html === "string") {
    updatedConfig.html = localHtml;
  } else if (typeof updatedConfig.htmlCode === "string") {
    updatedConfig.htmlCode = localHtml;
  } else if (typeof updatedConfig.content === "string") {
    updatedConfig.content = localHtml;
  } else if (typeof updatedConfig.body === "string") {
    updatedConfig.body = localHtml;
  } else {
    updatedConfig.htmlCode = localHtml;
  }
  return updatedConfig;
}

function clearPlacementCacheForTemplate(cache, templateFile, entityId) {
  if (!cache) return;
  cache.delete(`${templateFile}|${entityId || ""}`);
  cache.delete(`${templateFile}|`);
}

async function createMissingHeaderWidgetPlacement({
  opts,
  categoryId,
  categoryUrl,
  outputPath,
  widgets,
  log,
}) {
  const localHtml = fs.readFileSync(outputPath, "utf8");
  const source = widgets.find(
    (entry) =>
      entry &&
      entry.widget &&
      entry.widget.widget_template &&
      entry.widget.widget_template.uuid &&
      entry.placement
  );
  if (!source) {
    throw new Error("Unable to auto-create missing placement: no reusable HTML widget template was found.");
  }

  const sourceWidget = source.widget;
  const sourcePlacement = source.placement || {};
  const widgetConfig = withUpdatedHtmlConfig(sourceWidget, localHtml);

  let categoryName = "";
  try {
    if (Number.isFinite(categoryId) && categoryId > 0) {
      const category = await getCategoryById(categoryId);
      categoryName = category && category.name ? String(category.name) : "";
    }
  } catch (e) {
    // Best effort only; keep fallback label below.
  }
  const label = categoryName || categoryUrl || `category-${categoryId}`;

  const widgetPayload = {
    name: `Category Header - ${label}`,
    widget_configuration: widgetConfig,
    widget_template_uuid: sourceWidget.widget_template.uuid,
  };
  if (sourceWidget.description) {
    widgetPayload.description = sourceWidget.description;
  }

  const placementPayload = {
    template_file: opts.templateFile,
    widget_uuid: null,
    entity_id: String(categoryId),
    region:
      typeof opts.region === "string" && opts.region.length
        ? opts.region
        : typeof sourcePlacement.region === "string"
          ? sourcePlacement.region
          : "",
    sort_order: Number.isFinite(sourcePlacement.sort_order) ? sourcePlacement.sort_order : 0,
    status: "active",
  };

  if (opts.dryRun) {
    log(`Would create missing category header widget/placement for entity ${categoryId} (${label}).`);
    log(`Source file: ${outputPath}`);
    log(`Template: ${opts.templateFile}, region: "${placementPayload.region || "(default)"}"`);
    return { status: "would-create", outputPath };
  }

  const widgetResp = await apiRequest("POST", "/v3/content/widgets", widgetPayload);
  const createdWidget = widgetResp && widgetResp.data ? widgetResp.data : widgetResp;
  if (!createdWidget || !createdWidget.uuid) {
    throw new Error("Widget creation succeeded but no widget UUID was returned.");
  }

  placementPayload.widget_uuid = createdWidget.uuid;
  await apiRequest("POST", "/v3/content/placements", placementPayload);

  if (opts._widgetCache) {
    opts._widgetCache.set(createdWidget.uuid, createdWidget);
  }
  clearPlacementCacheForTemplate(opts._placementsCache, opts.templateFile, categoryId);

  log(`Created missing category header widget ${createdWidget.uuid} and placement for entity ${categoryId}.`);
  return { status: "created", outputPath, widgetUuid: createdWidget.uuid };
}

async function fetchAllPlacements(templateFile, entityId, limit = 250, cache = null) {
  const cacheKey = `${templateFile}|${entityId || ""}`;
  if (cache && cache.has(cacheKey)) return cache.get(cacheKey);

  const items = [];
  let page = 1;
  while (true) {
    const params = [
      `template_file=${encodeURIComponent(templateFile)}`,
      `limit=${limit}`,
      `page=${page}`,
    ];
    if (Number.isFinite(entityId) && entityId > 0) {
      params.splice(1, 0, `entity_id=${entityId}`);
    }
    const resp = await apiRequest("GET", `/v3/content/placements?${params.join("&")}`);
    const data = resp && resp.data ? resp.data : [];
    if (!Array.isArray(data) || data.length === 0) break;
    items.push(...data);
    const totalPages = resp && resp.meta && resp.meta.pagination ? resp.meta.pagination.total_pages : null;
    if (totalPages && page >= totalPages) break;
    if (!totalPages && data.length < limit) break;
    page += 1;
  }

  if (cache) cache.set(cacheKey, items);
  return items;
}

async function fetchWidget(uuid, cache = null) {
  if (cache && cache.has(uuid)) return cache.get(uuid);
  const resp = await apiRequest("GET", `/v3/content/widgets/${uuid}`);
  const widget = resp && resp.data ? resp.data : resp;
  if (cache) cache.set(uuid, widget);
  return widget;
}

function pickWidget({ htmlWidgets, matchHtml, widgetUuid, fallbackPatterns = [] }) {
  if (widgetUuid) {
    const direct = htmlWidgets.find((w) => w.widget.uuid === widgetUuid);
    if (direct) return { picked: direct, reason: "widget-uuid" };
    throw new Error(`Widget UUID not found in placements: ${widgetUuid}`);
  }

  if (matchHtml) {
    const exact = htmlWidgets.filter((w) => w.normalizedHtml === matchHtml);
    if (exact.length === 1) return { picked: exact[0], reason: "exact-match" };
    if (exact.length > 1) {
      throw new Error(`Multiple HTML widgets matched the local file (${exact.length}). Use --widget-uuid.`);
    }

    const contains = htmlWidgets.filter(
      (w) => w.normalizedHtml.includes(matchHtml) || matchHtml.includes(w.normalizedHtml)
    );
    if (contains.length === 1) return { picked: contains[0], reason: "contains-match" };
    if (contains.length > 1) {
      throw new Error(`Multiple HTML widgets partially matched the local file (${contains.length}). Use --widget-uuid.`);
    }
  }

  // Try fallback patterns (e.g., for brand headers that changed structure)
  for (const pattern of fallbackPatterns) {
    const patternMatches = htmlWidgets.filter((w) => w.normalizedHtml.includes(pattern));
    if (patternMatches.length === 1) return { picked: patternMatches[0], reason: `fallback-pattern:${pattern}` };
  }

  if (htmlWidgets.length === 1) return { picked: htmlWidgets[0], reason: "single-html-widget" };
  throw new Error(
    `Unable to identify the header widget. Found ${htmlWidgets.length} HTML widgets. Use --match-file or --widget-uuid.`
  );
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function listHtmlFilesRecursive(baseDir) {
  const out = [];
  (function walk(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
        continue;
      }
      if (entry.isFile() && entry.name.toLowerCase().endsWith(".html")) {
        out.push(path.relative(baseDir, fullPath).replace(/\\/g, "/"));
      }
    }
  })(baseDir);
  return out.sort();
}

function findCategoryIdInTree(nodes, normalizedUrl) {
  let found = null;
  (function walk(list) {
    if (!Array.isArray(list) || found) return;
    for (const node of list) {
      const nodeUrlRaw = node && node.url ? (node.url.path || node.url) : null;
      const nodeUrl = normalizeUrl(nodeUrlRaw);
      if (nodeUrl && nodeUrl === normalizedUrl) {
        found = Number(node.id);
        return;
      }
      if (node && Array.isArray(node.children) && node.children.length) {
        walk(node.children);
      }
      if (found) return;
    }
  })(nodes);
  return Number.isFinite(found) && found > 0 ? found : null;
}

async function resolveCategoryId(opts) {
  if (Number.isFinite(opts.categoryId) && opts.categoryId > 0) return opts.categoryId;
  if (!opts.categoryUrl) throw new Error("Provide --category-url or --category-id.");

  const normalized = normalizeUrl(opts.categoryUrl);
  if (Array.isArray(opts._channelTreeNodes) && opts._channelTreeNodes.length) {
    const treeMatchId = findCategoryIdInTree(opts._channelTreeNodes, normalized);
    if (treeMatchId) return treeMatchId;
  }

  const categories = opts._categories || (await getAllCategories());
  const match = categories.find((c) => {
    const url = c.url || (c.custom_url ? c.custom_url.url : null);
    return normalizeUrl(url) === normalized;
  });
  if (!match) {
    throw new Error(`Category not found for URL: ${normalized}`);
  }
  return Number(match.id);
}

function buildDefaultFilePath(opts, categoryUrl) {
  const slug = slugFromUrl(categoryUrl);
  return path.join(opts.headersDir, `${slug}.html`);
}

async function runSingle(opts, { silent = false } = {}) {
  const log = (...args) => {
    if (!silent) console.log(...args);
  };

  let categoryId = null;
  let categoryUrl = opts.categoryUrl ? normalizeUrl(opts.categoryUrl) : null;
  let resolveError = null;

  if (Number.isFinite(opts.categoryId) || opts.categoryUrl) {
    try {
      categoryId = await resolveCategoryId(opts);
    } catch (err) {
      resolveError = err;
    }
  }

  const filePath = opts.file || (categoryUrl ? buildDefaultFilePath(opts, categoryUrl) : null);
  const matchPath = opts.matchFile || filePath;
  const outputPath = filePath || matchPath;

  if (!opts.widgetUuid && !Number.isFinite(categoryId) && !matchPath) {
    throw new Error("Category URL/ID or --match-file is required when widget UUID is not provided.");
  }

  if (resolveError && !matchPath) throw resolveError;
  if (resolveError && matchPath) {
    log(`Warning: ${resolveError.message} Falling back to template scan with --match-file.`);
  }

  let placements = await fetchAllPlacements(
    opts.templateFile,
    categoryId,
    250,
    opts._placementsCache
  );
  const hasEntityPlacements =
    Number.isFinite(categoryId) && categoryId > 0
      ? placements.some((p) => String(p.entity_id) === String(categoryId))
      : placements.length > 0;
  if (Number.isFinite(categoryId) && categoryId > 0) {
    placements = placements.filter((p) => String(p.entity_id) === String(categoryId));
  }
  if (!placements.length && matchPath) {
    log(
      `Warning: No placements found for template ${opts.templateFile} entity_id ${categoryId}. Falling back to template scan.`
    );
    placements = await fetchAllPlacements(opts.templateFile, null, 250, opts._placementsCache);
  }
  if (!placements.length) {
    if (Number.isFinite(categoryId) && categoryId > 0) {
      throw new Error(`No placements found for template ${opts.templateFile} entity_id ${categoryId}.`);
    }
    throw new Error(`No placements found for template ${opts.templateFile}.`);
  }

  const widgets = [];
  for (const placement of placements) {
    const widgetUuid = placement.widget_uuid || (placement.widget ? placement.widget.uuid : null);
    if (!widgetUuid) continue;
    const widget = await fetchWidget(widgetUuid, opts._widgetCache);
    const html = extractHtml(widget);
    const isHtml = isHtmlWidget(widget);
    if (isHtml && typeof html === "string") {
      widgets.push({
        placement,
        widget,
        html,
        normalizedHtml: normalizeHtml(html),
      });
    }
  }

  if (!widgets.length) {
    throw new Error("No HTML widgets found for this category page.");
  }

  const canCreateMissingWithoutMatchFailure =
    opts.mode === "push" &&
    opts.createMissing &&
    !opts.widgetUuid &&
    Number.isFinite(categoryId) &&
    categoryId > 0 &&
    outputPath &&
    fs.existsSync(outputPath) &&
    !hasEntityPlacements;
  if (canCreateMissingWithoutMatchFailure) {
    return createMissingHeaderWidgetPlacement({
      opts,
      categoryId,
      categoryUrl,
      outputPath,
      widgets,
      log,
    });
  }

  let matchHtml = null;
  if (matchPath && fs.existsSync(matchPath)) {
    matchHtml = normalizeHtml(fs.readFileSync(matchPath, "utf8"));
  }

  // Fallback patterns for brand headers that may have changed structure
  let fallbackPatterns = [];
  if (opts.templateFile === "pages/brand" && matchPath) {
    // Extract brand slug from filename (e.g., "elmasonic" from "elmasonic.html")
    const brandSlug = path.basename(matchPath, ".html").toLowerCase();
    // Build brand-specific patterns - the remote widget should contain the brand name
    const brandPatterns = [
      brandSlug,  // e.g., "elmasonic", "branson"
      brandSlug.replace(/-/g, " "),  // e.g., "ultrasonic power corporation"
    ];
    // Add brand-specific logo patterns
    if (brandSlug === "elmasonic") brandPatterns.push("logo-elma");
    if (brandSlug === "l-r") brandPatterns.push("l&r", "l-r-manufacturing");
    if (brandSlug === "ultrasonic-power-corporation") brandPatterns.push("upc", "ultrasonic power");
    fallbackPatterns = brandPatterns;
  }

  let picked;
  let reason;
  try {
    const selection = pickWidget({
      htmlWidgets: widgets,
      matchHtml,
      widgetUuid: opts.widgetUuid,
      fallbackPatterns,
    });
    picked = selection.picked;
    reason = selection.reason;
  } catch (err) {
    const canCreateMissing =
      opts.mode === "push" &&
      opts.createMissing &&
      !opts.widgetUuid &&
      Number.isFinite(categoryId) &&
      categoryId > 0 &&
      outputPath &&
      fs.existsSync(outputPath) &&
      !hasEntityPlacements &&
      String(err && err.message ? err.message : "").startsWith("Unable to identify the header widget");

    if (canCreateMissing) {
      return createMissingHeaderWidgetPlacement({
        opts,
        categoryId,
        categoryUrl,
        outputPath,
        widgets,
        log,
      });
    }
    throw err;
  }

  const widgetInfo = picked.widget;
  const html = picked.html;
  const placementInfo = picked.placement;
  if (!categoryUrl && placementInfo && placementInfo.entity_id) {
    try {
      const cat = await getCategoryById(Number(placementInfo.entity_id));
      const url = cat && cat.custom_url ? cat.custom_url.url : cat && cat.url ? cat.url : null;
      if (url) categoryUrl = normalizeUrl(url);
    } catch (e) {
      // ignore lookup failures
    }
  }

  if (opts.writeAll && opts.mode === "pull") {
    if (!filePath) throw new Error("Cannot write all widgets without a category URL for naming.");
    ensureDir(opts.headersDir);
    for (const entry of widgets) {
      const suffix = entry.widget && entry.widget.uuid ? entry.widget.uuid.slice(0, 8) : "widget";
      const outPath = filePath.replace(/\.html$/i, `--${suffix}.html`);
      if (!opts.dryRun) fs.writeFileSync(outPath, entry.html, "utf8");
      log(`${opts.dryRun ? "Would write" : "Wrote"} ${outPath}`);
    }
    return { status: opts.dryRun ? "would-write" : "wrote", widgetUuid: widgetInfo.uuid };
  }

  if (opts.mode === "pull") {
    if (!outputPath) throw new Error("No output file path resolved. Provide --file, --match-file, or --category-url.");
    const localExists = fs.existsSync(outputPath);
    const localHtml = localExists ? fs.readFileSync(outputPath, "utf8") : null;
    const same = localHtml ? normalizeHtml(localHtml) === normalizeHtml(html) : false;

    if (opts.dryRun) {
      log(`Matched widget: ${widgetInfo.uuid} (${widgetInfo.name || "unnamed"}) [${reason}]`);
      log(`Local file: ${outputPath} (${localExists ? "exists" : "missing"})`);
      log(`HTML length: ${html.length}`);
      log(`Local match: ${same ? "YES" : "NO"}`);
      log("Dry-run complete. Re-run with --apply to write the local file.");
      return { status: "dry-run", widgetUuid: widgetInfo.uuid, same };
    }

    ensureDir(path.dirname(outputPath));
    fs.writeFileSync(outputPath, html, "utf8");
    log(`Wrote ${outputPath} from widget ${widgetInfo.uuid}.`);
    return { status: "pulled", widgetUuid: widgetInfo.uuid, outputPath };
  }

  if (opts.mode === "push") {
    if (!outputPath || !fs.existsSync(outputPath)) {
      throw new Error("Local header file not found. Provide --file or ensure default file exists.");
    }
    const localHtml = fs.readFileSync(outputPath, "utf8");
    const same = normalizeCompare(localHtml) === normalizeCompare(html);

    if (same && !opts.force) {
      log(`No changes for widget ${widgetInfo.uuid} (${widgetInfo.name || "unnamed"}).`);
      return { status: "unchanged", widgetUuid: widgetInfo.uuid, outputPath };
    }

    const updatedConfig = withUpdatedHtmlConfig(widgetInfo, localHtml);

    if (opts.dryRun) {
      log(`Would update widget ${widgetInfo.uuid} (${widgetInfo.name || "unnamed"})`);
      log(`Source file: ${outputPath}`);
      log("Dry-run complete. Re-run with --apply to push updates.");
      return { status: "would-update", widgetUuid: widgetInfo.uuid, outputPath };
    }

    const payload = {
      name: widgetInfo.name || "HTML Widget",
      widget_configuration: updatedConfig,
    };
    if (widgetInfo.widget_template && widgetInfo.widget_template.uuid) {
      payload.widget_template_uuid = widgetInfo.widget_template.uuid;
    }
    if (widgetInfo.description) payload.description = widgetInfo.description;

    await apiRequest("PUT", `/v3/content/widgets/${widgetInfo.uuid}`, payload);
    log(`Updated widget ${widgetInfo.uuid} from ${outputPath}.`);
    return { status: "updated", widgetUuid: widgetInfo.uuid, outputPath };
  }

  throw new Error(`Unknown mode: ${opts.mode}`);
}

function summarizeBatch(title, results, dryRun) {
  const updated = results.filter((r) => r.status === (dryRun ? "would-update" : "updated"));
  const created = results.filter((r) => r.status === (dryRun ? "would-create" : "created"));
  const unchanged = results.filter((r) => r.status === "unchanged");
  const skipped = results.filter((r) => r.status === "skipped");
  const errors = results.filter((r) => r.status === "error");

  console.log(`${title} ${dryRun ? "(dry-run)" : ""}`);
  console.log(`Created: ${created.length}`);
  created.forEach((r) => {
    const extra = r.widgetUuid ? ` widget=${r.widgetUuid}` : "";
    console.log(`  - ${r.label}${extra}`);
  });
  console.log(`Updated: ${updated.length}`);
  updated.forEach((r) => {
    const extra = r.widgetUuid ? ` widget=${r.widgetUuid}` : "";
    console.log(`  - ${r.label}${extra}`);
  });
  console.log(`Unchanged: ${unchanged.length}`);
  unchanged.forEach((r) => {
    const extra = r.widgetUuid ? ` widget=${r.widgetUuid}` : "";
    console.log(`  - ${r.label}${extra}`);
  });
  console.log(`Skipped: ${skipped.length}`);
  skipped.forEach((r) => {
    console.log(`  - ${r.label}${r.reason ? ` (${r.reason})` : ""}`);
  });
  console.log(`Errors: ${errors.length}`);
  errors.forEach((r) => {
    console.log(`  - ${r.label} (${r.error})`);
  });
  if (dryRun) {
    console.log("Dry-run complete. Re-run with --apply to push updates.");
  }
}

async function runHeadersBatch(opts) {
  if (!fs.existsSync(opts.headersDir)) {
    console.log(`Headers directory not found: ${opts.headersDir}`);
    return;
  }

  const files = listHtmlFilesRecursive(opts.headersDir);
  if (!files.length) {
    console.log(`No header files found in ${opts.headersDir}`);
    return;
  }

  const categories = await getAllCategories();
  let channelTreeNodes = null;
  try {
    const channelId = Number(process.env.BC_CHANNEL_ID || 0);
    if (Number.isFinite(channelId) && channelId > 0) {
      const treeId = await getCategoryTreeIdForChannel(channelId);
      channelTreeNodes = await getCategoryTreeCategories(treeId);
    }
  } catch (err) {
    // Fall back to global catalog category matching when channel tree lookup fails.
  }

  const results = [];
  const placementsCache = new Map();
  const widgetCache = new Map();

  for (const file of files) {
    const relNoExt = file.replace(/\.html$/i, "");
    const slug = path.basename(file, path.extname(file));
    const rawOverride = CATEGORY_HEADER_WIDGET_OVERRIDES[slug] || null;
    const override = typeof rawOverride === "string" ? { widgetUuid: rawOverride } : rawOverride;
    if (override && override.skipBatch) {
      results.push({ label: `header:${relNoExt}`, status: "skipped", reason: "no mapped live category route" });
      continue;
    }
    const widgetOverride = override && override.widgetUuid ? override.widgetUuid : null;
    const templateFile = override && override.templateFile ? override.templateFile : opts.templateFile;
    const categoryUrl =
      override && Object.prototype.hasOwnProperty.call(override, "categoryUrl")
        ? override.categoryUrl
        : widgetOverride
          ? null
          : `/${relNoExt}/`;
    const entryOpts = {
      ...opts,
      templateFile,
      categoryUrl,
      categoryId: null,
      widgetUuid: widgetOverride,
      file: path.join(opts.headersDir, file),
      matchFile: null,
      mode: "push",
      _categories: categories,
      _channelTreeNodes: channelTreeNodes,
      _placementsCache: placementsCache,
      _widgetCache: widgetCache,
    };

    try {
      const res = await runSingle(entryOpts, { silent: true });
      results.push({ label: `header:${relNoExt}`, ...res });
    } catch (err) {
      results.push({ label: `header:${relNoExt}`, status: "error", error: err.message });
    }
  }

  summarizeBatch("Category header sync", results, opts.dryRun);
}

async function runHomeBatch(opts) {
  const results = [];
  const placementsCache = new Map();
  const widgetCache = new Map();

  for (const entry of HOME_WIDGETS) {
    const entryOpts = {
      ...opts,
      templateFile: entry.templateFile,
      widgetUuid: entry.widgetUuid,
      file: entry.file,
      matchFile: entry.file,
      categoryUrl: null,
      categoryId: null,
      mode: "push",
      _placementsCache: placementsCache,
      _widgetCache: widgetCache,
    };

    try {
      const res = await runSingle(entryOpts, { silent: true });
      results.push({ label: entry.label, ...res });
    } catch (err) {
      results.push({ label: entry.label, status: "error", error: err.message });
    }
  }

  summarizeBatch("Home widget sync", results, opts.dryRun);
}

async function runBrandsBatch(opts) {
  if (!fs.existsSync(opts.brandsDir)) {
    console.log(`Brands directory not found: ${opts.brandsDir}`);
    return;
  }

  const files = listHtmlFilesRecursive(opts.brandsDir);
  if (!files.length) {
    console.log(`No brand header files found in ${opts.brandsDir}`);
    return;
  }

  // Load widget UUID mapping if available
  const uuidMapPath = path.join(opts.brandsDir, "widget-uuid-map.json");
  let uuidMap = {};
  if (fs.existsSync(uuidMapPath)) {
    try {
      uuidMap = JSON.parse(fs.readFileSync(uuidMapPath, "utf8"));
      console.log(`Loaded ${Object.keys(uuidMap).length} widget UUIDs from mapping file.`);
    } catch (e) {
      console.log(`Warning: Could not parse ${uuidMapPath}: ${e.message}`);
    }
  }

  const results = [];
  const placementsCache = new Map();
  const widgetCache = new Map();

  for (const file of files) {
    const relNoExt = file.replace(/\.html$/i, "");
    const filePath = path.join(opts.brandsDir, file);

    // Use widget UUID from mapping if available
    const widgetUuid = uuidMap[relNoExt] || null;

    const entryOpts = {
      ...opts,
      templateFile: "pages/brand",
      categoryUrl: null,
      categoryId: null,
      widgetUuid: widgetUuid,
      file: filePath,
      matchFile: filePath,
      mode: "push",
      createMissing: false,
      _placementsCache: placementsCache,
      _widgetCache: widgetCache,
    };

    try {
      const res = await runSingle(entryOpts, { silent: true });
      results.push({ label: `brand:${relNoExt}`, ...res });
    } catch (err) {
      results.push({ label: `brand:${relNoExt}`, status: "error", error: err.message });
    }
  }

  summarizeBatch("Brand header sync", results, opts.dryRun);
}

async function main() {
  const opts = parseArgs();

  if (opts.batchMode === "headers") {
    await runHeadersBatch(opts);
    return;
  }

  if (opts.batchMode === "home") {
    await runHomeBatch(opts);
    return;
  }

  if (opts.batchMode === "brands") {
    await runBrandsBatch(opts);
    return;
  }

  await runSingle(opts);
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
