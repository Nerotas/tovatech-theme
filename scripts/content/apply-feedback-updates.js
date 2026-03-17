#!/usr/bin/env node
/* eslint-disable no-console */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const REPO_ROOT = path.resolve(__dirname, "..", "..");
const DEFAULT_PLAN = path.resolve(REPO_ROOT, "ProductFeedback", "Feedback_Apply_Plan.json");
const DEFAULT_SOURCE = path.resolve(REPO_ROOT, "ProductFeedback", "Feedback_CopyPaste.txt");
const DEFAULT_REPORT = path.resolve(REPO_ROOT, "reports", "content", "FEEDBACK-APPLY-LOG.md");
const DEFAULT_RUNS_DIR = path.resolve(REPO_ROOT, "reports", "content", "runs");

const SAFE_EXCLUDED_PREFIXES = [
  ".git/",
  "node_modules/",
  "reports/raw/",
  "reports/content/",
  "tovatech-theme/assets/dist/",
  "audit-output/",
];

const BINARY_EXTENSIONS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".gif",
  ".webp",
  ".avif",
  ".ico",
  ".svg",
  ".pdf",
  ".zip",
  ".gz",
  ".tgz",
  ".tar",
  ".7z",
  ".rar",
  ".woff",
  ".woff2",
  ".ttf",
  ".otf",
  ".eot",
  ".mp4",
  ".mov",
  ".avi",
  ".webm",
  ".mp3",
  ".wav",
  ".ogg",
  ".bin",
  ".exe",
  ".dll",
  ".so",
  ".dylib",
  ".class",
  ".jar",
  ".pyc",
  ".map",
]);

const SUPPORTED_OPS = new Set([
  "replace",
  "insert_after",
  "insert_before",
  "delete_text",
  "delete_between",
]);

function usage() {
  console.log(
    [
      "Usage:",
      "  node scripts/content/apply-feedback-updates.js [--source <path>] [--plan <path>] [--apply]",
      "",
      "Execution mode:",
      "  - Source blocks mode (default): parse ```feedback-op blocks from --source",
      "  - JSON plan mode (fallback/explicit): --plan <path>",
      "",
      "Flags:",
      "  --source <path>      Feedback source file with feedback-op blocks",
      "  --plan <path>        JSON plan path (legacy/fallback)",
      "  --apply              Write changes (default is dry-run)",
      "  --report <path>      Markdown execution log output",
      "  --runs-dir <path>    Per-run JSON output directory",
      "  --run-label <text>   Optional report label",
      "  --strict             Fail on unresolved/mismatch ops (default)",
      "  --no-strict          Skip unresolved/mismatch ops and continue",
      "  --diff-only          Process only feedback-op blocks touched in git diff for --source",
      "  --full-scan          Ignore git diff filtering and process all ready blocks",
      "  --help               Show this help",
      "",
      "feedback-op block schema:",
      "```feedback-op",
      "id: unique-id",
      "status: ready",
      "op: replace|insert_after|insert_before|delete_text|delete_between",
      "target_mode: repo|path",
      "target_path: tovatech-theme/templates/... (required for path mode)",
      "target_glob: tovatech-theme/templates/**/*.html (optional)",
      "page_url: /example/url/ (optional)",
      "count: 1|all (optional; default 1)",
      "find: old text (replace/delete_text)",
      "replace: new text (replace)",
      "anchor: anchor text (insert ops)",
      "content: |",
      "  multiline insert content",
      "start_anchor: begin marker (delete_between)",
      "end_anchor: end marker (delete_between)",
      "```",
    ].join("\n"),
  );
}

function parseArgs(argv) {
  const opts = {
    source: DEFAULT_SOURCE,
    plan: DEFAULT_PLAN,
    planProvided: false,
    apply: false,
    report: DEFAULT_REPORT,
    runsDir: DEFAULT_RUNS_DIR,
    strict: true,
    runLabel: "",
    diffOnly: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];

    if (arg === "--apply") {
      opts.apply = true;
      continue;
    }
    if (arg === "--source" && argv[i + 1]) {
      opts.source = argv[i + 1];
      i += 1;
      continue;
    }
    if (arg === "--plan" && argv[i + 1]) {
      opts.plan = argv[i + 1];
      opts.planProvided = true;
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
    if (arg === "--diff-only") {
      opts.diffOnly = true;
      continue;
    }
    if (arg === "--full-scan") {
      opts.diffOnly = false;
      continue;
    }
    if (arg === "--help" || arg === "-h") {
      usage();
      process.exit(0);
    }
  }

  opts.source = path.resolve(process.cwd(), opts.source);
  opts.plan = path.resolve(process.cwd(), opts.plan);
  opts.report = path.resolve(process.cwd(), opts.report);
  opts.runsDir = path.resolve(process.cwd(), opts.runsDir);
  opts.sourceRel = toRelPath(opts.source);

  return opts;
}

