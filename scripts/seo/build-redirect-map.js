#!/usr/bin/env node
/* eslint-disable no-console */

const fs = require("fs");
const path = require("path");

const today = new Date().toISOString().slice(0, 10);

const DEFAULTS = {
  liveOrigin: "https://tovatech.com",
  newOrigin: "http://localhost:3000",
  seoCsv: "../../exports/live-vs-local-seo-aeo-comparison-2026-02-24.csv",
  blogCompareJson: "../../exports/blog-live-vs-local-comparison-2026-02-25.json",
  wpSyncJson: "../../exports/wp-to-bc-blog-sync-2026-02-25.json",
  linkReportCsv: "",
  timeoutMs: 20000,
  minMatchScore: 0.5,
  maxSitemaps: 40,
  outRedirectCsv: `../../exports/url-redirect-map-${today}.csv`,
  outRetiredCsv: `../../exports/url-retired-410-${today}.csv`,
  outReportMd: `../../reports/launch/REDIRECT-COVERAGE-${today}.md`,
  outJson: `../../exports/url-redirect-coverage-${today}.json`,
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--live-origin") {
      opts.liveOrigin = String(args[i + 1] || opts.liveOrigin).trim();
      i += 1;
    } else if (arg === "--new-origin") {
      opts.newOrigin = String(args[i + 1] || opts.newOrigin).trim();
      i += 1;
    } else if (arg === "--seo-csv") {
      opts.seoCsv = String(args[i + 1] || opts.seoCsv).trim();
      i += 1;
    } else if (arg === "--blog-compare-json") {
      opts.blogCompareJson = String(args[i + 1] || opts.blogCompareJson).trim();
      i += 1;
    } else if (arg === "--wp-sync-json") {
      opts.wpSyncJson = String(args[i + 1] || opts.wpSyncJson).trim();
      i += 1;
    } else if (arg === "--link-report-csv") {
      opts.linkReportCsv = String(args[i + 1] || "").trim();
      i += 1;
    } else if (arg === "--timeout-ms") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n > 0) opts.timeoutMs = Math.floor(n);
      i += 1;
    } else if (arg === "--min-match-score") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n >= 0 && n <= 1) opts.minMatchScore = n;
      i += 1;
    } else if (arg === "--max-sitemaps") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n > 0) opts.maxSitemaps = Math.floor(n);
      i += 1;
    } else if (arg === "--out-redirect-csv") {
      opts.outRedirectCsv = String(args[i + 1] || opts.outRedirectCsv).trim();
      i += 1;
    } else if (arg === "--out-retired-csv") {
      opts.outRetiredCsv = String(args[i + 1] || opts.outRetiredCsv).trim();
      i += 1;
    } else if (arg === "--out-report-md") {
      opts.outReportMd = String(args[i + 1] || opts.outReportMd).trim();
      i += 1;
    } else if (arg === "--out-json") {
      opts.outJson = String(args[i + 1] || opts.outJson).trim();
      i += 1;
    }
  }
  return opts;
}

function resolveCliPath(rawPath) {
  if (!rawPath) return "";
  if (path.isAbsolute(rawPath)) return rawPath;
  if (rawPath.startsWith("./") || rawPath.startsWith("../")) return path.resolve(__dirname, rawPath);
  return path.resolve(process.cwd(), rawPath);
}

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function normalizePath(rawPath) {
  let p = String(rawPath || "").trim();
  if (!p) return "/";
  try {
    if (/^https?:\/\//i.test(p)) p = new URL(p).pathname;
  } catch (err) {
    // Keep original string if URL parsing fails.
  }
  if (!p.startsWith("/")) p = `/${p}`;
  p = p.replace(/\/{2,}/g, "/");
  if (p.length > 1 && p.endsWith("/index.html")) p = p.replace(/\/index\.html$/i, "/");
  if (p.length > 1 && p.endsWith("/index.php")) p = p.replace(/\/index\.php$/i, "/");
  if (p.length > 1 && !p.endsWith("/") && !/\.[a-z0-9]{2,5}$/i.test(p) && !p.endsWith(".php")) p = `${p}/`;
  return p;
}

function pathToUrl(origin, p) {
  return new URL(normalizePath(p), origin).toString();
}

function parseCsvLine(line) {
  const out = [];
  let cur = "";
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i += 1;
      } else if (ch === '"') {
        quoted = false;
      } else {
        cur += ch;
      }
    } else if (ch === ",") {
      out.push(cur);
      cur = "";
    } else if (ch === '"') {
      quoted = true;
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

function parseCsv(text) {
  const lines = String(text || "")
    .split(/\r?\n/)
    .filter((line) => line.trim().length > 0);
  if (!lines.length) return [];
  const headers = parseCsvLine(lines[0]).map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const values = parseCsvLine(line);
    const row = {};
    headers.forEach((h, i) => {
      row[h] = values[i] ?? "";
    });
    return row;
  });
}

