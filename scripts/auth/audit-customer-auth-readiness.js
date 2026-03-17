#!/usr/bin/env node
/* eslint-disable no-console */

const fs = require("fs");
const path = require("path");
const { apiRequest } = require("../bc-service");

const REPO_ROOT = path.resolve(__dirname, "..", "..");
const DEFAULT_CHANNEL_ID = 1785306;
const DEFAULT_RUNS_DIR = path.resolve(REPO_ROOT, "reports", "content", "runs");

function usage() {
  console.log(
    [
      "Usage:",
      "  node scripts/auth/audit-customer-auth-readiness.js [--channel <id>] [--origin <url>] [--cookie <cookie>] [--no-save] [--out <path>]",
      "",
      "Notes:",
      "  - Default channel is 1785306",
      "  - Writes a JSON run artifact by default",
      "  - Read-only (no API writes)",
    ].join("\n"),
  );
}

function parseArgs(argv) {
  const opts = {
    channelId: DEFAULT_CHANNEL_ID,
    origin: "",
    cookie: "",
    save: true,
    outPath: "",
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--channel" && argv[i + 1]) {
      opts.channelId = Number(argv[i + 1]);
      i += 1;
    } else if (arg === "--origin" && argv[i + 1]) {
      opts.origin = String(argv[i + 1]).trim();
      i += 1;
    } else if (arg === "--cookie" && argv[i + 1]) {
      opts.cookie = String(argv[i + 1]);
      i += 1;
    } else if (arg === "--out" && argv[i + 1]) {
      opts.outPath = path.resolve(process.cwd(), argv[i + 1]);
      i += 1;
    } else if (arg === "--no-save") {
      opts.save = false;
    } else if (arg === "--help" || arg === "-h") {
      usage();
      process.exit(0);
    }
  }

  if (!Number.isFinite(opts.channelId)) {
    throw new Error(`Invalid --channel value: ${opts.channelId}`);
  }
  if (opts.channelId !== DEFAULT_CHANNEL_ID) {
    throw new Error(
      `Safety check failed: this script is restricted to channel ${DEFAULT_CHANNEL_ID}. Received ${opts.channelId}.`,
    );
  }

  return opts;
}

function nowStamp() {
  const d = new Date();
  const pad = (v) => String(v).padStart(2, "0");
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}-${pad(
    d.getUTCHours(),
  )}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}`;
}

function normalizeOrigin(input) {
  if (!input) return "";
  const raw = String(input).trim().replace(/\/+$/g, "");
  if (!raw) return "";
  if (/^https?:\/\//i.test(raw)) return raw;
  return `https://${raw}`;
}

async function fetchHtml(url, cookie = "") {
  const headers = {
    Accept: "text/html,application/xhtml+xml",
  };
  if (cookie) headers.Cookie = cookie;

  try {
    const res = await fetch(url, {
      method: "GET",
      headers,
      redirect: "follow",
    });
    const body = await res.text();
    const maintenanceHeader = (res.headers.get("x-bc-maintenance-mode") || "").toLowerCase();
    return {
      ok: res.ok,
      status: res.status,
      finalUrl: res.url,
      maintenance_mode: maintenanceHeader === "1" || maintenanceHeader === "true",
      body,
      error: "",
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      finalUrl: url,
      maintenance_mode: false,
      body: "",
      error: err.message,
    };
  }
}

function ensureParentDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function writeJson(filePath, data) {
  ensureParentDir(filePath);
  fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

function detectSignupSignals(loginHtml, createHtml) {
  const loginText = String(loginHtml || "");
  const createText = String(createHtml || "");
  const blockedPattern = /you cannot create an account at this time\./i;
  const formPattern = /data-create-account-form|action=["']\/login\.php\?action=save_new_account/i;

  return {
    login_has_check_login_form: /action(?:&#x3d;|=)check_login|action=["']\/login\.php\?action=check_login/i.test(
      loginText,
    ),
    login_has_create_account_link: /action(?:&#x3d;|=)create_account|\/login\.php\?action=create_account/i.test(
      loginText,
    ),
    create_account_blocked_message: blockedPattern.test(createText),
    create_account_has_form: formPattern.test(createText),
  };
}

async function resolveOrigin(opts) {
  if (opts.origin) return normalizeOrigin(opts.origin);
  const siteResp = await apiRequest("GET", `/v3/channels/${opts.channelId}/site`);
  const site = siteResp && siteResp.data ? siteResp.data : {};
  return normalizeOrigin(site.url || "");
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const startedAt = new Date().toISOString();

  const store = await apiRequest("GET", "/v2/store");
  const channelResp = await apiRequest("GET", `/v3/channels/${opts.channelId}`);
  const channel = channelResp && channelResp.data ? channelResp.data : {};
  const customerSettingsResp = await apiRequest("GET", "/v3/customers/settings");
  const customerSettings = customerSettingsResp && customerSettingsResp.data
    ? customerSettingsResp.data
    : {};
  const channelSettingsResp = await apiRequest(
    "GET",
    `/v3/customers/settings/channels/${opts.channelId}`,
  );
  const channelSettings = channelSettingsResp && channelSettingsResp.data
    ? channelSettingsResp.data
    : {};

  const origin = await resolveOrigin(opts);
  const loginUrl = origin ? `${origin}/login.php` : "";
  const createUrl = origin ? `${origin}/login.php?action=create_account` : "";

  const loginPage = loginUrl ? await fetchHtml(loginUrl, opts.cookie) : { status: 0, error: "No origin" };
  const createPage = createUrl ? await fetchHtml(createUrl, opts.cookie) : { status: 0, error: "No origin" };

  const storefrontSignals = detectSignupSignals(loginPage.body || "", createPage.body || "");

  const summary = {
    generated_at: startedAt,
    channel_id: opts.channelId,
    target_origin: origin,
    store: {
      domain: store.domain || "",
      status: store.status || "",
      default_channel_id: store.default_channel_id || null,
    },
    channel: {
      id: channel.id || null,
      name: channel.name || "",
      status: channel.status || "",
      is_enabled: Boolean(channel.is_enabled),
      is_visible: Boolean(channel.is_visible),
      type: channel.type || "",
    },
    customer_settings_scope: {
      global_keys: Object.keys(customerSettings),
      channel_allow_global_logins: Boolean(channelSettings.allow_global_logins),
      channel_privacy_settings: channelSettings.privacy_settings || null,
      channel_customer_group_settings: channelSettings.customer_group_settings || null,
    },
    storefront_checks: {
      login_url: loginUrl,
      login_status: loginPage.status || 0,
      login_maintenance_mode: Boolean(loginPage.maintenance_mode),
      login_error: loginPage.error || "",
      create_account_url: createUrl,
      create_account_status: createPage.status || 0,
      create_account_maintenance_mode: Boolean(createPage.maintenance_mode),
      create_account_error: createPage.error || "",
      ...storefrontSignals,
    },
  };

  summary.readiness = {
    login_page_reachable: summary.storefront_checks.login_status >= 200
      && summary.storefront_checks.login_status < 400,
    signup_form_visible:
      summary.storefront_checks.create_account_has_form
      && !summary.storefront_checks.create_account_blocked_message,
    likely_blocked_by_store_setting:
      summary.storefront_checks.create_account_blocked_message,
  };

  const recommendations = [];
  if (!summary.readiness.login_page_reachable) {
    recommendations.push(
      "Target storefront origin is not currently reachable for login checks (status/error). Resolve storefront access first, then rerun audit.",
    );
  }
  if (
    summary.storefront_checks.login_maintenance_mode
    || summary.storefront_checks.create_account_maintenance_mode
  ) {
    recommendations.push(
      "Storefront reports maintenance mode. Use a valid staging cookie or local preview for auth UI checks.",
    );
  }
  if (!summary.customer_settings_scope.channel_allow_global_logins) {
    recommendations.push(
      `Set allow_global_logins=true for channel ${opts.channelId} (safe/reversible API change).`,
    );
  }
  if (summary.readiness.likely_blocked_by_store_setting) {
    recommendations.push(
      "Enable native customer self-registration in BigCommerce admin/support (separate from allow_global_logins).",
    );
  }
  if (!recommendations.length) {
    recommendations.push("No blocking signals found in this audit.");
  }
  summary.recommendations = recommendations;

  let outPath = "";
  if (opts.save || opts.outPath) {
    outPath =
      opts.outPath
      || path.resolve(DEFAULT_RUNS_DIR, `auth-audit-${nowStamp()}.json`);
    writeJson(outPath, summary);
  }

  console.log("Auth Readiness Audit");
  console.log(`- Channel: ${summary.channel_id}`);
  console.log(`- Origin: ${summary.target_origin || "(unresolved)"}`);
  console.log(`- allow_global_logins: ${summary.customer_settings_scope.channel_allow_global_logins}`);
  console.log(`- Login reachable: ${summary.readiness.login_page_reachable}`);
  console.log(`- Signup blocked message: ${summary.storefront_checks.create_account_blocked_message}`);
  console.log(`- Signup form visible: ${summary.readiness.signup_form_visible}`);
  if (outPath) {
    console.log(`- Report: ${path.relative(REPO_ROOT, outPath).split(path.sep).join("/")}`);
  }
  console.log("\nRecommendations:");
  for (const item of recommendations) {
    console.log(`- ${item}`);
  }
}

main().catch((err) => {
  console.error(`ERROR: ${err.message}`);
  process.exit(1);
});
