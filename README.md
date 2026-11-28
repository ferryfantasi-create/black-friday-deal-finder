# Bargain Board — Black Friday Deal Finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/ferryfantasi-create/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/ferryfantasi-create/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A static Black Friday & Cyber Monday deal finder: **40 real deals** checked on 28 November 2026, each with its product, store, sale price, usual price, discount, store link, check time and source — plus an honest verdict (New low / Strong / Routine / Inflated) with the evidence behind it.

Search, filter by category, store and discount, and sort by biggest discount, lowest price or best verdict. One page per deal, and a phone layout.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library. Serve `app/` with any static server (for example `python3 -m http.server --directory app`) and open it in a browser.

## Entry

- Bounty: [Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01) on [make.fun](https://make.fun)
- 40 deals, 11 categories, 4 stores (Amazon, Best Buy, Walmart, Target), average discount 44%
- Every price was read at a named store or in a deals source that names the store, on 28 November 2026 (UTC). No invented prices.
