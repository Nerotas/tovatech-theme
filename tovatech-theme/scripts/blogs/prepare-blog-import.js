const fs = require("fs");
const path = require("path");

const repoRoot = path.resolve(__dirname, "../../..");

const defaults = {
  xmlPath: path.join(repoRoot, "gitignorethis/blogs/WP-blog/tovatech.WordPress.2025-11-19.xml"),
  htmlDir: path.join(repoRoot, "gitignorethis/blogs/BigCommerceHTML"),
  imagesDir: path.join(repoRoot, "gitignorethis/wp-images"),
  outDir: path.join(repoRoot, "gitignorethis/blogs/migration"),
  processedDir: path.join(repoRoot, "gitignorethis/blogs/BigCommerceHTML-processed"),
  ignoreHtmlPath: path.join(repoRoot, "gitignorethis/blogs/migration/ignore-html.json"),
  cdnBase: "https://cdn11.bigcommerce.com/s-ladgb845w3/images/stencil/original/image-manager/",
  toUploadDir: path.join(repoRoot, "toUpload"),
  copyImages: true,
  stripWpComments: true,
  visibilityMode: "hidden", // hidden | missing | visible
};

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { ...defaults };

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--xml") {
      opts.xmlPath = args[i + 1];
      i += 1;
    } else if (arg === "--html-dir") {
      opts.htmlDir = args[i + 1];
      i += 1;
    } else if (arg === "--images-dir") {
      opts.imagesDir = args[i + 1];
      i += 1;
    } else if (arg === "--out-dir") {
      opts.outDir = args[i + 1];
      i += 1;
    } else if (arg === "--processed-dir") {
      opts.processedDir = args[i + 1];
      i += 1;
    } else if (arg === "--ignore-html") {
      opts.ignoreHtmlPath = args[i + 1];
      i += 1;
    } else if (arg === "--visibility") {
      const mode = args[i + 1];
      if (mode === "hidden" || mode === "missing" || mode === "visible") {
        opts.visibilityMode = mode;
      }
      i += 1;
    } else if (arg === "--cdn-base") {
      opts.cdnBase = args[i + 1];
      i += 1;
    } else if (arg === "--to-upload") {
      opts.toUploadDir = args[i + 1];
      i += 1;
    } else if (arg === "--no-copy") {
      opts.copyImages = false;
    } else if (arg === "--keep-wp-comments") {
      opts.stripWpComments = false;
    }
  }

  return opts;
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function stripCdata(value) {
  if (!value) return "";
  return value
    .replace(/^<!\[CDATA\[/, "")
    .replace(/\]\]>$/, "")
    .trim();
}

function decodeHtmlEntities(value) {
  if (!value) return "";
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function normalizeTitle(value) {
  const decoded = decodeHtmlEntities(value || "");
  return decoded.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function normalizeAscii(value) {
  return String(value || "")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[–—]/g, "-")
    .replace(/\u00a0/g, " ")
    .replace(/[^\x00-\x7F]/g, "")
    .trim();
}

function normalizeTag(value) {
  const decoded = decodeHtmlEntities(value || "");
  return normalizeAscii(decoded).replace(/\s+/g, " ").trim();
}

function stripTags(value) {
  return (value || "").replace(/<[^>]*>/g, "").trim();
}

function extractTagValue(block, tag) {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i");
  const match = block.match(re);
  if (!match) return "";
  return stripCdata(match[1] || "");
}

function parsePostMeta(block) {
  const meta = {};
  const metaRe = /<wp:postmeta>([\s\S]*?)<\/wp:postmeta>/g;
  let match;
  while ((match = metaRe.exec(block))) {
    const metaBlock = match[1];
    const key = extractTagValue(metaBlock, "wp:meta_key");
    const value = extractTagValue(metaBlock, "wp:meta_value");
    if (key) meta[key] = value;
  }
  return meta;
}

function parsePostTaxonomy(block) {
  const categories = [];
  const postTags = [];
  const seen = new Set();
  const catRe = /<category[^>]*domain="([^"]+)"[^>]*>([\s\S]*?)<\/category>/g;
  let match;
  while ((match = catRe.exec(block))) {
    const domain = match[1];
    const value = normalizeTag(stripCdata(match[2]));
    if (!value) continue;
    const key = value.toLowerCase();
    if (seen.has(`${domain}:${key}`)) continue;
    seen.add(`${domain}:${key}`);
    if (domain === "category") {
      categories.push(value);
    } else if (domain === "post_tag") {
      postTags.push(value);
    }
  }
  const combined = [];
  const combinedSeen = new Set();
  [...categories, ...postTags].forEach((tag) => {
    const key = tag.toLowerCase();
    if (combinedSeen.has(key)) return;
    combinedSeen.add(key);
    combined.push(tag);
  });
  return { categories, post_tags: postTags, combined };
}

