#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { apiRequest, getAllCategories } = require("./bc-service");

const repoRoot = path.resolve(__dirname, "../..");

const HOME_WIDGETS = [
  {
    file: path.resolve(repoRoot, "sandbox-for-page-builder/landing-page.html"),
    templateFile: "pages/home",
    widgetUuid: "4034c60c-5d31-4505-9717-aa051e4a9ce6",
    label: "home:landing-page",
  },
  {
    file: path.resolve(repoRoot, "sandbox-for-page-builder/landingpage-graphic.html"),
    templateFile: "pages/home",
    widgetUuid: "29259cd8-3842-41d4-bc54-4c90de6bf4ed",
    label: "home:landingpage-graphic",
  },
];

const INDUSTRY_PAGES = [
  { file: "landing-page.html", url: "/industries/" },
  { file: "aerospace-defense.html", url: "/aerospace/" },
  { file: "automotive-powertrain.html", url: "/automotive-industry/" },
  { file: "electronics-pcb.html", url: "/electronics-industry/" },
  { file: "firearms.html", url: "/firearms-industry/" },
  { file: "industrial-mro.html", url: "/industrial-mro/" },
  { file: "laboratory-research.html", url: "/laboratory-industry/" },
  { file: "medical-device-manufacturing.html", url: "/medical-device-manufacturing-industry/" },
  { file: "medical-instrument-cleaning.html", url: "/medical-instrument-cleaning/" },
  { file: "optics-photonics.html", url: "/optics-industry/" },
  { file: "pharmaceutical-biotech.html", url: "/pharmaceutical-and-biotech/" },
  { file: "plastics-injection-molding.html", url: "/plastics-injection-molding-industry/" },
  { file: "precision-machining-tooling.html", url: "/precision-machining-and-tooling/" },
  { file: "semiconductor-cleanroom.html", url: "/semiconductor-and-cleanroom/" },
];

const LEARNING_CENTER_PAGES = [
  { file: "learning-center.html", url: "/learning-center/" },
  { file: "how-do-ultrasonic-cleaners-work.html", url: "/learning-center/how-do-ultrasonic-cleaners-work" },
  { file: "ultrasonic-cleaners-faq.html", url: "/learning-center/ultrasonic-cleaners-faq/" },
  { file: "glossary.html", url: "/learning-center/glossary" },
  { file: "video-tutorials.html", url: "/learning-center/video-tutorials" },
];

const defaults = {
  dryRun: true,
  sections: new Set(["home", "headers", "industries", "learning"]),
  headersDir: path.resolve(repoRoot, "sandbox-for-page-builder/category-hero-headers"),
  industriesDir: path.resolve(repoRoot, "sandbox-for-page-builder/industries"),
  learningDir: path.resolve(repoRoot, "sandbox-for-page-builder/LearningCenter"),
  reportPath: path.resolve(repoRoot, "gitignorethis/master-push-report.json"),
  backupWidgetsDir: path.resolve(repoRoot, "gitignorethis/widget-backups"),
  backupPagesDir: path.resolve(repoRoot, "gitignorethis/page-backups/master"),
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...defaults };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--apply") {
      opts.dryRun = false;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    } else if (arg === "--only") {
      const next = args[i + 1] || "";
      opts.sections = new Set(
        next
          .split(",")
          .map((v) => v.trim().toLowerCase())
          .filter(Boolean)
      );
      i += 1;
    } else if (arg === "--report") {
      opts.reportPath = path.resolve(process.cwd(), args[i + 1]);
      i += 1;
    }
  }
  return opts;
}

function normalizeHtml(html) {
  return String(html || "")
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{2,}/g, "\n")
    .trim();
}

function hashHtml(html) {
  return crypto.createHash("sha1").update(normalizeHtml(html)).digest("hex");
}

