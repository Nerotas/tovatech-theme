const fs = require('fs');
const path = require('path');

const PRODUCTS_JSON = path.resolve(__dirname, '../tovatech-theme/exports/products-2025-12-15.json');
const OUT_CSV = path.resolve(__dirname, '../tovatech-theme/exports/products-with-iultrasonic-in-description-2025-12-22.csv');
// Optional override for the needle via CLI argument; default to shorter phrase.
const DEFAULT_NEEDLE = 'experts at iUltrasonic.'; // case-insensitive contains
const needleArg = process.argv.slice(2).join(' ');
const NEEDLE = needleArg && needleArg.trim().length > 0 ? needleArg : DEFAULT_NEEDLE;

function csvEscape(value) {
  if (value === null || value === undefined) return '';
  let s = String(value);
  const needsQuotes = /[",\n]/.test(s);
  if (needsQuotes) s = '"' + s.replace(/"/g, '""') + '"';
  return s;
}

function toCsv(rows, headers) {
  const lines = [];
  lines.push(headers.join(','));
  for (const row of rows) {
    const values = headers.map(h => csvEscape(row[h]));
    lines.push(values.join(','));
  }
  return lines.join('\n');
}

function main() {
  const products = JSON.parse(fs.readFileSync(PRODUCTS_JSON, 'utf8'));
  const result = [];
  let h2Matches = 0;
  for (const p of products) {
    const desc = (p.description || '').toString();
    if (!desc) continue;
    if (desc.toLowerCase().includes('iultrasonic')) {
      const sku = p.sku || (p.variants && p.variants[0] && p.variants[0].sku) || '';
      const hasH2 = desc.toLowerCase().includes(NEEDLE.toLowerCase());
      if (hasH2) h2Matches++;
      result.push({
        sku,
        name: p.name || '',
        description: desc,
        has_questions_h2: hasH2 ? 'true' : 'false'
      });
    }
  }

  const headers = ['sku', 'name', 'description', 'has_questions_h2'];
  const csv = toCsv(result, headers);
  fs.writeFileSync(OUT_CSV, csv);
  console.log(`Found ${result.length} products with 'iUltrasonic' in description.`);
  console.log(`Needle for H2 check: ${NEEDLE}`);
  console.log(`Products matching needle: ${h2Matches}`);
  console.log(`CSV written to: ${OUT_CSV}`);
}

if (require.main === module) {
  try { main(); } catch (err) { console.error(err); process.exit(1); }
}
