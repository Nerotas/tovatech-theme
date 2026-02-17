#!/usr/bin/env node
/**
 * Normalize product line images onto a shared canvas and scale units by model size.
 *
 * Example:
 *   node tovatech-theme/scripts/scale-product-line-images.js \
 *     --input gitignorethis/product_images/ePlus \
 *     --output gitignorethis/product_images/ePlus/scaled \
 *     --min-scale 0.40 \
 *     --max-fill 0.92
 */

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

function usage() {
  console.log(
    [
      "Usage:",
      "  node tovatech-theme/scripts/scale-product-line-images.js --input <dir> [--output <dir>] [--min-scale 0.40] [--max-fill 0.92] [--fuzz 3%] [--canvas 2480x1654]",
      "",
      "Notes:",
      "  - Extracts model size from filename (example: _10_, _10H_, _300H_).",
      "  - Trims white background, rescales by model size, and places image on shared white canvas.",
      "  - Aligns to bottom center so all units appear on the same baseline.",
    ].join("\n")
  );
}

function parseArgs(argv) {
  const args = {
    input: null,
    output: null,
    minScale: 0.4,
    maxFill: 0.92,
    fuzz: "3%",
    canvas: null,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--input" && argv[i + 1]) {
      args.input = argv[i + 1];
      i += 1;
      continue;
    }
    if (arg === "--output" && argv[i + 1]) {
      args.output = argv[i + 1];
      i += 1;
      continue;
    }
    if (arg === "--min-scale" && argv[i + 1]) {
      args.minScale = Number(argv[i + 1]);
      i += 1;
      continue;
    }
    if (arg === "--max-fill" && argv[i + 1]) {
      args.maxFill = Number(argv[i + 1]);
      i += 1;
      continue;
    }
    if (arg === "--fuzz" && argv[i + 1]) {
      args.fuzz = argv[i + 1];
      i += 1;
      continue;
    }
    if (arg === "--canvas" && argv[i + 1]) {
      args.canvas = argv[i + 1];
      i += 1;
      continue;
    }
  }

  return args;
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function listImageFiles(dir) {
  return fs
    .readdirSync(dir)
    .filter((name) => /\.(jpe?g|png|webp)$/i.test(name))
    .sort((a, b) => a.localeCompare(b))
    .map((name) => path.join(dir, name));
}

function identifySize(filePath) {
  const out = execFileSync("identify", ["-format", "%w %h", filePath], { encoding: "utf8" }).trim();
  const [wRaw, hRaw] = out.split(/\s+/);
  const width = Number(wRaw);
  const height = Number(hRaw);
  if (!Number.isFinite(width) || !Number.isFinite(height)) {
    throw new Error(`Unable to identify dimensions for ${filePath}`);
  }
  return { width, height };
}

function parseCanvas(canvas) {
  if (!canvas) return null;
  const match = /^(\d+)x(\d+)$/i.exec(canvas.trim());
  if (!match) throw new Error(`Invalid --canvas value "${canvas}", expected <width>x<height>`);
  return { width: Number(match[1]), height: Number(match[2]) };
}

