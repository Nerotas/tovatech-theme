#!/usr/bin/env node
/* eslint-disable no-console */

const path = require("path");
const {
  avg,
  getArgValue,
  normalizePath,
  pickTopRowsByScore,
  readCsvFile,
  writeCsv,
  writeJson,
  writeText,
  todayIsoDate,
} = require("../seo/lib/audit-common");

const DEFAULTS = {
  origin: "http://localhost:3000",
  samplePages: 50,
  outJson: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "16-ai-heuristics.json"),
  outCsv: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "16-ai-heuristics.csv"),
  outMd: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "16-ai-heuristics.md"),
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };
  opts.seoCsv = path.resolve(process.cwd(), getArgValue(args, "--seo-csv", ""));
  opts.origin = String(getArgValue(args, "--origin", opts.origin)).trim();
  opts.outJson = path.resolve(process.cwd(), getArgValue(args, "--out-json", opts.outJson));
  opts.outCsv = path.resolve(process.cwd(), getArgValue(args, "--out-csv", opts.outCsv));
  opts.outMd = path.resolve(process.cwd(), getArgValue(args, "--out-md", opts.outMd));
  const samplePages = Number(getArgValue(args, "--sample-pages", opts.samplePages));
  if (Number.isFinite(samplePages) && samplePages > 0) opts.samplePages = Math.floor(samplePages);
  return opts;
}

function stripHtml(input) {
  return String(input || "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function extractParagraphs(html) {
  const re = /<p\b[^>]*>([\s\S]*?)<\/p>/gi;
  const out = [];
  let match = re.exec(String(html || ""));
  while (match) {
    const text = stripHtml(match[1] || "");
    if (text) out.push(text);
    match = re.exec(String(html || ""));
  }
  return out;
}

function tokenize(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]+/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 2);
}

function scorePage({ words, uniqueWords, repeatedParagraphRatio, repeatedParagraphs, longSentenceRatio }) {
  let score = 0;
  if (words >= 1200) score += 20;
  else if (words >= 800) score += 10;

  const lexicalDiversity = words > 0 ? uniqueWords / words : 0;
  if (lexicalDiversity < 0.28) score += 25;
  else if (lexicalDiversity < 0.36) score += 15;

  if (repeatedParagraphRatio > 0.4) score += 25;
  else if (repeatedParagraphRatio > 0.25) score += 15;
  else if (repeatedParagraphRatio > 0.1) score += 8;

  if (repeatedParagraphs >= 4) score += 15;
  else if (repeatedParagraphs >= 2) score += 8;

  if (longSentenceRatio > 0.35) score += 15;
  else if (longSentenceRatio > 0.25) score += 8;

  return Math.min(100, Math.max(0, score));
}

function toMd(summary, rows) {
  const lines = [];
  lines.push("# AI Content Heuristics Report");
  lines.push("");
  lines.push(`Generated: ${summary.generated_at}`);
  lines.push(`Pages scanned: **${summary.pages_scanned}**`);
  lines.push(`Average risk score: **${summary.avg_risk_score.toFixed(2)}**`);
  lines.push(`High-risk pages (>=70): **${summary.high_risk_pages}**`);
  lines.push("");
  lines.push("## Highest Risk Pages");
  lines.push("| Path | Risk | Words | Lexical Diversity | Repeated Paragraph Ratio |");
  lines.push("|---|---:|---:|---:|---:|");
  rows
    .slice()
    .sort((a, b) => Number(b.risk_score) - Number(a.risk_score))
    .slice(0, 20)
    .forEach((row) => {
      lines.push(`| ${row.path} | ${row.risk_score} | ${row.word_count} | ${Number(row.lexical_difficulty).toFixed(3)} | ${Number(row.repeated_paragraph_ratio).toFixed(3)} |`);
    });
  lines.push("");
  return `${lines.join("\n")}\n`;
}

async function main() {
  const opts = parseArgs();
  if (!opts.seoCsv) throw new Error("Missing --seo-csv.");

  const seedRows = readCsvFile(opts.seoCsv);
  const samplePaths = [...new Set(
    pickTopRowsByScore(seedRows, { limit: opts.samplePages }).map((row) => normalizePath(row.path || "/")),
  )];

  const rows = [];
  for (const pagePath of samplePaths) {
    const url = new URL(pagePath, opts.origin).toString();
    try {
      const response = await fetch(url, { redirect: "follow" });
      const html = await response.text();
      const text = stripHtml(html);
      const words = tokenize(text);
      const uniqueWords = new Set(words);
      const paragraphs = extractParagraphs(html);
      const paragraphCounts = paragraphs.reduce((acc, paragraph) => {
        const key = paragraph.trim().toLowerCase();
        acc[key] = (acc[key] || 0) + 1;
        return acc;
      }, {});
      const repeatedParagraphs = Object.values(paragraphCounts).filter((count) => count > 1).length;
      const repeatedParagraphRatio = paragraphs.length ? repeatedParagraphs / paragraphs.length : 0;
      const sentences = text.split(/[.!?]+/).map((sentence) => sentence.trim()).filter(Boolean);
      const longSentenceRatio = sentences.length
        ? sentences.filter((sentence) => tokenize(sentence).length >= 30).length / sentences.length
        : 0;

      const riskScore = scorePage({
        words: words.length,
        uniqueWords: uniqueWords.size,
        repeatedParagraphRatio,
        repeatedParagraphs,
        longSentenceRatio,
      });

      rows.push({
        path: pagePath,
        url,
        status: "ok",
        word_count: words.length,
        unique_word_count: uniqueWords.size,
        lexical_difficulty: words.length ? uniqueWords.size / words.length : 0,
        paragraph_count: paragraphs.length,
        repeated_paragraphs: repeatedParagraphs,
        repeated_paragraph_ratio: repeatedParagraphRatio,
        long_sentence_ratio: longSentenceRatio,
        risk_score: riskScore,
        error: "",
      });
    } catch (err) {
      rows.push({
        path: pagePath,
        url,
        status: "failed",
        word_count: 0,
        unique_word_count: 0,
        lexical_difficulty: 0,
        paragraph_count: 0,
        repeated_paragraphs: 0,
        repeated_paragraph_ratio: 0,
        long_sentence_ratio: 0,
        risk_score: 0,
        error: err && err.message ? err.message : String(err),
      });
    }
  }

  const summary = {
    generated_at: new Date().toISOString(),
    pages_scanned: rows.length,
    avg_risk_score: avg(rows.map((row) => Number(row.risk_score || 0))),
    high_risk_pages: rows.filter((row) => Number(row.risk_score || 0) >= 70).length,
  };

  writeCsv(opts.outCsv, rows);
  writeJson(opts.outJson, { summary, rows });
  writeText(opts.outMd, toMd(summary, rows));
  console.log(`AI heuristics CSV written: ${opts.outCsv}`);
  console.log(`AI heuristics JSON written: ${opts.outJson}`);
  console.log(`AI heuristics MD written: ${opts.outMd}`);
}

main().catch((err) => {
  console.error(err && err.stack ? err.stack : err);
  process.exit(1);
});
