const fs = require('fs');
const https = require('https');

// Load API credentials
const config = JSON.parse(fs.readFileSync('./bigcommerce-api-config.json', 'utf8'));
const channelId = config.channelId || 1785306;

// Shared assignments
const brandId = 39;
const categoryIds = [77, 124, 127];

// Remaining Shiraclean products to create (25 gal already created)
const products = [
  {
    name: 'Shiraclean 33 gal',
    sku: 'TVT-033G',
    mpn: 'TVT-033G',
    description:
      'High-capacity industrial ultrasonic cleaner with Sweep, digital controls, low liquid level sensor, skimming weir, spray bar, and casters. Includes dual cartridge filtration to extend solution life and prevent redeposition. Timer and heater included.',
    customUrl: '/shiraclean-33-gal/'
  },
  {
    name: 'Shiraclean 45 gal',
    sku: 'TVT-045G',
    mpn: 'TVT-045G',
    description:
      'Industrial ultrasonic cleaner with Sweep, digital controls, low liquid level sensor, skimming weir, spray bar, and casters. Dual cartridge filtration extends solution life and prevents redeposition. Timer and heater included.',
    customUrl: '/shiraclean-45-gal/'
  },
  {
    name: 'Shiraclean 86 gal',
    sku: 'TVT-086G',
    mpn: 'TVT-086G',
    description:
      'Large-format ultrasonic cleaner with Sweep, digital controls, low liquid level sensor, skimming weir, spray bar, and casters. Dual cartridge filtration extends solution life and prevents redeposition. Timer and heater included.',
    customUrl: '/shiraclean-86-gal/'
  },
  {
    name: 'Shiraclean 110 gal',
    sku: 'TVT-110G',
    mpn: 'TVT-110G',
    description:
      'Largest-capacity Shiraclean with Sweep, digital controls, low liquid level sensor, skimming weir, spray bar, and casters. Dual cartridge filtration extends solution life and prevents redeposition. Timer and heater included.',
    customUrl: '/shiraclean-110-gal/'
  }
];

function buildPayload(product) {
  return {
    name: product.name,
    type: 'physical',
    sku: product.sku,
    mpn: product.mpn,
    description: product.description,
    price: 0,
    weight: 0,
    width: 0,
    depth: 0,
    height: 0,
    is_visible: true,
    availability: 'available',
    inventory_tracking: 'none',
    condition: 'New',
    brand_id: brandId,
    categories: categoryIds,
    channels: [channelId],
    custom_url: {
      url: product.customUrl,
      is_customized: true
    },
    images: [] // images deferred
  };
}

function postProduct(payload) {
  const postData = JSON.stringify(payload);

  const options = {
    hostname: 'api.bigcommerce.com',
    path: `/stores/${config.storeHash}/v3/catalog/products`,
    method: 'POST',
    headers: {
      'X-Auth-Token': config.accessToken,
      'X-Auth-Client': config.clientId,
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Content-Length': Buffer.byteLength(postData)
    }
  };

  return new Promise((resolve) => {
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        const status = res.statusCode;
        if (status >= 200 && status < 300) {
          try {
            const parsed = JSON.parse(data);
            console.log('✓ Created', payload.sku, '->', parsed?.data?.id || 'unknown id');
          } catch (e) {
            console.log('✓ Created', payload.sku, '(response parse issue)');
          }
        } else {
          console.error('✗ Failed', payload.sku, 'Status:', status, 'Body:', data);
        }
        resolve();
      });
    });

    req.on('error', (err) => {
      console.error('Request error', payload.sku, err.message);
      resolve();
    });

    req.write(postData);
    req.end();
  });
}

async function run() {
  console.log('Creating remaining Shiraclean products on channel', channelId);
  for (const p of products) {
    const payload = buildPayload(p);
    await postProduct(payload);
  }
  console.log('Done.');
}

run();
