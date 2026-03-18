#!/usr/bin/env node

const path = require("path");
const { spawnSync } = require("child_process");

const scriptsDir = path.resolve(__dirname, "..");
const repoRoot = path.resolve(__dirname, "../..");

const TASKS = {
  home: {
    label: "Home widgets",
    script: path.join(scriptsDir, "categories/sync-category-header-widgets.js"),
    args: ["--home"],
  },
  headers: {
    label: "Category headers",
    script: path.join(scriptsDir, "categories/sync-category-header-widgets.js"),
    args: ["--headers"],
  },
  brands: {
    label: "Brand headers",
    script: path.join(scriptsDir, "categories/sync-category-header-widgets.js"),
    args: ["--brands"],
  },
  about: {
    label: "About Us widget",
    script: path.join(scriptsDir, "categories/sync-category-header-widgets.js"),
    args: [
      "--template-file",
      "pages/page",
      "--widget-uuid",
      "8e2cfff0-ef33-4743-9b05-741fe40ccb88",
      "--file",
      path.join(repoRoot, "sandbox-for-page-builder/AboutUs/our-story.html"),
      "--push",
    ],
  },
  industries: {
    label: "Industries pages",
    script: path.join(scriptsDir, "categories/update-industry-pages.js"),
    args: [],
  },
  learning: {
    label: "Learning Center pages",
    script: path.join(scriptsDir, "categories/update-learning-center-pages.js"),
    args: [],
  },
  custom: {
    label: "Custom pages",
    script: path.join(scriptsDir, "categories/update-custom-pages.js"),
    args: [],
  },
};

const defaults = {
  dryRun: true,
  sections: new Set(["home", "headers", "brands", "about", "industries", "learning", "custom"]),
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...defaults };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--apply") {
      opts.dryRun = false;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    } else if (arg === "--only") {
      const next = args[i + 1] || "";
      opts.sections = new Set(
        next
          .split(",")
          .map((v) => v.trim().toLowerCase())
          .filter(Boolean)
      );
      i += 1;
    }
  }
  return opts;
}

function runTask(task, dryRun) {
  const runFlag = dryRun ? "--dry-run" : "--apply";
  const args = [task.script, ...task.args, runFlag];
  console.log(`\n== ${task.label} ==`);
  const result = spawnSync(process.execPath, args, {
    stdio: ["inherit", "pipe", "pipe"],
    encoding: "utf8",
  });

  if (result.stdout) process.stdout.write(result.stdout);
  if (result.stderr) process.stderr.write(result.stderr);

  return {
    ok: result.status === 0,
    output: `${result.stdout || ""}\n${result.stderr || ""}`,
  };
}

function collectUpdatedItems(taskKey, output) {
  const lines = String(output || "").split(/\r?\n/);
  const items = [];
  let captureBullets = false;
  let awaitingAboutSourcePath = false;

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();

    if (/^Would update widget\s+/i.test(line)) {
      awaitingAboutSourcePath = taskKey === "about";
      continue;
    }
    if (awaitingAboutSourcePath) {
      const sourceMatch = line.match(/^Source file:\s+(.+)$/i);
      if (sourceMatch) {
        items.push(sourceMatch[1].trim());
      }
      if (line.trim()) awaitingAboutSourcePath = false;
    }

    const singleUpdateMatch = line.match(/^Updated widget\s+[a-f0-9-]+\s+from\s+(.+)\.$/i);
    if (singleUpdateMatch) {
      items.push(singleUpdateMatch[1].trim());
      continue;
    }

    if (/^Updated pages:/i.test(line) || /^Updated:\s*\d+/i.test(line) || /^Created:\s*\d+/i.test(line)) {
      captureBullets = true;
      continue;
    }

    if (/^(Unchanged|Errors|Missing pages|Missing files|Filtered out|Checksum mismatches):/i.test(line)) {
      captureBullets = false;
      continue;
    }

    const bulletMatch = line.match(/^\s*-\s+(.+)$/);
    if (captureBullets && bulletMatch) {
      items.push(bulletMatch[1].trim());
    }
  }

  return [...new Set(items)];
}

function printUpdatedPagesSummary(updatedEntries, dryRun) {
  const heading = dryRun ? "Pages that would be updated" : "Updated pages";
  console.log(`\n${heading}:`);
  if (!updatedEntries.length) {
    console.log("  - none");
    return;
  }
  updatedEntries.forEach((entry) => {
    console.log(`  - [${entry.section}] ${entry.item}`);
  });
}

function main() {
  const opts = parseArgs();
  const failures = [];
  const updatedEntries = [];

  for (const key of opts.sections) {
    const task = TASKS[key];
    if (!task) {
      console.log(`Unknown section: ${key}`);
      failures.push(key);
      continue;
    }
    const result = runTask(task, opts.dryRun);
    const updates = collectUpdatedItems(key, result.output);
    updates.forEach((item) => {
      updatedEntries.push({ section: task.label, item });
    });
    if (!result.ok) failures.push(key);
  }

  printUpdatedPagesSummary(updatedEntries, opts.dryRun);

  if (failures.length) {
    console.error(`\nMaster push finished with errors in: ${failures.join(", ")}`);
    process.exit(1);
  }
}

main();
