#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Read products
const productsData = JSON.parse(fs.readFileSync('./exports/products-2025-12-15.json', 'utf8'));

// Map of baskets by tank size
const basketsByTank = {
  20: 128,
  30: 246,
  40: 247,
  60: 130,
  70: 414,
  80: 133,
  100: 134,
  120: 135,
  180: 137,
  300: 138
};

// Map of acid tubs by tank range
const tubsByTankRange = {
  '30-60': 302,     // For 30/40/60
  '100-120': 303,   // For 100/120
  '180': 304,       // For 180
  '300': 305        // For 300
};

// Map of covers by tank range
const coversByTankRange = {
  '15-20': 349,     // For 15/20
  '30-40': 350,     // For 30/40
  '60': 352,        // For 60
  '70-80': 353,     // For 70/80
  '100-120': 354,   // For 100/120
  '180': 355,       // For 180
  '150-300': 356    // For 150/300
};

// Get all machines by tank size
const machinesByTank = {};
productsData.forEach(p => {
  if (p.type === 'physical' && p.name.includes('Elma')) {
    const match = p.name.match(/(P|EP|Select|Xtra)[\s-]*([0-9]{2,4})/);
    if (match && p.name.includes('Cleaner')) {
      const size = parseInt(match[2]);
      if (!machinesByTank[size]) machinesByTank[size] = [];
      machinesByTank[size].push(p.id);
    }
  }
});

console.log('Building accessory related products mapping...\n');

// Build related products for baskets
const basketRelated = {};
Object.entries(basketsByTank).forEach(([tank, basketId]) => {
  const tankSize = parseInt(tank);
  const machines = machinesByTank[tankSize] || [];
  basketRelated[basketId] = {
    basket_id: basketId,
    tank: tank,
    machines: machines,
    related_products: machines
  };
});

// Build related products for acid tubs
const tubRelated = {};
Object.entries(tubsByTankRange).forEach(([range, tubId]) => {
  const machines = [];

  // Parse range (e.g., "30-60" or "100-120" or "180" or "300")
  if (range.includes('-')) {
    const [start, end] = range.split('-').map(Number);
    for (let tank = start; tank <= end; tank++) {
      if (machinesByTank[tank]) {
        machines.push(...machinesByTank[tank]);
      }
    }
  } else {
    const tank = parseInt(range);
    if (machinesByTank[tank]) {
      machines.push(...machinesByTank[tank]);
    }
  }

  tubRelated[tubId] = {
    tub_id: tubId,
    tank_range: range,
    machines: machines,
    related_products: [...new Set(machines)]  // Remove duplicates
  };
});

// Build related products for covers
const coverRelated = {};
Object.entries(coversByTankRange).forEach(([range, coverId]) => {
  const machines = [];

  // Parse range (e.g., "15-20" or "100-120" or "60" or "150-300")
  if (range.includes('-')) {
    const [start, end] = range.split('-').map(Number);
    for (let tank = start; tank <= end; tank++) {
      if (machinesByTank[tank]) {
        machines.push(...machinesByTank[tank]);
      }
    }
  } else {
    const tank = parseInt(range);
    if (machinesByTank[tank]) {
      machines.push(...machinesByTank[tank]);
    }
  }

  coverRelated[coverId] = {
    cover_id: coverId,
    tank_range: range,
    machines: machines,
    related_products: [...new Set(machines)]  // Remove duplicates
  };
});

// Create output structure
const output = {
  baskets: basketRelated,
  acid_tubs: tubRelated,
  covers: coverRelated,
  products_to_update: []
};

// Collect all products to update
const allProducts = new Set();
Object.values(basketRelated).forEach(b => b.machines.forEach(m => allProducts.add(m)));
Object.values(tubRelated).forEach(t => t.machines.forEach(m => allProducts.add(m)));
Object.values(coverRelated).forEach(c => c.machines.forEach(m => allProducts.add(m)));

// Also add the accessories themselves
Object.values(basketsByTank).forEach(id => allProducts.add(id));
Object.values(tubsByTankRange).forEach(id => allProducts.add(id));
Object.values(coversByTankRange).forEach(id => allProducts.add(id));

output.products_to_update = Array.from(allProducts).sort((a, b) => a - b);

// Save to file
const outputPath = './exports/accessories_related.json';
fs.writeFileSync(outputPath, JSON.stringify(output, null, 2));

console.log('✓ Mapping complete\n');
console.log('Summary:');
console.log(`  Baskets: ${Object.keys(basketRelated).length}`);
console.log(`  Acid Tubs: ${Object.keys(tubRelated).length}`);
console.log(`  Covers: ${Object.keys(coverRelated).length}`);
console.log(`  Total products to update: ${output.products_to_update.length}`);
console.log(`\n✓ Saved to ${outputPath}`);

// Show examples
console.log('\nExample - Basket 414 (Elmasonic 70):');
console.log(`  Related machines: ${basketRelated[414].machines.join(', ')}`);