function toRelPath(absPath) {
  return path.relative(REPO_ROOT, absPath).split(path.sep).join("/");
}

function ensureParentDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function shortText(value, max = 100) {
  const text = String(value || "").replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max - 3)}...`;
}

function clipSnippet(value, max = 240) {
  const text = String(value || "");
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

function lineNumberFromIndex(text, index) {
  if (!Number.isFinite(index) || index < 0) return 0;
  return text.slice(0, index).split("\n").length;
}

function findAllIndices(haystack, needle) {
  const indices = [];
  if (!needle) return indices;
  let cursor = 0;
  while (cursor < haystack.length) {
    const found = haystack.indexOf(needle, cursor);
    if (found === -1) break;
    indices.push(found);
    cursor = found + needle.length;
  }
  return indices;
}

function normalizeCount(value) {
  if (value === undefined || value === null || value === "") return 1;
  const raw = String(value).trim().toLowerCase();
  if (raw === "all") return "all";
  const num = Number(raw);
  if (!Number.isFinite(num) || num <= 0) {
    throw new Error(`Invalid count value: ${value}`);
  }
  return Math.floor(num);
}

function normalizeStatus(value) {
  const raw = String(value || "ready").trim().toLowerCase();
  if (raw === "ready" || raw === "hold") return raw;
  throw new Error(`Invalid status: ${value}`);
}

function stripQuotes(value) {
  const text = String(value || "").trim();
  if (
    (text.startsWith("\"") && text.endsWith("\""))
    || (text.startsWith("'") && text.endsWith("'"))
  ) {
    return text.slice(1, -1);
  }
  return text;
}

function parseYamlLikeBlock(blockText) {
  const out = {};
  const lines = String(blockText || "").replace(/\r/g, "").split("\n");
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const line = raw.trim();

    if (!line || line.startsWith("#")) {
      i += 1;
      continue;
    }

    const keyMatch = /^([A-Za-z_][A-Za-z0-9_-]*):\s*(.*)$/.exec(raw);
    if (!keyMatch) {
      throw new Error(`Invalid feedback-op line: ${raw}`);
    }

    const key = keyMatch[1].toLowerCase();
    const valuePart = keyMatch[2] || "";

    if (valuePart.trim() === "|") {
      i += 1;
      const buffer = [];
      while (i < lines.length) {
        const next = lines[i];
        if (/^[A-Za-z_][A-Za-z0-9_-]*:\s*/.test(next) && !next.startsWith(" ") && !next.startsWith("\t")) {
          break;
        }
        if (next.startsWith("  ")) {
          buffer.push(next.slice(2));
        } else if (next.startsWith("\t")) {
          buffer.push(next.slice(1));
        } else {
          buffer.push(next);
        }
        i += 1;
      }
      out[key] = buffer.join("\n").replace(/\n+$/, "");
      continue;
    }

    out[key] = stripQuotes(valuePart);
    i += 1;
  }

  return out;
}

function extractFeedbackBlocks(sourceText) {
  const regex = /```feedback-op\s*\n([\s\S]*?)```/gi;
  const blocks = [];
  let match = regex.exec(sourceText);
  while (match) {
    blocks.push({
      raw: match[1],
      index: blocks.length + 1,
    });
    match = regex.exec(sourceText);
  }
  return blocks;
}

function normalizeFeedbackOperation(raw, contextLabel) {
  const op = {
    id: String(raw.id || "").trim(),
    status: normalizeStatus(raw.status),
    description: String(raw.description || "").trim(),
    op: String(raw.op || "").trim().toLowerCase(),
    targetMode: String(raw.target_mode || "").trim().toLowerCase(),
    targetPath: String(raw.target_path || "").trim(),
    targetGlob: String(raw.target_glob || "").trim(),
    pageUrl: String(raw.page_url || "").trim(),
    count: normalizeCount(raw.count),
    find: Object.prototype.hasOwnProperty.call(raw, "find") ? String(raw.find) : "",
    replace: Object.prototype.hasOwnProperty.call(raw, "replace") ? String(raw.replace) : "",
    anchor: Object.prototype.hasOwnProperty.call(raw, "anchor") ? String(raw.anchor) : "",
    content: Object.prototype.hasOwnProperty.call(raw, "content") ? String(raw.content) : "",
    startAnchor: Object.prototype.hasOwnProperty.call(raw, "start_anchor") ? String(raw.start_anchor) : "",
    endAnchor: Object.prototype.hasOwnProperty.call(raw, "end_anchor") ? String(raw.end_anchor) : "",
    sourceLabel: contextLabel,
  };

  if (!op.id) throw new Error(`${contextLabel}: id is required`);
  if (!SUPPORTED_OPS.has(op.op)) throw new Error(`${contextLabel}: unsupported op "${op.op}"`);
  if (!(op.targetMode === "repo" || op.targetMode === "path")) {
    throw new Error(`${contextLabel}: target_mode must be repo or path`);
  }
  if (op.targetMode === "path" && !op.targetPath) {
    throw new Error(`${contextLabel}: target_path is required for target_mode=path`);
  }

  if (op.op === "replace") {
    if (!op.find) throw new Error(`${contextLabel}: find is required for replace`);
    if (!Object.prototype.hasOwnProperty.call(raw, "replace")) {
      throw new Error(`${contextLabel}: replace is required for replace op`);
    }
  }
  if (op.op === "delete_text") {
    if (!op.find) throw new Error(`${contextLabel}: find is required for delete_text`);
    op.replace = "";
  }
  if (op.op === "insert_after" || op.op === "insert_before") {
    if (!op.anchor) throw new Error(`${contextLabel}: anchor is required for insert ops`);
    if (!Object.prototype.hasOwnProperty.call(raw, "content")) {
      throw new Error(`${contextLabel}: content is required for insert ops`);
    }
  }
  if (op.op === "delete_between") {
    if (!op.startAnchor || !op.endAnchor) {
      throw new Error(`${contextLabel}: start_anchor and end_anchor are required for delete_between`);
    }
  }

  return op;
}

function compileOperationsFromSource(sourcePath) {
  if (!fs.existsSync(sourcePath)) {
    throw new Error(`Feedback source file not found: ${sourcePath}`);
  }

  const rawSource = fs.readFileSync(sourcePath, "utf8");
  const blocks = extractFeedbackBlocks(rawSource);
  const operations = [];

  blocks.forEach((block) => {
    const parsed = parseYamlLikeBlock(block.raw);
    const normalized = normalizeFeedbackOperation(parsed, `feedback-op #${block.index}`);
    if (normalized.status === "ready") {
      operations.push(normalized);
    }
  });

  return {
    mode: "source",
    source: sourcePath,
    discovered_blocks: blocks.length,
    operations,
  };
}

