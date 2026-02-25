#!/usr/bin/env node
/* eslint-disable no-console */
const fs = require('fs');
const path = require('path');
const http = require('http');
const https = require('https');

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith('--')) continue;
    const key = token.slice(2);
    const next = argv[i + 1];
    if (!next || next.startsWith('--')) {
      args[key] = true;
      continue;
    }
    args[key] = next;
    i += 1;
  }
  return args;
}

function toInt(value, fallback) {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function csvEscape(value) {
  const text = value == null ? '' : String(value);
  return `"${text.replace(/"/g, '""')}"`;
}

function toCsv(rows) {
  return rows.map((row) => row.map(csvEscape).join(',')).join('\n');
}

function isHttpProtocol(urlObj) {
  return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
}

function normalizeUrl(urlObj) {
  const cloned = new URL(urlObj.toString());
  cloned.hash = '';
  if ((cloned.protocol === 'http:' && cloned.port === '80') || (cloned.protocol === 'https:' && cloned.port === '443')) {
    cloned.port = '';
  }
  return cloned.toString();
}

function looksLikeHtmlPath(pathname) {
  const lowered = pathname.toLowerCase();
  if (lowered.endsWith('.html') || lowered.endsWith('.htm')) return true;
  const fileName = lowered.split('/').pop() || '';
  if (!fileName.includes('.')) return true;
  return false;
}

const NON_HTML_EXTENSIONS = new Set([
  '.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg', '.avif', '.ico', '.bmp', '.tif', '.tiff',
  '.pdf', '.zip', '.rar', '.7z', '.csv', '.xml', '.txt', '.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx',
  '.css', '.js', '.mjs', '.map', '.json', '.woff', '.woff2', '.ttf', '.eot', '.otf', '.mp4', '.webm', '.mov',
  '.mp3', '.wav', '.m4a',
]);

function getExtension(pathname) {
  const base = pathname.split('/').pop() || '';
  const dot = base.lastIndexOf('.');
  return dot >= 0 ? base.slice(dot).toLowerCase() : '';
}

function shouldCrawlPage(urlObj, startOrigin) {
  if (urlObj.origin !== startOrigin) return false;
  const ext = getExtension(urlObj.pathname);
  if (!ext) return true;
  if (ext === '.html' || ext === '.htm') return true;
  return !NON_HTML_EXTENSIONS.has(ext);
}

function extractLinks(html) {
  const links = [];
  const re = /<a\b[^>]*?\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi;
  let match = re.exec(html);
  while (match) {
    links.push(match[1] || match[2] || match[3] || '');
    match = re.exec(html);
  }
  return links;
}

function isTemplateTokenHref(href) {
  if (!href) return false;
  return /%%[^%]+%%/.test(href) || href.includes('{{') || href.includes('}}');
}

function requestUrl(urlString, options = {}) {
  const {
    method = 'GET',
    timeoutMs = 15000,
    maxRedirects = 5,
  } = options;

  return new Promise((resolve) => {
    const visit = (target, redirectsLeft) => {
      let urlObj;
      try {
        urlObj = new URL(target);
      } catch (error) {
        resolve({
          ok: false,
          statusCode: 0,
          finalUrl: target,
          contentType: '',
          body: '',
          error: `Invalid URL: ${target}`,
        });
        return;
      }

      const lib = urlObj.protocol === 'https:' ? https : http;
      const req = lib.request(
        urlObj,
        {
          method,
          headers: {
            'user-agent': 'TovatechLinkChecker/1.0',
            accept: 'text/html,*/*;q=0.9',
            'accept-encoding': 'identity',
          },
        },
        (res) => {
          const statusCode = res.statusCode || 0;
          const location = res.headers.location;
          const contentType = String(res.headers['content-type'] || '');

          if ([301, 302, 303, 307, 308].includes(statusCode) && location) {
            if (redirectsLeft <= 0) {
              resolve({
                ok: false,
                statusCode,
                finalUrl: target,
                contentType,
                body: '',
                error: 'Too many redirects',
              });
              res.resume();
              return;
            }
            let nextUrl;
            try {
              nextUrl = new URL(location, urlObj).toString();
            } catch (error) {
              resolve({
                ok: false,
                statusCode,
                finalUrl: target,
                contentType,
                body: '',
                error: `Bad redirect URL: ${location}`,
              });
              res.resume();
              return;
            }
            res.resume();
            visit(nextUrl, redirectsLeft - 1);
            return;
          }

          if (method === 'HEAD') {
            resolve({
              ok: statusCode >= 200 && statusCode < 400,
              statusCode,
              finalUrl: target,
              contentType,
              body: '',
              error: '',
            });
            res.resume();
            return;
          }

          const chunks = [];
          let size = 0;
          const maxSize = 8 * 1024 * 1024;
          res.on('data', (chunk) => {
            size += chunk.length;
            if (size <= maxSize) chunks.push(chunk);
          });
          res.on('end', () => {
            const body = Buffer.concat(chunks).toString('utf8');
            resolve({
              ok: statusCode >= 200 && statusCode < 400,
              statusCode,
              finalUrl: target,
              contentType,
              body,
              error: '',
            });
          });
        },
      );

      req.setTimeout(timeoutMs, () => {
        req.destroy(new Error(`Timeout after ${timeoutMs}ms`));
      });

      req.on('error', (error) => {
        resolve({
          ok: false,
          statusCode: 0,
          finalUrl: target,
          contentType: '',
          body: '',
          error: error.message,
        });
      });

      req.end();
    };

    visit(urlString, maxRedirects);
  });
}

async function runWithConcurrency(items, limit, worker) {
  const results = new Array(items.length);
  let cursor = 0;

  async function runner() {
    while (true) {
      const index = cursor;
      cursor += 1;
      if (index >= items.length) return;
      // eslint-disable-next-line no-await-in-loop
      results[index] = await worker(items[index], index);
    }
  }

  const workers = [];
  for (let i = 0; i < Math.max(1, limit); i += 1) {
    workers.push(runner());
  }
  await Promise.all(workers);
  return results;
}

async function main() {
  const args = parseArgs(process.argv);
  const start = args.start || args.url || 'https://tovatech.com/';
  const maxPages = toInt(args['max-pages'], 400);
  const timeoutMs = toInt(args['timeout-ms'], 15000);
  const checkExternal = String(args['check-external'] || 'false').toLowerCase() === 'true';
  const concurrency = toInt(args.concurrency, 8);
  const outputBase = args.output || path.join('tovatech-theme', 'exports', 'link-check-report');

  let startUrl;
  try {
    startUrl = new URL(start);
  } catch (error) {
    console.error(`Invalid --start URL: ${start}`);
    process.exit(1);
  }
  if (!isHttpProtocol(startUrl)) {
    console.error(`Unsupported protocol in --start URL: ${startUrl.protocol}`);
    process.exit(1);
  }

  const startOrigin = startUrl.origin;
  const queue = [normalizeUrl(startUrl)];
  const queued = new Set(queue);
  const seenPages = new Set();
  const pageStatus = new Map();
  const occurrences = [];
  const uniqueTargets = new Map();

  console.log(`Starting crawl at ${startOrigin}`);
  console.log(`Max pages: ${maxPages} | Check external: ${checkExternal}`);

  while (queue.length > 0 && seenPages.size < maxPages) {
    const pageUrl = queue.shift();
    queued.delete(pageUrl);
    if (seenPages.has(pageUrl)) continue;
    seenPages.add(pageUrl);

    // eslint-disable-next-line no-await-in-loop
    const res = await requestUrl(pageUrl, { method: 'GET', timeoutMs });
    pageStatus.set(pageUrl, res);

    const contentType = (res.contentType || '').toLowerCase();
    const looksHtml = contentType.includes('text/html') || looksLikeHtmlPath(new URL(pageUrl).pathname);
    if (!res.ok || !looksHtml || !res.body) continue;

    const links = extractLinks(res.body);
    links.forEach((href) => {
      const trimmed = href.trim();
      if (!trimmed) return;
      if (trimmed.startsWith('#')) return;
      if (trimmed.startsWith('mailto:') || trimmed.startsWith('tel:') || trimmed.startsWith('javascript:')) return;
      if (isTemplateTokenHref(trimmed)) return;

      let targetUrl;
      try {
        targetUrl = new URL(trimmed, pageUrl);
      } catch (error) {
        occurrences.push({
          source: pageUrl,
          href: trimmed,
          target: '',
          targetKey: '',
          external: false,
          parseError: `Invalid URL in href: ${trimmed}`,
        });
        return;
      }
      if (!isHttpProtocol(targetUrl)) return;

      const targetKey = normalizeUrl(targetUrl);
      const external = targetUrl.origin !== startOrigin;
      occurrences.push({
        source: pageUrl,
        href: trimmed,
        target: targetUrl.toString(),
        targetKey,
        external,
        parseError: '',
      });

      if (!uniqueTargets.has(targetKey)) {
        uniqueTargets.set(targetKey, { external });
      }

      if (!external && shouldCrawlPage(targetUrl, startOrigin) && !seenPages.has(targetKey) && !queued.has(targetKey) && seenPages.size + queue.length < maxPages) {
        queue.push(targetKey);
        queued.add(targetKey);
      }
    });

    if (seenPages.size % 25 === 0) {
      console.log(`Crawled pages: ${seenPages.size} | Queue: ${queue.length} | Unique links: ${uniqueTargets.size}`);
    }
  }

  const targetsNeedingValidation = [...uniqueTargets.keys()].filter((target) => !pageStatus.has(target));
  const targetsToCheck = targetsNeedingValidation.filter((target) => {
    const info = uniqueTargets.get(target);
    if (!info) return false;
    if (info.external && !checkExternal) return false;
    return true;
  });

  console.log(`Crawl complete. Pages crawled: ${seenPages.size}`);
  console.log(`Unique targets found: ${uniqueTargets.size}`);
  console.log(`Targets to validate directly: ${targetsToCheck.length}`);

  const checked = await runWithConcurrency(targetsToCheck, concurrency, async (target) => {
    const res = await requestUrl(target, { method: 'HEAD', timeoutMs });
    if (!res.ok && [400, 403, 405, 500, 501].includes(res.statusCode)) {
      return requestUrl(target, { method: 'GET', timeoutMs });
    }
    return res;
  });

  checked.forEach((result, index) => {
    const target = targetsToCheck[index];
    pageStatus.set(target, result);
  });

  const reportRows = [];
  const brokenRows = [];
  let brokenCount = 0;

  occurrences.forEach((item) => {
    let statusCode = '';
    let ok = '';
    let reason = '';
    let finalUrl = '';

    if (item.parseError) {
      statusCode = 'INVALID';
      ok = 'false';
      reason = item.parseError;
    } else if (item.external && !checkExternal) {
      statusCode = 'SKIPPED_EXTERNAL';
      ok = 'skipped';
      reason = 'External link skipped';
    } else {
      const status = pageStatus.get(item.targetKey);
      if (!status) {
        statusCode = 'NOT_CHECKED';
        ok = 'false';
        reason = 'Not checked';
      } else {
        statusCode = status.statusCode || 0;
        ok = status.ok ? 'true' : 'false';
        reason = status.error || '';
        finalUrl = status.finalUrl || item.targetKey;
      }
    }

    const row = [
      item.source,
      item.href,
      item.target || item.targetKey,
      String(statusCode),
      ok,
      reason,
      finalUrl,
    ];
    reportRows.push(row);

    if (ok === 'false') {
      brokenRows.push(row);
      brokenCount += 1;
    }
  });

  const outputDir = path.dirname(outputBase);
  ensureDir(outputDir);
  const allCsvPath = `${outputBase}.all.csv`;
  const brokenCsvPath = `${outputBase}.broken.csv`;
  const summaryPath = `${outputBase}.summary.json`;

  const headers = ['source_page', 'href', 'resolved_target', 'status_code', 'ok', 'reason', 'final_url'];
  fs.writeFileSync(allCsvPath, `${toCsv([headers, ...reportRows])}\n`, 'utf8');
  fs.writeFileSync(brokenCsvPath, `${toCsv([headers, ...brokenRows])}\n`, 'utf8');

  const summary = {
    start: startUrl.toString(),
    startOrigin,
    crawledPages: seenPages.size,
    uniqueTargets: uniqueTargets.size,
    occurrences: occurrences.length,
    brokenLinks: brokenCount,
    externalChecked: checkExternal,
    maxPages,
    timeoutMs,
    generatedAt: new Date().toISOString(),
    output: {
      allCsv: allCsvPath,
      brokenCsv: brokenCsvPath,
    },
  };
  fs.writeFileSync(summaryPath, `${JSON.stringify(summary, null, 2)}\n`, 'utf8');

  console.log('');
  console.log('Link check complete');
  console.log(`Broken links: ${brokenCount}`);
  console.log(`All links report:    ${allCsvPath}`);
  console.log(`Broken links report: ${brokenCsvPath}`);
  console.log(`Summary:             ${summaryPath}`);

  if (brokenCount > 0) process.exitCode = 2;
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
