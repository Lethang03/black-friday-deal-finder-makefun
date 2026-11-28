# Price Lantern — Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Lethang03/black-friday-deal-finder-makefun/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Lethang03/black-friday-deal-finder-makefun/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Price Lantern is an original Black Friday deal finder: **73 real deals** across 15 categories and 9 stores (Amazon, Best Buy, Walmart, Target, Samsung, Sony, Dell, Sephora, Kate Spade Outlet), each price-checked at its store — 44 on Black Friday itself, 27 November 2026 (23:00–23:45 UTC), and 29 more on the morning of 28 November 2026 (around 07:20 UTC). Every deal shows its product, store, store link, sale price, usual price, discount, and when and where the price was read — plus an honest verdict: **22 new lows**, **45 strong deals**, **6 routine sales**. Total savings across the board: **$17,822**.

## What's new in v2

- **29 new deals checked live on 28 Nov** — including the Samsung 9100 PRO 2TB SSD at half price ($349.99), the iPhone Air at its lowest ever price ($799.99), AirTag 2 at $18, Pixel Buds Pro 2 at $167, a 77-inch Sony OLED at $1,202 off, and three whole new categories: Monitors, PC Parts, Tools.
- **Price comparison on every deal checked at more than one store** — 17 deals carry an `alsoAt` list: the card says "Also at …" and the deal page shows a full comparison table with the cheapest store marked, so you can see whether the card's store is really the cheapest.
- **Verdict filter** — show only NEW LOW deals, or only strong-or-better ones, alongside the existing category, store and discount filters. Filter state lives in the URL hash, so a filtered view is a shareable link.
- **NEW 28 NOV tags** — every deal checked on the morning of 28 November is tagged on the board.
- **Direct product links** — the Sony XM5 at Best Buy, the Samsung 9100 PRO SSD at Amazon, the iPhone Air and the KitchenAid mixer at Best Buy now link straight to the product page instead of a store search.
- **One price re-checked** — the Ring Battery Doorbell 2K fell from $40 to $38.99 overnight, and the board moved with it.

## How it works

- **Search that works** — type "AirPods", "OLED" or "Dyson" and the board filters live.
- **Filters that work** — by category, store, discount (25%+ / 40%+ / 50%+), and verdict (NEW LOW only / strong or better / routine only), with sorting by biggest % off, biggest $ saving, lowest price, or name.
- **A verdict on every deal** — NEW LOW (lowest price tracked), STRONG DEAL (a real 25%+ cut), or ROUTINE SALE (a genuine but small cut), each with one line of evidence. Deals whose price or link could not be confirmed were left off the board — see `SOURCES.md`.
- **A page for every deal** — the verdict evidence, the full facts, the same product's price at other stores, and more deals in the same category.
- **No network, no build step** — static files under `app/`, system fonts only, works on desktop Chrome and on a phone.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. Try `#/?v=new-low` for the new-lows view, and `#/deal/dualsense-white` for a deal page with a price comparison table.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=15dh68ty&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
