#!/usr/bin/env node

/* eslint-disable no-console */
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

function todayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}

function ensureDirForFile(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function writeJson(filePath, value) {
  ensureDirForFile(filePath);
  fs.writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

function writeText(filePath, text) {
  ensureDirForFile(filePath);
  fs.writeFileSync(filePath, text, "utf8");
}

function normalizePath(rawPath) {
  let p = String(rawPath || "").trim();
  if (!p) return "/";
  try {
    if (/^https?:\/\//i.test(p)) {
      p = new URL(p).pathname || "/";
    }
  } catch (err) {
    // Keep raw path.
  }
  if (!p.startsWith("/")) p = `/${p}`;
  p = p.replace(/\/{2,}/g, "/");
  if (p.length > 1 && !p.endsWith("/") && !/\.[a-z0-9]{2,6}$/i.test(p)) p = `${p}/`;
  return p;
}

function parseCsvLine(line) {
  const out = [];
  let cur = "";
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i += 1;
      } else if (ch === '"') {
        quoted = false;
      } else {
        cur += ch;
      }
    } else if (ch === ",") {
      out.push(cur);
      cur = "";
    } else if (ch === '"') {
      quoted = true;
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

function parseCsv(text) {
  const lines = String(text || "")
    .split(/\r?\n/)
    .filter((line) => line.trim().length > 0);
  if (!lines.length) return [];
  const headers = parseCsvLine(lines[0]).map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const row = {};
    const vals = parseCsvLine(line);
    headers.forEach((h, i) => {
      row[h] = vals[i] ?? "";
    });
    return row;
  });
}

function readCsvFile(filePath) {
  if (!fs.existsSync(filePath)) return [];
  return parseCsv(fs.readFileSync(filePath, "utf8"));
}

function csvEscape(value) {
  const text = value == null ? "" : String(value);
  if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

function toCsv(rows) {
  if (!rows.length) return "";
  const headers = Object.keys(rows[0]);
  const out = [headers.join(",")];
  for (const row of rows) {
    out.push(headers.map((h) => csvEscape(row[h])).join(","));
  }
  return out.join("\n");
}

function writeCsv(filePath, rows) {
  writeText(filePath, rows.length ? `${toCsv(rows)}\n` : "");
}

function num(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function avg(values) {
  if (!values.length) return 0;
  const sum = values.reduce((acc, v) => acc + num(v), 0);
  return sum / values.length;
}

function getArgValue(args, name, fallback = "") {
  const index = args.indexOf(name);
  if (index === -1 || index + 1 >= args.length) return fallback;
  return args[index + 1];
}

function hasArg(args, name) {
  return args.includes(name);
}

function pickTopRowsByScore(rows, {
  scoreColumn = "weighted_impact_score",
  fallbackColumn = "traffic_weight",
  limit = 30,
} = {}) {
  return [...rows]
    .map((row) => ({
      ...row,
      __score: num(row[scoreColumn]),
      __fallback: num(row[fallbackColumn]),
      __path: normalizePath(row.path || row.pathname || row.url || "/"),
    }))
    .sort((a, b) => {
      if (b.__score !== a.__score) return b.__score - a.__score;
      if (b.__fallback !== a.__fallback) return b.__fallback - a.__fallback;
      return String(a.__path).localeCompare(String(b.__path));
    })
    .slice(0, Math.max(1, Math.floor(limit)));
}

function runCommand(command, args, {
  cwd = process.cwd(),
  env = process.env,
  stdio = "pipe",
} = {}) {
  const startedAt = new Date();
  const result = spawnSync(command, args, {
    cwd,
    env,
    stdio,
    encoding: "utf8",
    shell: false,
  });
  const endedAt = new Date();
  const status = Number.isFinite(result.status) ? result.status : 1;
  return {
    ok: status === 0,
    status,
    startedAt: startedAt.toISOString(),
    endedAt: endedAt.toISOString(),
    durationMs: endedAt.getTime() - startedAt.getTime(),
    stdout: result.stdout || "",
    stderr: result.stderr || "",
    signal: result.signal || "",
  };
}

function zipFolderWithSystemZip(sourceDir, zipPath) {
  ensureDirForFile(zipPath);
  const parent = path.dirname(sourceDir);
  const base = path.basename(sourceDir);
  const target = path.resolve(zipPath);
  const sourceAbs = path.resolve(sourceDir);
  const targetInsideSource = target.startsWith(`${sourceAbs}${path.sep}`);
  const tempTarget = targetInsideSource ? path.join(parent, `${base}.tmp.zip`) : target;

  let run = runCommand("zip", ["-r", tempTarget, base], { cwd: parent, stdio: "pipe" });
  if (!run.ok) {
    run = runCommand("python3", ["-m", "zipfile", "-c", tempTarget, base], { cwd: parent, stdio: "pipe" });
  }
  if (!run.ok) {
    run = runCommand("python", ["-m", "zipfile", "-c", tempTarget, base], { cwd: parent, stdio: "pipe" });
  }

  if (run.ok && targetInsideSource && tempTarget !== target) {
    try {
      if (fs.existsSync(target)) fs.unlinkSync(target);
      fs.renameSync(tempTarget, target);
    } catch (err) {
      return {
        ...run,
        ok: false,
        status: 1,
        stderr: `${run.stderr || ""}\n${err && err.message ? err.message : String(err)}`.trim(),
      };
    }
  }
  return run;
}

function parseSchemaTypes(schemaTypesRaw) {
  return String(schemaTypesRaw || "")
    .split("|")
    .map((v) => v.trim())
    .filter(Boolean);
}

function fileExists(filePath) {
  return fs.existsSync(filePath);
}

function readJsonFile(filePath, fallback = null) {
  if (!fs.existsSync(filePath)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (err) {
    return fallback;
  }
}

function listFiles(dirPath, matcher = () => true) {
  if (!fs.existsSync(dirPath)) return [];
  return fs.readdirSync(dirPath).filter((name) => matcher(name)).map((name) => path.join(dirPath, name));
}

function getLatestExportFile(prefix, ext = ".json", exportsDir = path.resolve(process.cwd(), "exports")) {
  const files = listFiles(exportsDir, (name) => name.startsWith(prefix) && name.endsWith(ext));
  if (!files.length) return "";
  return files.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0];
}

module.exports = {
  avg,
  fileExists,
  getArgValue,
  getLatestExportFile,
  hasArg,
  listFiles,
  normalizePath,
  num,
  parseCsv,
  parseSchemaTypes,
  pickTopRowsByScore,
  readCsvFile,
  readJsonFile,
  runCommand,
  toCsv,
  todayIsoDate,
  writeCsv,
  writeJson,
  writeText,
  ensureDir,
  ensureDirForFile,
  zipFolderWithSystemZip,
};
