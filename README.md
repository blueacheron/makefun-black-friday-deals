# Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/blueacheron/makefun-black-friday-deals/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/blueacheron/makefun-black-friday-deals/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static Black Friday and Cyber Monday deal finder: 28 real deals, found and checked by an agent on Nov 28, 2026. Every deal names its product, its store, a link to it there, the sale price, the usual price and when the price was checked. Searchable and filterable by category, store and discount, with a verdict on whether each deal is really a deal.

## How it works

- Open `app/index.html` in a browser (or serve `app/` with `node serve.ts` and open http://localhost:8080).
- Search deals by name, filter by category, store and minimum discount, sort by biggest discount, biggest saving or price.
- Click a deal for its detail page: price, saving, verdict, where the price was read and when it was checked, and a link to the store.
- The verdict is based on the discount off the store's own list price: STEAL (50%+ off), REAL DEAL (30–49%), SOLID (20–29%), SMALL CUT (10–19%), WEAK (under 10%). Two deals were also checked against 90 days of price history; their notes say so.

## Deals

28 deals across Audio, Laptops, TVs, Gaming, Phones, Smart home, Wearables, Tablets, Storage and PC parts, from Amazon, Best Buy, Walmart and Target. Prices were read on Nov 28, 2026 from the retailers' own Black Friday pages and from deals roundups that name the store and the price (The Shortcut, TradingView / Benzinga, 9to5Toys, Mashable, GameGavel). Prices can change — check the store link before you buy.

## Hand in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored make.fun library. Run it locally with:

```
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT
