const fs = require('fs');
const https = require('https');

// Load API credentials
const config = JSON.parse(fs.readFileSync('./bigcommerce-api-config.json', 'utf8'));

// Brand and categories (provided): brand 39, categories 77, 124, 127
const brandId = 39;
const categoryIds = [77, 124, 127];

// Payload for Shiraclean 25 gal (no inventory tracking)
const payload = {
  name: 'Shiraclean 25 gal',
  type: 'physical',
  sku: 'TVT-025G',
  mpn: 'TVT-025G',
  description:
    'High-capacity industrial ultrasonic cleaner with Sweep, digital controls, low liquid level sensor, skimming weir, spray bar, and casters. Dual cartridge filtration extends solution life and prevents redeposition. Timer and heater included.',
  price: 0,
  weight: 0,
  width: 0,
  depth: 0,
  height: 0,
  is_visible: true,
  availability: 'available',
  inventory_tracking: 'none',
  condition: 'New',
  channels: [1785306],
  custom_url: {
    url: '/shiraclean-25-gal/',
    is_customized: true
  },
  images: [] // images deferred for now
};

payload.brand_id = brandId;
payload.categories = categoryIds;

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

function run() {
  console.log('Creating product TVT-025G on channel', config.channelId);

  const req = https.request(options, (res) => {
    let data = '';
    res.on('data', (chunk) => (data += chunk));
    res.on('end', () => {
      const status = res.statusCode;
      console.log('Status:', status);
      if (status >= 200 && status < 300) {
        try {
          const parsed = JSON.parse(data);
          console.log('Product created:', parsed?.data?.id, parsed?.data?.name);
        } catch (e) {
          console.log('Response:', data);
        }
      } else {
        console.error('Error response:', data);
      }
    });
  });

  req.on('error', (err) => {
    console.error('Request error:', err.message);
  });

  req.write(postData);
  req.end();
}

run();
