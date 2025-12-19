const fs = require('fs');
const path = require('path');

// Paths
const MASTER_CSV = path.resolve(__dirname, '../productData/Master.csv');
const PRODUCTS_JSON = path.resolve(__dirname, '../tovatech-theme/exports/products-2025-12-15.json');
const OUT_JSON = path.resolve(__dirname, '../tovatech-theme/exports/products-iultrasonic-tova-pricing-2025-12-19.json');

// Minimal CSV parser that respects quoted fields
function parseCsv(text) {
  const lines = text.split(/\r?\n/).filter(l => l.trim().length > 0);
  return lines.map(line => {
    const fields = [];
    let i = 0;
    const n = line.length;
    while (i < n) {
      let c = line[i];
      if (c === '"') {
        // quoted field
        let j = i + 1;
        let sb = '';
        while (j < n) {
          const ch = line[j];
          if (ch === '"') {
            if (j + 1 < n && line[j + 1] === '"') {
              // escaped quote
              sb += '"';
              j += 2;
            } else {
              // end quote
              j++;
              break;
            }
          } else {
            sb += ch;
            j++;
          }
        }
        // skip optional comma after quoted field
        while (j < n && line[j] !== ',') {
          if (/\s/.test(line[j])) j++;
          else break;
        }
        if (j < n && line[j] === ',') j++;
        fields.push(sb);
        i = j;
      } else {
        // unquoted field
        let j = i;
        while (j < n && line[j] !== ',') j++;
        fields.push(line.slice(i, j));
        j++;
        i = j;
      }
    }
    return fields;
  });
}

function normalizeCurrency(str) {
  if (str == null) return null;
  const s = String(str).trim();
  if (s === '' || s.toUpperCase() === '#N/A') return null;
  // Keep original as string to match Master display (e.g., "$2,372 ") but also provide numeric
  const cleaned = s.replace(/[\$,\s]/g, '');
  const num = Number(cleaned);
  if (Number.isFinite(num)) return { string: s, number: num };
  return { string: s, number: null };
}

function buildMasterLookup(rows) {
  // Header mapping
  const header = rows[0];
  const idxPartNumber = 0; // Column A: part number
  const idxPartNumberNoSpaces = 1; // Column B
  const idx2025Tova = 17; // Column R (1-based 18) -> 0-based 17
  const idx2026Tova = 20; // Column U (1-based 21) -> 0-based 20

  const lookup = new Map();

  for (let r = 1; r < rows.length; r++) {
    const row = rows[r];
    if (!row || row.length === 0) continue;
    const pn = (row[idxPartNumber] || '').trim();
    const pnNoSpaces = (row[idxPartNumberNoSpaces] || '').trim();
    const tova2025 = normalizeCurrency(row[idx2025Tova]);
    const tova2026 = normalizeCurrency(row[idx2026Tova]);

    if (pn) {
      lookup.set(pn, { pn, pnNoSpaces, tova2025, tova2026 });
    }
    if (pnNoSpaces) {
      // Allow lookup by no-spaces code as well
      lookup.set(pnNoSpaces, { pn, pnNoSpaces, tova2025, tova2026 });
    }
  }
  return lookup;
}

function loadMaster() {
  const csvText = fs.readFileSync(MASTER_CSV, 'utf8');
  const rows = parseCsv(csvText);
  return buildMasterLookup(rows);
}

function loadProducts() {
  const jsonText = fs.readFileSync(PRODUCTS_JSON, 'utf8');
  return JSON.parse(jsonText);
}

function matchMaster(lookup, sku) {
  if (!sku) return null;
  const skuTrim = sku.trim();
  const skuNoSpaces = skuTrim.replace(/\s+/g, '');
  return (
    lookup.get(skuTrim) ||
    lookup.get(skuNoSpaces) ||
    null
  );
}

function main() {
  const masterLookup = loadMaster();
  const products = loadProducts();

  const output = [];
  let matched = 0;

  for (const p of products) {
    const sku = p.sku || (p.variants && p.variants[0] && p.variants[0].sku) || '';
    const m = matchMaster(masterLookup, sku);
    if (!m) continue; // only include like items present in Master
    matched++;

    const price = typeof p.price === 'number' ? p.price : (
      p.variants && p.variants[0] && typeof p.variants[0].price === 'number' ? p.variants[0].price : null
    );

    output.push({
      id: p.id,
      sku: sku,
      name: p.name,
      price_iUltrasonic: price,
      tova_2025_list: m.tova2025 ? m.tova2025.string : null,
      tova_2026_list: m.tova2026 ? m.tova2026.string : null,
      // optional numeric versions for downstream calculations
      _tova_2025_number: m.tova2025 ? m.tova2025.number : null,
      _tova_2026_number: m.tova2026 ? m.tova2026.number : null
    });
  }

  fs.writeFileSync(OUT_JSON, JSON.stringify(output, null, 2));

  console.log(`Wrote ${output.length} matched items to: ${OUT_JSON}`);
}

if (require.main === module) {
  try {
    main();
  } catch (err) {
    console.error('Error generating pricing JSON:', err);
    process.exit(1);
  }
}
