#!/usr/bin/env node

/* eslint-disable no-console */
const fs = require("fs");
const path = require("path");

const today = new Date().toISOString().slice(0, 10);

const DEFAULTS = {
  inCsv: "../../exports/ga4-click-to-purchase.csv",
  outMd: `../../reports/analytics/CLICK-TO-PURCHASE-SCORE-${today}.md`,
  outJson: `../../reports/analytics/CLICK-TO-PURCHASE-SCORE-${today}.json`,
  viewEvent: "view_item",
  addEvent: "add_to_cart",
  checkoutEvent: "begin_checkout",
  purchaseEvent: "purchase",
  quoteEvent: "quote_cta_click",
  sessionEvent: "session_start",
  targetViewToCart: 0.12,
  targetCartToCheckout: 0.5,
  targetCheckoutToPurchase: 0.45,
  targetViewToPurchase: 0.02,
  maxCartAbandonment: 0.5,
  maxCheckoutAbandonment: 0.55,
  minOverallScore: 75,
};

const EVENT_NAME_COLUMN_CANDIDATES = ["event_name", "eventname", "event", "event_name_text"];
const EVENT_COUNT_COLUMN_CANDIDATES = [
  "event_count",
  "eventcount",
  "count",
  "events",
  "total_events",
  "totalusers",
  "users",
];
const PERIOD_COLUMN_CANDIDATES = [
  "week_start",
  "week",
  "weekbegin",
  "week_begin",
  "date",
  "event_date",
  "day",
];
const SESSION_COLUMN_CANDIDATES = ["sessions", "session_count", "session_start", "session_starts"];

const EVENT_ALIASES = {
  view_item: ["view_item", "viewitem", "item_view", "product_view", "view_product"],
  add_to_cart: ["add_to_cart", "addtocart", "add_to_basket", "cart_add"],
  begin_checkout: ["begin_checkout", "begincheckout", "checkout_start", "start_checkout"],
  purchase: ["purchase", "ecommerce_purchase", "order_complete", "complete_purchase", "transaction"],
  quote_cta_click: ["quote_cta_click", "quote_click", "quote_request", "generate_lead"],
  session_start: ["session_start", "sessionstart"],
};

