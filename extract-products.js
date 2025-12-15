const fs = require('fs');
const products = JSON.parse(fs.readFileSync('./tovatech-theme/exports/products-2025-12-15.json'));

const eplusModels = ['EP10', 'EP20', 'EP30', 'EP40', 'EP60', 'EP100', 'EP120', 'EP180', 'EP300'];
const eplus = products.filter(p => eplusModels.some(m => p.name.includes(m)));

const select = products.filter(p => p.name.includes('Select') && !p.name.includes('Kit'));

const xtra = products.filter(p => p.name.includes('Xtra') && !p.name.includes('ST') && !p.name.includes('TT') && !p.name.includes('Kit'));

console.log('E-PLUS:');
eplus.forEach(p => console.log(`${p.id}, ${p.name}, ${p.sku}`));

console.log('\nSELECT:');
select.forEach(p => console.log(`${p.id}, ${p.name}, ${p.sku}`));

console.log('\nXTRA:');
xtra.forEach(p => console.log(`${p.id}, ${p.name}, ${p.sku}`));
