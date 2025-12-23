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
  const rows = data.map(d => ({
    product_id: d.product && d.product.id != null ? d.product.id : d.id,
    product_sku: d.product && d.product.sku != null ? d.product.sku : d.sku,
    product_name: d.product && d.product.name != null ? d.product.name : d.name,
    product_price: d.product && d.product.price != null ? d.product.price : d.price_iUltrasonic,

    master_pn: d.master && d.master.pn ? d.master.pn : '',
    master_pn_no_spaces: d.master && d.master.pnNoSpaces ? d.master.pnNoSpaces : '',
    master_description: d.master && d.master.description ? d.master.description : '',

    tova_2025_list: d.tova_2025_list,
    tova_2026_list: d.tova_2026_list,
    _tova_2025_number: d._tova_2025_number,
    _tova_2026_number: d._tova_2026_number,
    _match_method: d._match_method,
    _missing_in_master: d._missing_in_master
  }));

  const headers = [
    'product_id',
    'product_sku',
    'product_name',
    'product_price',
    'master_pn',
    'master_pn_no_spaces',
    'master_description',
    'tova_2025_list',
    'tova_2026_list',
    '_tova_2025_number',
    '_tova_2026_number',
    '_match_method',
    '_missing_in_master'
  ];

  const csv = toCsv(rows, headers);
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
