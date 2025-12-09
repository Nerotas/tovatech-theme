const https = require('https');
const storeHash = 'ladgb845w3';
const token = 'epsvetz9c6kfmmywu2oqc4cyqj6aiz5';

// URLs from iultrasonic.com storefront
const targetUrls = [
  '/elma-digital-ultrasonic-cleaner-p30h/',
  '/elma-ultrasonic-cleaner-p60h/',
  '/elma-ultrasonic-cleaner-p300h/',
  '/elma-digital-ultrasonic-cleaner-p70h/',
  '/elma-ultrasonic-cleaner-p120h/',
  '/elma-ultrasonic-cleaner-p180h/'
];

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
        
        // Check if there are more pages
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
  console.log('Fetching ALL products from BigCommerce API...\n');
  
  const products = await fetchAllProducts();
  console.log(`Total products in catalog: ${products.length}\n`);
  
  const mapping = {};
  
  targetUrls.forEach(url => {
    const product = products.find(p => p.custom_url?.url === url);
    
    // Extract model from URL
    let model = '';
    if (url.includes('p30h')) model = 'P30H';
    else if (url.includes('p60h')) model = 'P60H';
    else if (url.includes('p70h')) model = 'P70H';
    else if (url.includes('p120h')) model = 'P120H';
    else if (url.includes('p180h')) model = 'P180H';
    else if (url.includes('p300h')) model = 'P300H';
    
    if (product) {
      mapping[model] = {
        id: product.id,
        name: product.name,
        sku: product.sku,
        url: product.custom_url.url,
        is_visible: product.is_visible,
        categories: product.categories
      };
      
      const status = product.is_visible ? '✓ LIVE' : '⚠ HIDDEN';
      console.log(`${status} ${model}`);
      console.log(`  ID: ${product.id}`);
      console.log(`  Name: ${product.name}`);
      console.log(`  SKU: ${product.sku}`);
      console.log(`  URL: ${url}\n`);
    } else {
      console.log(`✗ ${model} - NOT FOUND`);
      console.log(`  Expected URL: ${url}\n`);
    }
  });
  
  const found = Object.keys(mapping).length;
  const total = targetUrls.length;
  
  console.log('='.repeat(60));
  console.log(`Found ${found}/${total} P-line products`);
  console.log('='.repeat(60));
  
  ['P30H', 'P60H', 'P70H', 'P120H', 'P180H', 'P300H'].forEach(model => {
    if (mapping[model]) {
      console.log(`✓ ${model}: Product ${mapping[model].id}`);
    } else {
      console.log(`✗ ${model}: NOT FOUND`);
    }
  });
  
  const fs = require('fs');
  fs.writeFileSync('pline-products.json', JSON.stringify(mapping, null, 2));
  console.log(`\n✓ Mapping saved to pline-products.json`);
  console.log(`\nReady for Phase 2: Template Implementation`);
})();
