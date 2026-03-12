#!/usr/bin/env node
/**
 * scripts/create_issues_from_csv.js
 *
 * Usage:
 *   # install deps first:
 *   npm ci
 *
 *   # dry run
 *   node scripts/create_issues_from_csv.js tovatech-top50-problems.csv --dry-run
 *
 *   # real run (ensure GITHUB_TOKEN env var is set and belongs to a user with issue-create rights)
 *   export GITHUB_TOKEN="ghp_..."   # do NOT paste token into chat
 *   export GITHUB_REPO="nerotas-tovatech/tovatech-theme"   # optional if different
 *   node scripts/create_issues_from_csv.js tovatech-top50-problems.csv
 *
 * Notes:
 *  - CSV must contain header with columns: path,issue_type,severity,notes,evidence_file
 *  - Colors chosen for labels (can be adjusted)
 */

const fs = require('fs');
const path = require('path');
const { Octokit } = require('@octokit/rest');
const parse = require('csv-parse/lib/sync');

function usageAndExit() {
  console.error('Usage: node scripts/create_issues_from_csv.js <csv-file> [--dry-run]');
  process.exit(2);
}

if (process.argv.length < 3) usageAndExit();

const csvPath = process.argv[2];
const dryRun = process.argv.includes('--dry-run');

if (!fs.existsSync(csvPath)) {
  console.error('CSV not found:', csvPath);
  process.exit(3);
}

const token = process.env.GITHUB_TOKEN;
if (!token && !dryRun) {
  console.error('GITHUB_TOKEN not set. Export your PAT with repo scope as GITHUB_TOKEN before running.');
  process.exit(4);
}

const repoArg = process.env.GITHUB_REPO || 'nerotas-tovatech/tovatech-theme';
const [owner, repo] = repoArg.split('/');
if (!owner || !repo) {
  console.error('GITHUB_REPO must be "owner/repo" (or leave unset to use default). Got:', repoArg);
  process.exit(5);
}

const octokit = token ? new Octokit({ auth: token }) : null;

function sanitizeLabel(s) {
  if (!s) return 'unknown';
  let lab = String(s).toLowerCase().trim();
  // keep alphanum, dash, underscore, colon
  lab = lab.replace(/[^a-z0-9\-\_:\.\/ ]/g, '-');
  lab = lab.replace(/\s+/g, '-');
  // limit length
  return lab.slice(0, 50);
}

async function ensureLabelExists(name, color = 'ededed', description = '') {
  if (dryRun) {
    console.log(`[dry-run] ensure label: ${name} color=${color}`);
    return;
  }
  try {
    // get label - will throw if not exist
    await octokit.rest.issues.getLabel({ owner, repo, name });
    // exists
    return;
  } catch (err) {
    // create it
    try {
      await octokit.rest.issues.createLabel({
        owner,
        repo,
        name,
        color,
        description,
      });
      console.log('Created label:', name);
    } catch (createErr) {
      // If label exists (race) ignore; otherwise log
      if (createErr.status === 422 && createErr.message && createErr.message.includes('already_exists')) {
        // nothing
      } else {
        console.error('Failed creating label', name, createErr.message || createErr);
      }
    }
  }
}

function buildBody(row) {
  const pathVal = row.path || '';
  const issueType = row.issue_type || '';
  const severity = row.severity || '';
  const notes = row.notes || '';
  const evidence = row.evidence_file || '';
  return `**Problem:** ${issueType}
**Location / Path:** \`${pathVal}\`
**Severity:** ${severity}

**Notes / Suggested fix**
${notes}

**Evidence / Where to look**
${evidence}

---

Please:
- Add a short PR implementing the suggested fix (or propose an alternative).
- Include QA checklist: visual check, structured-data validation (Rich Results Test), and run the findability gate if applicable.

*Automated note: created by scripts/create_issues_from_csv.js*`;
}

function pickLabelColors() {
  return {
    'priority:high': 'ff0000',
    'priority:medium': 'ffa500',
    'priority:low': '00aaff',
    'area:templates': '6f42c1',
    'area:content': '0366d6',
    'type:duplicate': 'b60205',
    'type:seo': '0e8a16',
    'type:accessibility': 'fbca04'
  };
}

async function createIssue(title, body, labels) {
  if (dryRun) {
    console.log('DRY RUN: Create issue:', title);
    console.log('Labels:', labels.join(', '));
    // print truncated body
    console.log(body.split('\n').slice(0,8).join('\n') + '\n...');
    return;
  }
  try {
    const res = await octokit.rest.issues.create({
      owner,
      repo,
      title,
      body,
      labels,
    });
    console.log('Created issue:', res.data.number, title);
  } catch (err) {
    console.error('Failed creating issue:', title, err && err.message ? err.message : err);
  }
}

(async function main() {
  const text = fs.readFileSync(csvPath, 'utf8');
  const records = parse(text, { columns: true, skip_empty_lines: true });
  console.log('Rows in CSV:', records.length);
  const colors = pickLabelColors();

  for (const row of records) {
    // basic row validation
    if (!row.path && !row.issue_type) continue;

    const pathVal = (row.path || '').trim();
    const issueType = (row.issue_type || 'Issue').trim();
    const severity = ((row.severity || 'Medium').trim() || 'Medium');
    const notes = (row.notes || '').trim();
    const evidence = (row.evidence_file || '').trim();

    // labels
    const priorityLabel = `priority:${severity.toLowerCase()}`;
    const typeRoot = (issueType.split(/\s+/)[0] || 'seo').toLowerCase();
    const typeLabel = `type:${sanitizeLabel(typeRoot)}`;
    const areaLabel = pathVal.includes('templates/') || pathVal.endsWith('.html') ? 'area:templates' : 'area:content';

    const labels = [priorityLabel, typeLabel, areaLabel];

    // Ensure labels exist
    for (const lab of labels) {
      const lower = lab.toLowerCase();
      const color = colors[lower] || 'ededed';
      await ensureLabelExists(lab, color, `Auto-generated label ${lab}`);
    }

    // build title and body
    const title = `[${severity.toUpperCase()}] ${issueType} on ${pathVal || '(unknown path)'}`;
    const body = buildBody({ path: pathVal, issue_type: issueType, severity, notes, evidence });

    // create issue
    await createIssue(title, body, labels);

    // small delay to be polite with API
    await new Promise(r => setTimeout(r, 250));
  }

  console.log('Done.');
})();