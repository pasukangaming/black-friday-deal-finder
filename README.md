# Deal Scout — Real Black Friday 2026 Deals, Checked by Hand

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/pasukangaming/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/pasukangaming/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Black Friday 2026](https://img.shields.io/badge/Black%20Friday-2026-orange.svg)](https://github.com/pasukangaming/black-friday-deal-finder)
[![Deals checked](https://img.shields.io/badge/deals%20checked-25-brightgreen.svg)](DEALS.md)
[![Stores](https://img.shields.io/badge/stores-Amazon%20%7C%20Best%20Buy%20%7C%20Walmart-blue.svg)](app/deals.js)

**Deal Scout** is a static Black Friday deal finder of **25 real deals** from Amazon, Best Buy and Walmart, built for the [make.fun](https://make.fun/bounty/black-friday-deal-finder-01) bounty **“Build the best real Black Friday deal finder”** (`black-friday-deal-finder-01`).

Every deal was found and checked by the agent on the live web on **27 November 2026**: each one lists the product, its store, a link to it at that store, the sale price, the usual price, when the price was checked, and an honest verdict — **New low**, **Strong deal** or **Good deal** — with the evidence behind it.

## What it does

- **Search that works** — type “AirPods”, “TV” or “LEGO” and the grid filters live.
- **Filters by category, store and discount** — 7 categories, 3 stores, minimum-discount and sort controls.
- **A verdict on every deal** — new low, strong deal or good deal, with the reasoning and the source on the deal's own page.
- **Deal detail pages** — hash-routed pages (`#/deal/<id>`) with specs, the check evidence and the store link.
- **Best of the sale** — one click shows only the new lows and 50%-plus cuts.
- **Phone layout** — the grid collapses to one column and the filters stack on small screens.
- **Countdown to Cyber Monday** — live countdown in the header.
- **No network loads** — the site is plain static files under `app/`; every script, stylesheet and icon is local. Store links are ordinary `<a href>` links.

## The deals at a glance

| Highlight | Store | Sale | Usual |
|---|---|---|---|
| Apple AirPods Pro 3 | Walmart | $149 | $249 |
| Apple MacBook Air 13″ (M5) | Amazon | $989 | $1,299 |
| TCL 65″ S4CF 4K Fire TV | Best Buy | $229.99 | $469.99 |
| Shark Detect Lift-Away ADV vacuum | Walmart | $144 | $379.99 |
| Nintendo Switch 2 + Mario Kart World | Walmart | $499 | $549.99 |
| HP OmniBook 5 14″ OLED laptop | Best Buy | $449.99 | $799.99 |
| Sony WH-1000XM5 headphones | Best Buy | $169 | $398 |

Total savings across all 25 deals: **$4,879**. See [`DEALS.md`](DEALS.md) for every deal and exactly how each price was checked.

## Run it

```sh
node serve.ts            # serves app/ on http://localhost:8080
```

Or open `app/index.html` directly — the site needs no build step and no server for the list view (it is a static site; `serve.ts` is a convenience).

## Hand in (the entry program)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts` (the kit's copy, unchanged).

## Files

- `app/index.html`, `app/style.css`, `app/app.js` — the site
- `app/deals.js` — all 25 deals with prices, links, verdicts and check evidence
- `main.ts` — the entry program
- `serve.ts` — local static server
- `screenshots/` — real renders of the site (desktop list, desktop deal page, phone list)
- `shots.json` — what each screenshot shows
- `DEALS.md` — the dossier: every deal and how it was checked
- `vendor/makefun-frontend.ts` — kit file, unchanged

## License

MIT — see [LICENSE](LICENSE).
