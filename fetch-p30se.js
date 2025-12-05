const https = require('https');
const storeHash = 'ladgb845w3';
const token = 'epsvetz9c6kfmmywu2oqc4cyqj6aiz5';

async function fetchAllProducts(page = 1, allProducts = []) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'api.bigcommerce.com',
      path: `/stores/${storeHash}/v3/catalog/products?page=${page}`,
      method: 'GET',
      headers: {
        'X-Auth-Token': token,
        'Accept': 'application/json'
      }
    };
    https.get(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', async () => {
        const json = JSON.parse(data);
        const products = allProducts.concat(json.data);
        
        if (json.meta.pagination.current_page < json.meta.pagination.total_pages) {
          resolve(await fetchAllProducts(page + 1, products));
        } else {
          resolve(products);
        }
      });
    }).on('error', reject);
  });
}

(async () => {
  const products = await fetchAllProducts();
  
  const p30se = products.find(p => p.custom_url?.url === '/elma-digital-ultrasonic-cleaner-p30se/');
  
  if (p30se) {
    console.log('✓ Found P30SE!');
    console.log(`  ID: ${p30se.id}`);
    console.log(`  Name: ${p30se.name}`);
    console.log(`  SKU: ${p30se.sku}`);
    console.log(`  Visible: ${p30se.is_visible}`);
    console.log(`  URL: ${p30se.custom_url.url}`);
    
    // Add to existing mapping
    const fs = require('fs');
    const mapping = JSON.parse(fs.readFileSync('pline-products.json', 'utf8'));
    mapping.P30SE = {
      id: p30se.id,
      name: p30se.name,
      sku: p30se.sku,
      url: p30se.custom_url.url,
      is_visible: p30se.is_visible,
      categories: p30se.categories
    };
    fs.writeFileSync('pline-products.json', JSON.stringify(mapping, null, 2));
    console.log('\n✓ Updated pline-products.json');
  } else {
    console.log('✗ P30SE not found with URL: /elma-digital-ultrasonic-cleaner-p30se/');
  }
})();
