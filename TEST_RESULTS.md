# Test results — beetroot-bd (factory run #730, 2026-12-24)

Run locally before publishing; real output, nothing invented.

## Unit tests — `node tests/run-tests.js`

**181/181 passed.** Covers: 8 fact cards / 8 variety & look-alike cards / 8 quiz questions / 17 nutrients with EN+বাংলা completeness and Bengali-script checks; variety kinds (3 trial varieties, 5 look-alikes); planner (100 decimal = 0.404686 ha / 4,046.86 m²; seed estimate 4,000–6,000 g; cow dung 2,023.43 kg at the BAU 5 t/ha trial rate; trichocompost 505.86 kg at the HSTU 1.25 t/ha trial rate; yield bands 6,596 kg Boltardy 16.30 t/ha / 9,854 kg Red Baby 24.35 / 10,125 kg BAU RDF 25.02 / 11,695 kg HSTU 28.90; 1-decimal values; zero/negative/huge/NaN rejected); sowing helper (2026-11-01 → harvest window 2026-12-21 to 2027-01-10, in window; June/December/March out of window; impossible date 2026-02-30 rejected); nutrition (200 g → 86 kcal, folate 218 µg, sugars 13.52 g, water 175.16 g; 100 g base values; invalid grams rejected); harvest-log validation (future dates, string kg, long notes rejected), strict import validation (extra keys, future/bad entries rejected), and totals.

## Browser smoke — `node tests/smoke.mjs`

**44/44 passed** in headless Chromium at 1280 px and 390 px: title, 6 tabs, 8 fact cards, বিটরুট visible, no horizontal overflow, variety list/search/empty state, favourite persisted + favourites filter, planner and sowing-date calculators, nutrition calculator (200 g → 86 kcal, folate 218 µg), log empty/add/future-date rejection/typed-DELETE erase, 8 quiz questions, বাংলা toggle persisted, **0 page errors, 0 network requests** at both widths.

One test-side fix during development: the smoke search term "Boltardy" correctly matched two cards (the Heart Beet card mentions it), so the test now searches "Heart Beet" for a single match. App code was correct; no app change needed.
