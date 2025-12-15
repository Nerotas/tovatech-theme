const fs = require('fs');
const products = JSON.parse(fs.readFileSync('./tovatech-theme/exports/products-2025-12-15.json'));

const xtraTT = products.filter(p => p.name.includes('Xtra TT') && !p.name.includes('Kit'));
const xtraST = products.filter(p => p.name.includes('Xtra ST') && !p.name.includes('Kit'));

console.log('XTRA TT:');
xtraTT.forEach(p => console.log(`${p.id}, ${p.name}, ${p.sku}`));

console.log('\nXTRA ST:');
xtraST.forEach(p => console.log(`${p.id}, ${p.name}, ${p.sku}`));
