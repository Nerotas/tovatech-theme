#!/usr/bin/env node
/* eslint-disable no-console */

const fs = require("fs");
const path = require("path");
const { apiRequest } = require("../bc-service");

const today = new Date().toISOString().slice(0, 10);

const DEFAULTS = {
  limit: 250,
  outJson: `../../exports/category-related-links-${today}.json`,
  outCsv: `../../exports/category-related-links-${today}.csv`,
  outMd: `../../reports/category/CATEGORY-RELATED-LINKS-${today}.md`,
  outTemplate: "../../tovatech-theme/templates/components/category/related-articles-map.html",
  gradingJson: "",
  categoriesJson: "",
  overridesJson: "../../scripts/config/category-related-blog-overrides.json",
  linksPerCategory: 2,
};

const FIRST_WAVE_SPECS = [
  {
    key: "ultrasonic-cleaners",
    matchName: "Ultrasonic Cleaners",
    preferredUrls: ["/ultrasonic-cleaners/"],
    aliases: [],
  },
  {
    key: "ultrasonic-cleaners-benchtop",
    matchName: "Benchtop",
    preferredUrls: ["/ultrasonic-cleaners/benchtop/"],
    aliases: [],
  },
  {
    key: "ultrasonic-cleaners-industrial",
    matchName: "Industrial",
    preferredUrls: ["/ultrasonic-cleaners/industrial/"],
    aliases: [],
  },
  {
    key: "ultrasonic-cleaning-solutions",
    matchName: "Ultrasonic Cleaning Solutions",
    preferredUrls: ["/ultrasonic-cleaners/ultrasonic-cleaning-solutions/"],
    aliases: [],
  },
  {
    key: "flammable-solvent-cleaning",
    matchName: "Flammable Solvent Cleaning",
    preferredUrls: ["/cleaning-with-flammable-solvents/", "/flammable-solvent-cleaning/"],
    aliases: ["/cleaning-with-flammable-solvents/", "/flammable-solvent-cleaning/"],
  },
  {
    key: "sol-xp",
    matchName: "SOL XP",
    preferredUrls: ["/flammable-solvent-cleaning/sol-xp/"],
    aliases: [],
  },
  {
    key: "elmasolvex",
    matchName: "Elmasolvex",
    preferredUrls: ["/flammable-solvent-cleaning/elmasolvex/"],
    aliases: [],
  },
  {
    key: "beaker-kits",
    matchName: "Beaker Kits",
    preferredUrls: ["/flammable-solvent-cleaning/beaker-kits/"],
    aliases: [],
  },
];

const TOKEN_STOPWORDS = new Set([
  "the",
  "and",
  "for",
  "with",
  "from",
  "your",
  "our",
  "about",
  "page",
  "blog",
  "category",
  "learning",
  "center",
  "products",
  "product",
  "shop",
  "store",
  "tovatech",
  "line",
  "series",
  "guide",
  "resource",
]);

const GENERIC_CATEGORY_TOKENS = new Set([
  "ultrasonic",
  "cleaner",
  "cleaners",
  "cleaning",
  "category",
  "categories",
  "line",
  "series",
]);

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...DEFAULTS };

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--limit") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n > 0) opts.limit = Math.floor(n);
      i += 1;
    } else if (arg === "--out-json") {
      opts.outJson = String(args[i + 1] || opts.outJson).trim();
      i += 1;
    } else if (arg === "--out-csv") {
      opts.outCsv = String(args[i + 1] || opts.outCsv).trim();
      i += 1;
    } else if (arg === "--out-md") {
      opts.outMd = String(args[i + 1] || opts.outMd).trim();
      i += 1;
    } else if (arg === "--out-template") {
      opts.outTemplate = String(args[i + 1] || opts.outTemplate).trim();
      i += 1;
    } else if (arg === "--grading-json") {
      opts.gradingJson = String(args[i + 1] || "").trim();
      i += 1;
    } else if (arg === "--categories-json") {
      opts.categoriesJson = String(args[i + 1] || "").trim();
      i += 1;
    } else if (arg === "--overrides-json") {
      opts.overridesJson = String(args[i + 1] || opts.overridesJson).trim();
      i += 1;
    } else if (arg === "--links") {
      const n = Number(args[i + 1]);
      if (Number.isFinite(n) && n > 0) opts.linksPerCategory = Math.floor(n);
      i += 1;
    }
  }

  return opts;
}

