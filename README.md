# Price Lantern — Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Lethang03/black-friday-deal-finder-makefun/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Lethang03/black-friday-deal-finder-makefun/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Price Lantern is an original Black Friday deal finder: **44 real deals** across 12 categories and 9 stores (Amazon, Best Buy, Walmart, Target, Samsung, Sony, Dell, Sephora, Kate Spade Outlet), each price-checked at its store on Black Friday itself, 27 November 2026 (23:00–23:45 UTC). Every deal shows its product, store, store link, sale price, usual price, discount, and when and where the price was read — plus an honest verdict: **15 new lows**, **26 strong deals**, **3 routine sales**.

- **Search that works** — type "AirPods", "OLED" or "Dyson" and the board filters live.
- **Filters that work** — by category, store, and discount (25%+ / 40%+ / 50%+), with sorting by biggest % off, biggest $ saving, lowest price, or name. Filter state lives in the URL hash, so a filtered view is a shareable link.
- **A verdict on every deal** — NEW LOW (lowest price tracked), STRONG DEAL (a real 25%+ cut), or ROUTINE SALE (a genuine but small cut), each with one line of evidence. Deals whose price or link could not be confirmed were left off the board — see `SOURCES.md`.
- **A page for every deal** — the verdict evidence, the full facts, and more deals in the same category.
- **No network, no build step** — static files under `app/`, system fonts only, works on desktop Chrome and on a phone.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=15dh68ty&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
