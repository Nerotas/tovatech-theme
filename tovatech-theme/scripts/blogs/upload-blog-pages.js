const fs = require("fs");
const path = require("path");
const { createContentPage } = require("../bc-service");

const repoRoot = path.resolve(__dirname, "../../..");
const defaults = {
  inputPath: path.join(repoRoot, "gitignorethis/blogs/migration/content-pages.json"),
  logPath: path.join(repoRoot, "gitignorethis/blogs/migration/upload-log.jsonl"),
  dryRun: true,
  onlyUrl: null,
  onlyName: null,
  limit: null,
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...defaults };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--in") {
      opts.inputPath = args[i + 1];
      i += 1;
    } else if (arg === "--log") {
      opts.logPath = args[i + 1];
      i += 1;
    } else if (arg === "--apply") {
      opts.dryRun = false;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    } else if (arg === "--only-url") {
      opts.onlyUrl = args[i + 1];
      i += 1;
    } else if (arg === "--only-name") {
      opts.onlyName = args[i + 1];
      i += 1;
    } else if (arg === "--limit") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw)) opts.limit = raw;
      i += 1;
    }
  }
  return opts;
}

function appendLog(logPath, entry) {
  fs.appendFileSync(logPath, `${JSON.stringify(entry)}\n`);
}

async function main() {
  const opts = parseArgs();
  const inputPath = path.isAbsolute(opts.inputPath)
    ? opts.inputPath
    : path.resolve(process.cwd(), opts.inputPath);

  if (!fs.existsSync(inputPath)) {
    throw new Error(`Input file not found: ${inputPath}`);
  }

  const pages = JSON.parse(fs.readFileSync(inputPath, "utf8"));
  if (!Array.isArray(pages)) {
    throw new Error("Input JSON must be an array");
  }

  let filtered = pages;
  if (opts.onlyUrl) {
    filtered = filtered.filter((page) => page.url === opts.onlyUrl);
  }
  if (opts.onlyName) {
    filtered = filtered.filter((page) => page.name === opts.onlyName);
  }
  if (opts.limit && opts.limit > 0) {
    filtered = filtered.slice(0, opts.limit);
  }

  if (filtered.length === 0) {
    throw new Error("No pages matched the provided filters.");
  }

  for (const page of filtered) {
    const logEntry = {
      timestamp: new Date().toISOString(),
      dry_run: opts.dryRun,
      name: page.name,
      url: page.url,
      source: page.source || null,
      status: "skipped",
      page_id: null,
      error: null,
    };

    if (opts.dryRun) {
      appendLog(opts.logPath, logEntry);
      continue;
    }

    try {
      const payload = { ...page };
      delete payload.source;
      const created = await createContentPage(payload);
      logEntry.status = "created";
      logEntry.page_id = created && created.id ? created.id : null;
      appendLog(opts.logPath, logEntry);
    } catch (err) {
      logEntry.status = "error";
      logEntry.error = err.message;
      appendLog(opts.logPath, logEntry);
      throw err;
    }
  }

  console.log(`Processed ${filtered.length} pages. Log: ${opts.logPath}`);
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
