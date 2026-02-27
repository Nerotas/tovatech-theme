#!/usr/bin/env node
/* eslint-disable no-console */

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { apiRequest } = require("../bc-service");

const repoRoot = path.resolve(__dirname, "../..");
const exportsDir = path.resolve(__dirname, "../../exports");
const today = new Date().toISOString().slice(0, 10);

const defaults = {
  manifestPath: path.resolve(exportsDir, `wp-blog-export-manifest-${today}.json`),
  tagsPath: path.resolve(repoRoot, "gitignorethis/blogs/migration/blog-tags.new.json"),
  outJson: path.resolve(exportsDir, `wp-to-bc-blog-sync-${today}.json`),
  outMd: path.resolve(repoRoot, `reports/blogs/WP-TO-BC-BLOG-SYNC-REPORT-${today}.md`),
  apply: false,
  publish: true,
  author: "Tovatech",
  includeTag: "tovatech",
  excludeTag: "iultrasonic",
  includeUntagged: false,
  onlySlug: "",
  maxPosts: null,
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...defaults };

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--manifest") {
      opts.manifestPath = path.resolve(process.cwd(), String(args[i + 1] || ""));
      i += 1;
    } else if (arg === "--tags") {
      opts.tagsPath = path.resolve(process.cwd(), String(args[i + 1] || ""));
      i += 1;
    } else if (arg === "--out-json") {
      opts.outJson = path.resolve(process.cwd(), String(args[i + 1] || ""));
      i += 1;
    } else if (arg === "--out-md") {
      opts.outMd = path.resolve(process.cwd(), String(args[i + 1] || ""));
      i += 1;
    } else if (arg === "--author") {
      opts.author = String(args[i + 1] || opts.author).trim();
      i += 1;
    } else if (arg === "--include-tag") {
      opts.includeTag = String(args[i + 1] || opts.includeTag).trim().toLowerCase();
      i += 1;
    } else if (arg === "--exclude-tag") {
      opts.excludeTag = String(args[i + 1] || opts.excludeTag).trim().toLowerCase();
      i += 1;
    } else if (arg === "--only-slug") {
      opts.onlySlug = String(args[i + 1] || "").trim().toLowerCase();
      i += 1;
    } else if (arg === "--max-posts") {
      const raw = Number(args[i + 1]);
      if (Number.isFinite(raw) && raw > 0) opts.maxPosts = Math.floor(raw);
      i += 1;
    } else if (arg === "--apply") {
      opts.apply = true;
    } else if (arg === "--no-publish") {
      opts.publish = false;
    } else if (arg === "--include-untagged") {
      opts.includeUntagged = true;
    }
  }

  return opts;
}

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function normalizePath(rawPath) {
  if (!rawPath) return "/";
  let value = String(rawPath).trim();
  value = value.replace(/^https?:\/\/[^/]+/i, "");
  if (!value.startsWith("/")) value = `/${value}`;
  value = value.replace(/\/{2,}/g, "/");
  if (value.length > 1 && value.endsWith("/")) value = value.slice(0, -1);
  return value;
}

function parseBlogParts(rawPath) {
  const pathName = normalizePath(rawPath);
  const segments = pathName.split("/").filter(Boolean);
  if (segments.length < 4 || segments[0] !== "blog") return null;

  const wpId = segments[1];
  const category = segments[2];
  const slug = segments[segments.length - 1];
  if (!wpId || !slug) return null;

  return {
    path: pathName,
    wpId,
    category,
    slug,
    key: `${wpId}::${slug}`,
  };
}

function normalizeBody(body) {
  return String(body || "").replace(/\r\n/g, "\n").trim();
}

function hashBody(body) {
  return crypto.createHash("sha256").update(normalizeBody(body)).digest("hex");
}

function normalizeTagList(tags) {
  return Array.from(
    new Set(
      (Array.isArray(tags) ? tags : [])
        .map((tag) => String(tag || "").trim())
        .filter(Boolean),
    ),
  );
}

function buildTagsMeta(tags) {
  const normalized = normalizeTagList(tags);
  return {
    tags: normalized,
    tagsLower: normalized.map((tag) => tag.toLowerCase()),
  };
}

