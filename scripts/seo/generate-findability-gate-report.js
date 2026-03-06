#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const DEFAULTS = {
  csvIn: "../../exports/live-vs-local-seo-aeo-comparison-2026-02-24.csv",
  outMd: "../../reports/seo/FINDABILITY-GATE-2026-02-24.md",
  localOrigin: "http://localhost:3000",
  timeoutMs: 12000,
  maxInternalLinksToCheck: 500,
  technicalScope: "exact",
  targetAvgTotalScore: 80,
  minExactSeoDelta: 1.0,
  minMetaOverall: 95.0,
  minH1Overall: 98.0,
};

const MONEY_PAGES = [
  "/",
  "/ultrasonic-cleaners/",
  "/ultrasonic-cleaners/benchtop/",
  "/ultrasonic-cleaners/industrial/",
  "/ultrasonic-cleaners/accessories/",
  "/ultrasonic-cleaners/kits/",
  "/cleaning-with-flammable-solvents/",
  "/digital-scales/",
  "/moisture-analyzers/",
  "/steam-jet-cleaners/",
];

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };
  for (let i = 0; i < args.length; i += 1) {
    const a = args[i];
    if (a === "--in") {
      opts.csvIn = args[i + 1];
      i += 1;
    } else if (a === "--out") {
      opts.outMd = args[i + 1];
      i += 1;
    } else if (a === "--local-origin") {
      opts.localOrigin = args[i + 1];
      i += 1;
    } else if (a === "--timeout-ms") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n > 0) opts.timeoutMs = n;
      i += 1;
    } else if (a === "--max-links") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n > 0) opts.maxInternalLinksToCheck = Math.floor(n);
      i += 1;
    } else if (a === "--technical-scope") {
      const v = String(args[i + 1] || "").toLowerCase();
      if (v === "exact" || v === "all") opts.technicalScope = v;
      i += 1;
    } else if (a === "--target-avg-total") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n > 0) opts.targetAvgTotalScore = n;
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
  if (p.length > 1 && !p.endsWith("/") && !/\.[a-z0-9]{2,5}$/i.test(p) && !p.endsWith(".php")) {
    p += "/";
  }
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

function pct(numerator, denominator) {
  if (!denominator) return 0;
  return (numerator / denominator) * 100;
}

function fmt(n, d = 1) {
  return Number.isFinite(n) ? n.toFixed(d) : "0.0";
}

function fmtSigned(n, d = 1) {
  if (!Number.isFinite(n)) return "0.0";
  const v = n.toFixed(d);
  return n > 0 ? `+${v}` : v;
}

function avg(arr) {
  if (!arr.length) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

function weightedAvg(values, valueSelector, weightSelector) {
  let weightedSum = 0;
  let totalWeight = 0;
  for (const value of values) {
    const v = Number(valueSelector(value));
    const w = Number(weightSelector(value));
    if (!Number.isFinite(v) || !Number.isFinite(w) || w <= 0) continue;
    weightedSum += v * w;
    totalWeight += w;
  }
  return totalWeight > 0 ? weightedSum / totalWeight : 0;
}

function parseLinks(html, origin) {
  const links = new Set();
  const re = /<a\b[^>]*\bhref\s*=\s*["']([^"']+)["'][^>]*>/gi;
  let m = re.exec(html);
  while (m) {
    const href = m[1].trim();
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
      m = re.exec(html);
      continue;
    }
    try {
      const u = new URL(href, origin);
      if (u.hostname !== new URL(origin).hostname) {
        m = re.exec(html);
        continue;
      }
      const p = normalizePath(u.pathname);
      if (/^\/stencil\//.test(p)) {
        m = re.exec(html);
        continue;
      }
      if (
        /^\/(cart\.php|checkout|login\.php|account\.php|giftcertificates\.php|wishlist\.php|compare)/.test(p)
      ) {
        m = re.exec(html);
        continue;
      }
      if (/\.(jpg|jpeg|png|gif|svg|webp|pdf|css|js|woff2?|ttf)$/i.test(p)) {
        m = re.exec(html);
        continue;
      }
      links.add(p);
    } catch (err) {
      // Ignore malformed links.
    }
    m = re.exec(html);
  }
  return [...links];
}

async function fetchHtml(url, timeoutMs) {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: { "User-Agent": "Mozilla/5.0 (compatible; FindabilityGateBot/1.0)" },
    });
    const html = await res.text();
    return { status: res.status, html };
  } catch (err) {
    return { status: 0, html: "" };
  } finally {
    clearTimeout(t);
  }
}

