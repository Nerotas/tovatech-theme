const fs = require('fs');
const path = require('path');

const INPUT_JSON = path.resolve(__dirname, '../tovatech-theme/exports/products-iultrasonic-tova-pricing-2025-12-19.json');
const OUTPUT_CSV = path.resolve(__dirname, '../tovatech-theme/exports/products-iultrasonic-tova-pricing-2025-12-19.csv');

function csvEscape(value) {
  if (value === null || value === undefined) return '';
  let s = String(value);
  const needsQuotes = /[",\n]/.test(s);
  if (needsQuotes) {
    s = '"' + s.replace(/"/g, '""') + '"';
  }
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
  const data = JSON.parse(fs.readFileSync(INPUT_JSON, 'utf8'));
  const headers = [
    'id',
    'sku',
    'name',
    'price_iUltrasonic',
    'tova_2025_list',
    'tova_2026_list',
    '_tova_2025_number',
    '_tova_2026_number'
  ];

  const csv = toCsv(data, headers);
  fs.writeFileSync(OUTPUT_CSV, csv);
  console.log(`Wrote CSV with ${data.length} rows to: ${OUTPUT_CSV}`);
}

if (require.main === module) {
  try {
    main();
  } catch (err) {
    console.error('Error converting JSON to CSV:', err);
    process.exit(1);
  }
}