function loadTagMap(tagsPath) {
  const lookup = {
    byPath: new Map(),
    bySlug: new Map(),
  };

  if (!tagsPath || !fs.existsSync(tagsPath)) return lookup;
  const raw = JSON.parse(fs.readFileSync(tagsPath, "utf8"));
  if (!Array.isArray(raw)) return lookup;

  raw.forEach((entry) => {
    const urlPath = normalizePath(entry && entry.url);
    if (!urlPath || urlPath === "/") return;
    const parts = parseBlogParts(urlPath);
    if (!parts) return;
    const tagsMeta = buildTagsMeta(entry && entry.tags);

    lookup.byPath.set(urlPath, tagsMeta);

    const slugEntries = lookup.bySlug.get(parts.slug) || [];
    slugEntries.push(tagsMeta);
    lookup.bySlug.set(parts.slug, slugEntries);
  });
  return lookup;
}

function resolveTagsMeta(tagLookup, parts) {
  if (!parts) return buildTagsMeta([]);
  const byPath = tagLookup.byPath.get(parts.path);
  if (byPath) return byPath;

  const bySlug = tagLookup.bySlug.get(parts.slug) || [];
  if (bySlug.length === 1) return bySlug[0];

  return buildTagsMeta([]);
}

function toRfc2822(value) {
  const raw = String(value || "").trim();
  if (!raw) return "";
  const iso = raw.includes("T") ? raw : raw.replace(" ", "T");
  const withZone = /[zZ]|[+-]\d{2}:?\d{2}$/.test(iso) ? iso : `${iso}Z`;
  const date = new Date(withZone);
  if (Number.isNaN(date.getTime())) return "";
  return date.toUTCString();
}

async function fetchAllBlogPosts(limit = 250) {
  const all = [];
  let page = 1;

  while (true) {
    // eslint-disable-next-line no-await-in-loop
    const resp = await apiRequest("GET", `/v2/blog/posts?limit=${limit}&page=${page}`);
    if (!Array.isArray(resp) || resp.length === 0) break;
    all.push(...resp);
    if (resp.length < limit) break;
    page += 1;
  }

  return all;
}

function getExistingPostForManifestRow(row, byKey, bySlug) {
  const fromKey = byKey.get(row.parts.key);
  if (Array.isArray(fromKey) && fromKey.length === 1) {
    return { post: fromKey[0], match: "key" };
  }
  if (Array.isArray(fromKey) && fromKey.length > 1) {
    return { post: fromKey[0], match: "key-multi" };
  }

  const fromSlug = bySlug.get(row.parts.slug);
  if (Array.isArray(fromSlug) && fromSlug.length === 1) {
    return { post: fromSlug[0], match: "slug" };
  }
  if (Array.isArray(fromSlug) && fromSlug.length > 1) {
    return { post: fromSlug[0], match: "slug-multi" };
  }

  return { post: null, match: "none" };
}