function resolveCliPath(rawPath) {
  if (!rawPath) return "";
  if (path.isAbsolute(rawPath)) return rawPath;
  if (rawPath.startsWith("./") || rawPath.startsWith("../")) return path.resolve(__dirname, rawPath);
  return path.resolve(process.cwd(), rawPath);
}

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function normalizePath(rawPath) {
  if (!rawPath) return "/";
  let p = String(rawPath).trim();
  if (!p.startsWith("/")) p = `/${p}`;
  p = p.replace(/\/{2,}/g, "/");
  if (p.length > 1 && !p.endsWith("/") && !/\.[a-z0-9]{2,5}$/i.test(p)) p = `${p}/`;
  return p;
}

function extractPathFromUrl(raw) {
  const value = String(raw || "").trim();
  if (!value) return "";
  try {
    const u = new URL(value, "https://tovatech.com");
    return normalizePath(u.pathname || "/");
  } catch (err) {
    return normalizePath(value);
  }
}

function getLatestExportFile(pattern) {
  const exportsDir = path.resolve(__dirname, "../../exports");
  if (!fs.existsSync(exportsDir)) return "";

  const matches = fs
    .readdirSync(exportsDir)
    .filter((name) => pattern.test(name))
    .map((name) => {
      const full = path.join(exportsDir, name);
      return { full, name, mtime: fs.statSync(full).mtimeMs };
    })
    .sort((a, b) => b.mtime - a.mtime);

  return matches.length ? matches[0].full : "";
}

