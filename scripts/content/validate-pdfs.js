#!/usr/bin/env node
/* eslint-disable no-console */

const path = require("path");
const {
  getArgValue,
  normalizePath,
  pickTopRowsByScore,
  readCsvFile,
  writeCsv,
  writeJson,
  writeText,
  todayIsoDate,
} = require("../seo/lib/audit-common");

const DEFAULTS = {
  origin: "http://localhost:3000",
  samplePages: 30,
  outJson: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "15-pdf-validation.json"),
  outCsv: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "15-pdf-validation.csv"),
  outMd: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "15-pdf-validation.md"),
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };
  opts.seoCsv = path.resolve(process.cwd(), getArgValue(args, "--seo-csv", ""));
  opts.origin = String(getArgValue(args, "--origin", opts.origin)).trim();
  opts.outJson = path.resolve(process.cwd(), getArgValue(args, "--out-json", opts.outJson));
  opts.outCsv = path.resolve(process.cwd(), getArgValue(args, "--out-csv", opts.outCsv));
  opts.outMd = path.resolve(process.cwd(), getArgValue(args, "--out-md", opts.outMd));
  const samplePages = Number(getArgValue(args, "--sample-pages", opts.samplePages));
  if (Number.isFinite(samplePages) && samplePages > 0) opts.samplePages = Math.floor(samplePages);
  return opts;
}

function extractPdfLinks(html) {
  const re = /<a\b[^>]*href=["']([^"']+\.pdf(?:\?[^"']*)?)["'][^>]*>/gi;
  const links = [];
  let match = re.exec(String(html || ""));
  while (match) {
    links.push(String(match[1]).trim());
    match = re.exec(String(html || ""));
  }
  return links;
}

async function fetchPdfStatus(url) {
  const out = {
    status: "ok",
    http_status: 0,
    content_length: 0,
    content_type: "",
    is_pdf_header: false,
    error: "",
  };
  try {
    const head = await fetch(url, { method: "HEAD", redirect: "follow" });
    out.http_status = head.status;
    out.content_length = Number(head.headers.get("content-length") || 0);
    out.content_type = String(head.headers.get("content-type") || "");
    if (!head.ok) {
      out.status = "failed";
      out.error = `HEAD ${head.status}`;
      return out;
    }
  } catch (err) {
    // continue to GET fallback
  }

  try {
    const get = await fetch(url, {
      method: "GET",
      headers: { Range: "bytes=0-8" },
      redirect: "follow",
    });
    out.http_status = get.status || out.http_status;
    if (!get.ok && get.status !== 206) {
      out.status = "failed";
      out.error = `GET ${get.status}`;
      return out;
    }
    const buffer = Buffer.from(await get.arrayBuffer());
    out.is_pdf_header = buffer.slice(0, 4).toString("utf8") === "%PDF";
    if (!out.is_pdf_header) {
      out.status = "failed";
      out.error = "Missing %PDF file header";
    }
  } catch (err) {
    out.status = "failed";
    out.error = err && err.message ? err.message : String(err);
  }
  return out;
}

function toMd(summary, rows) {
  const lines = [];
  lines.push("# PDF Validation Report");
  lines.push("");
  lines.push(`Generated: ${summary.generated_at}`);
  lines.push(`Pages scanned: **${summary.pages_scanned}**`);
  lines.push(`PDF links checked: **${summary.pdf_links_checked}**`);
  lines.push(`Failures: **${summary.failures}**`);
  lines.push("");
  lines.push("## Sample Failures");
  const failures = rows.filter((row) => row.status !== "ok").slice(0, 25);
  if (!failures.length) {
    lines.push("No failures found.");
  } else {
    lines.push("| Source Path | PDF URL | Status | Error |");
    lines.push("|---|---|---|---|");
    failures.forEach((row) => {
      lines.push(`| ${row.source_path} | ${row.pdf_url} | ${row.status} | ${row.error} |`);
    });
  }
  lines.push("");
  return `${lines.join("\n")}\n`;
}

async function main() {
  const opts = parseArgs();
  if (!opts.seoCsv) throw new Error("Missing --seo-csv.");

  const seedRows = readCsvFile(opts.seoCsv);
  const samplePaths = [...new Set(
    pickTopRowsByScore(seedRows, { limit: opts.samplePages }).map((row) => normalizePath(row.path || "/")),
  )];
  const rows = [];

  for (const pagePath of samplePaths) {
    const pageUrl = new URL(pagePath, opts.origin).toString();
    let html = "";
    try {
      const response = await fetch(pageUrl, { redirect: "follow" });
      html = await response.text();
    } catch (err) {
      rows.push({
        source_path: pagePath,
        source_url: pageUrl,
        pdf_url: "",
        status: "failed",
        http_status: "",
        content_length: "",
        content_type: "",
        is_pdf_header: "",
        error: err && err.message ? err.message : String(err),
      });
      continue;
    }

    const links = extractPdfLinks(html);
    for (const href of links) {
      const pdfUrl = new URL(href, pageUrl).toString();
      const status = await fetchPdfStatus(pdfUrl);
      rows.push({
        source_path: pagePath,
        source_url: pageUrl,
        pdf_url: pdfUrl,
        status: status.status,
        http_status: status.http_status,
        content_length: status.content_length,
        content_type: status.content_type,
        is_pdf_header: status.is_pdf_header ? "yes" : "no",
        error: status.error,
      });
    }
  }

  const summary = {
    generated_at: new Date().toISOString(),
    pages_scanned: samplePaths.length,
    pdf_links_checked: rows.length,
    failures: rows.filter((row) => row.status !== "ok").length,
  };

  writeCsv(opts.outCsv, rows);
  writeJson(opts.outJson, { summary, rows });
  writeText(opts.outMd, toMd(summary, rows));
  console.log(`PDF validation CSV written: ${opts.outCsv}`);
  console.log(`PDF validation JSON written: ${opts.outJson}`);
  console.log(`PDF validation MD written: ${opts.outMd}`);
}

main().catch((err) => {
  console.error(err && err.stack ? err.stack : err);
  process.exit(1);
});