function buildMarkdownReport(opts, summary, actions) {
  const updates = actions.filter((entry) => entry.action === "update");
  const creates = actions.filter((entry) => entry.action === "create");
  const skippedScope = actions.filter((entry) => entry.action === "skipped_scope");
  const errors = actions.filter((entry) => entry.status === "error");

  const lines = [];
  lines.push("# WP to BC Blog 1:1 Sync Report");
  lines.push("");
  lines.push(`Date: ${today}`);
  lines.push(`Mode: **${opts.apply ? "apply" : "dry-run"}**`);
  lines.push(`Manifest: \`${path.relative(repoRoot, opts.manifestPath)}\``);
  lines.push("");
  lines.push("## Summary");
  lines.push(`- Manifest rows loaded: **${summary.totalLoaded}**`);
  lines.push(`- In-scope rows evaluated: **${summary.total}**`);
  lines.push(`- Skipped out-of-scope/untagged: **${summary.skippedScope}**`);
  lines.push(`- Updates required: **${summary.updates}**`);
  lines.push(`- Creates required: **${summary.creates}**`);
  lines.push(`- No change: **${summary.noChange}**`);
  lines.push(`- Errors: **${summary.errors}**`);
  lines.push("");
  lines.push("## Update Breakdown");
  lines.push(`- URL updates: **${summary.urlChanges}**`);
  lines.push(`- Body updates: **${summary.bodyChanges}**`);
  lines.push(`- Publish updates: **${summary.publishChanges}**`);
  lines.push(`- Title updates: **${summary.titleChanges}**`);
  lines.push(`- Tag updates: **${summary.tagChanges}**`);
  lines.push("");

  lines.push("## URL Remaps");
  if (!updates.length) {
    lines.push("- None.");
  } else {
    lines.push("| WP ID | Slug | BC Post ID | URL Before | URL Target | Changes |");
    lines.push("|---:|---|---:|---|---|---|");
    updates
      .filter((entry) => entry.changes.includes("url"))
      .forEach((entry) => {
        lines.push(
          `| ${entry.wp_id} | ${entry.slug} | ${entry.bc_post_id || ""} | \`${entry.bc_url_before || ""}\` | \`${entry.wp_path}\` | ${entry.changes.join(", ")} |`,
        );
      });
  }
  lines.push("");

  lines.push("## Creates");
  if (!creates.length) {
    lines.push("- None.");
  } else {
    lines.push("| WP ID | Slug | Target URL | Body File |");
    lines.push("|---:|---|---|---|");
    creates.forEach((entry) => {
      lines.push(
        `| ${entry.wp_id} | ${entry.slug} | \`${entry.wp_path}\` | \`${entry.body_file_rel}\` |`,
      );
    });
  }
  lines.push("");

  lines.push("## Scope Filter");
  lines.push(`- Include tag: \`${opts.includeTag}\``);
  lines.push(`- Exclude tag: \`${opts.excludeTag}\``);
  lines.push(`- Include untagged posts: **${opts.includeUntagged ? "yes" : "no"}**`);
  lines.push("");

  lines.push("## Skipped Scope");
  if (!skippedScope.length) {
    lines.push("- None.");
  } else {
    lines.push("| WP ID | Slug | Path | Reason | Tags |");
    lines.push("|---:|---|---|---|---|");
    skippedScope.forEach((entry) => {
      lines.push(
        `| ${entry.wp_id} | ${entry.slug} | \`${entry.wp_path}\` | ${entry.reason || ""} | ${(entry.tags || []).join(", ")} |`,
      );
    });
  }
  lines.push("");

  lines.push("## Notes");
  lines.push("- This sync uses WordPress export HTML files as body source of truth.");
  lines.push("- URL parity targets exact WordPress path segments.");
  lines.push("- Publish parity sets `is_published=true` by default (unless `--no-publish`).");

  return lines.join("\n");
}

