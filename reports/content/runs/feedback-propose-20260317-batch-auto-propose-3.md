# FEEDBACK_UPDATE PROPOSE REPORT

## Run Summary
- Mode: `PROPOSE` (assumed; mode not explicitly provided)
- Run label: `2026-03-17 batch-auto-propose-3`
- Source: `ProductFeedback/Feedback_CopyPaste.txt`
- Scope: repo-wide with safe excludes (`.git`, `node_modules`, built/minified/dist outputs, `reports/raw`, binary files)
- Diff/full-scan decision: `diff-only` via `git diff -- ProductFeedback/Feedback_CopyPaste.txt`
- Changed feedback blocks processed: `2`

## Executable Changes (Proposed)
1. `xtratt-header-shift-20260317-001`
   - Op: `replace`
   - Source delta: line `1541`
   - File: `sandbox-for-page-builder/category-hero-headers/ultrasonic-cleaners/benchtop/elmasonic-xtra-tt.html:123`
   - Before: `Industrial Units for Continuous Operation`
   - After: `Industrial Units for Single Shift Operation`

2. `xtratt-feature-extra-power-20260317-001`
   - Op: `insert_before`
   - Source delta: line `1557`
   - File: `tovatech-theme/templates/components/category/elmasonic-xtra-tt.html:140`
   - Anchor: `<li>Sweep and Dynamic modes for uniform and boosted cleaning</li>`
   - Insert: `<li>Extra ultrasonic power for tough jobs</li>`

3. `xtratt-faq-body-20260317-001`
   - Op: `replace`
   - Source delta: line `1608`
   - File: `tovatech-theme/templates/components/category/elmasonic-xtra-tt.html:240`
   - Before: `Choose xtra TT when you need industrial benchtop durability, longer daily run time, and stronger process control for repeat cleaning cycles.`
   - After: `Choose xtra TT when you need industrial benchtop durability, longer daily run time, and higher intensity cleaning.`

4. `xtratt-faq-schema-20260317-001`
   - Op: `replace`
   - Source delta: line `1608`
   - File: `tovatech-theme/templates/components/category/elmasonic-xtra-tt.html:267`
   - Before: `Choose xtra TT when you need industrial benchtop durability, longer daily run time, and stronger process control for repeat cleaning cycles.`
   - After: `Choose xtra TT when you need industrial benchtop durability, longer daily run time, and higher intensity cleaning.`

5. `cleaner-intro-phrase-20260317-001`
   - Op: `replace`
   - Source delta: line `1631`
   - File: `sandbox-for-page-builder/category-hero-headers/ultrasonic-cleaning-solutions.html:141`
   - Before: `Just as the ultrasonic cleaner you use does not restrict which solution you use, your choices are based on what you're cleaning and the type of contaminants being removed.`
   - After: `Your choice is based on what you're cleaning and the type of contaminants being removed.`

6. `cleaner-opt-intro-20260317-001`
   - Op: `insert_after`
   - Source delta: line `1740`
   - File: `tovatech-theme/templates/components/category/cleaner-solutions.html:556`
   - Anchor: `<h2>Optimizing Ultrasonic Cleaner Solution Use</h2>`
   - Insert: `<p>Manufacturers provide detailed instructions on the ultrasonic cleaner solution use.  Here are some examples:</p>`

7. `cleaner-opt-dilution-20260317-001`
   - Op: `replace`
   - Source delta: line `1741`
   - File: `tovatech-theme/templates/components/category/cleaner-solutions.html:560`
   - Before: `Follow the manufacturer’s recommended percentage (e.g., 5–10%) for efficacy and cost control.`
   - After: `Always follow the manufacturer's specified dilution recommendation (such as diluting to 5 to 10 percent with water) for optimal cleaning performance and cost-effectiveness.  Increasing the concentration does not typically improve cleaning.`

8. `cleaner-opt-degassing-20260317-001`
   - Op: `replace`
   - Source delta: line `1742`
   - File: `tovatech-theme/templates/components/category/cleaner-solutions.html:564`
   - Before: `Fresh baths hold air that inhibits cleaning; use degas/dynamic mode or run unloaded until bubbling stops.`
   - After: `Fresh cleaning solutions contain trapped air that inhibits the cleaning action.  Remove it by activating your unit’s degas mode (if so equipped).  Otherwise operate the unit without a load for about 20 minutes.`

9. `cleaner-opt-temperature-20260317-001`
   - Op: `replace`
   - Source delta: line `1743`
   - File: `tovatech-theme/templates/components/category/cleaner-solutions.html:568`
   - Before: `Run at the specified temperature; heaters speed warm-up and improve cavitation efficiency.`
   - After: `Using the liquid at the specified temperature is crucial as it enhances the cleaning power of the solution. Ultrasonic cleaners equipped with heaters shorten times needed to bring solutions to the recommended temperature.`

10. `cleaner-opt-acid-safety-20260317-001`
    - Op: `replace`
    - Source delta: line `1744`
    - File: `tovatech-theme/templates/components/category/cleaner-solutions.html:572`
    - Before: `For strong acids, use an acid-resistant insert placed in a water/surfactant bath to protect the stainless tank.`
    - After: `If strongly acidic solutions are used, the stainless-steel tank must be protected by using an acid-resistant tub insert sized for the unit you are using. The tank should contain tap water and a surfactant such as a few drops of liquid dishwashing detergent. Ultrasonic energy passes through the insert walls to act on parts.`

11. `cleaner-opt-sds-20260317-001`
    - Op: `replace`
    - Source delta: line `1745`
    - File: `tovatech-theme/templates/components/category/cleaner-solutions.html:576`
    - Before: `Review Safety Data Sheets for chemistry, handling, and disposal guidance.`
    - After: `Safety Data Sheets (SDS) detail the chemistry, safe handling, and proper disposal procedures for the ultrasonic cleaner solution.`

12. `cleaner-opt-economy-20260317-001`
    - Op: `replace`
    - Source delta: line `1746`
    - File: `tovatech-theme/templates/components/category/cleaner-solutions.html:580`
    - Before: `Skim demulsified oils, filter when possible, and follow tips for extending bath life to maximize solution value.`
    - After: `As noted above contaminants removed during cleaning remain in the solution or fall to the bottom of the cleaning tank. To get the most out of your cleaning solution investment see our tips on Extending Cleaning Solution Performance.`

## Skipped Items (with reasons)
1. `cleaner-app-chooser-20260317-001`
   - Source delta lines `1632-1646` (application chooser copy block)
   - Skipped in PROPOSE because no exact legacy block match exists in current scoped targets (content structure already refactored).

2. `cleaner-app-heading-20260317-001`
   - Source delta lines `1633-1634` (`Ultrasonic Cleaning Solutions and Applications` + lead paragraph)
   - Skipped in PROPOSE because equivalent block is already present in `tovatech-theme/templates/components/category/cleaner-solutions.html`.

3. `cleaner-app-duplicate-remove-20260317-001`
   - Source delta lines `1735-1736` (duplicate heading/lead removal)
   - Skipped in PROPOSE because duplicate block is already absent in current scoped targets.

## Discussion Todo
- `ProductFeedback/Feedback_CopyPaste.txt:1632`
  - `Do we need both?`
  - Classification: non-executable note/suggestion (not auto-applied).

## Report Updated
- Markdown log append target: `reports/content/FEEDBACK-APPLY-LOG.md`
- JSON run artifact: `reports/content/runs/feedback-run-20260317-191754-560.json`

Apply these proposed changes now?