function csvEscape(value) {
  const text = value == null ? "" : String(value);
  return `"${text.replace(/"/g, '""')}"`;
}

function toCsv(rows) {
  return rows.map((row) => row.map(csvEscape).join(",")).join("\n");
}

function loadJsonArray(filePath) {
  if (!filePath || !fs.existsSync(filePath)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(filePath, "utf8"));
    if (Array.isArray(parsed)) return parsed;
    return [];
  } catch (err) {
    console.warn(`Failed to parse JSON: ${filePath} (${err.message})`);
    return [];
  }
}

async function fetchText(url, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent": "TovatechRedirectMapper/1.0",
        Accept: "application/xml,text/xml,text/plain;q=0.8,*/*;q=0.5",
      },
    });
    if (!response.ok) return "";
    return await response.text();
  } catch (err) {
    return "";
  } finally {
    clearTimeout(timer);
  }
}

function extractLocs(xml) {
  const out = [];
  const re = /<loc>([^<]+)<\/loc>/gi;
  let match = re.exec(String(xml || ""));
  while (match) {
    out.push(String(match[1] || "").trim());
    match = re.exec(String(xml || ""));
  }
  return out;
}

async function collectSitemapPaths(origin, timeoutMs, maxSitemaps) {
  const siteHost = new URL(origin).hostname.toLowerCase();
  const queue = [`${origin.replace(/\/$/, "")}/sitemap.xml`];
  const visited = new Set();
  const paths = new Set();

  while (queue.length > 0 && visited.size < maxSitemaps) {
    const sitemapUrl = queue.shift();
    if (!sitemapUrl || visited.has(sitemapUrl)) continue;
    visited.add(sitemapUrl);

    if (/\.gz$/i.test(sitemapUrl)) continue;

    const xml = await fetchText(sitemapUrl, timeoutMs);
    if (!xml) continue;

    const locs = extractLocs(xml);
    const isIndex = /<sitemapindex[\s>]/i.test(xml);
    for (const loc of locs) {
      try {
        const parsed = new URL(loc);
        if (parsed.hostname.toLowerCase() !== siteHost) continue;
        if (isIndex) {
          if (/\.xml$/i.test(parsed.pathname) || /sitemap/i.test(parsed.pathname)) {
            const absolute = parsed.toString();
            if (!visited.has(absolute)) queue.push(absolute);
          }
        } else {
          paths.add(normalizePath(parsed.pathname));
        }
      } catch (err) {
        // Ignore malformed loc entries.
      }
    }
  }

  return paths;
}

function addPath(pathSet, sourceMap, rawPath, source) {
  const p = normalizePath(rawPath);
  if (!p || p === "/") {
    pathSet.add("/");
  } else {
    pathSet.add(p);
  }
  if (!sourceMap.has(p)) sourceMap.set(p, new Set());
  sourceMap.get(p).add(source);
}

function detectCycles(rows) {
  const graph = new Map();
  rows.forEach((row) => {
    graph.set(normalizePath(row.from_path), normalizePath(row.to_path));
  });

  const state = new Map(); // 0=unvisited, 1=visiting, 2=done
  let cycleCount = 0;

  function visit(node) {
    const s = state.get(node) || 0;
    if (s === 1) {
      cycleCount += 1;
      return;
    }
    if (s === 2) return;
    state.set(node, 1);
    const next = graph.get(node);
    if (next && graph.has(next)) visit(next);
    state.set(node, 2);
  }

  for (const node of graph.keys()) visit(node);
  return cycleCount;
}

function readLinkOccurrences(linkReportPath) {
  if (!linkReportPath || !fs.existsSync(linkReportPath)) return [];
  const rows = parseCsv(fs.readFileSync(linkReportPath, "utf8"));
  return rows.map((row) => ({
    sourcePage: String(row.source_page || "").trim(),
    resolvedTarget: String(row.resolved_target || row.final_url || "").trim(),
  }));
}

function buildRetiredLinkCountMap(retiredPaths, linkRows) {
  const counts = new Map();
  retiredPaths.forEach((p) => counts.set(p, 0));
  for (const row of linkRows) {
    try {
      const targetPath = normalizePath(new URL(row.resolvedTarget).pathname);
      if (counts.has(targetPath)) counts.set(targetPath, counts.get(targetPath) + 1);
    } catch (err) {
      // Ignore malformed rows.
    }
  }
  return counts;
}