function parseXmlPosts(xmlText) {
  const posts = [];
  const itemRe = /<item>([\s\S]*?)<\/item>/g;
  let match;
  while ((match = itemRe.exec(xmlText))) {
    const item = match[1];
    const status = extractTagValue(item, "wp:status");
    const postType = extractTagValue(item, "wp:post_type");
    if (status !== "publish" || postType !== "post") continue;

    const title = extractTagValue(item, "title");
    const link = extractTagValue(item, "link");
    const slug = extractTagValue(item, "wp:post_name");
    const postId = extractTagValue(item, "wp:post_id");
    const postDate = extractTagValue(item, "wp:post_date");
    const excerpt = extractTagValue(item, "excerpt:encoded");
    const meta = parsePostMeta(item);
    const taxonomy = parsePostTaxonomy(item);

    posts.push({
      post_id: postId,
      title,
      title_normalized: normalizeTitle(title),
      link,
      slug,
      slug_normalized: normalizeTitle(slug),
      post_date: postDate,
      excerpt,
      meta_description: meta._yoast_wpseo_metadesc || "",
      meta_keywords: meta._yoast_wpseo_metakeywords || "",
      meta_title: meta._yoast_wpseo_title || "",
      categories: taxonomy.categories,
      post_tags: taxonomy.post_tags,
      tag_keywords: taxonomy.combined,
    });
  }
  return posts;
}

function parseHtmlTitle(html) {
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (titleMatch) return stripTags(titleMatch[1]);
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (h1Match) return stripTags(h1Match[1]);
  return "";
}

function extractBody(html) {
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (bodyMatch) return bodyMatch[1].trim();
  return html.trim();
}

function stripWpComments(html) {
  return html.replace(/<!--\s*\/?wp:[\s\S]*?-->/g, "");
}

function stripLeadingH1(html) {
  return html.replace(/^\s*<h1\b[^>]*>[\s\S]*?<\/h1>\s*/i, "");
}

function collectImageUrls(html) {
  const urls = new Set();

  const attrRe = /(src|data-src|data-lazy-src|data-original|srcset|data-srcset)=["']([^"']+)["']/gi;
  let match;
  while ((match = attrRe.exec(html))) {
    const attr = match[1].toLowerCase();
    const value = match[2];
    if (!value) continue;
    if (attr.includes("srcset")) {
      value.split(",").forEach((entry) => {
        const part = entry.trim().split(/\s+/)[0];
        if (part) urls.add(part);
      });
    } else {
      urls.add(value.trim());
    }
  }

  const cssRe = /url\(([^)]+)\)/gi;
  while ((match = cssRe.exec(html))) {
    const raw = match[1].trim().replace(/^['"]|['"]$/g, "");
    if (raw) urls.add(raw);
  }

  return Array.from(urls);
}

function sanitizeUrl(url) {
  return url.split("#")[0];
}

function extractFilename(url) {
  try {
    const cleaned = sanitizeUrl(url).split("?")[0];
    if (cleaned.startsWith("data:")) return "";
    const parsed = cleaned.startsWith("http") ? new URL(cleaned) : null;
    const pathname = parsed ? parsed.pathname : cleaned;
    const name = path.basename(pathname);
    return decodeURIComponent(name);
  } catch (err) {
    return "";
  }
}

function isImageFilename(filename) {
  const ext = path.extname(filename || "").toLowerCase();
  return [".jpg", ".jpeg", ".png", ".gif", ".webp", ".bmp", ".svg", ".tif", ".tiff"].includes(ext);
}

function createImageIndex(imagesDir) {
  const entries = fs.readdirSync(imagesDir).filter((f) => !f.endsWith(":Zone.Identifier"));
  const byLower = new Map();
  entries.forEach((file) => {
    const lower = file.toLowerCase();
    if (!byLower.has(lower)) byLower.set(lower, []);
    byLower.get(lower).push(file);
  });
  return byLower;
}

function buildFilenameCandidates(filename) {
  const ext = path.extname(filename);
  const base = ext ? filename.slice(0, -ext.length) : filename;
  const candidates = [filename];

  const noSize = base.replace(/-\d+x\d+$/i, "");
  if (noSize !== base) candidates.push(`${noSize}${ext}`);

  const noScaled = base.replace(/-scaled$/i, "");
  if (noScaled !== base) candidates.push(`${noScaled}${ext}`);

  const noScaledSize = noScaled.replace(/-\d+x\d+$/i, "");
  if (noScaledSize !== noScaled) candidates.push(`${noScaledSize}${ext}`);

  const noTrailingNum = base.replace(/-\d+$/i, "");
  if (noTrailingNum !== base) candidates.push(`${noTrailingNum}${ext}`);

  return Array.from(new Set(candidates));
}

function findImageFile(filename, imageIndex) {
  const candidates = buildFilenameCandidates(filename);
  for (const name of candidates) {
    const matches = imageIndex.get(name.toLowerCase()) || [];
    if (matches.length) {
      return { actualName: matches[0], matchedFrom: name };
    }
  }
  return null;
}

function writeCsv(filePath, rows) {
  fs.writeFileSync(filePath, rows.join("\n"));
}

function loadIgnoreList(filePath) {
  if (!filePath) return new Set();
  const resolved = path.isAbsolute(filePath) ? filePath : path.resolve(process.cwd(), filePath);
  if (!fs.existsSync(resolved)) return new Set();
  const raw = fs.readFileSync(resolved, "utf8").trim();
  if (!raw) return new Set();
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.map((entry) => String(entry).trim()).filter(Boolean));
    }
  } catch (err) {
    // Fall through to line-based parsing
  }
  return new Set(
    raw
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
  );
}

