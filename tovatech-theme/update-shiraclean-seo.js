const fs = require('fs');
const https = require('https');

const config = JSON.parse(fs.readFileSync('./bigcommerce-api-config.json', 'utf8'));
const channelId = config.channelId || 1785306;

// SEO definitions per SKU
const seoMap = {
  'TVT-025G': {
    page_title: 'Shiraclean 25 gal Ultrasonic Cleaner with Filtration',
    meta_description: '25 gal Shiraclean ultrasonic cleaner, 40 kHz, heater & timer, dual cartridge filtration with weir and spray bar, low-level sensor, casters; 120V 15A.',
    search_keywords: 'Shiraclean 25 gallon ultrasonic cleaner 40 kHz filtration weir spray bar heater timer low level sensor 120V'
  },
  'TVT-033G': {
    page_title: 'Shiraclean 33 gal Ultrasonic Cleaner with Filtration',
    meta_description: '33 gal Shiraclean ultrasonic cleaner, 40 kHz, heater & timer, dual cartridge filtration with weir and spray bar, low-level sensor, casters; 120V 20A.',
    search_keywords: 'Shiraclean 33 gallon ultrasonic cleaner 40 kHz filtration weir spray bar heater timer low level sensor 120V'
  },
  'TVT-045G': {
    page_title: 'Shiraclean 45 gal Ultrasonic Cleaner with Filtration',
    meta_description: '45 gal Shiraclean ultrasonic cleaner, 40 kHz, heater & timer, dual cartridge filtration with weir and spray bar, low-level sensor, casters; 208-240V 20A.',
    search_keywords: 'Shiraclean 45 gallon ultrasonic cleaner 40 kHz filtration weir spray bar heater timer low level sensor 240V'
  },
  'TVT-086G': {
    page_title: 'Shiraclean 86 gal Ultrasonic Cleaner with Filtration',
    meta_description: '86 gal Shiraclean ultrasonic cleaner, 40 kHz, heater & timer, dual cartridge filtration with weir and spray bar, low-level sensor, casters; 240V 30A.',
    search_keywords: 'Shiraclean 86 gallon ultrasonic cleaner 40 kHz filtration weir spray bar heater timer low level sensor 240V'
  },
  'TVT-110G': {
    page_title: 'Shiraclean 110 gal Ultrasonic Cleaner with Filtration',
    meta_description: '110 gal Shiraclean ultrasonic cleaner, 40 kHz, heater & timer, dual cartridge filtration with weir and spray bar, low-level sensor, casters; 240V 50A.',
    search_keywords: 'Shiraclean 110 gallon ultrasonic cleaner 40 kHz filtration weir spray bar heater timer low level sensor 240V'
  }
};

function patchProduct(id, seo) {
  return new Promise((resolve) => {
    const body = JSON.stringify({
      page_title: seo.page_title,
      meta_description: seo.meta_description,
      search_keywords: seo.search_keywords,
      open_graph_title: seo.page_title,
      open_graph_description: seo.meta_description
    });

    const options = {
      hostname: 'api.bigcommerce.com',
      path: `/stores/${config.storeHash}/v3/catalog/products/${id}`,
      method: 'PUT',
      headers: {
        'X-Auth-Token': config.accessToken,
        'X-Auth-Client': config.clientId,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Content-Length': Buffer.byteLength(body)
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          console.log('✓ SEO updated for product', id);
        } else {
          console.error('✗ SEO update failed for product', id, 'Status:', res.statusCode, 'Body:', data);
        }
        resolve();
      });
    });

    req.on('error', (err) => {
      console.error('Request error for product', id, err.message);
      resolve();
    });

    req.write(body);
    req.end();
  });
}

// Known product IDs from creation
const idMap = {
  'TVT-025G': 428,
  'TVT-033G': 429,
  'TVT-045G': 430,
  'TVT-086G': 431,
  'TVT-110G': 432
};

async function run() {
  for (const [sku, seo] of Object.entries(seoMap)) {
    const id = idMap[sku];
    if (!id) {
      console.error('Missing product id for', sku);
      continue;
    }
    await patchProduct(id, seo);
  }
  console.log('SEO updates complete.');
}

run();
