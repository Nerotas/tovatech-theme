#!/usr/bin/env node
/* eslint-disable no-console */

const path = require("path");
const { spawnSync } = require("child_process");

const REPO_ROOT = path.resolve(__dirname, "..", "..");
const APPLY_SCRIPT = path.resolve(__dirname, "apply-feedback-updates.js");

function usage() {
  console.log(
    [
      "Usage:",
      "  node scripts/content/feedback-update-command.js --command 'FEEDBACK_UPDATE MODE=PROPOSE RUN_LABEL=\"2026-03-17 batch\"'",
      "  node scripts/content/feedback-update-command.js FEEDBACK_UPDATE MODE=APPLY RUN_LABEL=\"2026-03-17 batch\"",
      "",
      "Supported keys:",
      "  MODE=PROPOSE|APPLY   (required)",
      "  RUN_LABEL=...        (optional)",
      "  SOURCE=...           (optional)",
      "  PLAN=...             (optional; forces JSON plan mode)",
      "  REPORT=...           (optional)",
      "  RUNS_DIR=...         (optional)",
      "  STRICT=ON|OFF        (optional override)",
    ].join("\n"),
  );
}

function parseCommandText(commandText) {
  const raw = String(commandText || "").trim();
  if (!raw) {
    throw new Error("Missing FEEDBACK_UPDATE command text.");
  }

  if (!raw.startsWith("FEEDBACK_UPDATE")) {
    throw new Error("Command must start with FEEDBACK_UPDATE.");
  }

  const rest = raw.slice("FEEDBACK_UPDATE".length).trim();
  const params = {};
  const regex = /([A-Za-z_][A-Za-z0-9_]*)=("[^"]*"|'[^']*'|\S+)/g;
  let match = regex.exec(rest);
  while (match) {
    const key = String(match[1] || "").trim().toUpperCase();
    let value = String(match[2] || "").trim();
    if (
      (value.startsWith("\"") && value.endsWith("\""))
      || (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    params[key] = value;
    match = regex.exec(rest);
  }

  if (!params.MODE) {
    throw new Error("MODE is required. Use MODE=PROPOSE or MODE=APPLY.");
  }

  const mode = String(params.MODE).trim().toUpperCase();
  if (!(mode === "PROPOSE" || mode === "APPLY")) {
    throw new Error(`Unsupported MODE: ${params.MODE}`);
  }

  return { mode, params };
}

function buildApplyArgs(parsed) {
  const { mode, params } = parsed;
  const args = [APPLY_SCRIPT];

  if (params.SOURCE) {
    args.push("--source", params.SOURCE);
  }
  if (params.PLAN) {
    args.push("--plan", params.PLAN);
  }
  if (params.REPORT) {
    args.push("--report", params.REPORT);
  }
  if (params.RUNS_DIR) {
    args.push("--runs-dir", params.RUNS_DIR);
  }
  if (params.RUN_LABEL) {
    args.push("--run-label", params.RUN_LABEL);
  }

  if (mode === "APPLY") {
    args.push("--apply");
  } else {
    args.push("--no-strict");
  }

  if (params.STRICT) {
    const strict = String(params.STRICT).trim().toUpperCase();
    if (strict === "ON" || strict === "TRUE") {
      args.push("--strict");
    } else if (strict === "OFF" || strict === "FALSE") {
      args.push("--no-strict");
    } else {
      throw new Error(`Unsupported STRICT value: ${params.STRICT}`);
    }
  }

  return args;
}

function extractCommandArg(argv) {
  if (!argv.length) return "";

  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--help" || argv[i] === "-h") {
      usage();
      process.exit(0);
    }
    if (argv[i] === "--command" && argv[i + 1]) {
      return String(argv[i + 1]).trim();
    }
  }

  return argv.join(" ").trim();
}

function main() {
  const commandText = extractCommandArg(process.argv.slice(2));
  if (!commandText) {
    usage();
    process.exit(1);
  }

  const parsed = parseCommandText(commandText);
  const applyArgs = buildApplyArgs(parsed);

  const result = spawnSync(process.execPath, applyArgs, {
    cwd: REPO_ROOT,
    stdio: "inherit",
  });

  process.exit(result.status == null ? 1 : result.status);
}

try {
  main();
} catch (err) {
  console.error(err && err.stack ? err.stack : err);
  process.exit(1);
}