const SCORE_COMPONENT_DEFINITIONS = [
  {
    id: "view_to_cart",
    name: "View Item -> Add to Cart Rate",
    weight: 20,
    targetKey: "targetViewToCart",
    metricKey: "viewToCartRate",
    direction: "min",
    what: "Share of product views that turn into add-to-cart actions.",
    how: "add_to_cart / view_item",
    why: "Measures PDP/category persuasion quality before checkout.",
  },
  {
    id: "cart_to_checkout",
    name: "Add to Cart -> Begin Checkout Rate",
    weight: 20,
    targetKey: "targetCartToCheckout",
    metricKey: "cartToCheckoutRate",
    direction: "min",
    what: "Share of carts that move into checkout.",
    how: "begin_checkout / add_to_cart",
    why: "Shows how often users commit after adding products.",
  },
  {
    id: "checkout_to_purchase",
    name: "Begin Checkout -> Purchase Rate",
    weight: 20,
    targetKey: "targetCheckoutToPurchase",
    metricKey: "checkoutToPurchaseRate",
    direction: "min",
    what: "Share of checkout starts that become completed orders.",
    how: "purchase / begin_checkout",
    why: "Core checkout UX health indicator.",
  },
  {
    id: "view_to_purchase",
    name: "View Item -> Purchase Rate",
    weight: 20,
    targetKey: "targetViewToPurchase",
    metricKey: "viewToPurchaseRate",
    direction: "min",
    what: "End-to-end conversion from product view to order.",
    how: "purchase / view_item",
    why: "Best single conversion proxy for product journey quality.",
  },
  {
    id: "cart_abandonment",
    name: "Cart Abandonment Rate",
    weight: 10,
    targetKey: "maxCartAbandonment",
    metricKey: "cartAbandonmentRate",
    direction: "max",
    what: "Share of add-to-cart sessions that do not begin checkout.",
    how: "1 - (begin_checkout / add_to_cart)",
    why: "Captures friction between cart and checkout.",
  },
  {
    id: "checkout_abandonment",
    name: "Checkout Abandonment Rate",
    weight: 10,
    targetKey: "maxCheckoutAbandonment",
    metricKey: "checkoutAbandonmentRate",
    direction: "max",
    what: "Share of checkouts that do not complete purchase.",
    how: "1 - (purchase / begin_checkout)",
    why: "Highlights payment/shipping/checkout blockers.",
  },
];

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };

  for (let i = 0; i < args.length; i += 1) {
    const a = args[i];
    if (a === "--in") {
      opts.inCsv = String(args[i + 1] || opts.inCsv).trim();
      i += 1;
    } else if (a === "--out-md") {
      opts.outMd = String(args[i + 1] || opts.outMd).trim();
      i += 1;
    } else if (a === "--out-json") {
      opts.outJson = String(args[i + 1] || opts.outJson).trim();
      i += 1;
    } else if (a === "--view-event") {
      opts.viewEvent = String(args[i + 1] || opts.viewEvent).trim();
      i += 1;
    } else if (a === "--add-event") {
      opts.addEvent = String(args[i + 1] || opts.addEvent).trim();
      i += 1;
    } else if (a === "--checkout-event") {
      opts.checkoutEvent = String(args[i + 1] || opts.checkoutEvent).trim();
      i += 1;
    } else if (a === "--purchase-event") {
      opts.purchaseEvent = String(args[i + 1] || opts.purchaseEvent).trim();
      i += 1;
    } else if (a === "--quote-event") {
      opts.quoteEvent = String(args[i + 1] || opts.quoteEvent).trim();
      i += 1;
    } else if (a === "--target-view-to-cart") {
      opts.targetViewToCart = toPositiveRatio(args[i + 1], opts.targetViewToCart);
      i += 1;
    } else if (a === "--target-cart-to-checkout") {
      opts.targetCartToCheckout = toPositiveRatio(args[i + 1], opts.targetCartToCheckout);
      i += 1;
    } else if (a === "--target-checkout-to-purchase") {
      opts.targetCheckoutToPurchase = toPositiveRatio(args[i + 1], opts.targetCheckoutToPurchase);
      i += 1;
    } else if (a === "--target-view-to-purchase") {
      opts.targetViewToPurchase = toPositiveRatio(args[i + 1], opts.targetViewToPurchase);
      i += 1;
    } else if (a === "--max-cart-abandonment") {
      opts.maxCartAbandonment = toPositiveRatio(args[i + 1], opts.maxCartAbandonment);
      i += 1;
    } else if (a === "--max-checkout-abandonment") {
      opts.maxCheckoutAbandonment = toPositiveRatio(args[i + 1], opts.maxCheckoutAbandonment);
      i += 1;
    } else if (a === "--min-score") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n >= 0 && n <= 100) opts.minOverallScore = n;
      i += 1;
    }
  }

  return opts;
}

function toPositiveRatio(value, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0 || n >= 1) return fallback;
  return n;
}

function normalizeKey(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function normalizeEventToken(value) {
  return normalizeKey(value).replace(/^ga4_/, "");
}

function parseCsvLine(line) {
  const out = [];
  let cur = "";
  let inQuote = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (inQuote) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i += 1;
      } else if (ch === '"') {
        inQuote = false;
      } else {
        cur += ch;
      }
    } else if (ch === ",") {
      out.push(cur);
      cur = "";
    } else if (ch === '"') {
      inQuote = true;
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
    .filter((l) => l.trim() !== "");
  if (!lines.length) return [];
  const headers = parseCsvLine(lines[0]).map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const values = parseCsvLine(line);
    const row = {};
    headers.forEach((h, i) => {
      row[h] = values[i] == null ? "" : values[i];
    });
    return row;
  });
}

function parseNumber(value) {
  if (value === null || value === undefined) return 0;
  const cleaned = String(value)
    .replace(/[$,%\s]/g, "")
    .replace(/,/g, "");
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : 0;
}

function safeDiv(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b) || b <= 0) return 0;
  return a / b;
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function fmt(n, d = 1) {
  if (!Number.isFinite(n)) return "0.0";
  return n.toFixed(d);
}

