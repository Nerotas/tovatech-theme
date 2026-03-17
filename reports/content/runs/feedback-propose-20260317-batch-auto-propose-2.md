# FEEDBACK_UPDATE PROPOSE REPORT

## Run Summary
- Mode: `PROPOSE` (assumed; mode not explicitly provided)
- Run label: `2026-03-17 batch-auto-propose-2`
- Source: `ProductFeedback/Feedback_CopyPaste.txt`
- Scope: repo-wide with safe excludes (`.git`, `node_modules`, built/minified/dist outputs, `reports/raw`, binary files)
- Diff/full-scan decision: `diff-only` via `git diff -- ProductFeedback/Feedback_CopyPaste.txt`
- Changed feedback blocks processed: `3`

## Executable Changes (Proposed)
1. `sieve-heading-20260317-001`
   - Op: `replace`
   - Source delta: line `808`
   - File: `tovatech-theme/templates/components/category/elmasonic-sieve-cleaning.html:1`
   - Before: `Elmasonic Easy R: Ultrasonic Sieve Cleaning Solutions`
   - After: `Ultrasonic Sieve Cleaning Solutions`

2. `lipo-hero-lead-20260317-001`
   - Op: `replace`
   - Source delta: line `1477`
   - File: `sandbox-for-page-builder/category-hero-headers/ultrasonic-cleaners/kits/liposomal-vitamin-c.html:124`
   - Before: `DIY liposomal vitamin C mixing in beakers with matched ultrasonic cleaners.`
   - After: `Prepare liposomal vitamin C in beakers with matched ultrasonic cleaners.`

3. `lipo-p30se-copy-20260317-001`
   - Op: `replace`
   - Source delta: line `1510`
   - File: `tovatech-theme/templates/components/category/ultrasonic-cleaners/liposomal-kits.html:72`
   - Before: `High power kit for efficient encapsulation.`
   - After: `High power kit to maximize encapsulation efficiency.`

4. `kits-p30se-copy-20260317-001`
   - Op: `replace`
   - Source delta: line `1510`
   - File: `tovatech-theme/templates/components/category/ultrasonic-cleaners/kits.html:117`
   - Before: `High power kit for efficient encapsulation.`
   - After: `High power kit to maximize encapsulation efficiency.`

5. `lipo-process-step1-20260317-001`
   - Op: `replace`
   - Source delta: line `1524`
   - File: `tovatech-theme/templates/components/category/ultrasonic-cleaners/liposomal-kits.html:106`
   - Before: `Fill beakers to the target volume and secure the lids.`
   - After: `Fill beakers to the target volume and cover.`

6. `lipo-process-step3-20260317-001`
   - Op: `replace`
   - Source delta: line `1528`
   - File: `tovatech-theme/templates/components/category/ultrasonic-cleaners/liposomal-kits.html:114`
   - Before: `Process the batch, then cool and transfer to storage.`
   - After: `Process the batch, then transfer to storage.`

7. `lipo-faq-size-20260317-001`
   - Op: `replace`
   - Source delta: line `1534`
   - File: `tovatech-theme/templates/components/category/ultrasonic-cleaners/liposomal-kits.html:132`
   - Before: `Select based on target batch size: EP10 kits support smaller batches, while EP30 and P30SE kits support larger-volume production.`
   - After: `Select based on target batch size: EP10 kits support smaller batches, while EP30 and P30SE kits support larger-volume production. P30SE offers higher power to maximize encapsulation efficiency.`

8. `lipo-faq-size-schema-20260317-001`
   - Op: `replace`
   - Source delta: line `1534`
   - File: `tovatech-theme/templates/components/category/ultrasonic-cleaners/liposomal-kits.html:152`
   - Before: `Select based on target batch size: EP10 kits support smaller batches, while EP30 and P30SE kits support larger-volume production.`
   - After: `Select based on target batch size: EP10 kits support smaller batches, while EP30 and P30SE kits support larger-volume production. P30SE offers higher power to maximize encapsulation efficiency.`

## Skipped Items (with reasons)
1. `sieve-subheading-20260317-001`
   - Source delta line `809`: `Elmasonic Sieve Cleaners -> Elmasonic Easy R Sieve Cleaners`
   - Skipped in PROPOSE because exact old phrase has multiple repo matches and no unambiguous deterministic single target from the diff block.

2. `sieve-srh-block-20260317-001`
   - Source delta lines `823-832` (insert block)
   - Skipped because equivalent SRH 4/200 block is already present in `tovatech-theme/templates/components/category/elmasonic-sieve-cleaning.html`.

3. `sieve-placeholder-delete-20260317-001`
   - Source delta line `848`: `NEEDED HERE, KF&B FOR SRH 4/200`
   - Skipped because exact placeholder text is already absent from scoped repo targets.

4. `lipo-biotech-chip-20260317-001`
   - Source delta line `1479`: `* biotechLiposomal -> * biotechLiposomal encapsulation`
   - Skipped because no exact deterministic source-text match exists in target files (HTML chip markup differs from source plain-text token format).

## Discussion Todo
- `ProductFeedback/Feedback_CopyPaste.txt:1418`
  - `I suggest changing the order of the images. Put the HCS 200 first since it sells the most. The SharperTek professional system should be last.`
  - Classification: non-executable suggestion (not auto-applied).
  - Note: current lineup already has `HCS 200` first and `Sharpertek Professional` last.

## Report Updated
- Markdown log append target: `reports/content/FEEDBACK-APPLY-LOG.md`
- JSON run artifact: `reports/content/runs/feedback-run-20260317-183449-748.json`
