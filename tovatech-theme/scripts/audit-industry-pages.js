#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = {
    dir: "./sandbox-for-page-builder/industries",
    out: "./tovatech-theme/exports/industry-pages-audit.json",
    includeHtmlSnippets: false,
  };

  for (let i = 0; i < args.length; i += 1) {
    const a = args[i];
    if (a === "--dir") {
      opts.dir = args[i + 1];
      i += 1;
    } else if (a === "--out") {
      opts.out = args[i + 1];
      i += 1;
    } else if (a === "--include-html") {
      opts.includeHtmlSnippets = true;
    }
  }

  return opts;
}

function normalizeWhitespace(s) {
  return String(s || "").replace(/\s+/g, " ").trim();
}

function stripScriptsAndStyles(html) {
  return String(html)
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, " ")
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, " ");
}

function decodeEntities(text) {
  return String(text)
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
  const cleaned = stripScriptsAndStyles(html);
  const noTags = cleaned.replace(/<[^>]+>/g, " ");
  return decodeEntities(noTags);
}

function getFirstMatch(html, re) {
  const m = re.exec(html);
  return m ? m[1] : "";
}

function getAllMatches(html, re) {
  const out = [];
  let m;
  while ((m = re.exec(html))) out.push(m);
  return out;
}

function countWords(text) {
  const t = normalizeWhitespace(text);
  if (!t) return 0;
  return t.split(" ").filter(Boolean).length;
}

function main() {
  const opts = parseArgs();

  const dir = path.resolve(process.cwd(), opts.dir);
  if (!fs.existsSync(dir)) {
    console.error(`Directory not found: ${dir}`);
    process.exit(1);
  }

  const files = fs
    .readdirSync(dir)
    .filter((n) => n.toLowerCase().endsWith(".html"))
    .map((n) => path.join(dir, n))
    .sort();

  const results = [];

  for (const file of files) {
    const html = fs.readFileSync(file, "utf8");

    const h1Raw = getFirstMatch(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
    const leadRaw = getFirstMatch(html, /<p\b[^>]*class=["'][^"']*\blead\b[^"']*["'][^>]*>([\s\S]*?)<\/p>/i);

    const h1 = normalizeWhitespace(htmlToText(h1Raw));
    const lead = normalizeWhitespace(htmlToText(leadRaw));

    const h1Count = getAllMatches(html, /<h1\b[^>]*>/gi).length;
    const h2Count = getAllMatches(html, /<h2\b[^>]*>/gi).length;

    const imgMatches = getAllMatches(html, /<img\b[^>]*>/gi);
    const images = imgMatches.map((m) => {
      const tag = m[0];
      const src = (tag.match(/\ssrc=["']([^"']+)["']/i) || [])[1] || "";
      const alt = (tag.match(/\salt=["']([^"']*)["']/i) || [])[1] || "";
      return { src, alt: normalizeWhitespace(alt) };
    });

    const links = getAllMatches(html, /<a\b[^>]*href=["']([^"']+)["'][^>]*>/gi).map((m) => m[1]);
    const internalLinks = links.filter((href) => href.startsWith("/"));
    const externalLinks = links.filter((href) => /^https?:\/\//i.test(href));

    const text = htmlToText(html);
    const wordCount = countWords(text);

    const hasCTA = /class=["'][^"']*industry-cta[^"']*["']/.test(html);
    const hasSchema = /application\/ld\+json/i.test(html);

    const missing = [];
    if (!h1) missing.push("h1");
    if (h1Count !== 1) missing.push("single_h1");
    if (!lead) missing.push("lead");
    if (h2Count < 2) missing.push("sections");
    if (!images.length) missing.push("image");
    if (images.some((img) => !img.alt)) missing.push("image_alt");
    if (!internalLinks.length) missing.push("internal_links");
    if (!hasCTA) missing.push("cta");

    results.push({
      file: path.relative(process.cwd(), file),
      h1,
      lead,
      h1Count,
      h2Count,
      wordCount,
      internalLinkCount: internalLinks.length,
      externalLinkCount: externalLinks.length,
      imageCount: images.length,
      images,
      hasSchema,
      hasCTA,
      missing,
      ...(opts.includeHtmlSnippets ? { htmlPreview: html.slice(0, 500) } : {}),
    });
  }

  const outPath = path.resolve(process.cwd(), opts.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(
    outPath,
    JSON.stringify(
      {
        generated_at: new Date().toISOString(),
        count: results.length,
        results,
        summary: {
          avgWords: results.length
            ? Math.round(results.reduce((sum, r) => sum + r.wordCount, 0) / results.length)
            : 0,
          missingCounts: results.reduce((acc, r) => {
            for (const m of r.missing) acc[m] = (acc[m] || 0) + 1;
            return acc;
          }, {}),
        },
      },
      null,
      2
    )
  );

  console.log(`Audited ${results.length} pages -> ${outPath}`);
}

main();
