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

function buildMasterStructures(rows) {
  // Header mapping
  const idxPartNumber = 0; // Column A: part number
  const idxPartNumberNoSpaces = 1; // Column B
  const idxDescription = 2; // Column C: Description
  const idx2025Tova = 17; // Column R (1-based 18) -> 0-based 17
  const idx2026Tova = 20; // Column U (1-based 21) -> 0-based 20

  const lookup = new Map();
  const list = [];

  for (let r = 1; r < rows.length; r++) {
    const row = rows[r];
    if (!row || row.length === 0) continue;
    const pn = (row[idxPartNumber] || '').trim();
    const pnNoSpaces = (row[idxPartNumberNoSpaces] || '').trim();
    const description = (row[idxDescription] || '').trim();
    const tova2025 = normalizeCurrency(row[idx2025Tova]);
    const tova2026 = normalizeCurrency(row[idx2026Tova]);

    const entry = { pn, pnNoSpaces, description, tova2025, tova2026 };

    if (pn) {
      lookup.set(pn, entry);
    }
    if (pnNoSpaces) {
      // Allow lookup by no-spaces code as well
      lookup.set(pnNoSpaces, entry);
    }
    if (description) {
      list.push(entry);
    }
  }
  return { lookup, list };
}

function loadMaster() {
  const csvText = fs.readFileSync(MASTER_CSV, 'utf8');
  const rows = parseCsv(csvText);
  return buildMasterStructures(rows);
}

function loadProducts() {
  const jsonText = fs.readFileSync(PRODUCTS_JSON, 'utf8');
  return JSON.parse(jsonText);
}

function matchMaster(lookup, sku) {
  if (!sku) return null;
  const skuTrim = sku.trim();
  const skuNoSpaces = skuTrim.replace(/\s+/g, '');

  // Try multiple normalization variants
  const candidates = new Set([
    skuTrim,
    skuTrim.replace(/\s+/g, ' '), // collapse multiple spaces
    skuTrim.replace(/\s+(\d{3})$/, '-$1'), // hyphen before trailing 3-digit suffix
    skuTrim.replace(/\s+/g, '-'), // spaces to hyphens
    skuNoSpaces,
    skuNoSpaces.replace(/(\d+)(\d{3})$/, '$1-$2'), // insert hyphen before last 3
    skuNoSpaces.replace(/(\d{3})$/, '') // drop trailing 3 (base code)
  ]);

  for (const key of candidates) {
    const found = lookup.get(key);
    if (found) return found;
  }
  return null;
}

// Fuzzy matching helpers
function normText(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokens(s) {
  return new Set(normText(s).split(' ').filter(Boolean));
}

function jaccard(aSet, bSet) {
  const a = aSet;
  const b = bSet;
  let inter = 0;
  for (const t of a) {
    if (b.has(t)) inter++;
  }
  const union = a.size + b.size - inter;
  return union === 0 ? 0 : inter / union;
}

function findBestDescriptionMatch(masterList, productName) {
  const nameTokens = tokens(productName);
  let best = null;
  let bestScore = 0;
  for (const entry of masterList) {
    const descTokens = tokens(entry.description);
    const score = jaccard(nameTokens, descTokens);
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }
  // Accept only strong matches
  if (best && bestScore >= 0.9) {
    return { entry: best, score: bestScore };
  }
  // Also accept exact normalized text equality as a strong match
  const nameNorm = normText(productName);
  for (const entry of masterList) {
    if (normText(entry.description) === nameNorm) {
      return { entry, score: 1 };
    }
  }
  return null;
}

function main() {
  const { lookup: masterLookup, list: masterList } = loadMaster();
  const products = loadProducts();

  const output = [];
  let exactSkuMatches = 0;
  let fuzzyDescMatches = 0;
  let processedVisible = 0;

  for (const p of products) {
    const isVisible = typeof p.is_visible === 'boolean' ? p.is_visible : true;
    if (!isVisible) {
      continue; // only include visible items
    }
    const sku = p.sku || (p.variants && p.variants[0] && p.variants[0].sku) || '';
    const price = typeof p.price === 'number' ? p.price : (
      p.variants && p.variants[0] && typeof p.variants[0].price === 'number' ? p.variants[0].price : null
    );

    let m = matchMaster(masterLookup, sku);
    let matchMethod = m ? 'sku-normalized' : 'sku';

    if (!m) {
      // Attempt fuzzy match by title -> Master description
      const best = findBestDescriptionMatch(masterList, p.name || '');
      if (best && best.entry) {
        m = best.entry;
        matchMethod = 'description-fuzzy';
      }
    }

    // If still no match, include item with flags and null Tova prices
    const missingInMaster = !m;
    processedVisible++;

    if (!missingInMaster) {
      if (matchMethod === 'sku' || matchMethod === 'sku-normalized') exactSkuMatches++;
      else fuzzyDescMatches++;
    }

    output.push({
      // Flat fields (backwards compatible)
      id: p.id,
      sku: sku,
      name: p.name,
      price_iUltrasonic: price,
      tova_2025_list: m && m.tova2025 ? m.tova2025.string : null,
      tova_2026_list: m && m.tova2026 ? m.tova2026.string : null,
      // optional numeric versions for downstream calculations
      _tova_2025_number: m && m.tova2025 ? m.tova2025.number : null,
      _tova_2026_number: m && m.tova2026 ? m.tova2026.number : null,
      _match_method: missingInMaster ? 'none' : matchMethod,
      _missing_in_master: missingInMaster,

      // Full source payloads
      product: {
        id: p.id,
        sku: sku,
        name: p.name,
        price: price,
        is_visible: isVisible
      },
      master: m ? {
        pn: m.pn,
        pnNoSpaces: m.pnNoSpaces,
        description: m.description,
        tova2025: m.tova2025,
        tova2026: m.tova2026
      } : null
    });
  }

  fs.writeFileSync(OUT_JSON, JSON.stringify(output, null, 2));

  console.log(`Wrote ${output.length} matched items to: ${OUT_JSON}`);
  console.log(`- Exact/SKU-normalized matches: ${exactSkuMatches}`);
  console.log(`- Fuzzy description matches: ${fuzzyDescMatches}`);
  console.log(`- Unmatched (flagged _missing_in_master): ${processedVisible - exactSkuMatches - fuzzyDescMatches}`);
}

if (require.main === module) {
  try {
    main();
  } catch (err) {
    console.error('Error generating pricing JSON:', err);
    process.exit(1);
  }
}