async function fetchStatus(url, timeoutMs) {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: { "User-Agent": "Mozilla/5.0 (compatible; FindabilityGateBot/1.0)" },
    });
    return res.status;
  } catch (err) {
    return 0;
  } finally {
    clearTimeout(t);
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchStatusWithRetry(url, timeoutMs, retries = 1) {
  let status = await fetchStatus(url, timeoutMs);
  for (let attempt = 0; attempt < retries && status === 0; attempt += 1) {
    await sleep(250);
    status = await fetchStatus(url, timeoutMs);
  }
  return status;
}

async function asyncPool(concurrency, items, mapper) {
  const results = new Array(items.length);
  let idx = 0;
  async function worker() {
    // eslint-disable-next-line no-constant-condition
    while (true) {
      const cur = idx;
      idx += 1;
      if (cur >= items.length) return;
      // eslint-disable-next-line no-await-in-loop
      results[cur] = await mapper(items[cur], cur);
    }
  }
  const workers = [];
  const n = Math.min(concurrency, items.length);
  for (let i = 0; i < n; i += 1) workers.push(worker());
  await Promise.all(workers);
  return results;
}

function targetStatus(ok) {
  return ok ? "On Target" : "Below Target";
}

async function main() {
  const opts = parseArgs();
  const inPath = path.resolve(__dirname, opts.csvIn);
  const outPath = path.resolve(__dirname, opts.outMd);

  if (!fs.existsSync(inPath)) {
    throw new Error(`Input CSV not found: ${inPath}`);
  }

  const rows = parseCsv(fs.readFileSync(inPath, "utf8"));
  const compared = rows.filter((r) => r.status !== "Unmatched");
  const exact = compared.filter((r) => r.match_type === "exact");
  const avgTotalScore = avg(compared.map((r) => Number(r.local_total_score || 0)));
  const avgLiveTotalScore = avg(compared.map((r) => Number(r.live_total_score || 0)));
  const avgLocalSeoScore = avg(compared.map((r) => Number(r.local_seo_score || 0)));
  const avgLiveSeoScore = avg(compared.map((r) => Number(r.live_seo_score || 0)));
  const avgLocalAeoScore = avg(compared.map((r) => Number(r.local_aeo_score || 0)));
  const avgLiveAeoScore = avg(compared.map((r) => Number(r.live_aeo_score || 0)));

  const confidenceWeightedDelta = weightedAvg(
    compared,
    (r) => Number(r.delta_total_score || 0),
    (r) => {
      const w = Number(r.confidence_weight);
      return Number.isFinite(w) && w > 0 ? w : 1;
    },
  );
  const confidenceWeightedLocalScore = weightedAvg(
    compared,
    (r) => Number(r.local_total_score || 0),
    (r) => {
      const w = Number(r.confidence_weight);
      return Number.isFinite(w) && w > 0 ? w : 1;
    },
  );
  const confidenceWeightedLiveScore = weightedAvg(
    compared,
    (r) => Number(r.live_total_score || 0),
    (r) => {
      const w = Number(r.confidence_weight);
      return Number.isFinite(w) && w > 0 ? w : 1;
    },
  );
  const businessWeightedDelta = weightedAvg(
    compared,
    (r) => Number(r.delta_total_score || 0),
    (r) => {
      const c = Number(r.confidence_weight);
      const t = Number(r.traffic_weight);
      const confidence = Number.isFinite(c) && c > 0 ? c : 1;
      const traffic = Number.isFinite(t) && t > 0 ? t : 1;
      return confidence * traffic;
    },
  );
  const businessWeightedLocalScore = weightedAvg(
    compared,
    (r) => Number(r.local_total_score || 0),
    (r) => {
      const c = Number(r.confidence_weight);
      const t = Number(r.traffic_weight);
      const confidence = Number.isFinite(c) && c > 0 ? c : 1;
      const traffic = Number.isFinite(t) && t > 0 ? t : 1;
      return confidence * traffic;
    },
  );
  const businessWeightedLiveScore = weightedAvg(
    compared,
    (r) => Number(r.live_total_score || 0),
    (r) => {
      const c = Number(r.confidence_weight);
      const t = Number(r.traffic_weight);
      const confidence = Number.isFinite(c) && c > 0 ? c : 1;
      const traffic = Number.isFinite(t) && t > 0 ? t : 1;
      return confidence * traffic;
    },
  );
  const improvedCount = compared.filter((r) => r.status === "Improved").length;
  const neutralCount = compared.filter((r) => r.status === "Neutral").length;
  const regressedCount = compared.filter((r) => r.status === "Regressed").length;

  const exactSeoDelta =
    avg(exact.map((r) => Number(r.local_seo_score || 0))) -
    avg(exact.map((r) => Number(r.live_seo_score || 0)));

  const metaInRange = (r) => {
    const len = Number(r.local_meta_desc_len || 0);
    return len >= 120 && len <= 160;
  };
  const metaOverallPct = pct(compared.filter(metaInRange).length, compared.length);
  const metaExactPct = pct(exact.filter(metaInRange).length, exact.length);

  const singleH1 = (r) => Number(r.local_h1_count || 0) === 1;
  const h1OverallPct = pct(compared.filter(singleH1).length, compared.length);

  const moneyRows = compared.filter((r) => MONEY_PAGES.includes(normalizePath(r.path)));
  const moneySingleH1All = moneyRows.length > 0 && moneyRows.every(singleH1);

  // Technical crawlability checks (new site)
  const technicalRows = opts.technicalScope === "all" ? compared : exact;
  const comparedPaths = [...new Set(technicalRows.map((r) => normalizePath(r.path)))];
  const pageChecks = await asyncPool(6, comparedPaths, async (p) => {
    const url = `${opts.localOrigin}${p}`;
    const { status, html } = await fetchHtml(url, opts.timeoutMs);
    const robotsMatch =
      html.match(/<meta\b[^>]*name=["']robots["'][^>]*content=["']([^"']*)["'][^>]*>/i) ||
      html.match(/<meta\b[^>]*content=["']([^"']*)["'][^>]*name=["']robots["'][^>]*>/i);
    const robots = robotsMatch ? String(robotsMatch[1] || "").toLowerCase() : "";
    const hasCanonical =
      /<link\b[^>]*rel=["'][^"']*canonical[^"']*["'][^>]*href=["'][^"']+["'][^>]*>/i.test(html) ||
      /<link\b[^>]*href=["'][^"']+["'][^>]*rel=["'][^"']*canonical[^"']*["'][^>]*>/i.test(html);
    const noindex = robots.includes("noindex");
    const links = parseLinks(html, opts.localOrigin);
    return { path: p, status, hasCanonical, noindex, links };
  });

  const missingCanonical = pageChecks.filter((p) => !p.hasCanonical).map((p) => p.path);
  const noindexPaths = pageChecks.filter((p) => p.noindex).map((p) => p.path);

  const allLinks = [...new Set(pageChecks.flatMap((p) => p.links))];
  const linkSample = allLinks.slice(0, opts.maxInternalLinksToCheck);
  const linkStatuses = await asyncPool(8, linkSample, async (p) => {
    const status = await fetchStatusWithRetry(`${opts.localOrigin}${p}`, opts.timeoutMs, 1);
    return { path: p, status };
  });
  const brokenLinks = linkStatuses.filter((l) => l.status >= 400 || l.status === 0);

  // Landing page rule
  const landingRows = compared.filter((r) => ["/", "/ultrasonic-cleaners/"].includes(normalizePath(r.path)));
  const landingPass =
    landingRows.length === 2 &&
    landingRows.every((r) => Number(r.local_total_score || 0) > Number(r.live_total_score || 0));

  const gates = [
    {
      id: "T0",
      name: "Average New-Site Score",
      target: `avg local total score >= ${opts.targetAvgTotalScore.toFixed(1)}`,
      measured: `avg ${fmt(avgTotalScore, 1)}`,
      pass: avgTotalScore >= opts.targetAvgTotalScore,
    },
    {
      id: "G1",
      name: "Exact-Path SEO Average Delta",
      target: `new-site exact avg SEO >= live +${opts.minExactSeoDelta.toFixed(1)}`,
      measured: `delta ${fmt(exactSeoDelta, 2)}`,
      pass: exactSeoDelta >= opts.minExactSeoDelta,
    },
    {
      id: "G2",
      name: "Meta Description Compliance",
      target: "exact-path 100% in 120-160 and overall >= 95%",
      measured: `exact ${fmt(metaExactPct, 1)}%, overall ${fmt(metaOverallPct, 1)}%`,
      pass: metaExactPct === 100 && metaOverallPct >= opts.minMetaOverall,
    },
    {
      id: "G3",
      name: "H1 Compliance",
      target: `single H1 >= ${opts.minH1Overall.toFixed(0)}% overall and 100% on money pages`,
      measured: `overall ${fmt(h1OverallPct, 1)}%, money-page 100%=${moneySingleH1All ? "yes" : "no"}`,
      pass: h1OverallPct >= opts.minH1Overall && moneySingleH1All,
    },
    {
      id: "G4",
      name: "Technical Crawlability",
      target: "0 missing canonical, 0 noindex, 0 broken internal links",
      measured: `missing canonical ${missingCanonical.length}, noindex ${noindexPaths.length}, broken links ${brokenLinks.length}`,
      pass: missingCanonical.length === 0 && noindexPaths.length === 0 && brokenLinks.length === 0,
    },
    {
      id: "G5",
      name: "Landing Page Wins",
      target: "`/` and `/ultrasonic-cleaners/` both score above live",
      measured:
        landingRows.length === 2
          ? landingRows
              .map(
                (r) =>
                  `${normalizePath(r.path)} ${Number(r.local_total_score)} vs ${Number(r.live_total_score)}`,
              )
              .join("; ")
          : "missing landing rows",
      pass: landingPass,
    },
  ];

  const targetsMet = gates.filter((g) => g.pass).length;
  const totalTargets = gates.length;
  const targetsMetPct = pct(targetsMet, totalTargets);

  const lines = [];
  lines.push("# Findability Gate Report");
  lines.push("");
  lines.push("Date: 2026-02-24");
  lines.push(`Input comparison CSV: \`${path.relative(path.resolve(__dirname, "../.."), inPath)}\``);
  lines.push(`New site origin: \`${opts.localOrigin}\``);
  lines.push("");
  lines.push("Mode: **Target Tracking** (non-blocking)");
  lines.push(`Targets Met: **${targetsMet}/${totalTargets} (${fmt(targetsMetPct, 1)}%)**`);
  lines.push("");
  lines.push("## Executive Scorecard");
  lines.push("| Category | New Site | Live Site | Delta |");
  lines.push("|---|---:|---:|---:|");
  lines.push(
    `| Overall Site Score (Avg Total) | ${fmt(avgTotalScore, 1)} | ${fmt(avgLiveTotalScore, 1)} | ${fmtSigned(avgTotalScore - avgLiveTotalScore, 1)} |`,
  );
  lines.push(
    `| SEO Score (Avg) | ${fmt(avgLocalSeoScore, 1)} | ${fmt(avgLiveSeoScore, 1)} | ${fmtSigned(avgLocalSeoScore - avgLiveSeoScore, 1)} |`,
  );
  lines.push(
    `| AEO Score (Avg) | ${fmt(avgLocalAeoScore, 1)} | ${fmt(avgLiveAeoScore, 1)} | ${fmtSigned(avgLocalAeoScore - avgLiveAeoScore, 1)} |`,
  );
  lines.push(
    `| Confidence-Weighted Site Score | ${fmt(confidenceWeightedLocalScore, 2)} | ${fmt(
      confidenceWeightedLiveScore,
      2,
    )} | ${fmtSigned(confidenceWeightedDelta, 2)} |`,
  );
  lines.push(
    `| Business-Weighted Site Score | ${fmt(businessWeightedLocalScore, 2)} | ${fmt(
      businessWeightedLiveScore,
      2,
    )} | ${fmtSigned(businessWeightedDelta, 2)} |`,
  );
  lines.push(`| Improved / Neutral / Regressed | ${improvedCount} / ${neutralCount} / ${regressedCount} | - | - |`);
  lines.push("");
  lines.push("## Score Definitions");
  lines.push("### Overall Site Score (Avg Total)");
  lines.push("- What it is: The average of each page's `total_score` across all compared rows in the input CSV.");
  lines.push("- How it is scored: `total_score = seo_score + aeo_score` per page, then averaged.");
  lines.push("- Why it is valuable: It gives one clear KPI for whether the new site quality is actually higher than live.");
  lines.push("");
  lines.push("### SEO Score (Avg)");
  lines.push("- What it is: Average classic SEO quality score over the compared set.");
  lines.push("- How it is scored: Per page, max 60 points from title, meta description, H1, canonical, indexability, content depth, internal links, and structured data presence.");
  lines.push("- Why it is valuable: It tracks baseline search-engine readiness that supports sustainable ranking growth.");
  lines.push("");
  lines.push("### AEO Score (Avg)");
  lines.push("- What it is: Average answer-engine optimization score over the compared set.");
  lines.push("- How it is scored: Per page, max 40 points from FAQ/HowTo/Product/ItemList-style schema and answer-extractability patterns.");
  lines.push("- Why it is valuable: It measures how well your content can win AI answers and rich result opportunities.");
  lines.push("");
  lines.push("### Confidence-Weighted Site Score");
  lines.push("- What it is: Site score adjusted for match confidence between local and live pages.");
  lines.push("- How it is scored: Weighted average using `confidence_weight` from the comparison CSV (exact and stronger mappings contribute more).");
  lines.push("- Why it is valuable: It limits distortion from low-confidence URL mappings.");
  lines.push("");
  lines.push("### Business-Weighted Site Score");
  lines.push("- What it is: Site score adjusted by confidence and business traffic weight.");
  lines.push("- How it is scored: Weighted average using `confidence_weight * traffic_weight`; when no traffic file is supplied, weight defaults to `1.0`.");
  lines.push("- Why it is valuable: It focuses decisions on pages that matter most for traffic and ultrasonic-cleaner sales.");
  lines.push("");
  lines.push("## Gate Targets");
  lines.push("| Metric | Target | Measured | Status |");
  lines.push("|---|---|---|---|");
  for (const g of gates) {
    lines.push(`| ${g.id} ${g.name} | ${g.target} | ${g.measured} | **${targetStatus(g.pass)}** |`);
  }
  lines.push("");
  lines.push("## Scoring System (Quick)");
  lines.push("- Per-page total score = `SEO score + AEO score`.");
  lines.push("- Current weighting is `SEO max 60` + `AEO max 40` (total max 100).");
  lines.push("- `SEO score` covers title/meta length, single H1, canonical, indexability, content depth, internal links, and structured data presence.");
  lines.push("- `AEO score` covers answer-extractability signals such as FAQ schema, Collection/Product/ItemList schema, visible FAQ/QA patterns, and heading structure.");
  lines.push("- Report averages are calculated from the compared page set in the input CSV.");
  lines.push("");
  lines.push("## Methodology Defense");
  lines.push("- This is an **internal composite KPI**, not an official Google/Bing ranking score.");
  lines.push(
    "- There is no single widely accepted industry score for SEO+AEO; most tools use proprietary models. Our method is intentionally transparent and repeatable.",
  );
  lines.push("- The underlying signals are widely accepted best practices from search-engine guidance and schema standards (indexability, canonicalization, metadata, headings, internal linking, structured data, answer clarity).");
  lines.push("- Why this is defensible for decision-making: **Transparent** (signals and thresholds are visible in code and output).");
  lines.push("- Why this is defensible for decision-making: **Deterministic** (same input gives same score for consistent before/after comparisons).");
  lines.push("- Why this is defensible for decision-making: **Actionable** (each point maps to concrete page-level fixes).");
  lines.push("- Why this is defensible for decision-making: **Business-aligned** (combines crawlability fundamentals with AI answer extractability).");
  lines.push("- Known limits (important to state):");
  lines.push("- Known limits: It does not predict exact organic ranking positions.");
  lines.push("- Known limits: It does not model backlink authority, competitor strength, or query-level intent shifts.");
  lines.push("- Known limits: It is a pre-launch quality proxy and should be paired with post-launch GSC/analytics outcomes.");
  lines.push("");
  lines.push("## Coverage");
  lines.push(`- Compared pages: ${compared.length}`);
  lines.push(`- Exact-path pages: ${exact.length}`);
  lines.push(`- Money pages evaluated: ${moneyRows.length}/${MONEY_PAGES.length}`);
  lines.push(`- Technical scope: ${opts.technicalScope} (${comparedPaths.length} pages crawled)`);
  lines.push(`- Internal links checked: ${allLinks.length}`);
  if (allLinks.length > linkSample.length) {
    lines.push(`- Internal links sampled: ${linkSample.length} (cap ${opts.maxInternalLinksToCheck})`);
  }
  lines.push("");

  if (missingCanonical.length) {
    lines.push("## Missing Canonical");
    for (const p of missingCanonical) lines.push(`- \`${p}\``);
    lines.push("");
  }
  if (noindexPaths.length) {
    lines.push("## Noindex Pages");
    for (const p of noindexPaths) lines.push(`- \`${p}\``);
    lines.push("");
  }
  if (brokenLinks.length) {
    lines.push("## Broken Internal Links");
    for (const b of brokenLinks.slice(0, 100)) {
      lines.push(`- \`${b.path}\` (status ${b.status})`);
    }
    if (brokenLinks.length > 100) {
      lines.push(`- ... plus ${brokenLinks.length - 100} more`);
    }
    lines.push("");
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${lines.join("\n")}\n`);
  console.log(`Wrote ${outPath}`);
  console.log(`Targets met: ${targetsMet}/${totalTargets}`);
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
