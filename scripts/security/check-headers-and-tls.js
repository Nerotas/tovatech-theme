#!/usr/bin/env node
/* eslint-disable no-console */

const path = require("path");
const tls = require("tls");
const {
  getArgValue,
  normalizePath,
  num,
  pickTopRowsByScore,
  readCsvFile,
  writeCsv,
  writeJson,
  writeText,
  todayIsoDate,
} = require("../seo/lib/audit-common");

const DEFAULTS = {
  localOrigin: "http://localhost:3000",
  liveOrigin: "https://tovatech.com",
  samplePages: 30,
  outJson: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "10-security.json"),
  outCsv: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "10-security.csv"),
  outMd: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "10-security.md"),
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };
  opts.seoCsv = path.resolve(process.cwd(), getArgValue(args, "--seo-csv", ""));
  opts.localOrigin = String(getArgValue(args, "--local-origin", opts.localOrigin)).trim();
  opts.liveOrigin = String(getArgValue(args, "--live-origin", opts.liveOrigin)).trim();
  opts.outJson = path.resolve(process.cwd(), getArgValue(args, "--out-json", opts.outJson));
  opts.outCsv = path.resolve(process.cwd(), getArgValue(args, "--out-csv", opts.outCsv));
  opts.outMd = path.resolve(process.cwd(), getArgValue(args, "--out-md", opts.outMd));
  const samplePages = Number(getArgValue(args, "--sample-pages", opts.samplePages));
  if (Number.isFinite(samplePages) && samplePages > 0) opts.samplePages = Math.floor(samplePages);
  return opts;
}

function hasHeader(headers, name) {
  return String(headers[name.toLowerCase()] || "").trim().length > 0;
}

function toHeaderObject(headers) {
  const out = {};
  headers.forEach((value, key) => {
    out[String(key).toLowerCase()] = String(value || "");
  });
  return out;
}

function getTlsVersion(origin) {
  return new Promise((resolve) => {
    let url;
    try {
      url = new URL(origin);
    } catch (err) {
      resolve({ status: "failed", error: "invalid_origin" });
      return;
    }
    if (url.protocol !== "https:") {
      resolve({ status: "not_applicable", version: "", error: "" });
      return;
    }
    const socket = tls.connect({
      host: url.hostname,
      port: Number(url.port || 443),
      servername: url.hostname,
      rejectUnauthorized: true,
      timeout: 10000,
    });
    socket.on("secureConnect", () => {
      const version = socket.getProtocol() || "";
      socket.end();
      resolve({ status: "ok", version, error: "" });
    });
    socket.on("timeout", () => {
      socket.destroy();
      resolve({ status: "failed", version: "", error: "tls_timeout" });
    });
    socket.on("error", (err) => {
      resolve({ status: "failed", version: "", error: err && err.message ? err.message : String(err) });
    });
  });
}

function toMd(summary) {
  const lines = [];
  lines.push("# Security Headers and TLS Report");
  lines.push("");
  lines.push(`Generated: ${summary.generated_at}`);
  lines.push(`Checks: **${summary.total_checks}**`);
  lines.push(`Failures: **${summary.failed_checks}**`);
  lines.push("");
  lines.push("## Header Coverage");
  lines.push(`- HSTS present: ${summary.hsts_present}/${summary.total_checks}`);
  lines.push(`- CSP present: ${summary.csp_present}/${summary.total_checks}`);
  lines.push(`- X-Frame-Options present: ${summary.xfo_present}/${summary.total_checks}`);
  lines.push(`- X-Content-Type-Options present: ${summary.xcto_present}/${summary.total_checks}`);
  lines.push(`- Referrer-Policy present: ${summary.referrer_policy_present}/${summary.total_checks}`);
  lines.push("");
  lines.push("## TLS");
  lines.push("```json");
  lines.push(JSON.stringify(summary.tls, null, 2));
  lines.push("```");
  lines.push("");
  return `${lines.join("\n")}\n`;
}

async function main() {
  const opts = parseArgs();
  if (!opts.seoCsv) throw new Error("Missing --seo-csv.");

  const rows = readCsvFile(opts.seoCsv);
  const samplePaths = [...new Set(
    pickTopRowsByScore(rows, { limit: opts.samplePages }).map((row) => normalizePath(row.path || "/")),
  )];

  const targets = [
    { scope: "local", origin: opts.localOrigin },
    { scope: "live", origin: opts.liveOrigin },
  ];

  const outputRows = [];
  for (const target of targets) {
    for (const pagePath of samplePaths) {
      const url = new URL(pagePath, target.origin).toString();
      try {
        const response = await fetch(url, { redirect: "follow" });
        const headers = toHeaderObject(response.headers);
        outputRows.push({
          scope: target.scope,
          path: pagePath,
          url,
          status_code: response.status,
          has_hsts: hasHeader(headers, "strict-transport-security") ? "yes" : "no",
          has_csp: hasHeader(headers, "content-security-policy") ? "yes" : "no",
          has_x_frame_options: hasHeader(headers, "x-frame-options") ? "yes" : "no",
          has_x_content_type_options: hasHeader(headers, "x-content-type-options") ? "yes" : "no",
          has_referrer_policy: hasHeader(headers, "referrer-policy") ? "yes" : "no",
          has_permissions_policy: hasHeader(headers, "permissions-policy") ? "yes" : "no",
          has_cross_origin_opener_policy: hasHeader(headers, "cross-origin-opener-policy") ? "yes" : "no",
          final_url: response.url || url,
          error: "",
        });
      } catch (err) {
        outputRows.push({
          scope: target.scope,
          path: pagePath,
          url,
          status_code: "",
          has_hsts: "no",
          has_csp: "no",
          has_x_frame_options: "no",
          has_x_content_type_options: "no",
          has_referrer_policy: "no",
          has_permissions_policy: "no",
          has_cross_origin_opener_policy: "no",
          final_url: "",
          error: err && err.message ? err.message : String(err),
        });
      }
    }
  }

  const tls = {};
  for (const target of targets) {
    tls[target.scope] = await getTlsVersion(target.origin);
  }

  const summary = {
    generated_at: new Date().toISOString(),
    total_checks: outputRows.length,
    failed_checks: outputRows.filter((r) => String(r.error || "").length > 0).length,
    hsts_present: outputRows.filter((r) => r.has_hsts === "yes").length,
    csp_present: outputRows.filter((r) => r.has_csp === "yes").length,
    xfo_present: outputRows.filter((r) => r.has_x_frame_options === "yes").length,
    xcto_present: outputRows.filter((r) => r.has_x_content_type_options === "yes").length,
    referrer_policy_present: outputRows.filter((r) => r.has_referrer_policy === "yes").length,
    tls,
    average_status_code: outputRows.length
      ? outputRows.reduce((acc, row) => acc + num(row.status_code), 0) / outputRows.length
      : 0,
  };

  writeCsv(opts.outCsv, outputRows);
  writeJson(opts.outJson, { summary, rows: outputRows });
  writeText(opts.outMd, toMd(summary));
  console.log(`Security CSV written: ${opts.outCsv}`);
  console.log(`Security JSON written: ${opts.outJson}`);
  console.log(`Security MD written: ${opts.outMd}`);
}

main().catch((err) => {
  console.error(err && err.stack ? err.stack : err);
  process.exit(1);
});
