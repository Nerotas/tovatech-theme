#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const { apiRequest, getAllCategories, getCategoryById } = require("./bc-service");

const repoRoot = path.resolve(__dirname, "../..");

const defaults = {
  headersDir: path.resolve(repoRoot, "sandbox-for-page-builder/category-hero-headers"),
  templateFile: "pages/category",
  dryRun: true,
  mode: "pull",
  categoryUrl: null,
  categoryId: null,
  widgetUuid: null,
  file: null,
  matchFile: null,
  writeAll: false,
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...defaults };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--headers-dir") {
      opts.headersDir = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    } else if (arg === "--template-file") {
      opts.templateFile = args[i + 1];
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

async function fetchAllPlacements(templateFile, entityId, limit = 250) {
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
  return items;
}

async function fetchWidget(uuid) {
  const resp = await apiRequest("GET", `/v3/content/widgets/${uuid}`);
  return resp && resp.data ? resp.data : resp;
}

function pickWidget({ htmlWidgets, matchHtml, widgetUuid }) {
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

  if (htmlWidgets.length === 1) return { picked: htmlWidgets[0], reason: "single-html-widget" };
  throw new Error(
    `Unable to identify the header widget. Found ${htmlWidgets.length} HTML widgets. Use --match-file or --widget-uuid.`
  );
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

async function resolveCategoryId(opts) {
  if (Number.isFinite(opts.categoryId) && opts.categoryId > 0) return opts.categoryId;
  if (!opts.categoryUrl) throw new Error("Provide --category-url or --category-id.");

  const normalized = normalizeUrl(opts.categoryUrl);
  const categories = await getAllCategories();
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

async function main() {
  const opts = parseArgs();
  let categoryId = null;
  let categoryUrl = opts.categoryUrl ? normalizeUrl(opts.categoryUrl) : null;
  let resolveError = null;
  try {
    categoryId = await resolveCategoryId(opts);
  } catch (err) {
    resolveError = err;
  }

  const filePath = opts.file || (categoryUrl ? buildDefaultFilePath(opts, categoryUrl) : null);
  const matchPath = opts.matchFile || filePath;
  const outputPath = filePath || matchPath;

  if (!opts.widgetUuid && !Number.isFinite(categoryId) && !matchPath) {
    throw new Error("Category URL/ID or --match-file is required when widget UUID is not provided.");
  }

  if (resolveError && !matchPath) throw resolveError;
  if (resolveError && matchPath) {
    console.warn(`Warning: ${resolveError.message} Falling back to template scan with --match-file.`);
  }

  let placements = await fetchAllPlacements(opts.templateFile, categoryId);
  if (Number.isFinite(categoryId) && categoryId > 0) {
    placements = placements.filter((p) => String(p.entity_id) === String(categoryId));
  }
  if (!placements.length && matchPath) {
    console.warn(
      `Warning: No placements found for template ${opts.templateFile} entity_id ${categoryId}. Falling back to template scan.`
    );
    placements = await fetchAllPlacements(opts.templateFile, null);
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
    const widget = await fetchWidget(widgetUuid);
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

  let matchHtml = null;
  if (matchPath && fs.existsSync(matchPath)) {
    matchHtml = normalizeHtml(fs.readFileSync(matchPath, "utf8"));
  }

  const { picked, reason } = pickWidget({
    htmlWidgets: widgets,
    matchHtml,
    widgetUuid: opts.widgetUuid,
  });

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
      console.log(`${opts.dryRun ? "Would write" : "Wrote"} ${outPath}`);
    }
    return;
  }

  if (opts.mode === "pull") {
    if (!outputPath) throw new Error("No output file path resolved. Provide --file, --match-file, or --category-url.");
    const localExists = fs.existsSync(outputPath);
    const localHtml = localExists ? fs.readFileSync(outputPath, "utf8") : null;
    const same = localHtml ? normalizeHtml(localHtml) === normalizeHtml(html) : false;

    if (opts.dryRun) {
      console.log(`Matched widget: ${widgetInfo.uuid} (${widgetInfo.name || "unnamed"}) [${reason}]`);
      console.log(`Local file: ${outputPath} (${localExists ? "exists" : "missing"})`);
      console.log(`HTML length: ${html.length}`);
      console.log(`Local match: ${same ? "YES" : "NO"}`);
      console.log("Dry-run complete. Re-run with --apply to write the local file.");
      return;
    }

    ensureDir(path.dirname(outputPath));
    fs.writeFileSync(outputPath, html, "utf8");
    console.log(`Wrote ${outputPath} from widget ${widgetInfo.uuid}.`);
    return;
  }

  if (opts.mode === "push") {
    if (!outputPath || !fs.existsSync(outputPath)) {
      throw new Error("Local header file not found. Provide --file or ensure default file exists.");
    }
    const localHtml = fs.readFileSync(outputPath, "utf8");

    const updatedConfig = { ...getWidgetConfig(widgetInfo) };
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

    if (opts.dryRun) {
      console.log(`Would update widget ${widgetInfo.uuid} (${widgetInfo.name || "unnamed"})`);
      console.log(`Source file: ${outputPath}`);
      console.log("Dry-run complete. Re-run with --apply to push updates.");
      return;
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
    console.log(`Updated widget ${widgetInfo.uuid} from ${outputPath}.`);
    return;
  }

  throw new Error(`Unknown mode: ${opts.mode}`);
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
