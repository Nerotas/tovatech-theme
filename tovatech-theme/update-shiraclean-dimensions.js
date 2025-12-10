const fs = require('fs');
const https = require('https');

const config = JSON.parse(fs.readFileSync('./bigcommerce-api-config.json', 'utf8'));

// Overall (L x W x H) inches from master content
const dimensions = {
  428: { width: 44, depth: 21, height: 34 }, // TVT-025G
  429: { width: 51, depth: 21, height: 34 }, // TVT-033G
  430: { width: 61, depth: 21, height: 34 }, // TVT-045G
  431: { width: 69, depth: 27, height: 37 }, // TVT-086G
  432: { width: 86, depth: 27, height: 37 }  // TVT-110G
};

function patchProduct(id, dims) {
  return new Promise((resolve) => {
    const body = JSON.stringify({
      width: dims.width,
      depth: dims.depth,
      height: dims.height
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
          console.log(`✓ Updated dimensions for product ${id}`);
        } else {
          console.error(`✗ Failed dimensions for product ${id} Status ${res.statusCode} Body: ${data}`);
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

async function run() {
  for (const [id, dims] of Object.entries(dimensions)) {
    await patchProduct(Number(id), dims);
  }
  console.log('Dimension updates complete.');
}

run();
