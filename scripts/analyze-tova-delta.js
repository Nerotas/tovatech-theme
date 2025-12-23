const fs = require('fs');
const path = require('path');

const INPUT_JSON = path.resolve(__dirname, '../tovatech-theme/exports/products-iultrasonic-tova-pricing-2025-12-19.json');

function stats(arr) {
  const n = arr.length;
  if (n === 0) return { n: 0, min: null, max: null, mean: null, stddev: null };
  let min = arr[0], max = arr[0];
  let sum = 0;
  for (const v of arr) {
    if (v < min) min = v;
    if (v > max) max = v;
    sum += v;
  }
  const mean = sum / n;
  let varsum = 0;
  for (const v of arr) {
    const d = v - mean;
    varsum += d * d;
  }
  const stddev = Math.sqrt(varsum / n);
  return { n, min, max, mean, stddev };
}

function main() {
  const data = JSON.parse(fs.readFileSync(INPUT_JSON, 'utf8'));
  const rows = data.filter(d => Number.isFinite(d._tova_2025_number) && Number.isFinite(d._tova_2026_number));
  const deltas = rows.map(d => Number((d._tova_2026_number - d._tova_2025_number).toFixed(2)));
  const ratios = rows.map(d => Number((d._tova_2026_number / d._tova_2025_number).toFixed(6)));

  const uniqueDelta = Array.from(new Set(deltas)).sort((a,b)=>a-b);
  const uniqueRatio = Array.from(new Set(ratios)).sort((a,b)=>a-b);

  const deltaStats = stats(deltas);
  const ratioStats = stats(ratios);

  // Attempt simple linear model y = a * x + b using least squares
  let sumX = 0, sumY = 0, sumXX = 0, sumXY = 0;
  for (const d of rows) {
    const x = d._tova_2025_number;
    const y = d._tova_2026_number;
    sumX += x; sumY += y; sumXX += x * x; sumXY += x * y;
  }
  const n = rows.length;
  const denom = (n * sumXX - sumX * sumX);
  let a = null, b = null, rmse = null;
  if (denom !== 0) {
    a = (n * sumXY - sumX * sumY) / denom;
    b = (sumY - a * sumX) / n;
    // RMSE
    let se = 0;
    for (const d of rows) {
      const x = d._tova_2025_number;
      const y = d._tova_2026_number;
      const yhat = a * x + b;
      const e = y - yhat;
      se += e * e;
    }
    rmse = Math.sqrt(se / n);
  }

  console.log('Tova 2025→2026 analysis:');
  console.log(`- Rows with both prices: ${rows.length}`);
  console.log(`- Unique deltas (rounded to cents): ${uniqueDelta.length}`);
  console.log(`  Sample deltas: ${uniqueDelta.slice(0, 10).join(', ')}${uniqueDelta.length > 10 ? ', …' : ''}`);
  console.log(`- Delta stats: min=${deltaStats.min}, max=${deltaStats.max}, mean=${deltaStats.mean.toFixed(2)}, stddev=${deltaStats.stddev.toFixed(2)}`);
  console.log(`- Unique ratios (rounded 6 dp): ${uniqueRatio.length}`);
  console.log(`  Sample ratios: ${uniqueRatio.slice(0, 10).join(', ')}${uniqueRatio.length > 10 ? ', …' : ''}`);
  console.log(`- Ratio stats: min=${ratioStats.min}, max=${ratioStats.max}, mean=${ratioStats.mean.toFixed(6)}, stddev=${ratioStats.stddev.toFixed(6)}`);
  if (a !== null && b !== null) {
    console.log(`- Linear fit y = a*x + b: a=${a.toFixed(6)}, b=${b.toFixed(2)}, rmse=${rmse.toFixed(2)}`);
  }
  console.log(`- Consistent fixed delta across all? ${uniqueDelta.length === 1}`);
  console.log(`- Consistent fixed ratio across all? ${uniqueRatio.length === 1}`);
}

if (require.main === module) {
  try { main(); } catch (err) { console.error(err); process.exit(1); }
}
