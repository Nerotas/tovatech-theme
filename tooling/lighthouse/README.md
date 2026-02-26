# Lighthouse Tooling

## Install local Chrome binary (outside theme bundle)

```bash
npm run perf:chrome:install
```

Chrome will be downloaded under:

`gitignorethis/lighthouse/chrome`

## Run 4-way landing-page performance comparison

```bash
npm run perf:landing:compare
```

This writes JSON reports to:

`reports/lighthouse-raw/`

Chrome user profiles are kept outside the theme bundle under:

`gitignorethis/lighthouse/profiles/`

## Optional: override Chrome path

```bash
CHROME_PATH=/abs/path/to/chrome npm run perf:landing:compare
```