function fmtSigned(n, d = 1) {
  if (!Number.isFinite(n)) return "0.0";
  const v = n.toFixed(d);
  return n > 0 ? `+${v}` : v;
}

function fmtPct(n, d = 1) {
  return `${fmt((Number(n) || 0) * 100, d)}%`;
}

function fmtCount(n) {
  return Number.isFinite(n) ? String(Math.round(n)) : "0";
}

function fmtSignedCount(n) {
  if (!Number.isFinite(n)) return "0";
  const v = Math.round(n);
  if (v > 0) return `+${v}`;
  return String(v);
}

function resolveCliPath(filePath) {
  return path.resolve(process.cwd(), filePath);
}

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function buildHeaderIndex(rows) {
  const first = rows[0] || {};
  const headers = Object.keys(first);
  const map = new Map();
  headers.forEach((h) => {
    map.set(normalizeKey(h), h);
  });
  return map;
}

function findColumn(headerIndex, candidates) {
  for (const candidate of candidates) {
    const key = normalizeKey(candidate);
    if (headerIndex.has(key)) return headerIndex.get(key);
  }
  return "";
}

function parseDateAny(raw) {
  const text = String(raw || "").trim();
  if (!text) return null;

  if (/^\d{8}$/.test(text)) {
    const y = Number(text.slice(0, 4));
    const m = Number(text.slice(4, 6));
    const d = Number(text.slice(6, 8));
    return new Date(Date.UTC(y, m - 1, d));
  }

  const weekMatch = text.match(/^(\d{4})-?W(\d{2})$/i);
  if (weekMatch) {
    const year = Number(weekMatch[1]);
    const week = Number(weekMatch[2]);
    if (year >= 1970 && week >= 1 && week <= 53) {
      const jan4 = new Date(Date.UTC(year, 0, 4));
      const jan4Day = (jan4.getUTCDay() + 6) % 7;
      const week1Monday = new Date(jan4);
      week1Monday.setUTCDate(jan4.getUTCDate() - jan4Day);
      week1Monday.setUTCDate(week1Monday.getUTCDate() + (week - 1) * 7);
      return week1Monday;
    }
  }

  const normalized = text.replace(/\//g, "-");
  const asDate = new Date(normalized);
  if (Number.isFinite(asDate.getTime())) {
    return new Date(Date.UTC(asDate.getUTCFullYear(), asDate.getUTCMonth(), asDate.getUTCDate()));
  }

  return null;
}

function toWeekStartKey(dateObj) {
  if (!dateObj || !Number.isFinite(dateObj.getTime())) return "all-time";
  const d = new Date(Date.UTC(dateObj.getUTCFullYear(), dateObj.getUTCMonth(), dateObj.getUTCDate()));
  const offset = (d.getUTCDay() + 6) % 7;
  d.setUTCDate(d.getUTCDate() - offset);
  return d.toISOString().slice(0, 10);
}

function initBucket() {
  return {
    view_item: 0,
    add_to_cart: 0,
    begin_checkout: 0,
    purchase: 0,
    quote_cta_click: 0,
    sessions: 0,
    row_count: 0,
  };
}

function resolveCanonicalEvent(rawEvent, opts) {
  const token = normalizeEventToken(rawEvent);
  if (!token) return "";

  const custom = {
    view_item: normalizeEventToken(opts.viewEvent),
    add_to_cart: normalizeEventToken(opts.addEvent),
    begin_checkout: normalizeEventToken(opts.checkoutEvent),
    purchase: normalizeEventToken(opts.purchaseEvent),
    quote_cta_click: normalizeEventToken(opts.quoteEvent),
    session_start: normalizeEventToken(opts.sessionEvent),
  };

  for (const [canonical, customToken] of Object.entries(custom)) {
    if (token === customToken) return canonical;
  }
  for (const [canonical, aliases] of Object.entries(EVENT_ALIASES)) {
    if (aliases.includes(token)) return canonical;
  }
  return "";
}

function sortPeriodKeys(keys) {
  return [...keys].sort((a, b) => {
    if (a === "all-time" && b !== "all-time") return 1;
    if (b === "all-time" && a !== "all-time") return -1;
    return a.localeCompare(b);
  });
}

function aggregatePeriods(rows, opts) {
  if (!rows.length) {
    throw new Error("Input CSV has no data rows.");
  }

  const headerIndex = buildHeaderIndex(rows);
  const eventNameCol = findColumn(headerIndex, EVENT_NAME_COLUMN_CANDIDATES);
  const eventCountCol = findColumn(headerIndex, EVENT_COUNT_COLUMN_CANDIDATES);
  const periodCol = findColumn(headerIndex, PERIOD_COLUMN_CANDIDATES);
  const sessionsCol = findColumn(headerIndex, SESSION_COLUMN_CANDIDATES);

  const byPeriod = new Map();

  const mode = eventNameCol ? "event_rows" : "pivot_columns";
  if (mode === "event_rows" && !eventCountCol) {
    throw new Error(
      "Detected event-row format but no count column was found. Expected one of: event_count, count, events.",
    );
  }

  const pivotColumns = {
    view_item: findColumn(headerIndex, [opts.viewEvent, ...EVENT_ALIASES.view_item]),
    add_to_cart: findColumn(headerIndex, [opts.addEvent, ...EVENT_ALIASES.add_to_cart]),
    begin_checkout: findColumn(headerIndex, [opts.checkoutEvent, ...EVENT_ALIASES.begin_checkout]),
    purchase: findColumn(headerIndex, [opts.purchaseEvent, ...EVENT_ALIASES.purchase]),
    quote_cta_click: findColumn(headerIndex, [opts.quoteEvent, ...EVENT_ALIASES.quote_cta_click]),
    sessions: sessionsCol || findColumn(headerIndex, EVENT_ALIASES.session_start),
  };

  if (mode === "pivot_columns") {
    const coreColsFound = [pivotColumns.view_item, pivotColumns.add_to_cart, pivotColumns.begin_checkout, pivotColumns.purchase].filter(Boolean).length;
    if (coreColsFound === 0) {
      throw new Error(
        "Could not detect journey columns in pivot format. Expected columns like view_item, add_to_cart, begin_checkout, purchase.",
      );
    }
  }

  rows.forEach((row) => {
    const rawPeriod = periodCol ? row[periodCol] : "";
    const periodKey = toWeekStartKey(parseDateAny(rawPeriod));
    if (!byPeriod.has(periodKey)) byPeriod.set(periodKey, initBucket());
    const bucket = byPeriod.get(periodKey);
    bucket.row_count += 1;

    if (mode === "event_rows") {
      const canonicalEvent = resolveCanonicalEvent(row[eventNameCol], opts);
      if (!canonicalEvent) return;
      const count = parseNumber(row[eventCountCol]);
      if (!Number.isFinite(count) || count <= 0) return;
      if (canonicalEvent === "session_start") {
        bucket.sessions += count;
      } else {
        bucket[canonicalEvent] += count;
      }
      return;
    }

    if (pivotColumns.view_item) bucket.view_item += parseNumber(row[pivotColumns.view_item]);
    if (pivotColumns.add_to_cart) bucket.add_to_cart += parseNumber(row[pivotColumns.add_to_cart]);
    if (pivotColumns.begin_checkout) bucket.begin_checkout += parseNumber(row[pivotColumns.begin_checkout]);
    if (pivotColumns.purchase) bucket.purchase += parseNumber(row[pivotColumns.purchase]);
    if (pivotColumns.quote_cta_click) bucket.quote_cta_click += parseNumber(row[pivotColumns.quote_cta_click]);
    if (pivotColumns.sessions) bucket.sessions += parseNumber(row[pivotColumns.sessions]);
  });

  const periodKeys = sortPeriodKeys([...byPeriod.keys()]);
  const periods = periodKeys.map((key) => {
    const value = byPeriod.get(key);
    return { period: key, ...value };
  });

  return {
    mode,
    eventNameCol,
    eventCountCol,
    periodCol,
    pivotColumns,
    periods,
  };
}

function computeMetrics(bucket) {
  const viewItem = Number(bucket.view_item || 0);
  const addToCart = Number(bucket.add_to_cart || 0);
  const beginCheckout = Number(bucket.begin_checkout || 0);
  const purchase = Number(bucket.purchase || 0);
  const quoteClicks = Number(bucket.quote_cta_click || 0);
  const sessions = Number(bucket.sessions || 0);

  const viewToCartRate = safeDiv(addToCart, viewItem);
  const cartToCheckoutRate = safeDiv(beginCheckout, addToCart);
  const checkoutToPurchaseRate = safeDiv(purchase, beginCheckout);
  const viewToPurchaseRate = safeDiv(purchase, viewItem);
  const cartAbandonmentRate = addToCart > 0 ? 1 - cartToCheckoutRate : 1;
  const checkoutAbandonmentRate = beginCheckout > 0 ? 1 - checkoutToPurchaseRate : 1;
  const quoteToPurchaseRate = safeDiv(purchase, quoteClicks);
  const sessionToPurchaseRate = safeDiv(purchase, sessions);

  return {
    viewItem,
    addToCart,
    beginCheckout,
    purchase,
    quoteClicks,
    sessions,
    viewToCartRate,
    cartToCheckoutRate,
    checkoutToPurchaseRate,
    viewToPurchaseRate,
    cartAbandonmentRate,
    checkoutAbandonmentRate,
    quoteToPurchaseRate,
    sessionToPurchaseRate,
  };
}

function scorePeriod(metrics, opts) {
  const components = SCORE_COMPONENT_DEFINITIONS.map((def) => {
    const actual = Number(metrics[def.metricKey] || 0);
    const target = Number(opts[def.targetKey] || 0);
    let ratio = 0;
    let pass = false;
    if (def.direction === "min") {
      ratio = target > 0 ? actual / target : 0;
      pass = actual >= target;
    } else {
      ratio = actual > 0 ? target / actual : 1;
      pass = actual <= target;
    }
    const points = def.weight * clamp(ratio, 0, 1);
    return {
      ...def,
      actual,
      target,
      ratio,
      points,
      pass,
    };
  });

  const totalScore = components.reduce((sum, c) => sum + c.points, 0);
  let grade = "Poor";
  if (totalScore >= 90) grade = "Excellent";
  else if (totalScore >= 75) grade = "Good";
  else if (totalScore >= 60) grade = "Watch";

  return {
    totalScore,
    pass: totalScore >= opts.minOverallScore,
    grade,
    components,
  };
}

function findLatestAndPrevious(periods) {
  const dated = periods.filter((p) => p.period !== "all-time");
  if (dated.length >= 2) {
    return {
      latest: dated[dated.length - 1],
      previous: dated[dated.length - 2],
    };
  }
  if (dated.length === 1) {
    return { latest: dated[0], previous: null };
  }
  if (periods.length) {
    return { latest: periods[periods.length - 1], previous: null };
  }
  return { latest: null, previous: null };
}

function buildReport({ opts, sourceCsvRel, ingest, scoredPeriods, latestEntry, previousEntry }) {
  const lines = [];
  lines.push("# Click-to-Purchase Journey Score Report");
  lines.push("");
  lines.push(`Date: ${today}`);
  lines.push(`Input CSV: \`${sourceCsvRel}\``);
  lines.push(`Detected input mode: **${ingest.mode}**`);
  lines.push("");

  if (!latestEntry) {
    lines.push("No period data found.");
    return lines.join("\n");
  }

  const latest = latestEntry;
  const prev = previousEntry;
  const latestMetrics = latest.metrics;
  const latestScore = latest.score;
  const prevMetrics = prev ? prev.metrics : null;
  const prevScore = prev ? prev.score : null;

  lines.push("## Executive Summary");
  lines.push(`- Latest period: **${latest.period}**`);
  lines.push(`- Previous period: **${prev ? prev.period : "n/a"}**`);
  lines.push(
    `- Site Journey Score: **${fmt(latestScore.totalScore, 1)} / 100** (${latestScore.grade}) ${prevScore ? `(WoW ${fmtSigned(latestScore.totalScore - prevScore.totalScore, 1)})` : ""}`,
  );
  lines.push(`- Score status threshold: **${opts.minOverallScore}** -> **${latestScore.pass ? "PASS" : "FAIL"}**`);
  lines.push(
    `- End-to-end conversion: **${fmtPct(latestMetrics.viewToPurchaseRate, 2)}** ${prevMetrics ? `(WoW ${fmtSigned((latestMetrics.viewToPurchaseRate - prevMetrics.viewToPurchaseRate) * 100, 2)} pp)` : ""}`,
  );
  lines.push("");

  lines.push("## Funnel Scorecard");
  lines.push("| Metric | Weight | Target | Latest | Previous | WoW Delta | Points | Status |");
  lines.push("|---|---:|---:|---:|---:|---:|---:|---|");
  latestScore.components.forEach((component) => {
    const prevComponent = prevScore
      ? prevScore.components.find((c) => c.id === component.id) || null
      : null;
    const latestValue = fmtPct(component.actual, 2);
    const previousValue = prevComponent ? fmtPct(prevComponent.actual, 2) : "n/a";
    const delta = prevComponent
      ? `${fmtSigned((component.actual - prevComponent.actual) * 100, 2)} pp`
      : "n/a";
    lines.push(
      `| ${component.name} | ${component.weight} | ${fmtPct(component.target, 2)} | ${latestValue} | ${previousValue} | ${delta} | ${fmt(component.points, 1)} / ${component.weight} | ${component.pass ? "Pass" : "Fail"} |`,
    );
  });
  lines.push(
    `| **Total Score** | **100** | **>= ${opts.minOverallScore}** | **${fmt(latestScore.totalScore, 1)}** | **${prevScore ? fmt(prevScore.totalScore, 1) : "n/a"}** | **${prevScore ? fmtSigned(latestScore.totalScore - prevScore.totalScore, 1) : "n/a"}** | **${fmt(latestScore.totalScore, 1)} / 100** | **${latestScore.pass ? "Pass" : "Fail"}** |`,
  );
  lines.push("");

  lines.push("## Volume & Progression");
  lines.push("| Stage | Latest | Previous | WoW Delta |");
  lines.push("|---|---:|---:|---:|");
  lines.push(
    `| View Item | ${fmtCount(latestMetrics.viewItem)} | ${prevMetrics ? fmtCount(prevMetrics.viewItem) : "n/a"} | ${prevMetrics ? fmtSignedCount(latestMetrics.viewItem - prevMetrics.viewItem) : "n/a"} |`,
  );
  lines.push(
    `| Add to Cart | ${fmtCount(latestMetrics.addToCart)} | ${prevMetrics ? fmtCount(prevMetrics.addToCart) : "n/a"} | ${prevMetrics ? fmtSignedCount(latestMetrics.addToCart - prevMetrics.addToCart) : "n/a"} |`,
  );
  lines.push(
    `| Begin Checkout | ${fmtCount(latestMetrics.beginCheckout)} | ${prevMetrics ? fmtCount(prevMetrics.beginCheckout) : "n/a"} | ${prevMetrics ? fmtSignedCount(latestMetrics.beginCheckout - prevMetrics.beginCheckout) : "n/a"} |`,
  );
  lines.push(
    `| Purchase | ${fmtCount(latestMetrics.purchase)} | ${prevMetrics ? fmtCount(prevMetrics.purchase) : "n/a"} | ${prevMetrics ? fmtSignedCount(latestMetrics.purchase - prevMetrics.purchase) : "n/a"} |`,
  );
  lines.push(
    `| Quote CTA Click | ${fmtCount(latestMetrics.quoteClicks)} | ${prevMetrics ? fmtCount(prevMetrics.quoteClicks) : "n/a"} | ${prevMetrics ? fmtSignedCount(latestMetrics.quoteClicks - prevMetrics.quoteClicks) : "n/a"} |`,
  );
  lines.push(
    `| Session Start | ${fmtCount(latestMetrics.sessions)} | ${prevMetrics ? fmtCount(prevMetrics.sessions) : "n/a"} | ${prevMetrics ? fmtSignedCount(latestMetrics.sessions - prevMetrics.sessions) : "n/a"} |`,
  );
  lines.push("");

  lines.push("## Supporting Ratios");
  lines.push("| Ratio | Latest | Previous | WoW Delta |");
  lines.push("|---|---:|---:|---:|");
  lines.push(
    `| View Item -> Add to Cart | ${fmtPct(latestMetrics.viewToCartRate, 2)} | ${prevMetrics ? fmtPct(prevMetrics.viewToCartRate, 2) : "n/a"} | ${prevMetrics ? `${fmtSigned((latestMetrics.viewToCartRate - prevMetrics.viewToCartRate) * 100, 2)} pp` : "n/a"} |`,
  );
  lines.push(
    `| Add to Cart -> Begin Checkout | ${fmtPct(latestMetrics.cartToCheckoutRate, 2)} | ${prevMetrics ? fmtPct(prevMetrics.cartToCheckoutRate, 2) : "n/a"} | ${prevMetrics ? `${fmtSigned((latestMetrics.cartToCheckoutRate - prevMetrics.cartToCheckoutRate) * 100, 2)} pp` : "n/a"} |`,
  );
  lines.push(
    `| Begin Checkout -> Purchase | ${fmtPct(latestMetrics.checkoutToPurchaseRate, 2)} | ${prevMetrics ? fmtPct(prevMetrics.checkoutToPurchaseRate, 2) : "n/a"} | ${prevMetrics ? `${fmtSigned((latestMetrics.checkoutToPurchaseRate - prevMetrics.checkoutToPurchaseRate) * 100, 2)} pp` : "n/a"} |`,
  );
  lines.push(
    `| View Item -> Purchase | ${fmtPct(latestMetrics.viewToPurchaseRate, 2)} | ${prevMetrics ? fmtPct(prevMetrics.viewToPurchaseRate, 2) : "n/a"} | ${prevMetrics ? `${fmtSigned((latestMetrics.viewToPurchaseRate - prevMetrics.viewToPurchaseRate) * 100, 2)} pp` : "n/a"} |`,
  );
  lines.push(
    `| Cart Abandonment | ${fmtPct(latestMetrics.cartAbandonmentRate, 2)} | ${prevMetrics ? fmtPct(prevMetrics.cartAbandonmentRate, 2) : "n/a"} | ${prevMetrics ? `${fmtSigned((latestMetrics.cartAbandonmentRate - prevMetrics.cartAbandonmentRate) * 100, 2)} pp` : "n/a"} |`,
  );
  lines.push(
    `| Checkout Abandonment | ${fmtPct(latestMetrics.checkoutAbandonmentRate, 2)} | ${prevMetrics ? fmtPct(prevMetrics.checkoutAbandonmentRate, 2) : "n/a"} | ${prevMetrics ? `${fmtSigned((latestMetrics.checkoutAbandonmentRate - prevMetrics.checkoutAbandonmentRate) * 100, 2)} pp` : "n/a"} |`,
  );
  lines.push(
    `| Quote CTA -> Purchase | ${fmtPct(latestMetrics.quoteToPurchaseRate, 2)} | ${prevMetrics ? fmtPct(prevMetrics.quoteToPurchaseRate, 2) : "n/a"} | ${prevMetrics ? `${fmtSigned((latestMetrics.quoteToPurchaseRate - prevMetrics.quoteToPurchaseRate) * 100, 2)} pp` : "n/a"} |`,
  );
  lines.push("");

  lines.push("## Score Definitions");
  lines.push("### Site Journey Score (0-100)");
  lines.push("- What it is: A composite ecommerce journey score from product interest to completed order.");
  lines.push("- How it is scored: Weighted sum of six funnel metrics (see table above), each capped at its component weight.");
  lines.push("- Why it is valuable: Gives one operational KPI for whether UX changes improve purchase completion.");
  lines.push("");

  SCORE_COMPONENT_DEFINITIONS.forEach((def) => {
    lines.push(`### ${def.name}`);
    lines.push(`- What it is: ${def.what}`);
    lines.push(`- How it is scored: ${def.how}; weighted ${def.weight} points.`);
    lines.push(`- Why it is valuable: ${def.why}`);
    lines.push("");
  });

  lines.push("## Data Notes");
  lines.push(
    `- Parsed periods: ${scoredPeriods.length} (${scoredPeriods.map((p) => p.period).join(", ")})`,
  );
  lines.push(`- Input detection mode: ${ingest.mode}`);
  if (ingest.mode === "event_rows") {
    lines.push(`- Event name column: \`${ingest.eventNameCol}\``);
    lines.push(`- Event count column: \`${ingest.eventCountCol}\``);
    lines.push(`- Period column: \`${ingest.periodCol || "not found (all-time)"}\``);
  } else {
    lines.push(
      `- Pivot columns detected: view_item=\`${ingest.pivotColumns.view_item || "n/a"}\`, add_to_cart=\`${ingest.pivotColumns.add_to_cart || "n/a"}\`, begin_checkout=\`${ingest.pivotColumns.begin_checkout || "n/a"}\`, purchase=\`${ingest.pivotColumns.purchase || "n/a"}\`, quote=\`${ingest.pivotColumns.quote_cta_click || "n/a"}\`, sessions=\`${ingest.pivotColumns.sessions || "n/a"}\``,
    );
    lines.push(`- Period column: \`${ingest.periodCol || "not found (all-time)"}\``);
  }
  lines.push(
    "- Missing or zero values usually mean either true volume gaps or unconfigured tracking events.",
  );

  return lines.join("\n");
}

function main() {
  const opts = parseArgs();
  const scriptDir = __dirname;
  const repoRoot = path.resolve(scriptDir, "..", "..");
  const inPath = path.resolve(scriptDir, opts.inCsv);
  const outMdPath = path.resolve(scriptDir, opts.outMd);
  const outJsonPath = path.resolve(scriptDir, opts.outJson);

  if (!fs.existsSync(inPath)) {
    throw new Error(
      `Input CSV not found: ${inPath}\nProvide GA4 export with --in <path>. Expected event names include: ${opts.viewEvent}, ${opts.addEvent}, ${opts.checkoutEvent}, ${opts.purchaseEvent}.`,
    );
  }

  const rows = parseCsv(fs.readFileSync(inPath, "utf8"));
  const ingest = aggregatePeriods(rows, opts);
  const scoredPeriods = ingest.periods.map((bucket) => {
    const metrics = computeMetrics(bucket);
    const score = scorePeriod(metrics, opts);
    return {
      period: bucket.period,
      counts: {
        view_item: bucket.view_item,
        add_to_cart: bucket.add_to_cart,
        begin_checkout: bucket.begin_checkout,
        purchase: bucket.purchase,
        quote_cta_click: bucket.quote_cta_click,
        sessions: bucket.sessions,
      },
      metrics,
      score,
    };
  });

  const { latest, previous } = findLatestAndPrevious(scoredPeriods);
  if (!latest) {
    throw new Error("Could not compute period metrics from input CSV.");
  }

  const sourceCsvRel = path.relative(repoRoot, inPath) || path.basename(inPath);
  const reportMd = buildReport({
    opts,
    sourceCsvRel,
    ingest,
    scoredPeriods,
    latestEntry: latest,
    previousEntry: previous,
  });

  ensureDir(outMdPath);
  ensureDir(outJsonPath);
  fs.writeFileSync(outMdPath, `${reportMd}\n`, "utf8");
  fs.writeFileSync(
    outJsonPath,
    `${JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        input: sourceCsvRel,
        options: opts,
        ingestion: {
          mode: ingest.mode,
          eventNameColumn: ingest.eventNameCol,
          eventCountColumn: ingest.eventCountCol,
          periodColumn: ingest.periodCol,
          pivotColumns: ingest.pivotColumns,
        },
        latest,
        previous,
        periods: scoredPeriods,
      },
      null,
      2,
    )}\n`,
    "utf8",
  );

  console.log(`Report MD:   ${outMdPath}`);
  console.log(`Report JSON: ${outJsonPath}`);
  console.log(`Latest period: ${latest.period}`);
  if (previous) {
    console.log(`Previous period: ${previous.period}`);
    console.log(
      `Score delta: ${fmtSigned(latest.score.totalScore - previous.score.totalScore, 1)} (latest ${fmt(latest.score.totalScore, 1)} vs previous ${fmt(previous.score.totalScore, 1)})`,
    );
  } else {
    console.log("Previous period: n/a");
    console.log(`Current score: ${fmt(latest.score.totalScore, 1)}`);
  }
}

try {
  main();
} catch (error) {
  console.error("Error:", error.message || String(error));
  process.exit(1);
}