function extractModelSize(filePath) {
  const name = path.basename(filePath);
  // Handles patterns such as _10_, _10H_, _300H_, -120-
  const match = /(?:^|[_-])(\d{1,4})(?:H)?(?=[_-]|\.|$)/i.exec(name);
  if (!match) return null;
  return Number(match[1]);
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function runConvert({
  inputFile,
  outputFile,
  fuzz,
  targetWidth,
  targetHeight,
  canvasWidth,
  canvasHeight,
}) {
  // Trim white border, resize to target box, align baseline, and place on shared canvas.
  execFileSync(
    "convert",
    [
      inputFile,
      "-fuzz",
      fuzz,
      "-trim",
      "+repage",
      "-resize",
      `${targetWidth}x${targetHeight}`,
      "-gravity",
      "south",
      "-background",
      "white",
      "-extent",
      `${canvasWidth}x${canvasHeight}`,
      "-colorspace",
      "sRGB",
      "-quality",
      "92",
      outputFile,
    ],
    { stdio: "pipe" }
  );
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.input) {
    usage();
    process.exit(1);
  }
  if (!Number.isFinite(args.minScale) || args.minScale <= 0 || args.minScale > 1) {
    throw new Error("--min-scale must be > 0 and <= 1");
  }
  if (!Number.isFinite(args.maxFill) || args.maxFill <= 0 || args.maxFill > 1) {
    throw new Error("--max-fill must be > 0 and <= 1");
  }

  const inputDir = path.resolve(process.cwd(), args.input);
  if (!fs.existsSync(inputDir)) {
    throw new Error(`Input directory not found: ${inputDir}`);
  }

  const outputDir = path.resolve(process.cwd(), args.output || path.join(inputDir, "scaled"));
  ensureDir(outputDir);

  const files = listImageFiles(inputDir);
  if (!files.length) {
    throw new Error(`No image files found in ${inputDir}`);
  }

  const fileMeta = files.map((filePath) => {
    const dim = identifySize(filePath);
    const modelSize = extractModelSize(filePath);
    return {
      filePath,
      fileName: path.basename(filePath),
      sourceWidth: dim.width,
      sourceHeight: dim.height,
      modelSize,
    };
  });

  const missingModel = fileMeta.filter((m) => !Number.isFinite(m.modelSize));
  if (missingModel.length) {
    throw new Error(
      `Could not extract model size from filename(s): ${missingModel.map((m) => m.fileName).join(", ")}`
    );
  }

  const requestedCanvas = parseCanvas(args.canvas);
  const canvasWidth =
    requestedCanvas && requestedCanvas.width
      ? requestedCanvas.width
      : Math.max(...fileMeta.map((m) => m.sourceWidth));
  const canvasHeight =
    requestedCanvas && requestedCanvas.height
      ? requestedCanvas.height
      : Math.max(...fileMeta.map((m) => m.sourceHeight));

  const maxModelSize = Math.max(...fileMeta.map((m) => m.modelSize));
  const maxObjectWidth = Math.max(1, Math.floor(canvasWidth * args.maxFill));
  const maxObjectHeight = Math.max(1, Math.floor(canvasHeight * args.maxFill));

  const processed = [];

  for (const meta of fileMeta) {
    const ratio = Math.cbrt(meta.modelSize / maxModelSize);
    const scale = clamp(ratio, args.minScale, 1);
    const targetWidth = Math.max(1, Math.floor(maxObjectWidth * scale));
    const targetHeight = Math.max(1, Math.floor(maxObjectHeight * scale));

    const parsed = path.parse(meta.fileName);
    const outputName = `${parsed.name}__scaled${parsed.ext.toLowerCase()}`;
    const outputFile = path.join(outputDir, outputName);

    runConvert({
      inputFile: meta.filePath,
      outputFile,
      fuzz: args.fuzz,
      targetWidth,
      targetHeight,
      canvasWidth,
      canvasHeight,
    });

    processed.push({
      file_name: meta.fileName,
      output_file: outputName,
      model_size: meta.modelSize,
      scale: Number(scale.toFixed(4)),
      target_box: `${targetWidth}x${targetHeight}`,
      canvas: `${canvasWidth}x${canvasHeight}`,
    });
  }

  processed.sort((a, b) => a.model_size - b.model_size || a.file_name.localeCompare(b.file_name));
  const manifest = {
    generated_at: new Date().toISOString(),
    input_dir: inputDir,
    output_dir: outputDir,
    settings: {
      min_scale: args.minScale,
      max_fill: args.maxFill,
      fuzz: args.fuzz,
      canvas: `${canvasWidth}x${canvasHeight}`,
      scale_function: "cuberoot(model_size / max_model_size), clamped to [min_scale, 1]",
    },
    images: processed,
  };
  fs.writeFileSync(path.join(outputDir, "scale-manifest.json"), JSON.stringify(manifest, null, 2));

  console.log(`Processed ${processed.length} image(s).`);
  console.log(`Output: ${outputDir}`);
  console.log(`Manifest: ${path.join(outputDir, "scale-manifest.json")}`);
}

try {
  main();
} catch (err) {
  console.error(`Error: ${err.message}`);
  process.exit(1);
}
