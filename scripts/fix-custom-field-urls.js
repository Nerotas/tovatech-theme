#!/usr/bin/env node
/**
 * Fix Custom Field URLs based on actual content folder structure
 *
 * Updates all custom field mapping files to use correct paths from structure.txt
 */

const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://store-ladgb845w3.mybigcommerce.com/content';

// URL mappings based on structure.txt
const URL_FIXES = {
  // P-Line
  'pline': {
    base: '/Elma/P-Line',
    manual: '/Elma/P-Line/BA_Elmasonic_P_EN-manual.pdf',
    brochure: '/Elma/P-Line/Brochure_ElmasonicP_EN.pdf.pdf',
    specs: {
      'P30H': '/Elma/P-Line/PP_Elmasonic_P30H_EN.pdf',
      'P30SE': '/Elma/P-Line/Elmasonic_P30SE.pdf',
      'P60H': '/Elma/P-Line/PP_Elmasonic_P60H_EN.pdf',
      'P70H': '/Elma/P-Line/PP_Elmasonic_P70H_EN.pdf',
      'P120H': '/Elma/P-Line/PP_Elmasonic_P120H_EN.pdf',
      'P180H': '/Elma/P-Line/PP_Elmasonic_P180H_EN.pdf',
      'P300H': '/Elma/P-Line/PP_Elmasonic_P300H_EN.pdf'
    }
  },
  // E-Plus
  'eplus': {
    base: '/Elma/EPlus',
    manual: '/Elma/EPlus/Specifications_Elmasonic_E Plus_Easy.pdf',  // Using as manual
    brochure: '/Elma/EPlus/ElmasonicEPlusBrochure.pdf',
    specs: {
      'EP10': '/Elma/EPlus/EASY Line/PP_Elmasonic_EASY10H_EN.pdf',
      'EP10H': '/Elma/EPlus/EASY Line/PP_Elmasonic_EASY10H_EN.pdf',
      'EP20': '/Elma/EPlus/EASY Line/PP_Elmasonic_EASY20H_EN.pdf',
      'EP20H': '/Elma/EPlus/EASY Line/PP_Elmasonic_EASY20H_EN.pdf',
      'EP30': '/Elma/EPlus/EASY Line/PP_Elmasonic_EASY30H_EN.pdf',
      'EP30H': '/Elma/EPlus/EASY Line/PP_Elmasonic_EASY30H_EN.pdf',
      'EP40H': '/Elma/EPlus/EASY Line/PP_Elmasonic_EASY40H_EN.pdf',
      'EP60H': '/Elma/EPlus/EASY Line/PP_Elmasonic_EASY60H_EN.pdf',
      'EP100H': '/Elma/EPlus/EASY Line/PP_Elmasonic_EASY100H_EN.pdf',
      'EP120H': '/Elma/EPlus/EASY Line/PP_Elmasonic_EASY120H_EN.pdf',
      'EP180H': '/Elma/EPlus/EASY Line/PP_Elmasonic_EASY180H_EN.pdf',
      'EP300H': '/Elma/EPlus/EASY Line/PP_Elmasonic_EP300H_EN.pdf'
    }
  },
  // Select
  'select': {
    base: '/Elma/SELECT',
    manual: '/Elma/SELECT/Elmasonic_Select_TechSpecs_9-22.pdf',
    brochure: '/Elma/SELECT/Brochure_Elmasonic_Select_EN.pdf',
    specs: '/Elma/SELECT/Elmasonic_Select_TechSpecs_9-22.pdf'  // Same for all
  },
  // Xtra
  'xtra': {
    base: '/Elma/Xtra benchtop 2024',
    manual: '/Elma/Xtra benchtop 2024/PI-PL_Elmasonic_Xtra_English (1).pdf',
    brochure: '/Elma/Xtra benchtop 2024/Brochure-Elmasonic-Xtra_Single-EN.pdf',
    specs: '/Elma/Xtra benchtop 2024/PI-PL_Elmasonic_Xtra_English (1).pdf'  // Same for all
  },
  // Xtra TT
  'xtra_tt': {
    base: '/Elma/xtra TT',
    manual: '/Elma/xtra TT/Spec Sheet_Elmasonic_xtra_TT_EN.pdf',
    brochure: '/Elma/xtra TT/Brochure_Elmasonic_xtra_TT_EN.pdf',
    specs: '/Elma/xtra TT/Spec Sheet_Elmasonic_xtra_TT_EN.pdf'  // Same for all
  },
  // Xtra ST
  'xtra_st': {
    base: '/Elma/X-traST',
    manual: '/Elma/X-traST/Manual_Elmasonic_xtra_ST.pdf',
    brochure: '/Elma/X-traST/Brochure_Elmasonic xtra ST with Peripherals 2024.pdf',
    specs: '/Elma/X-traST/PP_Elmasonic_xtra_ST_EN.pdf.pdf'  // Same for all
  }
};

function fixURLs(filePath, productLine) {
  console.log(`\nFixing URLs in ${filePath}...`);

  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const config = URL_FIXES[productLine];

  if (!config) {
    console.error(`No config found for product line: ${productLine}`);
    return;
  }

  let changesCount = 0;

  data.products.forEach(product => {
    const model = product.custom_fields.model_label;

    // Fix manual_url
    const newManual = BASE_URL + config.manual;
    if (product.custom_fields.manual_url !== newManual) {
      product.custom_fields.manual_url = newManual;
      changesCount++;
    }

    // Fix brochure_url
    const newBrochure = BASE_URL + config.brochure;
    if (product.custom_fields.brochure_url !== newBrochure) {
      product.custom_fields.brochure_url = newBrochure;
      changesCount++;
    }

    // Fix spec_sheet_url
    let newSpec;
    if (typeof config.specs === 'string') {
      newSpec = BASE_URL + config.specs;
    } else if (config.specs[model]) {
      newSpec = BASE_URL + config.specs[model];
    } else {
      console.warn(`No spec found for model ${model}, keeping original`);
      newSpec = product.custom_fields.spec_sheet_url;
    }

    if (product.custom_fields.spec_sheet_url !== newSpec) {
      product.custom_fields.spec_sheet_url = newSpec;
      changesCount++;
    }
  });

  // Write back
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  console.log(`✓ Fixed ${changesCount} URLs in ${data.products.length} products`);
}

// Fix all mapping files
const mappings = [
  ['productData/custom_fields_map_pline.json', 'pline'],
  ['productData/custom_fields_map_eplus.json', 'eplus'],
  ['productData/custom_fields_map_select.json', 'select'],
  ['productData/custom_fields_map_xtra.json', 'xtra'],
  ['productData/custom_fields_map_xtra_tt.json', 'xtra_tt'],
  ['productData/custom_fields_map_xtra_st.json', 'xtra_st']
];

console.log('Fixing Custom Field URLs based on structure.txt...\n');

mappings.forEach(([file, line]) => {
  const fullPath = path.join(__dirname, '..', file);
  if (fs.existsSync(fullPath)) {
    fixURLs(fullPath, line);
  } else {
    console.error(`File not found: ${fullPath}`);
  }
});

console.log('\n✓ All URLs fixed!');
