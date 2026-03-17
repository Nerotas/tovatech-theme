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
      "  node scripts/auth/set-channel-global-logins.js [--channel <id>] [--enable|--disable] [--apply] [--out <path>]",
      "",
      "Defaults:",
      "  - channel: 1785306",
      "  - mode: dry-run (no write)",
      "  - target: --enable (allow_global_logins=true)",
      "",
      "Examples:",
      "  node scripts/auth/set-channel-global-logins.js --enable",
      "  node scripts/auth/set-channel-global-logins.js --enable --apply",
      "  node scripts/auth/set-channel-global-logins.js --disable --apply",
    ].join("\n"),
  );
}

function parseArgs(argv) {
  const opts = {
    channelId: DEFAULT_CHANNEL_ID,
    apply: false,
    desired: true,
    outPath: "",
  };

  let desiredSeen = false;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--channel" && argv[i + 1]) {
      opts.channelId = Number(argv[i + 1]);
      i += 1;
    } else if (arg === "--enable") {
      opts.desired = true;
      desiredSeen = true;
    } else if (arg === "--disable") {
      opts.desired = false;
      desiredSeen = true;
    } else if (arg === "--apply") {
      opts.apply = true;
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
  if (!desiredSeen) {
    opts.desired = true;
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

function ensureParentDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function writeJson(filePath, data) {
  ensureParentDir(filePath);
  fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

function stableJson(value) {
  return JSON.stringify(value || {});
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));

  const beforeResp = await apiRequest("GET", `/v3/customers/settings/channels/${opts.channelId}`);
  const before = beforeResp && beforeResp.data ? beforeResp.data : {};

  const run = {
    generated_at: new Date().toISOString(),
    channel_id: opts.channelId,
    mode: opts.apply ? "APPLY" : "DRY_RUN",
    desired_allow_global_logins: opts.desired,
    before,
    write_performed: false,
    write_noop: false,
    after: before,
    safeguards: {
      privacy_settings_unchanged: true,
      customer_group_settings_unchanged: true,
    },
  };

  if (!opts.apply) {
    run.write_noop = Boolean(before.allow_global_logins === opts.desired);
  } else if (before.allow_global_logins === opts.desired) {
    run.write_noop = true;
  } else {
    run.write_performed = true;
    await apiRequest("PUT", `/v3/customers/settings/channels/${opts.channelId}`, {
      allow_global_logins: opts.desired,
    });
    const afterResp = await apiRequest("GET", `/v3/customers/settings/channels/${opts.channelId}`);
    run.after = afterResp && afterResp.data ? afterResp.data : {};
  }

  run.safeguards.privacy_settings_unchanged =
    stableJson(run.before.privacy_settings) === stableJson(run.after.privacy_settings);
  run.safeguards.customer_group_settings_unchanged =
    stableJson(run.before.customer_group_settings)
    === stableJson(run.after.customer_group_settings);

  const rollbackDesired = !opts.desired;
  run.rollback = {
    command: `node scripts/auth/set-channel-global-logins.js --channel ${opts.channelId} ${
      rollbackDesired ? "--enable" : "--disable"
    } --apply`,
    rollback_target_allow_global_logins: rollbackDesired,
  };

  const outPath =
    opts.outPath
    || path.resolve(
      DEFAULT_RUNS_DIR,
      `auth-global-logins-${nowStamp()}-${opts.apply ? "apply" : "dry-run"}.json`,
    );
  writeJson(outPath, run);

  console.log("Channel Global Login Update");
  console.log(`- Channel: ${opts.channelId}`);
  console.log(`- Mode: ${run.mode}`);
  console.log(`- Desired allow_global_logins: ${opts.desired}`);
  console.log(`- Before: ${before.allow_global_logins}`);
  console.log(`- After: ${run.after.allow_global_logins}`);
  console.log(`- Write performed: ${run.write_performed}`);
  console.log(`- Write noop: ${run.write_noop}`);
  console.log(`- privacy_settings unchanged: ${run.safeguards.privacy_settings_unchanged}`);
  console.log(
    `- customer_group_settings unchanged: ${run.safeguards.customer_group_settings_unchanged}`,
  );
  console.log(`- Report: ${path.relative(REPO_ROOT, outPath).split(path.sep).join("/")}`);
  console.log(`- Rollback: ${run.rollback.command}`);

  if (opts.apply && run.after.allow_global_logins !== opts.desired) {
    throw new Error(
      `Post-condition failed: allow_global_logins=${run.after.allow_global_logins}, expected ${opts.desired}.`,
    );
  }
}

main().catch((err) => {
  console.error(`ERROR: ${err.message}`);
  process.exit(1);
});

