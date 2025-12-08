/**
 * Generate P-Line Handlebars Templates
 *
 * Creates individual templates for each P-line model by copying the p300h.html
 * structure and updating model-specific specifications.
 */

const fs = require("fs");
const path = require("path");

// Model specifications from comparison table
const modelSpecs = {
  P30H: {
    capacity: "0.8",
    internalDims: "9.4 x 5.4 x 3.9",
    externalDims: "11.8 x 7.1 x 8.7",
    hasDrain: "Equipped",
  },
  P30SE: {
    capacity: "0.8",
    internalDims: "9.4 x 5.4 x 3.9",
    externalDims: "11.8 x 7.1 x 8.7",
    hasDrain: "Not equipped",
  },
  P60H: {
    capacity: "1.5",
    internalDims: "11.8 x 5.9 x 5.9",
    externalDims: "14.2 x 7.9 x 10.2",
    hasDrain: "Equipped",
  },
  P70H: {
    capacity: "1.8",
    internalDims: "19.9 x 5.4 x 3.9",
    externalDims: "22.4 x 7.1 x 8.7",
    hasDrain: "Equipped",
  },
  P120H: {
    capacity: "3.5",
    internalDims: "11.8 x 9.4 x 7.9",
    externalDims: "14.2 x 11.4 x 12.6",
    hasDrain: "Equipped",
  },
  P180H: {
    capacity: "5.0",
    internalDims: "12.9 x 11.8 x 7.9",
    externalDims: "15.4 x 13.8 x 12.6",
    hasDrain: "Equipped",
  },
};

// Read the base template
const baseTemplatePath = path.join(
  __dirname,
  "tovatech-theme/templates/components/products/Pline/templates/p300h.html"
);
const baseTemplate = fs.readFileSync(baseTemplatePath, "utf8");

// Generate templates for each model
Object.entries(modelSpecs).forEach(([model, specs]) => {
  console.log(`Generating template for ${model}...`);

  // Replace model-specific content
  let template = baseTemplate
    // Update section title
    .replace(/P300H Specifications/g, `${model} Specifications`)
    // Update capacity
    .replace(/<td>7\.5 gal<\/td>/, `<td>${specs.capacity} gal</td>`)
    // Update internal dimensions
    .replace(
      /<td>19\.9 x 11\.8 x 7\.9 in<\/td>/,
      `<td>${specs.internalDims} in</td>`
    )
    // Update external dimensions
    .replace(
      /<td>22\.4 x 14\.2 x 13\.4 in<\/td>/,
      `<td>${specs.externalDims} in</td>`
    )
    // Update drain status
    .replace(/<td>Equipped<\/td>/, `<td>${specs.hasDrain}</td>`)
    // Update spec sheet link
    .replace(/p300h-spec-sheet\.pdf/, `${model.toLowerCase()}-spec-sheet.pdf`);

  // Write template file
  const outputPath = path.join(
    __dirname,
    `tovatech-theme/templates/components/products/Pline/templates/${model.toLowerCase()}.html`
  );
  fs.writeFileSync(outputPath, template, "utf8");

  console.log(`✓ Created ${model.toLowerCase()}.html`);
});

console.log("\n✓ All templates generated successfully!");
console.log("\nNext steps:");
console.log("1. Update pdp-pline.html to include all model conditionals");
console.log("2. Test each product on localhost:3000");
