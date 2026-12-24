# Beetroot BD — বিটরুট

Offline, bilingual (English / বাংলা) field guide to beetroot — বিট/বিটরুট, *Beta vulgaris* — in Bangladesh. Built as MUSE Project Factory run **#730** (2026-12-24, 11:00 slot).

**Live site:** https://fahad3235.github.io/beetroot-bd/
**Repository:** https://github.com/fahad3235/beetroot-bd

## Problem

Beetroot is a rabi winter root with two traps for Bangladeshi growers. First, the "seed" is a multigerm cluster, so skipping thinning ruins the stand; and the sowing window is tight — mid-October to November, harvested by February before March heat toughens roots, with monsoon-wet soil rotting the clusters. Second, there is no named BARI beetroot release to fall back on: the varieties in Bangladeshi trials (Red Baby, Boltardy, Heart Beet) are market/research varieties, and the bazaar invites confusion with lal shak, red radish, turnip, sugar beet and chard. This app puts the verified BAU/HSTU trial figures in one offline page, labels every card with its source, and shows yield bands as labelled trial results rather than promises.

**Uniqueness note:** stems "beetroot" / "beet" checked before building — the factory ledger hits were only "beetle" / "Beetal" (unrelated), no prior build directory exists, and GitHub search for the owner (`user:fahad3235 beetroot` and `user:fahad3235 beet`) returned `total_count` 0 for both. This is the first beetroot project in the factory.

## Features

1. **Guide** — 8 source-labelled fact cards: rabi identity and sowing window, multigerm seed clusters/thinning/soil pH 6.0–7.0/harvest at 1.5–3 inches and 50–70 days, the BAU Mymensingh 2025 variety × mulch trial (Red Baby ~24.35 t/ha best with rice-straw mulch, Boltardy ~16.30 t/ha lowest, Heart Beet also tested), the BAU INM trial (full RDF 25.02 t/ha vs 50% RDF + cow dung 5 t/ha at 24.73 t/ha, best BCR 7.57), the HSTU Dinajpur 2025–26 trichocompost trial (28.90 t/ha marketable, first harvest 65.0 vs 78.7 days; economics at an assumed BDT 50/kg, labelled as a trial assumption, not a live price), the honest "no named BARI beetroot release found" note, USDA nutrition (FDC 169145), and betalain/beeturia/oxalate/nitrate notes with no disease-cure claims.
2. **Varieties & look-alikes** — 8 searchable/filterable cards (Red Baby, Boltardy, Heart Beet, plus lal shak, red radish, turnip/shalgam, sugar beet and chard look-alike warnings) with favourites persisted in localStorage and an empty state.
3. **Planner** — land in decimal → seed band 40–60 g/decimal (labelled estimate derived from ~10–15 kg/ha general guidance), cow dung at the BAU INM trial rate (5 t/ha) and trichocompost at the HSTU trial rate (1.25 t/ha), and four labelled trial yield bands (Boltardy 16.30, Red Baby 24.35, BAU full RDF 25.02, HSTU best marketable 28.90 t/ha) with conversions (1 decimal = 40.4686 m²; 1 ha = 247.105 decimal). A sowing-date helper gives the +50/+70-day harvest window and warns outside October–November.
4. **Nutrition** — grams of raw beetroot → 17 scaled nutrients from the USDA per-100 g table (FDC 169145), with the beeturia/oxalate note.
5. **Harvest log** — validated localStorage log (real dates, no future dates), totals, delete one, JSON export, strict import validation, typed-DELETE erase. Ships empty.
6. **Quiz** — 8 bilingual questions with explanations and a persisted best score.

EN/বাংলা toggle persisted, Bengali digits in Bangla mode, zero network requests, responsive at 390 px.

## Stack

Vanilla HTML/CSS/JavaScript. No build step, no dependencies, no backend. `js/core.js` holds data + pure calculators (also loadable in Node for tests); `js/app.js` renders the UI.

## Prerequisites

Any modern browser. Node.js only if you want to run the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/beetroot-bd.git
cd beetroot-bd
# open index.html in a browser, or serve it:
python3 -m http.server 8000
```

## Environment

No environment variables, no API keys, no secrets. All data is embedded; the harvest log, favourites, quiz best and language choice live in `localStorage` on the user's device only.

## Testing

```bash
node tests/run-tests.js   # 181 unit checks: data integrity, calculators, validation
node tests/smoke.mjs      # 44 headless-Chromium checks at 1280px + 390px
```

Real results for this build are in [TEST_RESULTS.md](TEST_RESULTS.md).

## Deployment

Static site — GitHub Pages from `main` branch, root folder. Any static host works; the page also runs from `file://`.

## Data sources (verified 2026-12-24)

- Akter et al., *Research in Agriculture, Livestock and Fisheries* 12(3):419-430 (2025) — BAU Mymensingh variety × mulch trial (Red Baby ~24.35 t/ha, Boltardy ~16.30 t/ha, Heart Beet; Red Baby + rice-straw mulch best)
- Roy et al., *Journal of Central European Agriculture* (2026) — BAU integrated nutrient management trial, Nov 2023–Feb 2024 (RDF 25.02 t/ha; 50% RDF + cow dung 5 t/ha 24.73 t/ha, best BCR 7.57)
- Khan & Sultana, *Asian Journal of Agricultural and Horticultural Research* (2026) — HSTU Dinajpur winter 2025–26 (75% RDF + trichocompost 1.25 t/ha: 28.90 t/ha marketable, 32.30 total, first harvest 65.0 vs 78.7 days; economics estimated at BDT 50/kg, a trial assumption)
- USDA FoodData Central, "Beets, raw" (FDC 169145) — per-100 g nutrition
- Standard beetroot agronomy / food-science references — rabi sowing window, multigerm seed cluster and thinning, soil pH 6.0–7.0, harvest size/timing, betalain/betanin, beeturia, oxalate, dietary nitrate
- No named BARI beetroot variety release was found (checked 2026-12-24); Red Baby, Boltardy and Heart Beet are market/research varieties — check the seed packet

## Limitations

- Yield bands are trial yields under research management, not a promise for any specific field. The seed band (40–60 g/decimal) is a labelled estimate derived from ~10–15 kg/ha general guidance, not a Bangladeshi package-of-practices figure. Follow local DAE advice for your soil.
- Heart Beet is listed without an individual yield figure — it was not verified for this app, so none is shown.
- No live prices. The only price anywhere in the app is the HSTU trial's BDT 50/kg calculation assumption, labelled as such. No pesticide recommendations or doses, no medical advice or disease-cure claims; nutrition values are USDA nutrient contents only, and the oxalate note is general information.

## Status

Built and tested locally for factory run #730 — see TEST_RESULTS.md for real results. Publication status is recorded in the factory ledger.
