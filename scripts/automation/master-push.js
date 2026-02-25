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
};

const defaults = {
  dryRun: true,
  sections: new Set(["home", "headers", "about", "industries", "learning"]),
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
  const result = spawnSync(process.execPath, args, { stdio: "inherit" });
  return result.status === 0;
}

function main() {
  const opts = parseArgs();
  const failures = [];

  for (const key of opts.sections) {
    const task = TASKS[key];
    if (!task) {
      console.log(`Unknown section: ${key}`);
      failures.push(key);
      continue;
    }
    const ok = runTask(task, opts.dryRun);
    if (!ok) failures.push(key);
  }

  if (failures.length) {
    console.error(`\nMaster push finished with errors in: ${failures.join(", ")}`);
    process.exit(1);
  }
}

main();
