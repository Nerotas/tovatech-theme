#!/usr/bin/env node
/**
 * Export BigCommerce products JSON to CSV with all standard fields + custom fields.
 *
 * Usage:
 *   node scripts/updates/export-products-with-custom-fields.js \
 *     --json tovatech-theme/exports/products-YYYY-MM-DD.json \
 *     --csv tovatech-theme/exports/products-YYYY-MM-DD.csv \
 *     --out tovatech-theme/exports/products-YYYY-MM-DD-with-custom-fields.csv
 *
 * Defaults (if args omitted):
 *   --json: latest products-YYYY-MM-DD.json in tovatech-theme/exports
 *   --csv: latest products-YYYY-MM-DD.csv in tovatech-theme/exports (for header order)
 *   --out: tovatech-theme/exports/products-<today>-with-custom-fields.csv
 *
 * Output always includes:
 *   - All default CSV columns
 *   - All custom field columns
 *   - image_url and image_url_thumbnail (derived from the first/thumbnail image)
 *
 * Optional:
 *   --date YYYY-MM-DD (controls the output filename date when --out is not provided)
 */

const fs = require('fs');
const path = require('path');

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    const arg = argv[i];
    if (arg.startsWith('--')) {
      const key = arg.slice(2);
      const next = argv[i + 1];
      if (next && !next.startsWith('--')) {
        args[key] = next;
        i++;
      } else {
        args[key] = true;
      }
    }
  }
  return args;
}

function getExportsDir() {
  return path.resolve(__dirname, '..', '..', 'exports');
}

function parseDateFromFilename(filename, ext) {
  const re = new RegExp(`^products-(\\d{4}-\\d{2}-\\d{2})\\.${ext}$`);
  const match = filename.match(re);
  if (!match) return null;
  return match[1];
}

function findLatestExport(ext) {
  const exportsDir = getExportsDir();
  if (!fs.existsSync(exportsDir)) return null;
  const files = fs.readdirSync(exportsDir);
  const dated = files
    .map((file) => ({ file, date: parseDateFromFilename(file, ext) }))
    .filter((entry) => entry.date);
  if (!dated.length) return null;
  dated.sort((a, b) => a.date.localeCompare(b.date));
  const latest = dated[dated.length - 1];
  return path.join(exportsDir, latest.file);
}

function formatLocalDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function csvEscape(value) {
  const str = String(value ?? '');
  if (/[",\n]/.test(str)) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

function parseCsvLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"') {
        if (line[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        current += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        result.push(current);
        current = '';
      } else {
        current += ch;
      }
    }
  }
  result.push(current);
  return result;
}

function getCsvHeaders(csvPath) {
  const content = fs.readFileSync(csvPath, 'utf8');
  const firstLine = content.split(/\r?\n/)[0] || '';
  return parseCsvLine(firstLine).map((h) => h.trim()).filter(Boolean);
}

function isPrimitive(val) {
  return val === null || val === undefined || ['string', 'number', 'boolean'].includes(typeof val);
}

function flattenValue(key, val) {
  if (val === null || val === undefined) return '';
  if (key === 'custom_url' && typeof val === 'object' && val.url) {
    return val.url;
  }
  if (Array.isArray(val)) {
    if (val.every(isPrimitive)) {
      return val.map(v => v == null ? '' : String(v)).join(';');
    }
    return JSON.stringify(val);
  }
  if (typeof val === 'object') {
    return JSON.stringify(val);
  }
  return String(val);
}

function main() {
  const args = parseArgs(process.argv);
  const exportsDir = getExportsDir();
  const jsonPath = args.json || findLatestExport('json');
  const csvPath = args.csv || findLatestExport('csv');
  const dateArg = args.date;
  const outPath = args.out
    || path.join(exportsDir, `products-${dateArg || formatLocalDate(new Date())}-with-custom-fields.csv`);

  if (!jsonPath) {
    console.error('Missing --json and no matching products-YYYY-MM-DD.json found in exports.');
    process.exit(1);
  }

  const products = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

const excludeKeys = new Set(['custom_fields', 'images', 'variants']);
  const baseKeysSet = new Set();
  const customFieldNames = new Set();

  for (const p of products) {
    Object.keys(p).forEach((key) => {
      if (!excludeKeys.has(key)) {
        baseKeysSet.add(key);
      }
    });
    if (Array.isArray(p.custom_fields)) {
      for (const field of p.custom_fields) {
        if (field && field.name) {
          customFieldNames.add(field.name);
        }
      }
    }
  }

  const baseKeysFromJson = Array.from(baseKeysSet).sort();
  const customKeys = Array.from(customFieldNames).sort();

  let baseHeaders = baseKeysFromJson;
  if (csvPath && fs.existsSync(csvPath)) {
    baseHeaders = getCsvHeaders(csvPath);
  }

  const headerSet = new Set(baseHeaders);
  const headers = baseHeaders.slice();
  for (const key of customKeys) {
    if (!headerSet.has(key)) {
      headers.push(key);
      headerSet.add(key);
    }
  }
  // Add image columns for the primary image (if not already present)
  const imageColumns = ['image_url', 'image_url_thumbnail'];
  for (const key of imageColumns) {
    if (!headerSet.has(key)) {
      headers.push(key);
      headerSet.add(key);
    }
  }

  const lines = [];
  lines.push(headers.map(csvEscape).join(','));

  for (const p of products) {
    const cfMap = new Map();
    if (Array.isArray(p.custom_fields)) {
      for (const field of p.custom_fields) {
        if (field && field.name) {
          cfMap.set(field.name, field.value ?? '');
        }
      }
    }

    const primaryImage = Array.isArray(p.images) && p.images.length
      ? (p.images.find((img) => img && img.is_thumbnail) || p.images[0])
      : null;

    const row = headers.map((header) => {
      if (customFieldNames.has(header)) {
        return csvEscape(cfMap.get(header) ?? '');
      }
      if (header === 'image_url') {
        return csvEscape(primaryImage ? primaryImage.url_standard || '' : '');
      }
      if (header === 'image_url_thumbnail') {
        return csvEscape(primaryImage ? primaryImage.url_thumbnail || '' : '');
      }
      return csvEscape(flattenValue(header, p[header]));
    });

    lines.push(row.join(','));
  }

  fs.writeFileSync(outPath, lines.join('\n'));

  console.log('Wrote CSV:', outPath);
  console.log('Rows:', products.length, 'Columns:', headers.length);
  if (csvPath && fs.existsSync(csvPath)) {
    console.log('Base headers from:', csvPath);
  } else {
    console.log('Base headers from JSON keys (no CSV provided).');
  }
}

main();
