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
      "  node scripts/auth/smoke-test-auth-flows.js [--channel <id>] [--origin <url>] [--cookie <cookie>] [--skip-api-probe] [--fail-on-blocked-signup] [--out <path>]",
      "",
      "Notes:",
      "  - Default channel is 1785306",
      "  - Read-only from storefront perspective",
      "  - API probe sends an intentionally invalid POST to /v3/customers and expects 422",
    ].join("\n"),
  );
}

function parseArgs(argv) {
  const opts = {
    channelId: DEFAULT_CHANNEL_ID,
    origin: "",
    cookie: "",
    skipApiProbe: false,
    failOnBlockedSignup: false,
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
    } else if (arg === "--skip-api-probe") {
      opts.skipApiProbe = true;
    } else if (arg === "--fail-on-blocked-signup") {
      opts.failOnBlockedSignup = true;
    } else if (arg === "--out" && argv[i + 1]) {
      opts.outPath = path.resolve(process.cwd(), argv[i + 1]);
      i += 1;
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

function normalizeOrigin(input) {
  if (!input) return "";
  const raw = String(input).trim().replace(/\/+$/g, "");
  if (!raw) return "";
  if (/^https?:\/\//i.test(raw)) return raw;
  return `https://${raw}`;
}

function nowStamp() {
  const d = new Date();
  const pad = (v) => String(v).padStart(2, "0");
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}-${pad(
    d.getUTCHours(),
  )}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}`;
}

function ensureParentDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function writeJson(filePath, data) {
  ensureParentDir(filePath);
  fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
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

function resolveSignalChecks(loginHtml, createHtml) {
  const loginText = String(loginHtml || "");
  const createText = String(createHtml || "");
  return {
    login_has_check_login_form: /action(?:&#x3d;|=)check_login|action=["']\/login\.php\?action=check_login/i.test(
      loginText,
    ),
    login_has_create_account_link: /action(?:&#x3d;|=)create_account|\/login\.php\?action=create_account/i.test(
      loginText,
    ),
    create_account_blocked_message: /you cannot create an account at this time\./i.test(createText),
    create_account_has_form: /data-create-account-form|action=["']\/login\.php\?action=save_new_account/i.test(
      createText,
    ),
  };
}

async function resolveOrigin(opts) {
  if (opts.origin) return normalizeOrigin(opts.origin);
  const siteResp = await apiRequest("GET", `/v3/channels/${opts.channelId}/site`);
  const site = siteResp && siteResp.data ? siteResp.data : {};
  return normalizeOrigin(site.url || "");
}

function parseApiError(err) {
  const message = String(err && err.message ? err.message : err);
  const m = message.match(/^API\s+(\d+):\s*([\s\S]*)$/);
  const status = m ? Number(m[1]) : 0;
  const rawBody = m ? m[2] : message;
  let body = null;
  try {
    body = JSON.parse(rawBody);
  } catch (e) {
    body = { raw: rawBody };
  }
  return { status, body, message };
}

async function runApiProbe(skipApiProbe) {
  if (skipApiProbe) {
    return { attempted: false, status: 0, expected_422_received: false, details: "Skipped by flag" };
  }

  try {
    await apiRequest("POST", "/v3/customers", [{ email: "not-an-email" }]);
    return {
      attempted: true,
      status: 200,
      expected_422_received: false,
      details: "Unexpected success for invalid payload",
    };
  } catch (err) {
    const parsed = parseApiError(err);
    return {
      attempted: true,
      status: parsed.status,
      expected_422_received: parsed.status === 422,
      details: parsed.body,
    };
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const generatedAt = new Date().toISOString();

  const origin = await resolveOrigin(opts);
  const loginUrl = `${origin}/login.php`;
  const createUrl = `${origin}/login.php?action=create_account`;

  const [loginPage, createPage, channelSettingsResp, apiProbe] = await Promise.all([
    fetchHtml(loginUrl, opts.cookie),
    fetchHtml(createUrl, opts.cookie),
    apiRequest("GET", `/v3/customers/settings/channels/${opts.channelId}`),
    runApiProbe(opts.skipApiProbe),
  ]);

  const channelSettings = channelSettingsResp && channelSettingsResp.data
    ? channelSettingsResp.data
    : {};
  const signals = resolveSignalChecks(loginPage.body, createPage.body);

  const result = {
    generated_at: generatedAt,
    channel_id: opts.channelId,
    target_origin: origin,
    settings: {
      allow_global_logins: Boolean(channelSettings.allow_global_logins),
    },
    storefront: {
      login_url: loginUrl,
      login_status: loginPage.status,
      login_maintenance_mode: Boolean(loginPage.maintenance_mode),
      login_error: loginPage.error,
      create_account_url: createUrl,
      create_account_status: createPage.status,
      create_account_maintenance_mode: Boolean(createPage.maintenance_mode),
      create_account_error: createPage.error,
      ...signals,
    },
    api_probe: apiProbe,
  };

  const createAccountReachable =
    result.storefront.create_account_status >= 200 && result.storefront.create_account_status < 400;
  let signupState = "unknown";
  if (!createAccountReachable) {
    signupState = "unreachable";
  } else if (result.storefront.create_account_blocked_message) {
    signupState = "blocked";
  } else if (result.storefront.create_account_has_form) {
    signupState = "form_available";
  } else {
    signupState = "reachable_no_form_signal";
  }

  result.outcome = {
    login_flow_reachable:
      result.storefront.login_status >= 200 && result.storefront.login_status < 400,
    create_account_page_reachable: createAccountReachable,
    signup_form_available:
      result.storefront.create_account_has_form
      && !result.storefront.create_account_blocked_message,
    signup_blocked:
      result.storefront.create_account_blocked_message,
    signup_state: signupState,
    customer_api_reachable_non_destructive:
      !result.api_probe.attempted || result.api_probe.expected_422_received,
  };

  const outPath =
    opts.outPath
    || path.resolve(DEFAULT_RUNS_DIR, `auth-smoke-${nowStamp()}.json`);
  writeJson(outPath, result);

  console.log("Auth Smoke Test");
  console.log(`- Channel: ${opts.channelId}`);
  console.log(`- Origin: ${origin}`);
  console.log(`- allow_global_logins: ${result.settings.allow_global_logins}`);
  console.log(`- login reachable: ${result.outcome.login_flow_reachable}`);
  console.log(`- login maintenance mode: ${result.storefront.login_maintenance_mode}`);
  console.log(`- create-account reachable: ${result.outcome.create_account_page_reachable}`);
  console.log(`- create-account maintenance mode: ${result.storefront.create_account_maintenance_mode}`);
  console.log(`- signup blocked: ${result.outcome.signup_blocked}`);
  console.log(`- signup form available: ${result.outcome.signup_form_available}`);
  console.log(`- signup state: ${result.outcome.signup_state}`);
  console.log(
    `- customer API probe healthy: ${result.outcome.customer_api_reachable_non_destructive}`,
  );
  console.log(`- Report: ${path.relative(REPO_ROOT, outPath).split(path.sep).join("/")}`);

  if (opts.failOnBlockedSignup && result.outcome.signup_blocked) {
    console.error("FAIL: signup is still blocked on storefront.");
    process.exit(2);
  }
}

main().catch((err) => {
  console.error(`ERROR: ${err.message}`);
  process.exit(1);
});
