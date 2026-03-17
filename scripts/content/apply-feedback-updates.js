#!/usr/bin/env node
/* eslint-disable no-console */

const fs = require("fs");
const path = require("path");

const REPO_ROOT = path.resolve(__dirname, "..", "..");
const DEFAULT_PLAN = path.resolve(REPO_ROOT, "ProductFeedback", "Feedback_Apply_Plan.json");
const DEFAULT_REPORT = path.resolve(REPO_ROOT, "reports", "content", "FEEDBACK-APPLY-LOG.md");
const DEFAULT_RUNS_DIR = path.resolve(REPO_ROOT, "reports", "content", "runs");
const DEFAULT_SOURCE = "ProductFeedback/Feedback_CopyPaste.txt";

function usage() {
  console.log(
    [
      "Usage:",
      "  node scripts/content/apply-feedback-updates.js [--plan <path>] [--apply]",
      "",
      "Flags:",
      "  --plan <path>        JSON plan file (default: ProductFeedback/Feedback_Apply_Plan.json)",
      "  --apply              Write changes to destination files (default is dry-run)",
      "  --report <path>      Markdown execution log (default: reports/content/FEEDBACK-APPLY-LOG.md)",
      "  --runs-dir <path>    Per-run JSON output directory (default: reports/content/runs)",
      "  --source <path>      Feedback source reference for reporting (default: ProductFeedback/Feedback_CopyPaste.txt)",
      "  --run-label <text>   Optional label included in report entry",
      "  --strict             Fail run on any count mismatch or missing find text (default)",
      "  --no-strict          Continue run even with mismatches; still reports them",
      "  --help               Show this help",
      "",
      "Plan schema:",
      "{",
      '  "source": "ProductFeedback/Feedback_CopyPaste.txt",',
      '  "operations": [',
      "    {",
      '      "id": "kits-copy-001",',
      '      "description": "Update kits lead copy",',
      '      "target": "tovatech-theme/templates/components/category/ultrasonic-cleaners/kits.html",',
      '      "page_url": "/ultrasonic-cleaners/kits/",',
      '      "changes": [',
      "        {",
      '          "find": "old text",',
      '          "replace": "new text",',
      '          "count": 1',
      "        }",
      "      ]",
      "    }",
      "  ]",
      "}",
    ].join("\n"),
  );
}

function parseArgs(argv) {
  const opts = {
    plan: DEFAULT_PLAN,
    apply: false,
    report: DEFAULT_REPORT,
    runsDir: DEFAULT_RUNS_DIR,
    source: DEFAULT_SOURCE,
    strict: true,
    runLabel: "",
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];

    if (arg === "--apply") {
      opts.apply = true;
      continue;
    }
    if (arg === "--plan" && argv[i + 1]) {
      opts.plan = argv[i + 1];
      i += 1;
      continue;
    }
    if (arg === "--report" && argv[i + 1]) {
      opts.report = argv[i + 1];
      i += 1;
      continue;
    }
    if (arg === "--runs-dir" && argv[i + 1]) {
      opts.runsDir = argv[i + 1];
      i += 1;
      continue;
    }
    if (arg === "--source" && argv[i + 1]) {
      opts.source = argv[i + 1];
      i += 1;
      continue;
    }
    if (arg === "--run-label" && argv[i + 1]) {
      opts.runLabel = String(argv[i + 1]).trim();
      i += 1;
      continue;
    }
    if (arg === "--strict") {
      opts.strict = true;
      continue;
    }
    if (arg === "--no-strict") {
      opts.strict = false;
      continue;
    }
    if (arg === "--help" || arg === "-h") {
      usage();
      process.exit(0);
    }
  }

  opts.plan = path.resolve(process.cwd(), opts.plan);
  opts.report = path.resolve(process.cwd(), opts.report);
  opts.runsDir = path.resolve(process.cwd(), opts.runsDir);

  return opts;
}

function ensureParentDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function shortText(value, max = 100) {
  const text = String(value || "").replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max - 3)}...`;
}

function formatLocalTime(date) {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  const parts = dtf.formatToParts(date);
  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return `${map.year}-${map.month}-${map.day} ${map.hour}:${map.minute}:${map.second} America/Chicago`;
}

function findAllIndices(haystack, needle) {
  const indices = [];
  if (!needle) return indices;
  let index = 0;
  while (index < haystack.length) {
    const found = haystack.indexOf(needle, index);
    if (found === -1) break;
    indices.push(found);
    index = found + needle.length;
  }
  return indices;
}

function lineNumberFromIndex(text, index) {
  if (!Number.isFinite(index) || index < 0) return 0;
  return text.slice(0, index).split("\n").length;
}

function replaceByCount(input, findText, replaceText, countMode) {
  const indices = findAllIndices(input, findText);

  if (countMode === "all") {
    const matches = indices.length;
    return {
      output: input.split(findText).join(replaceText),
      foundCount: matches,
      replacedCount: matches,
      matchIndices: indices,
    };
  }

  const expected = Number.isFinite(Number(countMode)) ? Number(countMode) : 1;
  const foundCount = indices.length;

  if (foundCount < expected) {
    return {
      output: input,
      foundCount,
      replacedCount: 0,
      error: `Found ${foundCount}, expected at least ${expected}`,
    };
  }

  let output = "";
  let start = 0;
  for (let i = 0; i < expected; i += 1) {
    const idx = indices[i];
    output += input.slice(start, idx) + replaceText;
    start = idx + findText.length;
  }
  output += input.slice(start);

  return {
    output,
    foundCount,
    replacedCount: expected,
    expectedCount: expected,
    matchIndices: indices.slice(0, expected),
  };
}

function validatePlan(planPath, payload) {
  if (!payload || typeof payload !== "object") {
    throw new Error(`Plan must be a JSON object: ${planPath}`);
  }
  if (!Array.isArray(payload.operations) || !payload.operations.length) {
    throw new Error(`Plan must include non-empty operations[]: ${planPath}`);
  }

  payload.operations.forEach((op, idx) => {
    const label = `operations[${idx}]`;
    if (!op || typeof op !== "object") {
      throw new Error(`${label} must be an object`);
    }
    if (!String(op.target || "").trim()) {
      throw new Error(`${label}.target is required`);
    }
    if (!Array.isArray(op.changes) || !op.changes.length) {
      throw new Error(`${label}.changes must be a non-empty array`);
    }
    op.changes.forEach((change, cidx) => {
      const clabel = `${label}.changes[${cidx}]`;
      if (!change || typeof change !== "object") {
        throw new Error(`${clabel} must be an object`);
      }
      if (!String(change.find || "")) {
        throw new Error(`${clabel}.find is required`);
      }
      if (!Object.prototype.hasOwnProperty.call(change, "replace")) {
        throw new Error(`${clabel}.replace is required`);
      }
      const count = change.count;
      if (!(count === undefined || count === "all" || (Number.isFinite(Number(count)) && Number(count) > 0))) {
        throw new Error(`${clabel}.count must be a positive number or \"all\"`);
      }
    });
  });
}

function appendReport(reportPath, run) {
  ensureParentDir(reportPath);
  const exists = fs.existsSync(reportPath);
  const lines = [];

  if (!exists) {
    lines.push("# Feedback Apply Execution Log");
    lines.push("");
    lines.push("Append-only execution history for feedback-driven copy/content updates.");
    lines.push("");
  }

  lines.push(`## ${run.started_local} | ${run.mode} | ${run.status}${run.run_label ? ` | ${run.run_label}` : ""}`);
  lines.push("");
  lines.push(`- Plan: \`${run.plan}\``);
  lines.push(`- Feedback source: \`${run.source}\``);
  lines.push(`- Strict mode: **${run.strict ? "on" : "off"}**`);
  lines.push(`- Targets processed: **${run.summary.targets_total}**`);
  lines.push(`- Targets changed: **${run.summary.targets_changed}**`);
  lines.push(`- Change operations applied: **${run.summary.changes_applied}**`);
  lines.push(`- Errors: **${run.summary.errors}**`);
  lines.push(`- Run JSON: \`${run.run_json}\``);
  lines.push("");

  lines.push("### Targeted Pages");
  lines.push("| Target File | Page URL | Changes Applied | Status | Notes |");
  lines.push("|---|---|---:|---|---|");
  run.targets.forEach((target) => {
    const page = target.page_url || "";
    const notes = shortText(target.note || "", 120);
    lines.push(`| ${target.target} | ${page} | ${target.changes_applied} | ${target.status} | ${notes} |`);
  });
  lines.push("");

  lines.push("### Update Details");
  lines.push("| Target File | Operation ID | Description | Find | Replace | Found | Replaced | Status |");
  lines.push("|---|---|---|---|---|---:|---:|---|");
  run.details.forEach((detail) => {
    lines.push(
      `| ${detail.target} | ${detail.operation_id} | ${shortText(detail.description, 80)} | ${shortText(detail.find, 90)} | ${shortText(detail.replace, 90)} | ${detail.found_count} | ${detail.replaced_count} | ${detail.status} |`,
    );
  });
  lines.push("");

  const proposed = run.details.filter(
    (detail) => detail.status === "applied" && detail.find !== detail.replace,
  );
  lines.push("### Proposed Changes");
  if (!proposed.length) {
    lines.push("No proposed text changes in this run.");
    lines.push("");
  } else {
    proposed.forEach((detail, idx) => {
      lines.push(
        `${idx + 1}. \`${detail.target}:${detail.line || 1}\` (${detail.operation_id})`,
      );
      lines.push("```diff");
      lines.push(`- ${detail.find}`);
      lines.push(`+ ${detail.replace}`);
      lines.push("```");
    });
    lines.push("");
  }

  fs.appendFileSync(reportPath, `${lines.join("\n")}\n`, "utf8");
}

