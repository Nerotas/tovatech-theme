#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const { getAllContentPages, getContentPageById } = require("../bc-service");

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = {
    in: "./exports/page_seo.json",
    out: "./exports/page_seo.upsert.json",
    includeHidden: false,
    channelId: null,
    concurrency: 6,
  };

  for (let i = 0; i < args.length; i += 1) {
    const a = args[i];
    if (a === "--in") {
      opts.in = args[i + 1];
      i += 1;
    } else if (a === "--out") {
      opts.out = args[i + 1];
      i += 1;
    } else if (a === "--include-hidden") {
      opts.includeHidden = true;
    } else if (a === "--channel") {
      const idNum = Number(args[i + 1]);
      if (Number.isFinite(idNum)) opts.channelId = idNum;
      i += 1;
    } else if (a === "--concurrency") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n > 0) opts.concurrency = Math.max(1, Math.floor(n));
      i += 1;
    }
  }

  return opts;
}

function normalizeText(v) {
  return typeof v === "string" ? v.trim() : "";
}

function stripScriptsAndStyles(html) {
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, " ")
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, " ");
}

function decodeEntities(text) {
  return text
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function htmlToText(html) {
  if (!html) return "";
  const cleaned = stripScriptsAndStyles(String(html));
  const withBreaks = cleaned
    .replace(/<\s*br\s*\/?\s*>/gi, "\n")
    .replace(/<\s*\/p\s*>/gi, "\n")
    .replace(/<\s*\/h\d\s*>/gi, "\n")
    .replace(/<\s*li\s*>/gi, "- ");
  const noTags = withBreaks.replace(/<[^>]+>/g, " ");
  return decodeEntities(noTags.replace(/\s*\n\s*/g, "\n").trim());
}

function tokenize(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .split(" ")
    .map((x) => x.trim())
    .filter(Boolean);
}

function resolveSandboxRoot() {
  const candidates = [
    path.resolve(process.cwd(), "sandbox-for-page-builder"),
    path.resolve(process.cwd(), "..", "sandbox-for-page-builder"),
  ];
  for (const p of candidates) {
    try {
      if (fs.existsSync(p) && fs.statSync(p).isDirectory()) return p;
    } catch (e) {
      // ignore
    }
  }
  return null;
}

function bestMatchFile(files, page) {
  const urlSlug = String(page.url || "").replace(/^\/+|\/+$/g, "");
  const urlTokens = tokenize(urlSlug);
  const nameTokens = tokenize(page.name);
  const want = new Set([...urlTokens, ...nameTokens]);

  let best = null;
  let bestScore = -1;

  for (const f of files) {
    const base = path.basename(f, path.extname(f));
    const fileTokens = tokenize(base);
    if (!fileTokens.length) continue;

    let overlap = 0;
    for (const t of fileTokens) {
      if (want.has(t)) overlap += 1;
    }

    // Favor matches that include the first URL token (usually most distinctive)
    const firstUrlToken = urlTokens[0];
    const bonus = firstUrlToken && fileTokens.includes(firstUrlToken) ? 3 : 0;

    const score = overlap * 2 + bonus;
    if (score > bestScore) {
      bestScore = score;
      best = f;
    }
  }

  return bestScore > 0 ? best : null;
}

function extractFirstParagraph(html) {
  if (!html) return "";
  const re = /<p\b[^>]*>([\s\S]*?)<\/p>/gi;
  let m;
  while ((m = re.exec(html))) {
    const snippet = m[1];
    const text = htmlToText(snippet);
    const normalized = text.replace(/\s+/g, " ").trim();
    if (normalized.length >= 40) return normalized;
  }
  return "";
}

function truncateAtWord(text, maxLen) {
  const t = normalizeText(text);
  if (!t) return "";
  if (t.length <= maxLen) return t;
  const cut = t.slice(0, maxLen + 1);
  const lastSpace = cut.lastIndexOf(" ");
  const out = (lastSpace > 40 ? cut.slice(0, lastSpace) : t.slice(0, maxLen)).trim();
  return out.replace(/[\s\.,;:!-]+$/g, "");
}

function titleCaseSpaces(s) {
  return String(s || "").replace(/\s+/g, " ").trim();
}

function inferTitleSuffixByChannel(pages) {
  // For each channel, find the most common suffix after '|'
  const countsByChannel = new Map();

  for (const p of pages) {
    const metaTitle = normalizeText(p && p.meta_title);
    if (!metaTitle) continue;

    const parts = metaTitle.split("|").map((x) => x.trim()).filter(Boolean);
    if (parts.length < 2) continue;

    const suffix = parts[parts.length - 1];
    const channelId = Number(p.channel_id);
    const key = Number.isFinite(channelId) ? channelId : "__none__";

    if (!countsByChannel.has(key)) countsByChannel.set(key, new Map());
    const map = countsByChannel.get(key);
    map.set(suffix, (map.get(suffix) || 0) + 1);
  }

  const winnerByChannel = new Map();
  for (const [channelKey, m] of countsByChannel.entries()) {
    let best = null;
    let bestCount = 0;
    for (const [suffix, c] of m.entries()) {
      if (c > bestCount) {
        best = suffix;
        bestCount = c;
      }
    }
    if (best) winnerByChannel.set(channelKey, best);
  }

  return winnerByChannel;
}

async function asyncPool(concurrency, items, mapper) {
  const results = new Array(items.length);
  let idx = 0;

  async function worker() {
    while (idx < items.length) {
      const current = idx;
      idx += 1;
      results[current] = await mapper(items[current], current);
    }
  }

  const workers = [];
  for (let i = 0; i < Math.min(concurrency, items.length); i += 1) workers.push(worker());
  await Promise.all(workers);
  return results;
}

async function main() {
  const opts = parseArgs();

  const inPath = path.resolve(process.cwd(), opts.in);
  if (!fs.existsSync(inPath)) {
    throw new Error(
      `Input file not found: ${inPath}. Generate it with: node scripts/seo/check-pages-seo.js --out ./exports/page_seo.json`
    );
  }

  const requested = JSON.parse(fs.readFileSync(inPath, "utf8"));
  if (!Array.isArray(requested)) {
    throw new Error("Input must be a JSON array (output of check-pages-seo.js)");
  }

  const allPages = await getAllContentPages();
  const suffixByChannel = inferTitleSuffixByChannel(allPages);

  const sandboxRoot = resolveSandboxRoot();
  const industriesDir = sandboxRoot ? path.join(sandboxRoot, "industries") : null;
  const industryFiles =
    industriesDir && fs.existsSync(industriesDir)
      ? fs
          .readdirSync(industriesDir)
          .filter((n) => n.toLowerCase().endsWith(".html"))
          .map((n) => path.join(industriesDir, n))
      : [];

  const requestedFiltered = requested
    .filter((p) => (opts.includeHidden ? true : p && p.is_visible !== false))
    .filter((p) => (Number.isFinite(opts.channelId) ? Number(p.channel_id) === opts.channelId : true));

  const byId = new Map(allPages.map((p) => [Number(p.id), p]));

  const targets = requestedFiltered
    .map((p) => {
      const id = Number(p.id);
      const live = byId.get(id) || p;
      return {
        id,
        channel_id: Number(live.channel_id),
        name: live.name,
        url: live.url,
        is_visible: live.is_visible,
        meta_title: normalizeText(live.meta_title),
        meta_description: normalizeText(live.meta_description),
        missing: Array.isArray(p.missing) ? p.missing : [],
      };
    })
    .filter((p) => Number.isFinite(p.id));

  const generated = await asyncPool(opts.concurrency, targets, async (p) => {
    const patch = {
      id: p.id,
      channel_id: p.channel_id,
      url: p.url,
      name: p.name,
      fields: {},
    };

    const channelKey = Number.isFinite(p.channel_id) ? p.channel_id : "__none__";
    const suffix = suffixByChannel.get(channelKey) || suffixByChannel.get("__none__") || "";

    if (!p.meta_title) {
      const base = titleCaseSpaces(p.name);
      const candidate = suffix ? `${base} | ${suffix}` : base;
      patch.fields.meta_title = truncateAtWord(candidate.replace(/\s+/g, " ").trim(), 70);
    }

    if (!p.meta_description) {
      // Fetch full page to try to extract body text
      let body = "";
      try {
        const full = await getContentPageById(p.id);
        body = full && full.body ? String(full.body) : "";
      } catch (e) {
        body = "";
      }

      // Page Builder content pages often don't expose body via the API.
      // Best-effort: try to locate a matching local HTML file under sandbox-for-page-builder.
      if (!body && industryFiles.length) {
        const match = bestMatchFile(industryFiles, p);
        if (match) {
          try {
            body = fs.readFileSync(match, "utf8");
          } catch (e) {
            // ignore
          }
        }
      }

      const firstParagraph = extractFirstParagraph(body);
      const text = firstParagraph || htmlToText(body);
      const firstLine =
        firstParagraph ||
        text
          .split("\n")
          .map((x) => x.trim())
          .filter(Boolean)
          .find((x) => x.length >= 40) ||
        text.replace(/\s+/g, " ").trim();

      if (firstLine) {
        const cleaned = String(firstLine).replace(/\s+/g, " ").trim();
        patch.fields.meta_description = truncateAtWord(cleaned, 160);
      } else {
        const base = titleCaseSpaces(p.name);
        patch.fields.meta_description = truncateAtWord(
          suffix ? `Learn more about ${base} at ${suffix}.` : `Learn more about ${base}.`,
          160
        );
      }
    }

    return patch;
  });

  const upserts = generated
    .filter((p) => p && p.fields && Object.keys(p.fields).length > 0)
    .map((p) => ({
      id: p.id,
      channel_id: p.channel_id,
      name: p.name,
      url: p.url,
      ...p.fields,
    }));

  const outPath = path.resolve(process.cwd(), opts.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(
    outPath,
    JSON.stringify(
      {
        generated_at: new Date().toISOString(),
        source: "generate-pages-seo.js",
        count: upserts.length,
        pages: upserts,
      },
      null,
      2
    )
  );

  console.log(`Generated ${upserts.length} page SEO patches -> ${outPath}`);
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
