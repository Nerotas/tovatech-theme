#!/usr/bin/env node
/**
 * Convert internal_dimensions_in from JSON objects to formatted strings
 * in all custom field mapping files
 */

const fs = require('fs');
const path = require('path');

const mappingFiles = [
  'productData/custom_fields_map_pline.json',
  'productData/custom_fields_map_eplus.json',
  'productData/custom_fields_map_select.json',
  'productData/custom_fields_map_xtra.json',
  'productData/custom_fields_map_xtra_tt.json',
  'productData/custom_fields_map_xtra_st.json'
];

let totalFixed = 0;

mappingFiles.forEach(filePath => {
  const fullPath = path.join(__dirname, '..', filePath);

  if (!fs.existsSync(fullPath)) {
    console.log(`⚠️  Skipping ${filePath} (not found)`);
    return;
  }

  const data = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  let fixedCount = 0;

  data.products.forEach(product => {
    const dims = product.custom_fields.internal_dimensions_in;

    // If dimensions is an object, convert to string
    if (dims && typeof dims === 'object' && !Array.isArray(dims)) {
      const { length_in, width_in, depth_in } = dims;
      product.custom_fields.internal_dimensions_in = `${length_in} x ${width_in} x ${depth_in}`;
      fixedCount++;
    }
  });

  if (fixedCount > 0) {
    fs.writeFileSync(fullPath, JSON.stringify(data, null, 2) + '\n');
    console.log(`✅ ${path.basename(filePath)}: Fixed ${fixedCount} products`);
    totalFixed += fixedCount;
  } else {
    console.log(`✓  ${path.basename(filePath)}: No changes needed`);
  }
});

console.log(`\n🎉 Total products fixed: ${totalFixed}`);
console.log('\nNext steps:');
console.log('1. Re-upload all mapping files to BigCommerce:');
mappingFiles.forEach(file => {
  console.log(`   node scripts/bc-upsert-custom-fields.js --file ${file}`);
});