function makeRunFilename(date) {
  const yyyy = String(date.getUTCFullYear());
  const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(date.getUTCDate()).padStart(2, "0");
  const hh = String(date.getUTCHours()).padStart(2, "0");
  const mi = String(date.getUTCMinutes()).padStart(2, "0");
  const ss = String(date.getUTCSeconds()).padStart(2, "0");
  return `feedback-run-${yyyy}${mm}${dd}-${hh}${mi}${ss}.json`;
}

function readTextFile(absPath) {
  if (!fs.existsSync(absPath)) {
    throw new Error(`Target file not found: ${absPath}`);
  }
  return fs.readFileSync(absPath, "utf8");
}

function main() {
  const opts = parseArgs(process.argv.slice(2));

  if (!fs.existsSync(opts.plan)) {
    throw new Error(`Plan file not found: ${opts.plan}`);
  }

  const rawPlan = JSON.parse(fs.readFileSync(opts.plan, "utf8"));
  validatePlan(opts.plan, rawPlan);

  const started = new Date();
  const run = {
    started_at: started.toISOString(),
    started_local: formatLocalTime(started),
    mode: opts.apply ? "APPLY" : "DRY-RUN",
    status: "SUCCESS",
    strict: opts.strict,
    run_label: opts.runLabel || "",
    plan: path.relative(REPO_ROOT, opts.plan),
    source: String(rawPlan.source || opts.source || DEFAULT_SOURCE),
    targets: [],
    details: [],
    summary: {
      targets_total: 0,
      targets_changed: 0,
      changes_applied: 0,
      errors: 0,
    },
    errors: [],
    completed_at: "",
    completed_local: "",
    run_json: "",
  };

  const byTarget = new Map();
  rawPlan.operations.forEach((op, idx) => {
    const operation = {
      ...op,
      id: String(op.id || `op-${idx + 1}`),
      description: String(op.description || "").trim(),
      target: String(op.target).trim(),
      page_url: String(op.page_url || "").trim(),
    };
    const targetKey = operation.target;
    if (!byTarget.has(targetKey)) {
      byTarget.set(targetKey, []);
    }
    byTarget.get(targetKey).push(operation);
  });

  const plannedWrites = [];

  for (const [targetPath, ops] of byTarget.entries()) {
    const absTarget = path.resolve(REPO_ROOT, targetPath);
    let input;
    try {
      input = readTextFile(absTarget);
    } catch (err) {
      run.status = "FAILED";
      run.summary.errors += 1;
      run.errors.push(err.message);
      run.targets.push({
        target: targetPath,
        page_url: ops[0] && ops[0].page_url ? ops[0].page_url : "",
        status: "error",
        changes_applied: 0,
        note: err.message,
      });
      continue;
    }

    let output = input;
    let targetApplied = 0;
    let targetErrors = 0;

    for (const op of ops) {
      for (const change of op.changes) {
        const countMode = change.count === undefined ? 1 : change.count;
        const findText = String(change.find);
        const replaceText = String(change.replace);

        if (findText === replaceText) {
          const indices = findAllIndices(output, findText);
          const foundCount = indices.length;
          const expected = countMode === "all"
            ? foundCount
            : (Number.isFinite(Number(countMode)) ? Number(countMode) : 1);
          const countMismatch = countMode !== "all" && foundCount !== expected;

          if (countMismatch && opts.strict) {
            targetErrors += 1;
            run.summary.errors += 1;
            run.status = "FAILED";
            run.details.push({
              target: targetPath,
              operation_id: op.id,
              description: op.description,
              find: findText,
              replace: replaceText,
              line: lineNumberFromIndex(output, indices[0]),
              found_count: foundCount,
              replaced_count: 0,
              status: `Count mismatch (found ${foundCount}, expected ${expected})`,
            });
            continue;
          }

          run.details.push({
            target: targetPath,
            operation_id: op.id,
            description: op.description,
            find: findText,
            replace: replaceText,
            line: lineNumberFromIndex(output, indices[0]),
            found_count: foundCount,
            replaced_count: 0,
            status: "noop (find=replace)",
          });
          continue;
        }

        const replacement = replaceByCount(output, findText, replaceText, countMode);

        const countMismatch = countMode !== "all"
          && replacement.expectedCount
          && replacement.foundCount !== replacement.expectedCount;

        if (replacement.error || countMismatch) {
          const mismatchReason = replacement.error
            || `Count mismatch (found ${replacement.foundCount}, expected ${replacement.expectedCount})`;
          const isStrictFailure = opts.strict;
          if (isStrictFailure) {
            targetErrors += 1;
            run.summary.errors += 1;
            run.status = "FAILED";
          }
          run.details.push({
            target: targetPath,
            operation_id: op.id,
            description: op.description,
            find: findText,
            replace: replaceText,
            line: lineNumberFromIndex(output, replacement.matchIndices && replacement.matchIndices[0]),
            found_count: replacement.foundCount,
            replaced_count: 0,
            status: isStrictFailure ? mismatchReason : `skipped (${mismatchReason})`,
          });
          continue;
        }

        output = replacement.output;
        targetApplied += replacement.replacedCount;
        run.summary.changes_applied += replacement.replacedCount;
        run.details.push({
          target: targetPath,
          operation_id: op.id,
          description: op.description,
          find: findText,
          replace: replaceText,
          line: lineNumberFromIndex(output, replacement.matchIndices && replacement.matchIndices[0]),
          found_count: replacement.foundCount,
          replaced_count: replacement.replacedCount,
          status: replacement.replacedCount > 0 ? "applied" : "skipped",
        });
      }
    }

    const changed = input !== output;
    if (changed) {
      run.summary.targets_changed += 1;
      if (opts.apply && targetErrors === 0) {
        plannedWrites.push({ absTarget, output });
      }
    }

    run.targets.push({
      target: targetPath,
      page_url: ops.find((op) => op.page_url)?.page_url || "",
      status: targetErrors ? "error" : changed ? (opts.apply ? "updated" : "planned") : "no-change",
      changes_applied: targetApplied,
      note: targetErrors ? `${targetErrors} error(s)` : changed ? "" : "No text changes",
    });
  }

  run.summary.targets_total = run.targets.length;

  if (opts.apply && run.status !== "FAILED") {
    plannedWrites.forEach(({ absTarget, output }) => {
      fs.writeFileSync(absTarget, output, "utf8");
    });
  }

  const completed = new Date();
  run.completed_at = completed.toISOString();
  run.completed_local = formatLocalTime(completed);

  fs.mkdirSync(opts.runsDir, { recursive: true });
  const runJsonFile = path.join(opts.runsDir, makeRunFilename(completed));
  run.run_json = path.relative(REPO_ROOT, runJsonFile);
  fs.writeFileSync(runJsonFile, `${JSON.stringify(run, null, 2)}\n`, "utf8");

  appendReport(opts.report, run);

  console.log(`[feedback-apply] Mode: ${run.mode}`);
  console.log(`[feedback-apply] Status: ${run.status}`);
  console.log(`[feedback-apply] Targets: ${run.summary.targets_total}`);
  console.log(`[feedback-apply] Targets changed: ${run.summary.targets_changed}`);
  console.log(`[feedback-apply] Changes applied: ${run.summary.changes_applied}`);
  console.log(`[feedback-apply] Errors: ${run.summary.errors}`);
  console.log(`[feedback-apply] Run JSON: ${runJsonFile}`);
  console.log(`[feedback-apply] Report updated: ${opts.report}`);

  if (run.status === "FAILED") {
    process.exit(1);
  }
}

try {
  main();
} catch (err) {
  console.error(err && err.stack ? err.stack : err);
  process.exit(1);
}