async function main() {
  const opts = parseArgs();
  ensureDir(opts.outJson);
  ensureDir(opts.outMd);

  if (!fs.existsSync(opts.manifestPath)) {
    throw new Error(`Manifest not found: ${opts.manifestPath}`);
  }

  const manifestRaw = JSON.parse(fs.readFileSync(opts.manifestPath, "utf8"));
  if (!Array.isArray(manifestRaw)) {
    throw new Error("Manifest must be an array");
  }

  const tagMap = loadTagMap(opts.tagsPath);

  let manifest = manifestRaw
    .map((entry) => {
      const parts = parseBlogParts(entry.path || entry.url);
      const filePathAbs = path.resolve(repoRoot, String(entry.file_path || ""));
      const tagsMeta = resolveTagsMeta(tagMap, parts);
      const hasIncludeTag = tagsMeta.tagsLower.includes(opts.includeTag);
      const hasExcludeTag = tagsMeta.tagsLower.includes(opts.excludeTag);
      return {
        ...entry,
        parts,
        filePathAbs,
        tags: tagsMeta.tags,
        tagsLower: tagsMeta.tagsLower,
        hasIncludeTag,
        hasExcludeTag,
      };
    })
    .filter((entry) => entry.parts && entry.parts.slug);

  if (opts.onlySlug) {
    manifest = manifest.filter((entry) => entry.parts.slug.toLowerCase() === opts.onlySlug);
  }
  if (opts.maxPosts) {
    manifest = manifest.slice(0, opts.maxPosts);
  }

  const scopeActions = [];
  manifest = manifest.filter((entry) => {
    const inScope = entry.hasIncludeTag && !entry.hasExcludeTag;
    const tagged = entry.tags.length > 0;
    if (inScope) return true;
    if (!tagged && opts.includeUntagged) return true;

    scopeActions.push({
      wp_id: entry.id,
      slug: entry.parts.slug,
      wp_path: entry.parts.path,
      action: "skipped_scope",
      status: "skipped",
      reason: !tagged ? "untagged" : "tag_filter",
      tags: entry.tags,
    });
    return false;
  });

  console.log(`Fetching existing BC blog posts...`);
  const existingPosts = await fetchAllBlogPosts();
  console.log(`Fetched ${existingPosts.length} existing BC blog posts.`);

  const byKey = new Map();
  const bySlug = new Map();
  existingPosts.forEach((post) => {
    const parts = parseBlogParts(post.url);
    if (!parts) return;

    const existingKey = byKey.get(parts.key) || [];
    existingKey.push(post);
    byKey.set(parts.key, existingKey);

    const existingSlug = bySlug.get(parts.slug) || [];
    existingSlug.push(post);
    bySlug.set(parts.slug, existingSlug);
  });

  const actions = [];
  const summary = {
    totalLoaded: manifestRaw.length,
    total: manifest.length,
    skippedScope: scopeActions.length,
    updates: 0,
    creates: 0,
    noChange: 0,
    errors: 0,
    urlChanges: 0,
    bodyChanges: 0,
    publishChanges: 0,
    titleChanges: 0,
    tagChanges: 0,
  };

  actions.push(...scopeActions);

  for (const row of manifest) {
    const wpPath = row.parts.path;
    const targetTitle = String(row.title || "").trim();
    const bodyFileAbs = row.filePathAbs;
    const bodyFileRel = path.relative(repoRoot, bodyFileAbs);

    if (!fs.existsSync(bodyFileAbs)) {
      summary.errors += 1;
      actions.push({
        wp_id: row.id,
        slug: row.parts.slug,
        wp_path: wpPath,
        action: "error",
        status: "error",
        error: `Missing body file: ${bodyFileRel}`,
      });
      continue;
    }

    const sourceBody = fs.readFileSync(bodyFileAbs, "utf8");
    const sourceBodyHash = hashBody(sourceBody);
    const publishedDate = toRfc2822(row.date);
    const targetTags = normalizeTagList(row.tags);
    const found = getExistingPostForManifestRow(row, byKey, bySlug);
    const existing = found.post;

    if (existing) {
      const payload = {};
      const changes = [];
      const existingPath = normalizePath(existing.url);
      const existingTitle = String(existing.title || "").trim();
      const existingBodyHash = hashBody(existing.body || "");
      const existingTags = normalizeTagList(existing.tags);
      const existingTagsLowerSorted = existingTags.map((tag) => tag.toLowerCase()).sort();
      const targetTagsLowerSorted = targetTags.map((tag) => tag.toLowerCase()).sort();

      if (existingPath !== wpPath) {
        payload.url = wpPath;
        changes.push("url");
        summary.urlChanges += 1;
      }
      if (existingBodyHash !== sourceBodyHash) {
        payload.body = sourceBody;
        changes.push("body");
        summary.bodyChanges += 1;
      }
      if (existingTitle !== targetTitle) {
        payload.title = targetTitle;
        changes.push("title");
        summary.titleChanges += 1;
      }
      if (opts.publish && !existing.is_published) {
        payload.is_published = true;
        changes.push("publish");
        summary.publishChanges += 1;
      }
      if (targetTags.length > 0) {
        const existingKey = existingTagsLowerSorted.join("|");
        const targetKey = targetTagsLowerSorted.join("|");
        if (existingKey !== targetKey) {
          payload.tags = targetTags;
          changes.push("tags");
          summary.tagChanges += 1;
        }
      }

      if (!changes.length) {
        summary.noChange += 1;
        actions.push({
          wp_id: row.id,
          slug: row.parts.slug,
          wp_path: wpPath,
          action: "no_change",
          status: "ok",
          match_method: found.match,
          bc_post_id: existing.id,
          bc_url_before: existing.url,
          bc_is_published_before: !!existing.is_published,
          body_file_rel: bodyFileRel,
        });
        continue;
      }

      if (publishedDate) payload.published_date = publishedDate;

      if (opts.apply) {
        try {
          // eslint-disable-next-line no-await-in-loop
          await apiRequest("PUT", `/v2/blog/posts/${existing.id}`, payload);
          summary.updates += 1;
          actions.push({
            wp_id: row.id,
            slug: row.parts.slug,
            wp_path: wpPath,
            action: "update",
            status: "updated",
            match_method: found.match,
            bc_post_id: existing.id,
            bc_url_before: existing.url,
            bc_is_published_before: !!existing.is_published,
            changes,
            body_file_rel: bodyFileRel,
          });
          console.log(`UPDATED: ${wpPath} [${changes.join(", ")}]`);
        } catch (err) {
          summary.errors += 1;
          actions.push({
            wp_id: row.id,
            slug: row.parts.slug,
            wp_path: wpPath,
            action: "update",
            status: "error",
            match_method: found.match,
            bc_post_id: existing.id,
            error: err.message || String(err),
            changes,
            body_file_rel: bodyFileRel,
          });
          console.error(`ERROR updating ${wpPath}: ${err.message || err}`);
        }
      } else {
        summary.updates += 1;
        actions.push({
          wp_id: row.id,
          slug: row.parts.slug,
          wp_path: wpPath,
          action: "update",
          status: "planned",
          match_method: found.match,
          bc_post_id: existing.id,
          bc_url_before: existing.url,
          bc_is_published_before: !!existing.is_published,
          changes,
          body_file_rel: bodyFileRel,
        });
      }
      continue;
    }

    const createPayload = {
      title: targetTitle,
      body: sourceBody,
      author: opts.author,
      is_published: opts.publish,
      url: wpPath,
    };
    if (targetTags.length > 0) createPayload.tags = targetTags;
    if (publishedDate) createPayload.published_date = publishedDate;

    if (opts.apply) {
      try {
        // eslint-disable-next-line no-await-in-loop
        const created = await apiRequest("POST", "/v2/blog/posts", createPayload);
        summary.creates += 1;
        actions.push({
          wp_id: row.id,
          slug: row.parts.slug,
          wp_path: wpPath,
          action: "create",
          status: "created",
          bc_post_id: created && created.id ? created.id : null,
          body_file_rel: bodyFileRel,
        });
        console.log(`CREATED: ${wpPath}`);
      } catch (err) {
        summary.errors += 1;
        actions.push({
          wp_id: row.id,
          slug: row.parts.slug,
          wp_path: wpPath,
          action: "create",
          status: "error",
          error: err.message || String(err),
          body_file_rel: bodyFileRel,
        });
        console.error(`ERROR creating ${wpPath}: ${err.message || err}`);
      }
    } else {
      summary.creates += 1;
      actions.push({
        wp_id: row.id,
        slug: row.parts.slug,
        wp_path: wpPath,
        action: "create",
        status: "planned",
        body_file_rel: bodyFileRel,
      });
    }
  }

  const output = {
    generated_at: new Date().toISOString(),
    mode: opts.apply ? "apply" : "dry-run",
    manifest_path: path.relative(repoRoot, opts.manifestPath),
    summary,
    actions,
  };

  fs.writeFileSync(opts.outJson, JSON.stringify(output, null, 2));
  const report = buildMarkdownReport(opts, summary, actions);
  fs.writeFileSync(opts.outMd, `${report}\n`);

  console.log(`\nSummary:`);
  console.log(`  Total: ${summary.total}`);
  console.log(`  Updates: ${summary.updates}`);
  console.log(`  Creates: ${summary.creates}`);
  console.log(`  No change: ${summary.noChange}`);
  console.log(`  Errors: ${summary.errors}`);
  console.log(`  JSON: ${opts.outJson}`);
  console.log(`  Report: ${opts.outMd}`);

  if (summary.errors > 0) process.exitCode = 2;
}

main().catch((err) => {
  console.error(`Error: ${err.message || err}`);
  process.exit(1);
});
