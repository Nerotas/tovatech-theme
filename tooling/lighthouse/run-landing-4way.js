#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const repoRoot = path.resolve(__dirname, "..", "..");
const themeDir = path.join(repoRoot, "tovatech-theme");
const configPath = path.join(
  repoRoot,
  "tooling",
  "lighthouse",
  "lighthouse.performance.config.cjs"
);
const outputDir = path.join(repoRoot, "reports", "lighthouse-raw");
const chromeBaseDir = path.join(repoRoot, "gitignorethis", "lighthouse", "chrome");
const chromeUserDataDir = path.join(
  repoRoot,
  "gitignorethis",
  "lighthouse",
  "profiles",
  "landing-4way"
);

const targets = [
  {
    slug: "sonicsonline",
    url: "https://www.sonicsonline.com/collections/ultrasonic-cleaners",
  },
  {
    slug: "tovatech-live",
    url: "https://tovatech.com/ultrasonic-cleaners",
  },
  {
    slug: "iultrasonic",
    url: "https://iultrasonic.com/ultrasonic-cleaners/",
  },
  {
    slug: "tovatech-local",
    url: "http://localhost:3000/ultrasonic-cleaners/",
  },
];

const runDate = new Date().toISOString().slice(0, 10);

function findChromeBinary(baseDir) {
  if (!fs.existsSync(baseDir)) {
    return null;
  }

  const dirs = fs
    .readdirSync(baseDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name.startsWith("linux-"))
    .map((entry) => entry.name)
    .sort()
    .reverse();

  for (const dir of dirs) {
    const candidate = path.join(baseDir, dir, "chrome-linux64", "chrome");
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  return null;
}

function main() {
  if (!fs.existsSync(configPath)) {
    console.error(`Missing Lighthouse config: ${configPath}`);
    process.exit(1);
  }

  const chromePath = process.env.CHROME_PATH || findChromeBinary(chromeBaseDir);

  if (!chromePath) {
    console.error("No Chrome binary found for Lighthouse.");
    console.error(
      "Install one with: npm run perf:chrome:install"
    );
    process.exit(1);
  }

  fs.mkdirSync(outputDir, { recursive: true });
  fs.mkdirSync(chromeUserDataDir, { recursive: true });

  console.log(`Using CHROME_PATH=${chromePath}`);
  console.log(`Using config: ${configPath}`);

  for (const target of targets) {
    const outputPath = path.join(outputDir, `${target.slug}-${runDate}.json`);
    console.log(`\n[lh] ${target.slug} -> ${target.url}`);

    const result = spawnSync(
      "npx",
      [
        "lighthouse",
        target.url,
        "--config-path",
        configPath,
        "--output",
        "json",
        "--output-path",
        outputPath,
        "--quiet",
        `--chrome-flags=--headless --no-sandbox --disable-dev-shm-usage --user-data-dir=${chromeUserDataDir}`,
      ],
      {
        cwd: themeDir,
        stdio: "inherit",
        env: {
          ...process.env,
          CHROME_PATH: chromePath,
          LOCALAPPDATA: "/tmp",
          APPDATA: "/tmp",
          USERPROFILE: "/tmp",
          TMPDIR: "/tmp",
          TEMP: "/tmp",
          TMP: "/tmp",
        },
      }
    );

    if (result.status !== 0) {
      process.exit(result.status || 1);
    }

    console.log(`[ok] ${outputPath}`);
  }

  console.log("\nFinished Lighthouse 4-way landing comparison.");
}

main();