function compileOperationsFromPlan(planPath) {
  if (!fs.existsSync(planPath)) {
    throw new Error(`Plan file not found: ${planPath}`);
  }

  const payload = JSON.parse(fs.readFileSync(planPath, "utf8"));
  if (!payload || typeof payload !== "object") {
    throw new Error(`Plan must be a JSON object: ${planPath}`);
  }
  if (!Array.isArray(payload.operations)) {
    throw new Error(`Plan must include operations[]: ${planPath}`);
  }

  const operations = [];
  payload.operations.forEach((entry, idx) => {
    const baseId = String(entry.id || `plan-op-${idx + 1}`);
    const status = entry.status || "ready";

    if (Array.isArray(entry.changes) && entry.changes.length) {
      entry.changes.forEach((change, cidx) => {
        const raw = {
          id: `${baseId}-c${cidx + 1}`,
          status,
          description: entry.description || "",
          op: "replace",
          target_mode: entry.target_mode || "path",
          target_path: entry.target || entry.target_path,
          target_glob: entry.target_glob,
          page_url: entry.page_url,
          find: change.find,
          replace: change.replace,
          count: change.count,
        };
        const normalized = normalizeFeedbackOperation(raw, `plan operation ${baseId}-c${cidx + 1}`);
        if (normalized.status === "ready") {
          operations.push(normalized);
        }
      });
      return;
    }

    if (entry.op) {
      const raw = {
        ...entry,
        id: baseId,
        status,
      };
      const normalized = normalizeFeedbackOperation(raw, `plan operation ${baseId}`);
      if (normalized.status === "ready") {
        operations.push(normalized);
      }
      return;
    }

    throw new Error(`Plan operation ${baseId} must include either changes[] or op`);
  });

  return {
    mode: "plan",
    source: planPath,
    discovered_blocks: payload.operations.length,
    operations,
  };
}

