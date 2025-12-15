#!/usr/bin/env node
/**
 * Update download URLs in all custom field mapping files based on new folder structure
 * New structure from structure.txt (uploaded content folder)
 */

const fs = require('fs');
const path = require('path');

// URL base
const BASE_URL = 'https://store-ladgb845w3.mybigcommerce.com/content';

// Mapping of old paths to new paths based on structure.txt
const pathMappings = {
  '/Elma/P-Line/': '/p_line/',
  '/Elma/EPlus/': '/EPlus/',
  '/Elma/EPlus/EASY Line/': '/EPlus/',
  '/Elma/SELECT/': '/SELECT/',
  '/Elma/Xtra benchtop 2024/': '/xtra_benchtop_2024/',
  '/Elma/xtra TT/': '/xtra_tt/',
  '/Elma/X-traST/': '/x_trast/'
};

// File name mappings (based on structure.txt - all lowercase with underscores)
const fileNameMappings = {
  // P-Line
  'BA_Elmasonic_P_EN-manual.pdf': 'ba_elmasonic_p_en_manual.pdf',
  'Brochure_ElmasonicP_EN.pdf.pdf': 'Brochure_ElmasonicP_EN.pdf.pdf', // Keep as is (double .pdf)
  'Elmasonic_P30SE.pdf': 'Elmasonic_P30SE.pdf',
  'PP_Elmasonic_P30H_EN.pdf': 'PP_Elmasonic_P30H_EN.pdf',
  'PP_Elmasonic_P60H_EN.pdf': 'PP_Elmasonic_P60H_EN.pdf',
  'PP_Elmasonic_P70H_EN.pdf': 'PP_Elmasonic_P70H_EN.pdf',
  'PP_Elmasonic_P120H_EN.pdf': 'PP_Elmasonic_P120H_EN.pdf',
  'PP_Elmasonic_P180H_EN.pdf': 'PP_Elmasonic_P180H_EN.pdf',
  'PP_Elmasonic_P300H_EN.pdf': 'PP_Elmasonic_P300H_EN.pdf',

  // E-Plus
  'ElmasonicEPlusBrochure.pdf': 'ElmasonicEPlusBrochure.pdf',
  'Elmasonic_E Plus_Easy.pdf': 'elmasonic_e_plus_brochure.pdf',
  'Specifications_Elmasonic_E Plus_Easy.pdf': 'specifications_elmasonic_e_plus_easy.pdf',
  'PP_Elmasonic_EASY10H_EN.pdf': 'specifications_elmasonic_e_plus_easy.pdf',
  'PP_Elmasonic_EASY20H_EN.pdf': 'specifications_elmasonic_e_plus_easy.pdf',
  'PP_Elmasonic_EASY30H_EN.pdf': 'specifications_elmasonic_e_plus_easy.pdf',
  'PP_Elmasonic_EASY40H_EN.pdf': 'specifications_elmasonic_e_plus_easy.pdf',
  'PP_Elmasonic_EASY60H_EN.pdf': 'specifications_elmasonic_e_plus_easy.pdf',
  'PP_Elmasonic_EASY100H_EN.pdf': 'specifications_elmasonic_e_plus_easy.pdf',

  // Select
  'Brochure_Elmasonic_Select_EN.pdf': 'Brochure_Elmasonic_Select_EN.pdf',
  'Elmasonic_Select_TechSpecs_9-22.pdf': 'elmasonic_select_techspecs_9_22.pdf',

  // Xtra
  'PI-PL_Elmasonic_Xtra_English (1).pdf': 'pi_pl_elmasonic_xtra_english_1.pdf',
  'Brochure-Elmasonic-Xtra_Single-EN.pdf': 'brochure_elmasonic_xtra_single_en.pdf',

  // Xtra TT
  'Brochure_Elmasonic_xtra_TT_EN.pdf': 'Brochure_Elmasonic_xtra_TT_EN.pdf',
  'Spec Sheet_Elmasonic_xtra_TT_EN.pdf': 'spec_sheet_elmasonic_xtra_tt_en.pdf',

  // Xtra ST
  'Manual_Elmasonic_xtra_ST.pdf': 'Manual_Elmasonic_xtra_ST.pdf',
  'Brochure_Elmasonic xtra ST with Peripherals 2024.pdf': 'brochure_elmasonic_xtra_st_with_peripherals_2024.pdf',
  'PP_Elmasonic_xtra_ST_EN.pdf.pdf': 'PP_Elmasonic_xtra_ST_EN.pdf.pdf'
};

