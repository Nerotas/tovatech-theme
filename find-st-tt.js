const fs = require('fs');
const products = JSON.parse(fs.readFileSync('./tovatech-theme/exports/products-2025-12-15.json'));

const all = products.filter(p => (p.name.includes('ST') || p.name.includes('TT')) && p.name.includes('Xtra') && !p.name.includes('Kit'));
console.log('All ST and TT products:');
all.forEach(p => console.log(`${p.id}, ${p.name}, ${p.sku}`));
