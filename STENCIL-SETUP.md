# Stencil Store Configuration Setup

## How to Lock Stencil to Your Store (Option 3)

To prevent accidental pushes to the wrong store, we've configured Stencil to use local, non-versioned credentials:

### Setup Instructions

1. **Copy the template config:**
   ```bash
   cp stencil.conf.cjs.template tovatech-theme/stencil.conf.cjs
   ```

2. **Configure your store in `tovatech-theme/stencil.conf.cjs`:**
   - Store URL: `https://tovatech-1785306.mybigcommerce.com`
   - Store ID: `1785306`

3. **Login to Stencil (one-time):**
   ```bash
   cd tovatech-theme
   stencil logout
   stencil login --store=https://tovatech-1785306.mybigcommerce.com
   ```
   You'll be prompted for API credentials. After logging in, the `.stencil` token file is created locally (and ignored by Git).

4. **Verify the store is locked:**
   ```bash
   stencil whoami
   ```
   Should display your store URL and store ID.

### What's Protected

- `stencil.conf.cjs` — **NOT in Git** (local dev config only)
- `.stencil` — **NOT in Git** (auth token, auto-created by Stencil CLI)
- Both are in `.gitignore` to prevent accidental commits

### Safe to Commit
- `stencil.conf.cjs.template` — Shared template for team reference

### Why This Works
Once you've logged in with `stencil login --store=...`, all subsequent `stencil start`, `stencil push`, and other commands will **ONLY** use that store. The credentials are tied to your local `.stencil` token file, preventing any cross-store mistakes.

**Result:** No risk of pushing to the wrong store. ✅
