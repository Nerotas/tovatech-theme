#!/usr/bin/env node
/**
 * Update product custom field URLs from store domain to CDN domain via API
 * Changes: https://store-ladgb845w3.mybigcommerce.com → https://cdn11.bigcommerce.com/s-ladgb845w3
 */

const path = require('path');
const { apiRequest } = require(path.join(__dirname, '../tovatech-theme/scripts/bc-service.js'));

const OLD_DOMAIN = 'https://store-ladgb845w3.mybigcommerce.com';
const NEW_DOMAIN = 'https://cdn11.bigcommerce.com/s-ladgb845w3';

async function getAllProducts() {
  const allProducts = [];
  let page = 1;
  const limit = 250;

  console.log('Fetching products from BigCommerce...');

  while (true) {
    const response = await apiRequest('GET', `/v3/catalog/products?limit=${limit}&page=${page}&include=custom_fields`);
    const products = response.data || [];

    if (products.length === 0) break;

    allProducts.push(...products);
    console.log(`  Fetched page ${page}: ${products.length} products (total: ${allProducts.length})`);

    const pagination = response.meta?.pagination;
    if (!pagination || page >= pagination.total_pages) break;

    page++;
  }

  return allProducts;
}

async function updateProductCustomFields(productId, customFields) {
  try {
    await apiRequest('PUT', `/v3/catalog/products/${productId}`, {
      custom_fields: customFields
    });
    return true;
  } catch (err) {
    console.error(`    Error updating product ${productId}: ${err.message}`);
    return false;
  }
}

function needsUpdate(url) {
  return url && url.includes(OLD_DOMAIN);
}

function updateUrl(url) {
  if (!url) return url;
  return url.replace(OLD_DOMAIN, NEW_DOMAIN);
}

async function main() {
  console.log(`\nUpdating URLs from ${OLD_DOMAIN} to ${NEW_DOMAIN}\n`);

  const products = await getAllProducts();
  console.log(`\nTotal products: ${products.length}\n`);

  let productsToUpdate = 0;
  let productsUpdated = 0;
  let totalUrlsUpdated = 0;

  for (const product of products) {
    const customFields = product.custom_fields || [];
    
    // Find URL fields that need updating
    const urlFields = ['manual_url', 'brochure_url', 'spec_sheet_url'];
    let hasChanges = false;
    const updatedFields = [];

    for (const field of customFields) {
      if (urlFields.includes(field.name) && needsUpdate(field.value)) {
        hasChanges = true;
        const oldUrl = field.value;
        const newUrl = updateUrl(oldUrl);
        
        updatedFields.push({
          ...field,
          value: newUrl
        });
        
        if (productsToUpdate === 0 || updatedFields.length === 1) {
          console.log(`Product: ${product.name} (ID: ${product.id})`);
        }
        console.log(`  ${field.name}: ${oldUrl.split('/').pop()}`);
        console.log(`    → ${newUrl.split('/').pop()}`);
        totalUrlsUpdated++;
      } else {
        updatedFields.push(field);
      }
    }

    if (hasChanges) {
      productsToUpdate++;
      const success = await updateProductCustomFields(product.id, updatedFields);
      if (success) {
        productsUpdated++;
        console.log(`  ✓ Updated`);
      }
      console.log('');
    }
  }

  console.log('\n=== Summary ===');
  console.log(`Products checked: ${products.length}`);
  console.log(`Products needing updates: ${productsToUpdate}`);
  console.log(`Products updated: ${productsUpdated}`);
  console.log(`Total URLs updated: ${totalUrlsUpdated}`);
}

main().catch(err => {
  console.error('Fatal error:', err.message);
  process.exit(1);
});
