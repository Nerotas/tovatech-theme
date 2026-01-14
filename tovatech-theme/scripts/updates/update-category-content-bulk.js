// Bulk update script for category content updates (real update)
const updates = require('../exports/category-content-updates-2026-01-06.json');
const { updateCategory, getCategoryById } = require('../bc-service');

(async () => {
  for (const u of updates) {
    try {
      const current = await getCategoryById(u.id);
      const patch = {};
      for (const k of Object.keys(u)) {
        if (k === 'id') continue;
        if (JSON.stringify(current[k]) !== JSON.stringify(u[k])) {
          patch[k] = u[k];
        }
      }
      if (Object.keys(patch).length) {
        console.log(`Updating category ${u.id} (${current.name})...`);
        await updateCategory(u.id, patch);
        console.log('  Success!');
      } else {
        console.log(`No changes needed for category ${u.id} (${current.name})`);
      }
    } catch (e) {
      console.error('FAILED', u.id, e.message);
    }
  }
})();