function normalizeUrl(value) {
  if (!value) return "";
  let url = String(value).trim();
  if (!url) return "";
  if (/^https?:\/\//i.test(url)) {
    try {
      url = new URL(url).pathname;
    } catch (e) {
      // ignore
    }
  }
  if (!url.startsWith("/")) url = `/${url}`;
  if (!url.endsWith("/")) url = `${url}/`;
  return url;
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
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

async function fetchAllPlacements(templateFile, limit = 250) {
  const items = [];
  let page = 1;
  while (true) {
    const resp = await apiRequest(
      "GET",
      `/v3/content/placements?template_file=${encodeURIComponent(templateFile)}&limit=${limit}&page=${page}`
    );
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

async function fetchWidget(uuid, cache) {
  if (cache.has(uuid)) return cache.get(uuid);
  const resp = await apiRequest("GET", `/v3/content/widgets/${uuid}`);
  const widget = resp && resp.data ? resp.data : resp;
  cache.set(uuid, widget);
  return widget;
}

function pickWidget(htmlWidgets, localNormalized) {
  if (!htmlWidgets.length) return { widget: null, reason: "no-html-widgets" };

  if (localNormalized) {
    const exact = htmlWidgets.filter((w) => w.normalizedHtml === localNormalized);
    if (exact.length === 1) return { widget: exact[0], reason: "exact-match" };
    if (exact.length > 1) return { widget: null, reason: "multiple-exact" };

    const contains = htmlWidgets.filter(
      (w) => w.normalizedHtml.includes(localNormalized) || localNormalized.includes(w.normalizedHtml)
    );
    if (contains.length === 1) return { widget: contains[0], reason: "contains-match" };
    if (contains.length > 1) return { widget: null, reason: "multiple-contains" };
  }

  if (htmlWidgets.length === 1) return { widget: htmlWidgets[0], reason: "single-html-widget" };
  return { widget: null, reason: "ambiguous" };
}

async function updateWidget({ widget, localHtml, dryRun, backupDir }) {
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

  if (dryRun) return { updated: false, backup: null };

  ensureDir(backupDir);
  const backupPath = path.join(backupDir, `widget-${widget.uuid}-${Date.now()}.json`);
  fs.writeFileSync(backupPath, JSON.stringify(widget, null, 2));

  const payload = {
    name: widget.name || "HTML Widget",
    widget_configuration: updatedConfig,
  };
  if (widget.widget_template && widget.widget_template.uuid) {
    payload.widget_template_uuid = widget.widget_template.uuid;
  }
  if (widget.description) payload.description = widget.description;

  await apiRequest("PUT", `/v3/content/widgets/${widget.uuid}`, payload);
  return { updated: true, backup: backupPath };
}

async function fetchAllContentPages(limit = 250) {
  const items = [];
  let page = 1;
  while (true) {
    const resp = await apiRequest("GET", `/v3/content/pages?limit=${limit}&page=${page}`);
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

async function updateContentPage({ pageId, body, dryRun, backupDir, channelId }) {
  if (dryRun) return { updated: false, backup: null };
  const full = await apiRequest("GET", `/v3/content/pages/${pageId}`);
  const payload = full && full.data ? full.data : full;

  ensureDir(backupDir);
  const backupPath = path.join(backupDir, `page-${pageId}-${Date.now()}.json`);
  fs.writeFileSync(backupPath, JSON.stringify(payload, null, 2));

  await apiRequest("PUT", `/v3/content/pages/${pageId}`, {
    channel_id: channelId,
    body,
  });
  return { updated: true, backup: backupPath };
}

async function pushHomeWidgets(opts, results) {
  const widgetCache = new Map();

  for (const entry of HOME_WIDGETS) {
    const label = entry.label;
    if (!fs.existsSync(entry.file)) {
      results.push({ section: "home", label, status: "skipped", reason: "missing-file" });
      continue;
    }

    const localHtml = fs.readFileSync(entry.file, "utf8");
    const widget = await fetchWidget(entry.widgetUuid, widgetCache);
    const remoteHtml = extractHtml(widget);
    if (typeof remoteHtml !== "string") {
      results.push({ section: "home", label, status: "skipped", reason: "no-remote-html" });
      continue;
    }

    const localHash = hashHtml(localHtml);
    const remoteHash = hashHtml(remoteHtml);
    if (localHash === remoteHash) {
      results.push({ section: "home", label, status: "unchanged" });
      continue;
    }

    const update = await updateWidget({
      widget,
      localHtml,
      dryRun: opts.dryRun,
      backupDir: opts.backupWidgetsDir,
    });
    results.push({
      section: "home",
      label,
      status: opts.dryRun ? "would-update" : "updated",
      widgetUuid: widget.uuid,
      backup: update.backup,
    });
  }
}

async function pushCategoryHeaders(opts, results) {
  if (!fs.existsSync(opts.headersDir)) {
    results.push({ section: "headers", label: opts.headersDir, status: "skipped", reason: "missing-dir" });
    return;
  }

  const headerFiles = fs.readdirSync(opts.headersDir).filter((f) => f.toLowerCase().endsWith(".html"));
  if (!headerFiles.length) {
    results.push({ section: "headers", label: opts.headersDir, status: "skipped", reason: "no-files" });
    return;
  }

  const categories = await getAllCategories();
  const categoryByUrl = new Map();
  for (const cat of categories) {
    const url = cat.url || (cat.custom_url ? cat.custom_url.url : null);
    const normalized = normalizeUrl(url);
    if (normalized) categoryByUrl.set(normalized, cat);
  }

  const placements = await fetchAllPlacements("pages/category");
  const placementsByEntity = new Map();
  for (const placement of placements) {
    const entityId = Number(placement.entity_id);
    if (!Number.isFinite(entityId)) continue;
    if (!placementsByEntity.has(entityId)) placementsByEntity.set(entityId, []);
    placementsByEntity.get(entityId).push(placement);
  }

  const widgetCache = new Map();
  let allHtmlWidgets = null;

  async function collectHtmlWidgets(fromPlacements) {
    const widgets = [];
    for (const placement of fromPlacements) {
      const widgetUuid = placement.widget_uuid || (placement.widget ? placement.widget.uuid : null);
      if (!widgetUuid) continue;
      const widget = await fetchWidget(widgetUuid, widgetCache);
      const html = extractHtml(widget);
      if (!isHtmlWidget(widget) || typeof html !== "string") continue;
      widgets.push({
        placement,
        widget,
        html,
        normalizedHtml: normalizeHtml(html),
      });
    }
    return widgets;
  }

  for (const fileName of headerFiles) {
    const filePath = path.join(opts.headersDir, fileName);
    const slug = path.basename(fileName, path.extname(fileName));
    const categoryUrl = normalizeUrl(slug);
    const label = `header:${slug}`;

    const localHtml = fs.readFileSync(filePath, "utf8");
    const localNormalized = normalizeHtml(localHtml);

    let htmlWidgets = [];
    const category = categoryByUrl.get(categoryUrl);
    if (category) {
      const list = placementsByEntity.get(Number(category.id)) || [];
      htmlWidgets = await collectHtmlWidgets(list);
    }

    if (!htmlWidgets.length) {
      if (!allHtmlWidgets) {
        allHtmlWidgets = await collectHtmlWidgets(placements);
      }
      htmlWidgets = allHtmlWidgets;
    }

    if (!htmlWidgets.length) {
      results.push({ section: "headers", label, status: "skipped", reason: "no-html-widgets" });
      continue;
    }

    const { widget: picked, reason } = pickWidget(htmlWidgets, localNormalized);
    if (!picked) {
      results.push({ section: "headers", label, status: "skipped", reason });
      continue;
    }

    const remoteHtml = picked.html;
    const localHash = hashHtml(localHtml);
    const remoteHash = hashHtml(remoteHtml);
    if (localHash === remoteHash) {
      results.push({ section: "headers", label, status: "unchanged", widgetUuid: picked.widget.uuid });
      continue;
    }

    const update = await updateWidget({
      widget: picked.widget,
      localHtml,
      dryRun: opts.dryRun,
      backupDir: opts.backupWidgetsDir,
    });

    results.push({
      section: "headers",
      label,
      status: opts.dryRun ? "would-update" : "updated",
      widgetUuid: picked.widget.uuid,
      matchReason: reason,
      backup: update.backup,
    });
  }
}

async function pushContentPages(opts, results, sectionName, pageList, baseDir) {
  if (!fs.existsSync(baseDir)) {
    results.push({ section: sectionName, label: baseDir, status: "skipped", reason: "missing-dir" });
    return;
  }

  const pages = await fetchAllContentPages();
  const channelPages = pages.filter((p) => Number(p.channel_id) === 1785306);
  const pagesByUrl = new Map(channelPages.map((p) => [p.url, p]));

  for (const entry of pageList) {
    const filePath = path.join(baseDir, entry.file);
    const label = `${sectionName}:${entry.url}`;
    if (!fs.existsSync(filePath)) {
      results.push({ section: sectionName, label, status: "skipped", reason: "missing-file" });
      continue;
    }

    const page = pagesByUrl.get(entry.url);
    if (!page) {
      results.push({ section: sectionName, label, status: "skipped", reason: "missing-page" });
      continue;
    }

    const localHtml = fs.readFileSync(filePath, "utf8");
    const remoteFull = await apiRequest("GET", `/v3/content/pages/${page.id}`);
    const remote = remoteFull && remoteFull.data ? remoteFull.data : remoteFull;
    const remoteHtml = remote && typeof remote.body === "string" ? remote.body : "";

    const localHash = hashHtml(localHtml);
    const remoteHash = hashHtml(remoteHtml);
    if (localHash === remoteHash) {
      results.push({ section: sectionName, label, status: "unchanged", pageId: page.id });
      continue;
    }

    const update = await updateContentPage({
      pageId: page.id,
      body: localHtml,
      dryRun: opts.dryRun,
      backupDir: opts.backupPagesDir,
      channelId: 1785306,
    });

    results.push({
      section: sectionName,
      label,
      status: opts.dryRun ? "would-update" : "updated",
      pageId: page.id,
      backup: update.backup,
    });
  }
}

function printResults(results, dryRun) {
  const updated = results.filter((r) => r.status === (dryRun ? "would-update" : "updated"));
  const unchanged = results.filter((r) => r.status === "unchanged");
  const skipped = results.filter((r) => r.status === "skipped");

  console.log(`Master push ${dryRun ? "(dry-run)" : ""}`);
  console.log(`Updated: ${updated.length}`);
  updated.forEach((r) => {
    const extra = r.widgetUuid ? ` widget=${r.widgetUuid}` : r.pageId ? ` page=${r.pageId}` : "";
    console.log(`  - ${r.section} ${r.label}${extra}`);
  });

  console.log(`Unchanged: ${unchanged.length}`);
  unchanged.forEach((r) => {
    const extra = r.widgetUuid ? ` widget=${r.widgetUuid}` : r.pageId ? ` page=${r.pageId}` : "";
    console.log(`  - ${r.section} ${r.label}${extra}`);
  });

  console.log(`Skipped: ${skipped.length}`);
  skipped.forEach((r) => {
    const reason = r.reason ? ` (${r.reason})` : "";
    console.log(`  - ${r.section} ${r.label}${reason}`);
  });

  if (dryRun) {
    console.log("Dry-run complete. Re-run with --apply to push updates.");
  }
}

async function main() {
  const opts = parseArgs();
  const results = [];

  if (opts.sections.has("home")) {
    await pushHomeWidgets(opts, results);
  }
  if (opts.sections.has("headers")) {
    await pushCategoryHeaders(opts, results);
  }
  if (opts.sections.has("industries")) {
    await pushContentPages(opts, results, "industries", INDUSTRY_PAGES, opts.industriesDir);
  }
  if (opts.sections.has("learning")) {
    await pushContentPages(opts, results, "learning", LEARNING_CENTER_PAGES, opts.learningDir);
  }

  ensureDir(path.dirname(opts.reportPath));
  fs.writeFileSync(opts.reportPath, JSON.stringify(results, null, 2));

  printResults(results, opts.dryRun);
  console.log(`Report: ${opts.reportPath}`);
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