function stringifySet(setLike) {
  return [...setLike].sort().join("|");
}

async function main() {
  const opts = parseArgs();

  const seoCsvPath = resolveCliPath(opts.seoCsv);
  const blogComparePath = resolveCliPath(opts.blogCompareJson);
  const wpSyncPath = resolveCliPath(opts.wpSyncJson);
  const linkReportPath = opts.linkReportCsv ? resolveCliPath(opts.linkReportCsv) : "";

  const outRedirectCsv = resolveCliPath(opts.outRedirectCsv);
  const outRetiredCsv = resolveCliPath(opts.outRetiredCsv);
  const outReportMd = resolveCliPath(opts.outReportMd);
  const outJson = resolveCliPath(opts.outJson);

  if (!fs.existsSync(seoCsvPath)) {
    throw new Error(`SEO comparison CSV not found: ${seoCsvPath}`);
  }

  const seoRows = parseCsv(fs.readFileSync(seoCsvPath, "utf8"));
  const blogRows = loadJsonArray(blogComparePath);
  const wpSync = fs.existsSync(wpSyncPath) ? JSON.parse(fs.readFileSync(wpSyncPath, "utf8")) : { actions: [] };
  const wpActions = Array.isArray(wpSync.actions) ? wpSync.actions : [];

  const oldPaths = new Set();
  const oldSources = new Map();
  const newPaths = new Set();
  const newSources = new Map();
  const changedCandidates = [];
  const lowConfidenceSkipped = [];

  console.log(`Loading inventory from SEO CSV: ${seoCsvPath}`);
  for (const row of seoRows) {
    const localPath = normalizePath(row.path);
    const livePath = normalizePath(row.live_matched_path || "");
    const matchType = String(row.match_type || "").toLowerCase();
    const mappingSource = String(row.mapping_source || "").toLowerCase() || "unknown";
    const localStatus = Number(row.local_status || 0);
    const score = Number(row.match_score || 0);

    if (localStatus >= 200 && localStatus < 300) addPath(newPaths, newSources, localPath, "seo_csv_local");
    if (livePath && livePath !== "/") addPath(oldPaths, oldSources, livePath, "seo_csv_live");
    if (matchType === "exact") addPath(oldPaths, oldSources, localPath, "seo_csv_exact");

    if (matchType === "mapped" && livePath && localPath && livePath !== localPath) {
      if (!Number.isFinite(score) || score >= opts.minMatchScore) {
        changedCandidates.push({
          from_path: livePath,
          to_path: localPath,
          status_code: "301",
          reason: `changed_slug_${mappingSource}`,
          source: "seo_compare",
          match_score: Number.isFinite(score) ? score : null,
        });
      } else {
        lowConfidenceSkipped.push({
          from_path: livePath,
          to_path: localPath,
          score,
          source: "seo_compare",
        });
      }
    }
  }

  console.log(`Loading inventory from blog compare JSON: ${blogComparePath}`);
  for (const row of blogRows) {
    const livePath = normalizePath(row.live_final_path || row.path || "");
    const localPath = normalizePath(row.local_final_path || row.path || "");
    const localStatus = Number(row.local_status || 0);
    const liveStatus = Number(row.live_status || 0);
    const slugExact = String(row.local_slug_exact || "").toLowerCase() === "yes";
    if (livePath) addPath(oldPaths, oldSources, livePath, "blog_compare_live");
    if (localPath && localStatus >= 200 && localStatus < 300) addPath(newPaths, newSources, localPath, "blog_compare_local");
    if (livePath && localPath && livePath !== localPath && liveStatus === 200 && localStatus === 200) {
      changedCandidates.push({
        from_path: livePath,
        to_path: localPath,
        status_code: "301",
        reason: slugExact ? "changed_slug_blog" : "changed_slug_blog_redirect",
        source: "blog_compare",
        match_score: null,
      });
    }
  }

  console.log(`Loading inventory from WP sync JSON: ${wpSyncPath}`);
  for (const action of wpActions) {
    const wpPath = normalizePath(action.wp_path || "");
    const bcPath = normalizePath(action.bc_url_before || "");
    if (wpPath) addPath(oldPaths, oldSources, wpPath, "wp_sync_wp_path");
    if (bcPath) addPath(newPaths, newSources, bcPath, "wp_sync_bc_path");
    if (wpPath && bcPath && wpPath !== bcPath) {
      changedCandidates.push({
        from_path: wpPath,
        to_path: bcPath,
        status_code: "301",
        reason: "changed_slug_wp_sync",
        source: "wp_sync",
        match_score: null,
      });
    }
  }

  console.log("Collecting sitemap paths...");
  const [liveSitemapPaths, newSitemapPaths] = await Promise.all([
    collectSitemapPaths(opts.liveOrigin, opts.timeoutMs, opts.maxSitemaps),
    collectSitemapPaths(opts.newOrigin, opts.timeoutMs, opts.maxSitemaps),
  ]);

  liveSitemapPaths.forEach((p) => addPath(oldPaths, oldSources, p, "live_sitemap"));
  newSitemapPaths.forEach((p) => addPath(newPaths, newSources, p, "new_sitemap"));

  const byFrom = new Map();
  const conflicts = [];
  changedCandidates.forEach((candidate) => {
    const from = normalizePath(candidate.from_path);
    const to = normalizePath(candidate.to_path);
    if (!from || !to || from === to) return;
    if (!byFrom.has(from)) {
      byFrom.set(from, {
        toSet: new Set(),
        reasons: new Set(),
        sources: new Set(),
        scores: [],
      });
    }
    const entry = byFrom.get(from);
    entry.toSet.add(to);
    entry.reasons.add(candidate.reason);
    entry.sources.add(candidate.source);
    if (Number.isFinite(candidate.match_score)) entry.scores.push(candidate.match_score);
  });

  const redirectRows = [];
  for (const [from, entry] of byFrom.entries()) {
    // If the source path exists on the new site unchanged, do not force a redirect.
    // This avoids false conflict-driven coverage drops for URLs that are still valid.
    if (newPaths.has(from)) continue;

    const toList = [...entry.toSet];
    if (toList.length !== 1) {
      conflicts.push({
        from_path: from,
        to_options: toList.sort(),
      });
      continue;
    }
    redirectRows.push({
      from_path: from,
      to_path: toList[0],
      status_code: "301",
      reason: stringifySet(entry.reasons),
      source: stringifySet(entry.sources),
      avg_score: entry.scores.length
        ? entry.scores.reduce((sum, n) => sum + n, 0) / entry.scores.length
        : null,
    });
  }

  redirectRows.sort((a, b) => a.from_path.localeCompare(b.from_path));
  const redirectFromSet = new Set(redirectRows.map((row) => normalizePath(row.from_path)));
  const redirectToSet = new Set(redirectRows.map((row) => normalizePath(row.to_path)));

  const unchangedPaths = [...oldPaths].filter((p) => newPaths.has(p)).sort();
  const retiredPaths = [...oldPaths]
    .filter((p) => !newPaths.has(p) && !redirectFromSet.has(p))
    .sort();

  const linkRows = readLinkOccurrences(linkReportPath);
  const retiredLinkCounts = buildRetiredLinkCountMap(retiredPaths, linkRows);
  const retiredRows = retiredPaths.map((p) => ({
    path: p,
    reason: "no_replacement_found",
    source: stringifySet(oldSources.get(p) || new Set(["unknown"])),
    internal_links_found: retiredLinkCounts.get(p) || 0,
  }));

  const chainCount = redirectRows.filter((row) => redirectFromSet.has(normalizePath(row.to_path))).length;
  const loopCount = detectCycles(redirectRows);
  const redirectNeededCandidateCount = [...byFrom.keys()].filter((from) => !newPaths.has(normalizePath(from))).length;
  const changedCandidateCount = redirectNeededCandidateCount;
  const mappedCount = redirectRows.length;
  const unmappedCount = changedCandidateCount - mappedCount;
  const coveragePct = changedCandidateCount > 0 ? (mappedCount / changedCandidateCount) * 100 : 100;

  ensureDir(outRedirectCsv);
  ensureDir(outRetiredCsv);
  ensureDir(outReportMd);
  ensureDir(outJson);

  fs.writeFileSync(
    outRedirectCsv,
    `${toCsv([
      ["from_path", "to_path", "status_code", "reason", "source"],
      ...redirectRows.map((row) => [row.from_path, row.to_path, row.status_code, row.reason, row.source]),
    ])}\n`,
    "utf8",
  );

  fs.writeFileSync(
    outRetiredCsv,
    `${toCsv([
      ["path", "reason", "source", "internal_links_found"],
      ...retiredRows.map((row) => [row.path, row.reason, row.source, String(row.internal_links_found)]),
    ])}\n`,
    "utf8",
  );

  const reportLines = [];
  reportLines.push("# Redirect Coverage Report");
  reportLines.push("");
  reportLines.push(`Date: ${today}`);
  reportLines.push(`Policy: changed slugs only; no forced homepage redirects; unresolved pages remain 404/410.`);
  reportLines.push("");
  reportLines.push("## Inventory");
  reportLines.push(`- Old URL inventory: **${oldPaths.size}**`);
  reportLines.push(`- New URL inventory: **${newPaths.size}**`);
  reportLines.push(`- Unchanged URLs: **${unchangedPaths.length}**`);
  reportLines.push(`- Changed slug candidates: **${changedCandidateCount}**`);
  reportLines.push(`- Redirect rows generated: **${mappedCount}**`);
  reportLines.push(`- Unmapped changed candidates: **${unmappedCount}**`);
  reportLines.push(`- Retired URLs (404/410): **${retiredRows.length}**`);
  reportLines.push(`- Redirect coverage: **${coveragePct.toFixed(1)}%**`);
  reportLines.push("");
  reportLines.push("## Integrity Snapshot");
  reportLines.push(`- Redirect chains (>1 hop): **${chainCount}**`);
  reportLines.push(`- Redirect loops: **${loopCount}**`);
  reportLines.push(`- Redirect conflicts (same from_path -> multiple targets): **${conflicts.length}**`);
  reportLines.push(`- Low-confidence SEO mappings skipped (< ${opts.minMatchScore}): **${lowConfidenceSkipped.length}**`);
  reportLines.push("");

  if (conflicts.length) {
    reportLines.push("## Conflicts");
    reportLines.push("| From | Targets |");
    reportLines.push("|---|---|");
    conflicts.slice(0, 50).forEach((item) => {
      reportLines.push(`| \`${item.from_path}\` | ${item.to_options.map((p) => `\`${p}\``).join(", ")} |`);
    });
    if (conflicts.length > 50) reportLines.push(`- ...and ${conflicts.length - 50} more conflict rows.`);
    reportLines.push("");
  }

  const retiredLinked = retiredRows.filter((row) => Number(row.internal_links_found) > 0);
  if (retiredLinked.length) {
    reportLines.push("## Retired URLs Still Linked Internally");
    reportLines.push("| Path | Internal Links Found | Source |");
    reportLines.push("|---|---:|---|");
    retiredLinked.slice(0, 100).forEach((row) => {
      reportLines.push(`| \`${row.path}\` | ${row.internal_links_found} | ${row.source} |`);
    });
    if (retiredLinked.length > 100) reportLines.push(`- ...and ${retiredLinked.length - 100} more.`);
    reportLines.push("");
  }

  reportLines.push("## Output Files");
  reportLines.push(`- Redirect CSV: \`${path.relative(process.cwd(), outRedirectCsv)}\``);
  reportLines.push(`- Retired 404/410 CSV: \`${path.relative(process.cwd(), outRetiredCsv)}\``);
  reportLines.push(`- Coverage report: \`${path.relative(process.cwd(), outReportMd)}\``);
  reportLines.push(`- Coverage JSON: \`${path.relative(process.cwd(), outJson)}\``);
  reportLines.push("");

  fs.writeFileSync(outReportMd, `${reportLines.join("\n")}\n`, "utf8");

  const jsonOut = {
    generated_at: new Date().toISOString(),
    policy: {
      redirect_scope: "only_changed_slugs",
      no_replacement: "404_or_410",
    },
    inputs: {
      live_origin: opts.liveOrigin,
      new_origin: opts.newOrigin,
      seo_csv: seoCsvPath,
      blog_compare_json: blogComparePath,
      wp_sync_json: wpSyncPath,
      link_report_csv: linkReportPath || null,
      min_match_score: opts.minMatchScore,
    },
    metrics: {
      old_inventory_count: oldPaths.size,
      new_inventory_count: newPaths.size,
      unchanged_count: unchangedPaths.length,
      changed_candidates_count: changedCandidateCount,
      redirect_rows_count: mappedCount,
      changed_unmapped_count: unmappedCount,
      retired_count: retiredRows.length,
      redirect_coverage_pct: Number(coveragePct.toFixed(2)),
      chain_count: chainCount,
      loop_count: loopCount,
      conflict_count: conflicts.length,
      low_confidence_skipped_count: lowConfidenceSkipped.length,
      retired_with_internal_links_count: retiredLinked.length,
    },
    outputs: {
      redirect_csv: outRedirectCsv,
      retired_csv: outRetiredCsv,
      report_md: outReportMd,
    },
  };
  fs.writeFileSync(outJson, `${JSON.stringify(jsonOut, null, 2)}\n`, "utf8");

  console.log(`Redirect rows: ${mappedCount}`);
  console.log(`Retired rows: ${retiredRows.length}`);
  console.log(`Coverage: ${coveragePct.toFixed(1)}%`);
  console.log(`Report: ${outReportMd}`);
  console.log(`JSON: ${outJson}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
