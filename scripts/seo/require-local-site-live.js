#!/usr/bin/env node

const DEFAULT_URL = "http://localhost:3000/";
const DEFAULT_TIMEOUT_MS = 5000;

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = {
    url: process.env.SEO_LOCAL_ORIGIN || DEFAULT_URL,
    timeoutMs: process.env.SEO_LOCAL_TIMEOUT_MS
      ? Number(process.env.SEO_LOCAL_TIMEOUT_MS)
      : DEFAULT_TIMEOUT_MS,
  };

  for (let i = 0; i < args.length; i += 1) {
    const a = args[i];
    if (a === "--url") {
      opts.url = args[i + 1] || opts.url;
      i += 1;
    } else if (a === "--timeout-ms") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n > 0) opts.timeoutMs = n;
      i += 1;
    }
  }

  return opts;
}

async function main() {
  const opts = parseArgs();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), opts.timeoutMs);

  try {
    const res = await fetch(opts.url, {
      method: "GET",
      signal: controller.signal,
      headers: { "User-Agent": "SEOGradeGuard/1.0" },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    console.log(`Local site check passed: ${opts.url} (${res.status})`);
  } catch (err) {
    const msg = err && err.message ? err.message : String(err);
    console.error(`Local site check failed for ${opts.url}: ${msg}`);
    console.error(
      "Start the local site before running seo:grade, or bypass pre-push once with SKIP_SEO_GRADE=1 git push."
    );
    process.exit(1);
  } finally {
    clearTimeout(timer);
  }
}

main();

