Apply feedback updates across this repo using `ProductFeedback/Feedback_CopyPaste.txt` as source-of-truth.

Run settings:
- Mode: `PROPOSE` or `APPLY` (I will specify)
- Run label: `<YYYY-MM-DD batch-name>`
- Scope: repo-wide
- Source file: `ProductFeedback/Feedback_CopyPaste.txt`
- Diff behavior: use `git diff -- <source>` by default to process only newly changed feedback blocks
- Full-scan override: only if I explicitly request it
- Strict behavior:
  - `PROPOSE`: non-strict, skip unresolved with reasons
  - `APPLY`: strict, apply only exact resolved matches

Execution rules:
1. Parse feedback and identify executable copy operations vs non-executable notes/suggestions.
2. Treat executable copy updates as deterministic exact-match operations only (find/replace/insert/delete).
3. Apply repo-wide targeting with safe excludes: `.git`, `node_modules`, built/minified/dist outputs, `reports/raw`, binary files.
4. Never auto-apply brainstorm notes/suggestions.
5. Route non-executable notes/suggestions into a `Discussion Todo` section.
6. In `PROPOSE` mode: do not edit files; provide proposed snippets/diffs with line references. Offer to make edits after proposal is done.
7. In `APPLY` mode: edit only exact matches; skip unresolved items with explicit reasons.
8. Preserve inline editorial markers unless explicitly instructed otherwise.
9. Append run details to `reports/content/FEEDBACK-APPLY-LOG.md`.

Output format:
1. Run Summary (mode, source, scope, diff/full-scan decision)
2. Executable Changes (proposed or applied)
3. Skipped Items (with reasons)
4. Discussion Todo
5. Report Updated (confirm log path)
6. Create `PROPOSE` report and offer to make these changes.

If no new source diff is detected in diff-only mode, return exactly:
`No new feedback changes detected.`