function updateUrl(url) {
  if (!url || !url.startsWith(BASE_URL)) {
    return url;
  }

  let updatedUrl = url;

  // Update folder path
  for (const [oldPath, newPath] of Object.entries(pathMappings)) {
    if (updatedUrl.includes(oldPath)) {
      updatedUrl = updatedUrl.replace(oldPath, newPath);
      break;
    }
  }

  // Update filename
  for (const [oldName, newName] of Object.entries(fileNameMappings)) {
    if (updatedUrl.endsWith(oldName)) {
      updatedUrl = updatedUrl.substring(0, updatedUrl.lastIndexOf('/') + 1) + newName;
      break;
    }
  }

  return updatedUrl;
}

const mappingFiles = [
  'productData/custom_fields_map_pline.json',
  'productData/custom_fields_map_eplus.json',
  'productData/custom_fields_map_select.json',
  'productData/custom_fields_map_xtra.json',
  'productData/custom_fields_map_xtra_tt.json',
  'productData/custom_fields_map_xtra_st.json'
];

let totalUpdated = 0;

mappingFiles.forEach(filePath => {
  const fullPath = path.join(__dirname, '..', filePath);

  if (!fs.existsSync(fullPath)) {
    console.log(`⚠️  Skipping ${filePath} (not found)`);
    return;
  }

  const data = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  let urlsUpdated = 0;

  data.products.forEach(product => {
    const fields = product.custom_fields;

    // Update manual_url
    if (fields.manual_url) {
      const newUrl = updateUrl(fields.manual_url);
      if (newUrl !== fields.manual_url) {
        console.log(`  ${product.product_title}`);
        console.log(`    Manual: ${fields.manual_url.split('/').pop()} → ${newUrl.split('/').pop()}`);
        fields.manual_url = newUrl;
        urlsUpdated++;
      }
    }

    // Update brochure_url
    if (fields.brochure_url) {
      const newUrl = updateUrl(fields.brochure_url);
      if (newUrl !== fields.brochure_url) {
        if (urlsUpdated === 0) console.log(`  ${product.product_title}`);
        console.log(`    Brochure: ${fields.brochure_url.split('/').pop()} → ${newUrl.split('/').pop()}`);
        fields.brochure_url = newUrl;
        urlsUpdated++;
      }
    }

    // Update spec_sheet_url
    if (fields.spec_sheet_url) {
      const newUrl = updateUrl(fields.spec_sheet_url);
      if (newUrl !== fields.spec_sheet_url) {
        if (urlsUpdated === 0) console.log(`  ${product.product_title}`);
        console.log(`    Spec: ${fields.spec_sheet_url.split('/').pop()} → ${newUrl.split('/').pop()}`);
        fields.spec_sheet_url = newUrl;
        urlsUpdated++;
      }
    }
  });

  if (urlsUpdated > 0) {
    fs.writeFileSync(fullPath, JSON.stringify(data, null, 2) + '\n');
    console.log(`✅ ${path.basename(filePath)}: Updated ${urlsUpdated} URLs\n`);
    totalUpdated += urlsUpdated;
  } else {
    console.log(`✓  ${path.basename(filePath)}: No changes needed\n`);
  }
});

console.log(`\n🎉 Total URLs updated: ${totalUpdated}`);
console.log('\nNext steps:');
console.log('1. Review the changes');
console.log('2. Re-upload all mapping files to BigCommerce:');
mappingFiles.forEach(file => {
  console.log(`   node scripts/bc-upsert-custom-fields.js --file ${file}`);
});
