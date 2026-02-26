# Launch Gate Report

Date: 2026-02-26
Local Origin: `http://localhost:3000`
Hard Gate: **FAIL**

## Acceptance Criteria
| ID | Check | Measured | Status |
|---|---|---|---|
| C1 | Redirect coverage for changed URLs is 100% | 21/22 | FAIL |
| C2 | Redirect loops are zero | 0 | PASS |
| C3 | Redirect chains >1 hop are zero | 0 | PASS |
| C4 | Broken internal links on launch templates are zero | missing_link_summary | FAIL |
| C5 | Money pages with unintended noindex are zero | 0 | PASS |
| C6 | Canonical missing on indexable money pages is zero | 0 | PASS |
| C7 | In-scope blog parity gate passes | blog_slug:pass; wp_mismatch:47 | FAIL |

## Additional Checks
- Redirect validation overall pass: **yes**
- Money pages non-200 count: **0**

## Output Files
- Gate report: `reports/LAUNCH-GATE-2026-02-26.md`
- Gate JSON: `exports/launch-gate-2026-02-26.json`

