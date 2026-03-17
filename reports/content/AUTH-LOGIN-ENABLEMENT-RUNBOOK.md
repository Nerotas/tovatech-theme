# Tovatech Auth Enablement Runbook (Channel 1785306)

Last updated: 2026-03-17 (America/Chicago)

This runbook enables and validates user login/signup for the Tovatech storefront while keeping all API writes scoped to BigCommerce channel `1785306`.

## Scope Guardrails

- Store: `ladgb845w3`
- Target channel: `1785306` (Tovatech)
- Do not write to channel `1` (iUltrasonic)
- Existing guardrails in [`scripts/bc-service.js`](/home/rerotas/projects/BigCommerceStencil/scripts/bc-service.js) enforce store hash and channel ID.
- Channel writes (`POST|PUT|PATCH|DELETE /v3/channels*`) are now blocked by default unless break-glass env vars are set.

## Control Room Notice

See incident + policy record: [`reports/content/CONTROL-ROOM-CHANNEL-STATE-GUARDRAIL-2026-03-17.md`](/home/rerotas/projects/BigCommerceStencil/reports/content/CONTROL-ROOM-CHANNEL-STATE-GUARDRAIL-2026-03-17.md).

## Quick Start

1. Run readiness audit (read-only):

```bash
npm run auth:audit
```

2. Dry-run global logins update:

```bash
npm run auth:global-logins
```

3. Apply global logins update:

```bash
npm run auth:global-logins:apply
```

4. Run smoke test:

```bash
npm run auth:smoke
```

Run artifacts are written to `reports/content/runs/`.

If the smoke output shows maintenance mode or unreachable create-account page, validate using a staging access cookie or local preview before concluding signup behavior.

## Expected Outcomes

- `allow_global_logins=true` on channel `1785306`
- Login page reachable
- If native signup is fully enabled, create-account page shows a real form

Important: `allow_global_logins` and native account creation are separate controls. Enabling global logins alone may not remove the storefront message: `You cannot create an account at this time.`

## Native Signup Blocked: What To Do

If smoke test still detects blocked signup:

1. Confirm channel-level setting is still `allow_global_logins=true` (audit output).
2. Enable native customer self-registration in BigCommerce admin for the Tovatech storefront.
3. If admin UI cannot update the setting, open a BigCommerce support request.

Suggested support ticket payload:

```text
Subject: Enable native customer account creation for Tovatech storefront (channel 1785306)

Store hash: ladgb845w3
Storefront channel: 1785306 (Tovatech)

Current behavior:
- /login.php?action=create_account renders message: "You cannot create an account at this time."
- Channel customer settings currently have allow_global_logins=true.

Request:
- Enable native customer self-registration/signup for channel 1785306.
- Confirm whether any store-level account creation setting is overriding storefront signup.

Constraint:
- Do not modify iUltrasonic channel 1 behavior/settings.
```

## Rollback / Reverse Changes

To revert only the change made by this runbook:

```bash
npm run auth:global-logins:revert
```

Equivalent direct command:

```bash
node scripts/auth/set-channel-global-logins.js --channel 1785306 --disable --apply
```

Post-rollback verification:

```bash
npm run auth:audit
npm run auth:smoke
```

## Operational Notes

- `auth:audit` and `auth:smoke` are read-only from storefront state perspective.
- `auth:smoke` uses a non-destructive API probe: an intentionally invalid customer create request that should return HTTP `422`.
- `auth:smoke --fail-on-blocked-signup` can be used in CI/automation to fail when signup is still blocked.
