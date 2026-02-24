#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const DEFAULTS = {
  csvIn: "./exports/live-vs-local-seo-aeo-comparison-2026-02-24.csv",
  outMd: "../FINDABILITY-GATE-2026-02-24.md",
  localOrigin: "http://localhost:3000",
  timeoutMs: 7000,
  maxInternalLinksToCheck: 500,
  technicalScope: "exact",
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

function pct(numerator, denominator) {
  if (!denominator) return 0;
  return (numerator / denominator) * 100;
}

function fmt(n, d = 1) {
  return Number.isFinite(n) ? n.toFixed(d) : "0.0";
}

function avg(arr) {
  if (!arr.length) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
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

function passFail(ok) {
  return ok ? "PASS" : "FAIL";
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
    const status = await fetchStatus(`${opts.localOrigin}${p}`, opts.timeoutMs);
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

  const overallPass = gates.every((g) => g.pass);

  const lines = [];
  lines.push("# Findability Gate Report");
  lines.push("");
  lines.push("Date: 2026-02-24");
  lines.push(`Input comparison CSV: \`${path.relative(path.resolve(__dirname, ".."), inPath)}\``);
  lines.push(`New site origin: \`${opts.localOrigin}\``);
  lines.push("");
  lines.push(`Overall Decision: **${overallPass ? "GO" : "NO-GO"}**`);
  lines.push("");
  lines.push("## Gate Results");
  lines.push("| Gate | Target | Measured | Result |");
  lines.push("|---|---|---|---|");
  for (const g of gates) {
    lines.push(`| ${g.id} ${g.name} | ${g.target} | ${g.measured} | **${passFail(g.pass)}** |`);
  }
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

  fs.writeFileSync(outPath, `${lines.join("\n")}\n`);
  console.log(`Wrote ${outPath}`);
  console.log(`Overall: ${overallPass ? "GO" : "NO-GO"}`);
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