function loadOperations(opts) {
  if (opts.planProvided) {
    return compileOperationsFromPlan(opts.plan);
  }

  const fromSource = compileOperationsFromSource(opts.source);
  return {
    mode: "source",
    source: opts.source,
    discovered_blocks: fromSource.discovered_blocks,
    operations: fromSource.operations,
  };
}

function hasNullByte(filePath) {
  try {
    const fd = fs.openSync(filePath, "r");
    try {
      const buffer = Buffer.alloc(4096);
      const bytesRead = fs.readSync(fd, buffer, 0, 4096, 0);
      for (let i = 0; i < bytesRead; i += 1) {
        if (buffer[i] === 0) return true;
      }
      return false;
    } finally {
      fs.closeSync(fd);
    }
  } catch (err) {
    return true;
  }
}

function isExcludedPath(relPath, sourceRel) {
  if (!relPath) return true;
  const rel = relPath.split(path.sep).join("/");
  if (rel === sourceRel) return true;
  return SAFE_EXCLUDED_PREFIXES.some((prefix) => rel.startsWith(prefix));
}

function isLikelyTextPath(relPath) {
  const ext = path.extname(relPath).toLowerCase();
  return !BINARY_EXTENSIONS.has(ext);
}

function buildRepoFileIndex(sourceRel) {
  const out = [];

  function walk(currentDir) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    entries.forEach((entry) => {
      const abs = path.join(currentDir, entry.name);
      const rel = toRelPath(abs);

      if (entry.isDirectory()) {
        if (isExcludedPath(`${rel}/`, sourceRel)) return;
        walk(abs);
        return;
      }

      if (!entry.isFile()) return;
      if (isExcludedPath(rel, sourceRel)) return;
      if (!isLikelyTextPath(rel)) return;
      if (hasNullByte(abs)) return;

      out.push({ abs, rel });
    });
  }

  walk(REPO_ROOT);
  out.sort((a, b) => a.rel.localeCompare(b.rel));
  return out;
}

function escapeRegexChar(char) {
  return /[|\\{}()[\]^$+?.]/.test(char) ? `\\${char}` : char;
}

