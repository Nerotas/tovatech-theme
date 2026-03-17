# Control Room Notice: Channel State Guardrail

Date: 2026-03-17 (America/Chicago)
Owner: Tovatech engineering workflow
Scope: BigCommerce store `ladgb845w3`, channel `1785306`

## What Happened

- A channel state change path was used during auth rollout checks.
- BigCommerce API rejects moving an already active channel back to `prelaunch` (`422` invalid field).
- Setting channel `inactive` (`is_enabled=false`) did not reliably make the storefront URL private.
- Public storefront URL checks still returned `200`.

## Critical Truths (Do Not Forget)

1. `inactive` is not equal to "private" for public URL access.
2. `is_visible` controls admin visibility, not guaranteed public reachability.
3. `status=prelaunch` is not always reversible once a channel has been activated.
4. Privacy/maintenance behavior must be verified with live HTTP checks, not inferred from channel flags.

## Permanent Guardrail Added

A code-level lock was added in [`scripts/bc-service.js`](/home/rerotas/projects/BigCommerceStencil/scripts/bc-service.js):

- Default deny for channel writes: `POST|PUT|PATCH|DELETE /v3/channels*`
- Read calls (`GET`) remain allowed.
- Override requires explicit break-glass environment variables:

```bash
BC_ALLOW_CHANNEL_WRITES=true
BC_CHANNEL_WRITE_CONFIRM=I_UNDERSTAND_CHANNEL_WRITE_IMPACT
```

Without both values set, channel write requests are blocked with an error.

## Operational Policy (Effective Immediately)

1. Never treat channel status flags as storefront privacy controls.
2. After any approved channel write, run and archive both checks:
   - `npm run auth:audit`
   - direct fetch to `https://tovatech-1785306.mybigcommerce.com/` and `/login.php`
3. If true private/prelaunch behavior is required, route through BigCommerce support/admin controls, not channel status toggles.
4. Do not apply channel write break-glass variables in shared shell profiles.

## Fast Verification Command

```bash
node scripts/auth/audit-customer-auth-readiness.js --channel 1785306 --json
```

