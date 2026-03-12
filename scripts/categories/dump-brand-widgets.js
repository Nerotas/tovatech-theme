#!/usr/bin/env node
/**
 * Dump brand widget UUIDs and map them to local HTML files
 */
const { apiRequest } = require("../bc-service");
const fs = require("fs");
const path = require("path");

const BRANDS_DIR = path.resolve(__dirname, "../../sandbox-for-page-builder/brands");

// Brand ID to filename mapping (from BigCommerce catalog)
const BRAND_ID_TO_FILE = {
  38: "branson",
  39: "elmasonic",
  40: "crest",
  41: "l-r",
  42: "sharpertek",
  43: "precisa",
  44: "tovatech",
  45: "ultrasonic-power-corporation",
  46: "corepoint",
  47: "kern",
};

async function main() {
  const resp = await apiRequest("GET", "/v3/content/placements?template_file=pages/brand&limit=250");
  const placements = resp.data || [];

  console.log(`Found ${placements.length} brand page placements\n`);

  const mapping = {};

  for (const p of placements) {
    // Widget UUID is nested in widget.uuid
    const widgetUuid = p.widget?.uuid;
    const widgetName = p.widget?.name || "";
    const entityId = parseInt(p.entity_id, 10);

    // Skip non-HTML widgets
    if (widgetName !== "HTML" && !widgetName.toLowerCase().includes("html")) {
      continue;
    }

    const brandFile = BRAND_ID_TO_FILE[entityId];
    if (!brandFile) {
      console.log(`Skipping entity ${entityId} - not a tracked brand`);
      continue;
    }

    console.log(`${brandFile}.html -> ${widgetUuid} (entity: ${entityId})`);
    mapping[brandFile] = widgetUuid;
  }

  console.log("\n=== MAPPING ===");
  console.log(JSON.stringify(mapping, null, 2));

  // Write mapping file
  const mappingPath = path.join(BRANDS_DIR, "widget-uuid-map.json");
  fs.writeFileSync(mappingPath, JSON.stringify(mapping, null, 2));
  console.log(`\nSaved mapping to: ${mappingPath}`);
}

main().catch((e) => {
  console.error("Error:", e);
  process.exit(1);
});