function globToRegex(glob) {
  const normalized = String(glob || "").trim().split(path.sep).join("/");
  let regex = "^";
  for (let i = 0; i < normalized.length; i += 1) {
    const char = normalized[i];
    const next = normalized[i + 1];
    if (char === "*" && next === "*") {
      regex += ".*";
      i += 1;
      continue;
    }
    if (char === "*") {
      regex += "[^/]*";
      continue;
    }
    if (char === "?") {
      regex += "[^/]";
      continue;
    }
    regex += escapeRegexChar(char);
  }
  regex += "$";
  return new RegExp(regex);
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
      expectedCount: matches,
    };
  }

  const expected = countMode;
  const foundCount = indices.length;

  if (foundCount < expected) {
    return {
      output: input,
      foundCount,
      replacedCount: 0,
      expectedCount: expected,
      matchIndices: [],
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

function applyReplaceOperation(input, op) {
  const result = replaceByCount(input, op.find, op.replace, op.count);
  if (result.error || result.replacedCount === 0) {
    const message = result.error || "Found 0, expected at least 1";
    return {
      error: message,
      output: input,
      foundCount: result.foundCount || 0,
      appliedCount: 0,
      line: lineNumberFromIndex(input, result.matchIndices && result.matchIndices[0]),
      diffBefore: op.find,
      diffAfter: op.replace,
    };
  }

  return {
    output: result.output,
    foundCount: result.foundCount,
    appliedCount: result.replacedCount,
    line: lineNumberFromIndex(input, result.matchIndices[0]),
    diffBefore: op.find,
    diffAfter: op.replace,
  };
}

function applyInsertOperation(input, op, where) {
  const indices = findAllIndices(input, op.anchor);
  const foundCount = indices.length;
  const expected = op.count === "all" ? foundCount : op.count;

  if (foundCount === 0 || expected === 0 || foundCount < expected) {
    return {
      error: `Found ${foundCount}, expected at least ${op.count === "all" ? 1 : expected}`,
      output: input,
      foundCount,
      appliedCount: 0,
      line: lineNumberFromIndex(input, indices[0]),
      diffBefore: "",
      diffAfter: op.content,
    };
  }

  const selected = indices.slice(0, expected);
  const insertPoints = selected.map((idx) => (where === "after" ? idx + op.anchor.length : idx));

  let output = input;
  insertPoints
    .sort((a, b) => b - a)
    .forEach((point) => {
      output = output.slice(0, point) + op.content + output.slice(point);
    });

  return {
    output,
    foundCount,
    appliedCount: expected,
    line: lineNumberFromIndex(input, selected[0]),
    diffBefore: "",
    diffAfter: op.content,
  };
}

function applyDeleteBetweenOperation(input, op) {
  let output = input;
  let appliedCount = 0;
  let firstLine = 0;
  let firstRemoved = "";

  const expected = op.count === "all" ? Infinity : op.count;

  while (appliedCount < expected) {
    const startIdx = output.indexOf(op.startAnchor);
    if (startIdx === -1) {
      break;
    }

    const endIdx = output.indexOf(op.endAnchor, startIdx + op.startAnchor.length);
    if (endIdx === -1) {
      return {
        error: "End anchor not found after start anchor",
        output,
        foundCount: appliedCount,
        appliedCount: 0,
        line: lineNumberFromIndex(output, startIdx),
        diffBefore: firstRemoved || `${op.startAnchor} ... ${op.endAnchor}`,
        diffAfter: "",
      };
    }

    const removeEnd = endIdx + op.endAnchor.length;
    const removed = output.slice(startIdx, removeEnd);
    if (!firstRemoved) {
      firstRemoved = removed;
      firstLine = lineNumberFromIndex(output, startIdx);
    }

    output = output.slice(0, startIdx) + output.slice(removeEnd);
    appliedCount += 1;
  }

  if (appliedCount === 0) {
    return {
      error: "Found 0, expected at least 1",
      output: input,
      foundCount: 0,
      appliedCount: 0,
      line: 0,
      diffBefore: `${op.startAnchor} ... ${op.endAnchor}`,
      diffAfter: "",
    };
  }

  if (op.count !== "all" && appliedCount < op.count) {
    return {
      error: `Found ${appliedCount}, expected at least ${op.count}`,
      output: input,
      foundCount: appliedCount,
      appliedCount: 0,
      line: firstLine,
      diffBefore: firstRemoved,
      diffAfter: "",
    };
  }

  return {
    output,
    foundCount: appliedCount,
    appliedCount,
    line: firstLine,
    diffBefore: firstRemoved,
    diffAfter: "",
  };
}

function primaryNeedle(op) {
  if (op.op === "replace" || op.op === "delete_text") return op.find;
  if (op.op === "insert_after" || op.op === "insert_before") return op.anchor;
  if (op.op === "delete_between") return op.startAnchor;
  return "";
}

function applyOperation(input, op) {
  if (op.op === "replace" || op.op === "delete_text") {
    return applyReplaceOperation(input, op);
  }
  if (op.op === "insert_after") {
    return applyInsertOperation(input, op, "after");
  }
  if (op.op === "insert_before") {
    return applyInsertOperation(input, op, "before");
  }
  if (op.op === "delete_between") {
    return applyDeleteBetweenOperation(input, op);
  }

  return {
    error: `Unsupported op: ${op.op}`,
    output: input,
    foundCount: 0,
    appliedCount: 0,
    line: 0,
    diffBefore: "",
    diffAfter: "",
  };
}

function formatDiffLines(prefix, value) {
  const text = String(value || "");
  if (!text.length) return `${prefix}`;
  return text.split("\n").map((line) => `${prefix} ${line}`).join("\n");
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
  lines.push(`- Input mode: \`${run.input_mode}\``);
  lines.push(`- Input source: \`${run.input_source}\``);
  lines.push(`- Feedback source: \`${run.source}\``);
  lines.push(`- Strict mode: **${run.strict ? "on" : "off"}**`);
  lines.push(`- Operations loaded: **${run.summary.operations_loaded}**`);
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
    lines.push(
      `| ${target.target} | ${target.page_url || ""} | ${target.changes_applied} | ${target.status} | ${shortText(target.note || "", 120)} |`,
    );
  });
  lines.push("");

  lines.push("### Update Details");
  lines.push("| Target File | Operation ID | Op | Description | Find/Anchor | Replace/Content | Found | Replaced | Status |");
  lines.push("|---|---|---|---|---|---|---:|---:|---|");
  run.details.forEach((detail) => {
    lines.push(
      `| ${detail.target} | ${detail.operation_id} | ${detail.op} | ${shortText(detail.description, 80)} | ${shortText(detail.find, 90)} | ${shortText(detail.replace, 90)} | ${detail.found_count} | ${detail.replaced_count} | ${detail.status} |`,
    );
  });
  lines.push("");

  const proposed = run.details.filter((detail) => detail.status === "applied");
  lines.push("### Proposed Changes");
  if (!proposed.length) {
    lines.push("No proposed text changes in this run.");
    lines.push("");
  } else {
    proposed.forEach((detail, idx) => {
      lines.push(`${idx + 1}. \`${detail.target}:${detail.line || 1}\` (${detail.operation_id})`);
      lines.push("```diff");
      lines.push(formatDiffLines("-", clipSnippet(detail.diff_before, 600)));
      lines.push(formatDiffLines("+", clipSnippet(detail.diff_after, 600)));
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
  const mmm = String(date.getUTCMilliseconds()).padStart(3, "0");
  return `feedback-run-${yyyy}${mm}${dd}-${hh}${mi}${ss}-${mmm}.json`;
}

function resolveCandidatesForOperation(op, repoIndex) {
  if (op.targetMode === "path") {
    const abs = path.resolve(REPO_ROOT, op.targetPath);
    if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) return [];
    return [{ abs, rel: toRelPath(abs) }];
  }

  let candidates = repoIndex;
  if (op.targetGlob) {
    const matcher = globToRegex(op.targetGlob);
    candidates = candidates.filter((entry) => matcher.test(entry.rel));
  }

  return candidates;
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const loaded = loadOperations(opts);

  const started = new Date();
  const run = {
    started_at: started.toISOString(),
    started_local: formatLocalTime(started),
    mode: opts.apply ? "APPLY" : "DRY-RUN",
    status: "SUCCESS",
    strict: opts.strict,
    run_label: opts.runLabel || "",
    source: toRelPath(opts.source),
    input_mode: loaded.mode,
    input_source: toRelPath(path.resolve(loaded.source || opts.source)),
    targets: [],
    details: [],
    summary: {
      operations_loaded: loaded.operations.length,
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

  const fileStates = new Map();
  const targetStats = new Map();
  let repoIndex = null;

  function getFileState(absPath, relPath) {
    if (fileStates.has(absPath)) return fileStates.get(absPath);
    const content = fs.readFileSync(absPath, "utf8");
    const state = {
      abs: absPath,
      rel: relPath || toRelPath(absPath),
      original: content,
      current: content,
      dirty: false,
    };
    fileStates.set(absPath, state);
    return state;
  }

  function touchTargetStat(target, pageUrl) {
    if (!targetStats.has(target)) {
      targetStats.set(target, {
        target,
        page_url: pageUrl || "",
        changes_applied: 0,
        has_error: false,
        note: "",
      });
    }
    return targetStats.get(target);
  }

  function addDetail(detail) {
    run.details.push(detail);
    const stat = touchTargetStat(detail.target, detail.page_url);
    if (!stat.page_url && detail.page_url) stat.page_url = detail.page_url;
    if (detail.status === "applied") {
      stat.changes_applied += detail.replaced_count;
    }
    if (detail.is_error) {
      stat.has_error = true;
      if (!stat.note) stat.note = detail.status;
    }
    if (!detail.is_error && detail.status.startsWith("skipped") && !stat.note) {
      stat.note = detail.status;
    }
  }

  loaded.operations.forEach((op) => {
    if (op.targetMode === "repo" && !repoIndex) {
      repoIndex = buildRepoFileIndex(opts.sourceRel);
    }

    const scope = op.targetMode === "repo" ? (repoIndex || []) : [];
    const initialCandidates = resolveCandidatesForOperation(op, scope);

    const needle = primaryNeedle(op);
    const candidates = initialCandidates.filter((entry) => {
      if (!needle) return true;
      const state = getFileState(entry.abs, entry.rel);
      return state.current.includes(needle);
    });

    if (!candidates.length) {
      const scopeLabel = op.targetMode === "repo"
        ? (op.targetGlob ? `[repo:${op.targetGlob}]` : "[repo]")
        : op.targetPath;
      const message = "No target files matched operation";
      const isError = opts.strict;
      if (isError) {
        run.status = "FAILED";
        run.summary.errors += 1;
        run.errors.push(`${op.id}: ${message}`);
      }
      addDetail({
        target: scopeLabel,
        page_url: op.pageUrl,
        operation_id: op.id,
        description: op.description,
        op: op.op,
        find: op.find || op.anchor || `${op.startAnchor} ... ${op.endAnchor}`,
        replace: op.replace || op.content || "",
        found_count: 0,
        replaced_count: 0,
        line: 0,
        diff_before: "",
        diff_after: "",
        status: isError ? message : `skipped (${message})`,
        is_error: isError,
      });
      return;
    }

    candidates.forEach((entry) => {
      const state = getFileState(entry.abs, entry.rel);
      const result = applyOperation(state.current, op);

      if (result.error) {
        const isError = opts.strict;
        if (isError) {
          run.status = "FAILED";
          run.summary.errors += 1;
          run.errors.push(`${op.id} @ ${entry.rel}: ${result.error}`);
        }
        addDetail({
          target: entry.rel,
          page_url: op.pageUrl,
          operation_id: op.id,
          description: op.description,
          op: op.op,
          find: op.find || op.anchor || `${op.startAnchor} ... ${op.endAnchor}`,
          replace: op.replace || op.content || "",
          found_count: result.foundCount || 0,
          replaced_count: 0,
          line: result.line || 0,
          diff_before: result.diffBefore || "",
          diff_after: result.diffAfter || "",
          status: isError ? result.error : `skipped (${result.error})`,
          is_error: isError,
        });
        return;
      }

      state.current = result.output;
      state.dirty = state.current !== state.original;
      run.summary.changes_applied += result.appliedCount;

      addDetail({
        target: entry.rel,
        page_url: op.pageUrl,
        operation_id: op.id,
        description: op.description,
        op: op.op,
        find: op.find || op.anchor || `${op.startAnchor} ... ${op.endAnchor}`,
        replace: op.replace || op.content || "",
        found_count: result.foundCount,
        replaced_count: result.appliedCount,
        line: result.line || 0,
        diff_before: result.diffBefore || "",
        diff_after: result.diffAfter || "",
        status: result.appliedCount > 0 ? "applied" : "skipped",
        is_error: false,
      });
    });
  });

  run.summary.targets_changed = Array.from(fileStates.values()).filter((state) => state.dirty).length;

  const targets = Array.from(targetStats.values()).map((stat) => {
    const fileState = Array.from(fileStates.values()).find((state) => state.rel === stat.target);
    let status = "no-change";
    if (stat.has_error) {
      status = "error";
    } else if (fileState && fileState.dirty) {
      status = opts.apply ? "updated" : "planned";
    }

    return {
      target: stat.target,
      page_url: stat.page_url,
      changes_applied: stat.changes_applied,
      status,
      note: stat.note,
    };
  });

  targets.sort((a, b) => a.target.localeCompare(b.target));
  run.targets = targets;
  run.summary.targets_total = targets.length;

  if (opts.apply && run.status !== "FAILED") {
    Array.from(fileStates.values())
      .filter((state) => state.dirty)
      .forEach((state) => {
        fs.writeFileSync(state.abs, state.current, "utf8");
      });
  }

  const completed = new Date();
  run.completed_at = completed.toISOString();
  run.completed_local = formatLocalTime(completed);

  fs.mkdirSync(opts.runsDir, { recursive: true });
  const runJsonFile = path.join(opts.runsDir, makeRunFilename(completed));
  run.run_json = toRelPath(runJsonFile);
  fs.writeFileSync(runJsonFile, `${JSON.stringify(run, null, 2)}\n`, "utf8");

  appendReport(opts.report, run);

  console.log(`[feedback-apply] Mode: ${run.mode}`);
  console.log(`[feedback-apply] Status: ${run.status}`);
  console.log(`[feedback-apply] Input mode: ${run.input_mode}`);
  console.log(`[feedback-apply] Operations loaded: ${run.summary.operations_loaded}`);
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
