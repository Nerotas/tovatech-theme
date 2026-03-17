# Reusable Codex Command For Feedback Updates

Copy/paste one of the command lines below into chat when you are ready.

## 1) Safe preview (no file edits)

`FEEDBACK_UPDATE MODE=PROPOSE RUN_LABEL="YYYY-MM-DD short-batch-name" SOURCE="ProductFeedback/Feedback_CopyPaste.txt" DIFF_ONLY=ON STRICT=OFF SCOPE=repo`

## 2) Apply approved executable changes

`FEEDBACK_UPDATE MODE=APPLY RUN_LABEL="YYYY-MM-DD short-batch-name" SOURCE="ProductFeedback/Feedback_CopyPaste.txt" DIFF_ONLY=ON STRICT=ON SCOPE=repo`

## Optional full scan (ignore git diff)

`FEEDBACK_UPDATE MODE=PROPOSE RUN_LABEL="YYYY-MM-DD full-scan" SOURCE="ProductFeedback/Feedback_CopyPaste.txt" FULL_SCAN=ON STRICT=OFF SCOPE=repo`

---

## Required execution rules for Codex

When I paste a `FEEDBACK_UPDATE ...` command, execute this workflow exactly:

1. Parse `ProductFeedback/Feedback_CopyPaste.txt` as source-of-truth.
2. Use `git diff -- <SOURCE>` when `DIFF_ONLY=ON` to process only newly changed feedback blocks.
3. Treat executable copy changes as deterministic exact-match operations only.
4. Allow operations across repo scope (`SCOPE=repo`) with safe excludes (`.git`, `node_modules`, minified/dist outputs, `reports/raw`, binary files).
5. Apply only approved executable items.
6. Do not auto-apply brainstorm notes/suggestions.
7. Route non-executable notes/suggestions into a todo report section for review.
8. In `MODE=PROPOSE`, do not edit target files; output proposed diffs/snippets with line references.
9. In `MODE=APPLY`, edit only resolved exact matches; skip unresolved items with explicit reasons.
10. Append a run entry to `reports/content/FEEDBACK-APPLY-LOG.md` including:
- run label/date
- source file
- diff-only vs full-scan decision
- targeted files/pages
- applied/proposed/skipped counts
- skip reasons
- todo notes extracted from feedback

## Output format expected from Codex

1. `Run Summary` (mode, source, scope, diff/full)
2. `Executable Changes` (applied or proposed)
3. `Skipped Items` (with reasons)
4. `Discussion Todo` (notes/suggestions not auto-applied)
5. `Report Updated` (confirm log path)

## Guardrails

- No fuzzy/semantic rewrites in apply path.
- No silent edits outside targeted matches.
- Preserve existing inline editorial markers unless an executable instruction explicitly changes them.
- If no new diff is detected in `DIFF_ONLY=ON`, return: `No new feedback changes detected.`
