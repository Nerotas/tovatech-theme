#!/usr/bin/env node
/* eslint-disable no-console */

const path = require("path");
const puppeteer = require("puppeteer");
const {
  getArgValue,
  normalizePath,
  pickTopRowsByScore,
  readCsvFile,
  writeJson,
  writeText,
  todayIsoDate,
} = require("../seo/lib/audit-common");

const REQUIRED_EVENTS = [
  "view_item",
  "add_to_cart",
  "begin_checkout",
  "purchase",
  "quote_cta_click",
];

const DEFAULTS = {
  origin: "http://localhost:3000",
  samplePages: 10,
  outJson: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "13-ecomm-instrumentation.json"),
  outMd: path.resolve(process.cwd(), "audit-output", todayIsoDate(), "13-ecomm-instrumentation.md"),
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };
  opts.seoCsv = path.resolve(process.cwd(), getArgValue(args, "--seo-csv", ""));
  opts.origin = String(getArgValue(args, "--origin", opts.origin)).trim();
  opts.outJson = path.resolve(process.cwd(), getArgValue(args, "--out-json", opts.outJson));
  opts.outMd = path.resolve(process.cwd(), getArgValue(args, "--out-md", opts.outMd));
  const samplePages = Number(getArgValue(args, "--sample-pages", opts.samplePages));
  if (Number.isFinite(samplePages) && samplePages > 0) opts.samplePages = Math.floor(samplePages);
  return opts;
}

function unique(values) {
  return [...new Set(values)];
}

function toMd(report) {
  const lines = [];
  lines.push("# E-commerce Instrumentation Validation");
  lines.push("");
  lines.push(`Generated: ${report.generated_at}`);
  lines.push(`Pages tested: **${report.summary.pages_tested}**`);
  lines.push(`Pages failed: **${report.summary.pages_failed}**`);
  lines.push("");
  lines.push("## Required Event Coverage");
  lines.push("| Event | Observed |");
  lines.push("|---|---|");
  REQUIRED_EVENTS.forEach((eventName) => {
    lines.push(`| ${eventName} | ${report.summary.required_events[eventName] ? "yes" : "no"} |`);
  });
  lines.push("");
  lines.push("## Page-Level Details");
  lines.push("| Path | Status | Event Count | Observed Events |");
  lines.push("|---|---|---:|---|");
  report.pages.forEach((page) => {
    lines.push(`| ${page.path} | ${page.status} | ${page.event_count} | ${page.observed_events.join(", ")} |`);
  });
  lines.push("");
  return `${lines.join("\n")}\n`;
}

async function main() {
  const opts = parseArgs();
  if (!opts.seoCsv) throw new Error("Missing --seo-csv.");

  const rows = readCsvFile(opts.seoCsv);
  const pdpCandidates = pickTopRowsByScore(rows, { limit: 250 })
    .map((row) => normalizePath(row.path || "/"))
    .filter((pagePath) => /\/ultrasonic-cleaners\/.+/.test(pagePath) && !/\/(benchtop|industrial|accessories|kits)\/?$/.test(pagePath))
    .slice(0, opts.samplePages);

  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  });

  const pageReports = [];
  try {
    for (const pagePath of pdpCandidates) {
      const page = await browser.newPage();
      await page.evaluateOnNewDocument(() => {
        window.__auditEvents = [];
        const originalDataLayer = window.dataLayer || [];
        const pushProxy = function pushProxy(...items) {
          items.forEach((item) => {
            const eventName = item && typeof item === "object" ? item.event : "";
            if (eventName) {
              window.__auditEvents.push(String(eventName));
            }
          });
          return Array.prototype.push.apply(originalDataLayer, items);
        };
        originalDataLayer.push = pushProxy;
        window.dataLayer = originalDataLayer;

        const originalGtag = window.gtag;
        window.gtag = function auditGtag(...args) {
          if (args[0] === "event" && args[1]) {
            window.__auditEvents.push(String(args[1]));
          }
          if (typeof originalGtag === "function") {
            return originalGtag.apply(this, args);
          }
          return undefined;
        };
      });

      const url = new URL(pagePath, opts.origin).toString();
      try {
        await page.goto(url, { waitUntil: "networkidle2", timeout: 40000 });
        await page.waitForTimeout(1000);

        const addButtonSelectors = [
          "#form-action-addToCart",
          "[data-button-type='add-cart']",
          "button[name='add']",
          ".add-to-cart-buttons button",
        ];
        for (const selector of addButtonSelectors) {
          const handle = await page.$(selector);
          if (handle) {
            await handle.click();
            await page.waitForTimeout(1500);
            break;
          }
        }

        const observedEvents = unique(
          await page.evaluate(() =>
            Array.isArray(window.__auditEvents) ? window.__auditEvents.map((item) => String(item)) : [],
          ),
        );
        pageReports.push({
          path: pagePath,
          url,
          status: "ok",
          observed_events: observedEvents,
          event_count: observedEvents.length,
          error: "",
        });
      } catch (err) {
        pageReports.push({
          path: pagePath,
          url,
          status: "failed",
          observed_events: [],
          event_count: 0,
          error: err && err.message ? err.message : String(err),
        });
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }

  const allEvents = unique(pageReports.flatMap((report) => report.observed_events));
  const requiredEvents = {};
  REQUIRED_EVENTS.forEach((eventName) => {
    requiredEvents[eventName] = allEvents.includes(eventName);
  });

  const result = {
    generated_at: new Date().toISOString(),
    summary: {
      pages_tested: pageReports.length,
      pages_failed: pageReports.filter((report) => report.status !== "ok").length,
      required_events: requiredEvents,
      observed_event_names: allEvents,
      note:
        "begin_checkout and purchase are often not observable from PDP-only automation without full checkout traversal.",
    },
    pages: pageReports,
  };

  writeJson(opts.outJson, result);
  writeText(opts.outMd, toMd(result));
  console.log(`E-commerce instrumentation JSON written: ${opts.outJson}`);
  console.log(`E-commerce instrumentation MD written: ${opts.outMd}`);
}

main().catch((err) => {
  console.error(err && err.stack ? err.stack : err);
  process.exit(1);
});
