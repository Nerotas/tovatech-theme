#!/usr/bin/env node
/* eslint-disable no-console */

const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');

const today = new Date().toISOString().slice(0, 10);
const repoRoot = path.resolve(__dirname, '../..');

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = {
    inCsv: '',
    outCsv: path.resolve(repoRoot, `reports/blogs/BLOG-PRODUCT-LINK-ACTION-ITEMS-${today}.csv`),
    outMd: path.resolve(repoRoot, `reports/blogs/BLOG-PRODUCT-LINK-ACTION-ITEMS-${today}.md`),
  };

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '--in-csv') {
      opts.inCsv = String(args[i + 1] || '').trim();
      i += 1;
    } else if (arg === '--out-csv') {
      opts.outCsv = String(args[i + 1] || '').trim();
      i += 1;
    } else if (arg === '--out-md') {
      opts.outMd = String(args[i + 1] || '').trim();
      i += 1;
    }
  }

  return opts;
}

function resolvePath(raw, fallbackBase) {
  if (!raw) return '';
  if (path.isAbsolute(raw)) return raw;
  if (raw.startsWith('./') || raw.startsWith('../')) return path.resolve(__dirname, raw);
  return path.resolve(fallbackBase, raw);
}

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function getLatestMappingCsv() {
  const exportsDir = path.resolve(repoRoot, 'exports');
  if (!fs.existsSync(exportsDir)) return '';

  const matches = fs
    .readdirSync(exportsDir)
    .filter((name) => /^blog-product-link-mapping-.*\.csv$/i.test(name))
    .map((name) => {
      const full = path.join(exportsDir, name);
      return { full, mtimeMs: fs.statSync(full).mtimeMs };
    })
    .sort((a, b) => b.mtimeMs - a.mtimeMs);

  return matches.length ? matches[0].full : '';
}

function toCsv(rows, columns) {
  const esc = (value) => {
    const s = String(value == null ? '' : value);
    if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };

  const lines = [columns.join(',')];
  for (const row of rows) {
    lines.push(columns.map((col) => esc(row[col])).join(','));
  }
  return `${lines.join('\n')}\n`;
}

function main() {
  const opts = parseArgs();
  const inCsv = resolvePath(opts.inCsv, process.cwd()) || getLatestMappingCsv();
  if (!inCsv || !fs.existsSync(inCsv)) {
    throw new Error('Could not find mapping CSV. Run `npm run blog:links:map` first or pass --in-csv.');
  }

  const outCsv = resolvePath(opts.outCsv, process.cwd());
  const outMd = resolvePath(opts.outMd, process.cwd());

  const raw = fs.readFileSync(inCsv, 'utf8');
  const rows = parse(raw, { columns: true, skip_empty_lines: true, relax_quotes: true });

  const actionRows = rows.filter((row) => String(row.suggestion_for_links || '').trim().length > 0);

  const columns = [
    'blog_title',
    'blog_link',
    'short_summary',
    'currently_linking_products_location',
    'suggestion_for_links',
  ];

  ensureDir(outCsv);
  fs.writeFileSync(outCsv, toCsv(actionRows, columns), 'utf8');

  const mdLines = [];
  mdLines.push(`# Blog Product-Link Action Items (${today})`);
  mdLines.push('');
  mdLines.push(`Source mapping: \`${path.relative(repoRoot, inCsv)}\``);
  mdLines.push(`Action items: **${actionRows.length}**`);
  mdLines.push('');
  mdLines.push('| Blog Title | Blog Link | Suggested Links |');
  mdLines.push('| --- | --- | --- |');
  for (const row of actionRows) {
    const title = String(row.blog_title || '').replace(/\|/g, '\\|');
    const link = String(row.blog_link || '').replace(/\|/g, '\\|');
    const suggestion = String(row.suggestion_for_links || '').replace(/\|/g, '\\|');
    mdLines.push(`| ${title} | ${link} | ${suggestion} |`);
  }
  mdLines.push('');

  ensureDir(outMd);
  fs.writeFileSync(outMd, `${mdLines.join('\n')}\n`, 'utf8');

  console.log(`Input: ${inCsv}`);
  console.log(`Action rows: ${actionRows.length}`);
  console.log(`CSV: ${outCsv}`);
  console.log(`MD:  ${outMd}`);
}

main();