function readJsonFile(filePath, fallback) {
  if (!filePath || !fs.existsSync(filePath)) return fallback;
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function tokenize(text) {
  return String(text || "")
    .toLowerCase()
    .split(/[^a-z0-9]+/g)
    .filter((token) => token && token.length >= 2 && !TOKEN_STOPWORDS.has(token));
}

function decodeHtmlEntities(text) {
  return String(text || "")
    .replace(/&#8211;|&#x2013;/gi, "-")
    .replace(/&#8212;|&#x2014;/gi, "-")
    .replace(/&#8217;|&#x2019;/gi, "'")
    .replace(/&#8220;|&#x201c;/gi, '"')
    .replace(/&#8221;|&#x201d;/gi, '"')
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
}

function buildCategoryTokens(name, categoryUrl) {
  const raw = [...new Set([...tokenize(name), ...tokenize(categoryUrl)])];
  const filtered = raw.filter((token) => !GENERIC_CATEGORY_TOKENS.has(token));
  return {
    all_tokens: filtered.length ? [...new Set([...filtered, ...raw])] : raw,
    specific_tokens: filtered,
  };
}

function toTagArray(tags) {
  if (Array.isArray(tags)) return tags.map((tag) => String(tag || "").trim()).filter(Boolean);
  if (!tags) return [];
  return String(tags)
    .split(/[|,]/g)
    .map((tag) => tag.trim())
    .filter(Boolean);
}

function gradeRank(grade) {
  if (grade === "A") return 2;
  if (grade === "B") return 1;
  return 0;
}

function isEligibleGrade(grade) {
  return grade === "A" || grade === "B";
}

function parseTimestamp(value) {
  if (!value) return 0;
  const t = Date.parse(String(value));
  return Number.isFinite(t) ? t : 0;
}

function overlapCount(tokensA, tokenSetB) {
  let count = 0;
  for (const token of tokensA) {
    if (tokenSetB.has(token)) count += 1;
  }
  return count;
}

function compareRankedCandidates(a, b) {
  if (b.relevance_score !== a.relevance_score) return b.relevance_score - a.relevance_score;
  const gb = gradeRank(b.grade);
  const ga = gradeRank(a.grade);
  if (gb !== ga) return gb - ga;
  if (b.published_epoch !== a.published_epoch) return b.published_epoch - a.published_epoch;
  return String(a.path).localeCompare(String(b.path));
}

function normalizeOverrideList(values) {
  if (!Array.isArray(values)) return [];
  const seen = new Set();
  const out = [];
  for (const raw of values) {
    const p = normalizePath(raw);
    if (!seen.has(p)) {
      seen.add(p);
      out.push(p);
    }
  }
  return out;
}

async function fetchAllBlogPosts(limit) {
  const rows = [];
  let page = 1;

  while (true) {
    // v2 endpoint, same source used in existing blog export scripts.
    const resp = await apiRequest("GET", `/v2/blog/posts?limit=${limit}&page=${page}`);
    if (!Array.isArray(resp) || !resp.length) break;
    rows.push(...resp);
    if (resp.length < limit) break;
    page += 1;
  }

  return rows;
}

function loadGradeMap(gradingRows) {
  const byPath = new Map();
  for (const row of gradingRows) {
    if (!row || !row.path) continue;
    const normalized = normalizePath(row.path);
    byPath.set(normalized, row);
  }
  return byPath;
}

function buildCandidatePool(posts, gradeByPath) {
  const deduped = new Map();

  for (const post of posts) {
    const pathName = extractPathFromUrl(post.url || post.preview_url || "");
    if (!pathName || !pathName.startsWith("/blog/")) continue;
    if (post.is_published === false) continue;

    const tags = toTagArray(post.tags);
    const tagsLower = tags.map((tag) => tag.toLowerCase());
    const tagSet = new Set(tagsLower);
    if (!tagSet.has("tovatech")) continue;
    if (tagSet.has("iultrasonic")) continue;

    const gradeRow = gradeByPath.get(pathName);
    const grade = String((gradeRow && gradeRow.grade) || "").toUpperCase();
    if (!isEligibleGrade(grade)) continue;

    const title = decodeHtmlEntities(post.title || "").trim();
    const publishedDate = post.published_date || "";
    const updatedDate = post.updated_date || "";
    const publishedEpoch = Math.max(parseTimestamp(publishedDate), parseTimestamp(updatedDate));

    const pathTokens = tokenize(pathName);
    const pathSegmentTokens = new Set(pathTokens);

    const titleTokens = tokenize(title);
    const keywordTokens = tokenize(decodeHtmlEntities(post.meta_keywords || ""));
    const titleKeywordTokenSet = new Set([...titleTokens, ...keywordTokens]);

    const tagTokens = tokenize(tags.join(" "));
    const tagTokenSet = new Set(tagTokens);

    const candidate = {
      id: post.id,
      title,
      path: pathName,
      tags,
      grade,
      overall_score: gradeRow ? Number(gradeRow.overall_score || 0) : 0,
      published_date: publishedDate,
      published_epoch: publishedEpoch,
      path_segment_tokens: [...pathSegmentTokens],
      tag_tokens: [...tagTokenSet],
      title_keyword_tokens: [...titleKeywordTokenSet],
      quality_points: grade === "A" ? 2 : 0,
    };

    const existing = deduped.get(pathName);
    if (!existing) {
      deduped.set(pathName, candidate);
      continue;
    }

    const existingRank = gradeRank(existing.grade);
    const incomingRank = gradeRank(candidate.grade);
    if (incomingRank > existingRank) {
      deduped.set(pathName, candidate);
      continue;
    }
    if (incomingRank === existingRank && candidate.published_epoch > existing.published_epoch) {
      deduped.set(pathName, candidate);
    }
  }

  return [...deduped.values()].sort((a, b) => a.path.localeCompare(b.path));
}

function resolveFirstWaveCategories(categoryRows) {
  const rows = Array.isArray(categoryRows) ? categoryRows : [];

  const normalizedRows = rows
    .filter((row) => row && row.custom_url && row.custom_url.url)
    .map((row) => ({
      ...row,
      normalized_url: normalizePath(row.custom_url.url),
      lower_name: String(row.name || "").trim().toLowerCase(),
    }));

  return FIRST_WAVE_SPECS.map((spec) => {
    const preferred = spec.preferredUrls.map((value) => normalizePath(value));

    let found = normalizedRows.find((row) => preferred.includes(row.normalized_url));
    if (!found) {
      const targetName = String(spec.matchName || "").trim().toLowerCase();
      found = normalizedRows.find((row) => row.lower_name === targetName);
    }

    const canonicalUrl = found ? found.normalized_url : preferred[0];
    const categoryUrls = [...new Set([canonicalUrl, ...spec.aliases.map((value) => normalizePath(value))])];
    const categoryName = found ? found.name : spec.matchName;
    const tokenSet = buildCategoryTokens(categoryName, canonicalUrl);

    return {
      key: spec.key,
      category_id: found ? Number(found.id) || null : null,
      category_name: categoryName,
      canonical_url: canonicalUrl,
      category_urls: categoryUrls,
      category_tokens: tokenSet.all_tokens,
      category_specific_tokens: tokenSet.specific_tokens,
      source: found ? "category_export" : "fallback",
    };
  });
}

function scoreCandidatesForCategory(category, candidates) {
  const categoryTokenSet = new Set(category.category_tokens || []);
  const categorySpecificTokenSet = new Set(category.category_specific_tokens || []);

  return candidates.map((candidate) => {
    const pathTokenSet = new Set(candidate.path_segment_tokens || []);
    const tagTokenSet = new Set(candidate.tag_tokens || []);
    const titleKeywordTokenSet = new Set(candidate.title_keyword_tokens || []);

    const exactPathTokenMatch = [...categoryTokenSet].some((token) => pathTokenSet.has(token));
    const specificPathTokenMatch = [...categorySpecificTokenSet].some((token) => pathTokenSet.has(token));
    const tagOverlap = overlapCount(categoryTokenSet, tagTokenSet);
    const keywordOverlap = overlapCount(categoryTokenSet, titleKeywordTokenSet);
    const specificTagOverlap = overlapCount(categorySpecificTokenSet, tagTokenSet);
    const specificKeywordOverlap = overlapCount(categorySpecificTokenSet, titleKeywordTokenSet);
    const specificMatchBonus =
      specificPathTokenMatch || specificTagOverlap > 0 || specificKeywordOverlap > 0 ? 4 : 0;

    const relevanceScore =
      (exactPathTokenMatch ? 5 : 0) +
      (tagOverlap > 0 ? 3 : 0) +
      (keywordOverlap > 0 ? 2 : 0) +
      specificMatchBonus +
      candidate.quality_points;

    return {
      ...candidate,
      relevance_score: relevanceScore,
      exact_path_token_match: exactPathTokenMatch,
      specific_path_token_match: specificPathTokenMatch,
      tag_overlap_count: tagOverlap,
      keyword_overlap_count: keywordOverlap,
      specific_tag_overlap_count: specificTagOverlap,
      specific_keyword_overlap_count: specificKeywordOverlap,
      freshness_score: candidate.published_epoch > 0 ? 1 : 0,
      selection_source: "auto",
    };
  });
}

function applyOverrides(category, scored, override, linksPerCategory, warnings) {
  const excludes = new Set(normalizeOverrideList(override.force_exclude_paths));
  const forcedIncludes = normalizeOverrideList(override.force_include_paths);
  const forcedOrder = normalizeOverrideList(override.force_order_paths);

  const filtered = scored.filter((item) => !excludes.has(item.path));
  const filteredByPath = new Map(filtered.map((item) => [item.path, item]));

  const selected = [];
  const selectedPathSet = new Set();

  for (const forcedPath of forcedIncludes) {
    const candidate = filteredByPath.get(forcedPath);
    if (!candidate) {
      warnings.push(`[override-miss] ${category.canonical_url} forced include not eligible: ${forcedPath}`);
      continue;
    }
    if (selectedPathSet.has(candidate.path)) continue;
    selected.push({ ...candidate, selection_source: "force_include" });
    selectedPathSet.add(candidate.path);
  }

  let remainder = filtered.filter((item) => !selectedPathSet.has(item.path));

  if (forcedOrder.length) {
    const orderMap = new Map(forcedOrder.map((p, idx) => [p, idx]));
    remainder = remainder.sort((a, b) => {
      const ai = orderMap.has(a.path) ? orderMap.get(a.path) : Number.MAX_SAFE_INTEGER;
      const bi = orderMap.has(b.path) ? orderMap.get(b.path) : Number.MAX_SAFE_INTEGER;
      if (ai !== bi) return ai - bi;
      return compareRankedCandidates(a, b);
    });
  }

  for (const candidate of remainder) {
    if (selected.length >= linksPerCategory) break;
    selected.push(candidate);
    selectedPathSet.add(candidate.path);
  }

  if (selected.length > linksPerCategory) {
    return selected.slice(0, linksPerCategory);
  }

  return selected;
}

function csvEscape(value) {
  const str = value == null ? "" : String(value);
  if (/[",\n]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
  return str;
}

function toCsv(rows) {
  if (!rows.length) return "";
  const headers = Object.keys(rows[0]);
  const lines = [headers.join(",")];
  for (const row of rows) {
    lines.push(headers.map((header) => csvEscape(row[header])).join(","));
  }
  return lines.join("\n");
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderTemplateBranch(branch, isFirst) {
  const condition = `${isFirst ? "{{#contains" : "{{else contains"} category.url '${branch.category_url}'}}`;
  const linksMarkup = branch.links
    .map(
      (link) =>
        `    <li><a class=\"category-related-articles__link\" href=\"${escapeHtml(link.path)}\">${escapeHtml(link.title)}</a></li>`,
    )
    .join("\n");

  const schemaItems = branch.links
    .map((link, index) => {
      const item = {
        "@type": "ListItem",
        position: index + 1,
        name: link.title,
        url: `{{settings.secure_base_url}}${link.path}`,
      };
      return `      ${JSON.stringify(item)}`;
    })
    .join(",\n");

  return [
    condition,
    '<section class="category-related-articles" aria-labelledby="category-related-articles-heading">',
    '  <h2 id="category-related-articles-heading" class="category-related-articles__heading">Related Articles</h2>',
    '  <ul class="category-related-articles__list">',
    linksMarkup,
    "  </ul>",
    '  <script type="application/ld+json">',
    "  {",
    '    "@context": "https://schema.org",',
    '    "@type": "ItemList",',
    '    "@id": "{{settings.secure_base_url}}{{category.url}}#related-articles",',
    '    "itemListElement": [',
    schemaItems,
    "    ]",
    "  }",
    "  </script>",
    "</section>",
  ].join("\n");
}

function buildRelatedArticlesTemplate(categories) {
  const branches = [];

  for (const category of categories) {
    if (!Array.isArray(category.selected_links) || !category.selected_links.length) continue;

    for (const categoryUrl of category.category_urls || []) {
      branches.push({
        category_key: category.key,
        category_url: categoryUrl,
        links: category.selected_links,
      });
    }
  }

  if (!branches.length) {
    return [
      "{{!-- Auto-generated file. No eligible related-article mappings were produced. --}}",
      "{{!-- Keep this file committed for template stability. --}}",
    ].join("\n");
  }

  // Use most-specific paths first so parent paths (e.g. /ultrasonic-cleaners/)
  // do not preempt child pages (e.g. /ultrasonic-cleaners/benchtop/).
  branches.sort((a, b) => {
    const lenDiff = b.category_url.length - a.category_url.length;
    if (lenDiff) return lenDiff;
    return a.category_url.localeCompare(b.category_url);
  });

  const parts = [];
  parts.push("{{!-- Auto-generated by scripts/blogs/generate-category-related-links.js --}}");
  parts.push("{{!-- Do not edit manually; update scripts/config/category-related-blog-overrides.json and re-run generator. --}}");

  branches.forEach((branch, index) => {
    if (index) parts.push("");
    parts.push(renderTemplateBranch(branch, index === 0));
  });

  parts.push("{{/contains}}");
  return parts.join("\n");
}

function buildMarkdown({ generatedAt, gradingFile, categoriesFile, overridesFile, categories, warnings }) {
  const lines = [];
  const totalSelected = categories.reduce(
    (sum, category) => sum + (Array.isArray(category.selected_links) ? category.selected_links.length : 0),
    0,
  );
  const fullyMapped = categories.filter((category) => (category.selected_links || []).length === 2).length;

  lines.push("# Category Related Articles Mapping Report");
  lines.push("");
  lines.push(`Generated: ${generatedAt}`);
  lines.push("");
  lines.push("## Inputs");
  lines.push(`- Grading file: \`${gradingFile}\``);
  lines.push(`- Categories file: \`${categoriesFile}\``);
  lines.push(`- Overrides file: \`${overridesFile}\``);
  lines.push("");
  lines.push("## Rules");
  lines.push("- Include only published posts with `tovatech` tag and no `iultrasonic` tag.");
  lines.push("- Include only grade A/B posts from latest grading export.");
  lines.push("- Select top 2 per category after relevance scoring and override rules.");
  lines.push("");
  lines.push("## Coverage");
  lines.push(`- First-wave categories: **${categories.length}**`);
  lines.push(`- Fully mapped with 2 links: **${fullyMapped}**`);
  lines.push(`- Total selected links: **${totalSelected}**`);
  lines.push("");
  lines.push("## Category Mapping");
  lines.push("| Category URL | Category Name | Selected | Link 1 | Link 2 |");
  lines.push("|---|---|---:|---|---|");

  categories.forEach((category) => {
    const linkOne = category.selected_links[0]
      ? `[${category.selected_links[0].title}](${category.selected_links[0].path})`
      : "-";
    const linkTwo = category.selected_links[1]
      ? `[${category.selected_links[1].title}](${category.selected_links[1].path})`
      : "-";
    lines.push(
      `| \`${category.canonical_url}\` | ${category.category_name} | ${(category.selected_links || []).length} | ${linkOne} | ${linkTwo} |`,
    );
  });

  lines.push("");
  lines.push("## Warnings");
  if (!warnings.length) {
    lines.push("- None.");
  } else {
    warnings.forEach((warning) => lines.push(`- ${warning}`));
  }

  lines.push("");
  lines.push("## Selection Details");
  categories.forEach((category) => {
    lines.push(`### ${category.category_name} (\`${category.canonical_url}\`)`);
    if (!category.selected_links.length) {
      lines.push("- No eligible links selected.");
      lines.push("");
      return;
    }
    category.selected_links.forEach((link, index) => {
      lines.push(
        `${index + 1}. \`${link.path}\` | grade ${link.grade} | relevance ${link.relevance_score} | source ${link.selection_source}`,
      );
    });
    lines.push("");
  });

  return lines.join("\n");
}

async function main() {
  const opts = parseArgs();

  const outJsonPath = resolveCliPath(opts.outJson);
  const outCsvPath = resolveCliPath(opts.outCsv);
  const outMdPath = resolveCliPath(opts.outMd);
  const outTemplatePath = resolveCliPath(opts.outTemplate);

  const gradingPath = opts.gradingJson
    ? resolveCliPath(opts.gradingJson)
    : getLatestExportFile(/^blog-grading-.*\.json$/i);

  const categoriesPath = opts.categoriesJson
    ? resolveCliPath(opts.categoriesJson)
    : getLatestExportFile(/^categories-channel-.*\.json$/i) || getLatestExportFile(/^categories-.*\.json$/i);

  const overridesPath = resolveCliPath(opts.overridesJson);

  if (!gradingPath || !fs.existsSync(gradingPath)) {
    throw new Error("Could not find blog grading JSON. Run npm run blog:grade first or pass --grading-json.");
  }
  if (!categoriesPath || !fs.existsSync(categoriesPath)) {
    throw new Error("Could not find category export JSON. Run category export first or pass --categories-json.");
  }

  const gradingRows = readJsonFile(gradingPath, []);
  const categoriesPayload = readJsonFile(categoriesPath, { data: [] });
  const categoryRows = Array.isArray(categoriesPayload && categoriesPayload.data)
    ? categoriesPayload.data
    : Array.isArray(categoriesPayload)
      ? categoriesPayload
      : [];

  const overridesPayload = readJsonFile(overridesPath, { overrides: [] });
  const overrideRows = Array.isArray(overridesPayload)
    ? overridesPayload
    : Array.isArray(overridesPayload && overridesPayload.overrides)
      ? overridesPayload.overrides
      : [];
  const overrideMap = new Map(
    overrideRows
      .filter((row) => row && row.category_url)
      .map((row) => [normalizePath(row.category_url), row]),
  );

  const gradeByPath = loadGradeMap(gradingRows);

  console.log("Fetching blog posts from BigCommerce...");
  const posts = await fetchAllBlogPosts(opts.limit);
  console.log(`Fetched ${posts.length} blog posts.`);

  const candidates = buildCandidatePool(posts, gradeByPath);
  const categories = resolveFirstWaveCategories(categoryRows);

  const warnings = [];

  const mappedCategories = categories.map((category) => {
    const scored = scoreCandidatesForCategory(category, candidates).sort(compareRankedCandidates);

    const categoryOverrides =
      overrideMap.get(category.canonical_url) ||
      (category.category_urls || []).map((url) => overrideMap.get(url)).find(Boolean) ||
      {};

    const selectedLinks = applyOverrides(
      category,
      scored,
      categoryOverrides,
      opts.linksPerCategory,
      warnings,
    );

    return {
      ...category,
      candidate_count: scored.length,
      selected_links: selectedLinks,
      overrides_applied: Boolean(categoryOverrides && Object.keys(categoryOverrides).length),
    };
  });

  const generatedAt = new Date().toISOString();

  const payload = {
    generated_at: generatedAt,
    date: today,
    policy: {
      placement: "section_based",
      mapping: "hybrid_auto_manual_override",
      rollout: "core_ultrasonic_cluster_first",
      links_per_category: opts.linksPerCategory,
      include_quote_only_categories: true,
      eligibility: {
        require_tag: "tovatech",
        exclude_tag: "iultrasonic",
        min_grade: "B",
        allowed_grades: ["A", "B"],
      },
      schema: "ItemList",
    },
    inputs: {
      grading_file: gradingPath,
      categories_file: categoriesPath,
      overrides_file: overridesPath,
      blog_posts_fetched: posts.length,
      eligible_candidates: candidates.length,
    },
    warnings,
    categories: mappedCategories,
  };

  const csvRows = [];
  for (const category of mappedCategories) {
    if (!category.selected_links.length) {
      csvRows.push({
        category_url: category.canonical_url,
        category_name: category.category_name,
        category_id: category.category_id || "",
        rank: "",
        path: "",
        title: "",
        grade: "",
        overall_score: "",
        relevance_score: "",
        selection_source: "",
        exact_path_token_match: "",
        specific_path_token_match: "",
        tag_overlap_count: "",
        keyword_overlap_count: "",
        specific_tag_overlap_count: "",
        specific_keyword_overlap_count: "",
        published_date: "",
      });
      continue;
    }

    category.selected_links.forEach((link, index) => {
      csvRows.push({
        category_url: category.canonical_url,
        category_name: category.category_name,
        category_id: category.category_id || "",
        rank: index + 1,
        path: link.path,
        title: link.title,
        grade: link.grade,
        overall_score: link.overall_score,
        relevance_score: link.relevance_score,
        selection_source: link.selection_source,
        exact_path_token_match: link.exact_path_token_match ? "yes" : "no",
        specific_path_token_match: link.specific_path_token_match ? "yes" : "no",
        tag_overlap_count: link.tag_overlap_count,
        keyword_overlap_count: link.keyword_overlap_count,
        specific_tag_overlap_count: link.specific_tag_overlap_count,
        specific_keyword_overlap_count: link.specific_keyword_overlap_count,
        published_date: link.published_date || "",
      });
    });
  }

  const reportMd = buildMarkdown({
    generatedAt,
    gradingFile: path.relative(path.resolve(__dirname, "../.."), gradingPath),
    categoriesFile: path.relative(path.resolve(__dirname, "../.."), categoriesPath),
    overridesFile: path.relative(path.resolve(__dirname, "../.."), overridesPath),
    categories: mappedCategories,
    warnings,
  });

  const templateOutput = buildRelatedArticlesTemplate(mappedCategories);

  ensureDir(outJsonPath);
  ensureDir(outCsvPath);
  ensureDir(outMdPath);
  ensureDir(outTemplatePath);

  fs.writeFileSync(outJsonPath, JSON.stringify(payload, null, 2));
  fs.writeFileSync(outCsvPath, `${toCsv(csvRows)}\n`);
  fs.writeFileSync(outMdPath, `${reportMd}\n`);
  fs.writeFileSync(outTemplatePath, `${templateOutput}\n`);

  console.log(`Saved JSON: ${outJsonPath}`);
  console.log(`Saved CSV: ${outCsvPath}`);
  console.log(`Saved report: ${outMdPath}`);
  console.log(`Saved template map: ${outTemplatePath}`);
}

main().catch((err) => {
  console.error(`Error: ${err.message}`);
  process.exit(1);
});