function main() {
  const opts = parseArgs();

  ensureDir(opts.outDir);
  ensureDir(opts.processedDir);
  ensureDir(opts.toUploadDir);

  const ignoredHtmlFiles = loadIgnoreList(opts.ignoreHtmlPath);

  const xml = fs.readFileSync(opts.xmlPath, "utf8");
  const posts = parseXmlPosts(xml);

  const postsByTitle = new Map();
  const postsBySlug = new Map();
  posts.forEach((post) => {
    const titleKey = post.title_normalized;
    if (!postsByTitle.has(titleKey)) postsByTitle.set(titleKey, []);
    postsByTitle.get(titleKey).push(post);
    if (post.slug_normalized) postsBySlug.set(post.slug_normalized, post);
  });

  const htmlFiles = fs
    .readdirSync(opts.htmlDir)
    .filter((file) => file.toLowerCase().endsWith(".html") && !file.endsWith(":Zone.Identifier"))
    .filter((file) => !ignoredHtmlFiles.has(file));

  const imageIndex = createImageIndex(opts.imagesDir);
  const imageUsage = new Map();
  const imageMissing = [];
  const missingByHtml = new Map();
  const htmlEntries = [];
  const matchedPostIds = new Set();
  const ambiguousMatches = [];

  htmlFiles.forEach((fileName) => {
    const filePath = path.join(opts.htmlDir, fileName);
    const html = fs.readFileSync(filePath, "utf8");
    const title = parseHtmlTitle(html);
    const titleKey = normalizeTitle(title);
    const slugKey = normalizeTitle(fileName.replace(/\.html$/i, "").replace(/_/g, " "));

    let match = null;
    let matchMethod = "";
    const titleMatches = postsByTitle.get(titleKey) || [];
    if (titleMatches.length === 1) {
      match = titleMatches[0];
      matchMethod = "title";
    } else if (titleMatches.length > 1) {
      ambiguousMatches.push({
        file: fileName,
        title,
        candidates: titleMatches.map((p) => p.slug),
      });
    } else if (postsBySlug.has(slugKey)) {
      match = postsBySlug.get(slugKey);
      matchMethod = "slug";
    }

    let body = extractBody(html);
    if (opts.stripWpComments) body = stripWpComments(body);
    body = stripLeadingH1(body);

    const imageUrls = collectImageUrls(body);
    const replacements = new Map();
    const imagesForPost = [];

    imageUrls.forEach((url) => {
      if (!url || url.startsWith("data:")) return;
      const filename = extractFilename(url);
      if (!isImageFilename(filename)) return;
      if (!filename) return;
      const found = findImageFile(filename, imageIndex);
      if (!found) {
        const missingEntry = { url, filename, html: fileName, title, reason: "not_found" };
        imageMissing.push(missingEntry);
        if (!missingByHtml.has(fileName)) missingByHtml.set(fileName, []);
        missingByHtml.get(fileName).push(missingEntry);
        return;
      }
      const actualName = found.actualName;
      const localPath = path.join(opts.imagesDir, actualName);
      const cdnUrl = `${opts.cdnBase}${actualName}`;

      replacements.set(url, cdnUrl);
      imagesForPost.push({
        original_url: url,
        filename: actualName,
        matched_from: found.matchedFrom,
        local_path: localPath,
        cdn_url: cdnUrl,
      });

      if (!imageUsage.has(actualName)) {
        imageUsage.set(actualName, { filename: actualName, used_in: new Set(), urls: new Set() });
      }
      const usage = imageUsage.get(actualName);
      usage.used_in.add(fileName);
      usage.urls.add(url);

      if (opts.copyImages) {
        const destPath = path.join(opts.toUploadDir, actualName);
        if (!fs.existsSync(destPath)) {
          fs.copyFileSync(localPath, destPath);
        } else {
          const srcStat = fs.statSync(localPath);
          const destStat = fs.statSync(destPath);
          if (srcStat.size !== destStat.size) {
            console.log(`File conflict: ${actualName} differs in size; keeping existing copy.`);
          }
        }
      }
    });

    replacements.forEach((newUrl, oldUrl) => {
      body = body.split(oldUrl).join(newUrl);
    });

    const processedPath = path.join(opts.processedDir, fileName);
    fs.writeFileSync(processedPath, body);

    const entry = {
      html_file: fileName,
      title,
      match_method: matchMethod || "none",
      post_id: match ? match.post_id : "",
      slug: match ? match.slug : "",
      url: match ? match.link : "",
      post_date: match ? match.post_date : "",
      image_count: imagesForPost.length,
      missing_image_count: missingByHtml.has(fileName) ? missingByHtml.get(fileName).length : 0,
      has_missing_images: missingByHtml.has(fileName),
      processed_html: processedPath,
      images: imagesForPost,
    };
    htmlEntries.push(entry);
    if (match) matchedPostIds.add(match.post_id);
  });

  const unmatchedPosts = posts.filter((p) => !matchedPostIds.has(p.post_id));

  const contentPages = htmlEntries
    .filter((entry) => entry.post_id)
    .map((entry) => {
      const post = posts.find((p) => p.post_id === entry.post_id);
      const url = post && post.link ? post.link.replace(/^https?:\/\/[^/]+/i, "") : "";
      const metaDescription = (post.meta_description || post.excerpt || "").trim();
      const fallbackKeywords = Array.isArray(post.tag_keywords) ? post.tag_keywords.join(", ") : "";
      const metaKeywords = (post.meta_keywords || fallbackKeywords || "").trim();
      const metaTitleRaw = (post.meta_title || post.title || "").trim();
      const metaTitle = metaTitleRaw.includes("%%") ? post.title : metaTitleRaw;
      const isVisible =
        opts.visibilityMode === "visible"
          ? true
          : opts.visibilityMode === "missing"
            ? !entry.has_missing_images
            : false;

      return {
        type: "page",
        name: post.title,
        body: fs.readFileSync(entry.processed_html, "utf8"),
        is_visible: isVisible,
        url,
        meta_title: metaTitle || post.title,
        meta_description: metaDescription,
        meta_keywords: metaKeywords,
        source: {
          post_id: post.post_id,
          slug: post.slug,
          html_file: entry.html_file,
          original_url: post.link,
        },
      };
    });

  const manifestPath = path.join(opts.outDir, "blog-manifest.json");
  fs.writeFileSync(manifestPath, JSON.stringify(htmlEntries, null, 2));

  const pagesPath = path.join(opts.outDir, "content-pages.json");
  fs.writeFileSync(pagesPath, JSON.stringify(contentPages, null, 2));

  const imagesPath = path.join(opts.outDir, "images.json");
  const imageList = Array.from(imageUsage.values()).map((entry) => ({
    filename: entry.filename,
    used_in: Array.from(entry.used_in),
    urls: Array.from(entry.urls),
    cdn_url: `${opts.cdnBase}${entry.filename}`,
  }));
  fs.writeFileSync(imagesPath, JSON.stringify(imageList, null, 2));

  const missingPath = path.join(opts.outDir, "missing-images.json");
  fs.writeFileSync(missingPath, JSON.stringify(imageMissing, null, 2));

  const unmatchedPath = path.join(opts.outDir, "unmatched-posts.json");
  fs.writeFileSync(unmatchedPath, JSON.stringify(unmatchedPosts, null, 2));

  const ambiguousPath = path.join(opts.outDir, "ambiguous-matches.json");
  fs.writeFileSync(ambiguousPath, JSON.stringify(ambiguousMatches, null, 2));

  const csvRows = ["Post ID,Title,URL,HTML File,Match Method,Image Count"];
  htmlEntries.forEach((entry) => {
    csvRows.push(
      `${entry.post_id},"${entry.title.replace(/"/g, '""')}","${entry.url}","${entry.html_file}",${entry.match_method},${entry.image_count}`
    );
  });
  writeCsv(path.join(opts.outDir, "blog-manifest.csv"), csvRows);

  console.log(`Prepared ${htmlEntries.length} HTML files`);
  console.log(`Matched ${matchedPostIds.size} XML posts`);
  console.log(`Unmatched XML posts: ${unmatchedPosts.length}`);
  console.log(`Missing images: ${imageMissing.length}`);
  console.log(`Output: ${opts.outDir}`);
}

main();
