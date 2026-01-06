// Dry run script for category content updates
const updates = require('../exports/category-content-updates-2026-01-06.json');
const { getCategoryById } = require('./bc-service');

(async () => {
  for (const u of updates) {
    try {
      const current = await getCategoryById(u.id);
      const diffs = {};
      for (const k of Object.keys(u)) {
        if (k === 'id') continue;
        if (JSON.stringify(current[k]) !== JSON.stringify(u[k])) {
          diffs[k] = { before: current[k], after: u[k] };
        }
      }
      if (Object.keys(diffs).length) {
        console.log(`Would update category ${u.id} (${current.name}):`);
        console.log(JSON.stringify(diffs, null, 2));
      } else {
        console.log(`No changes needed for category ${u.id} (${current.name})`);
      }
    } catch (e) {
      console.error('FAILED', u.id, e.message);
    }
  }
})();
