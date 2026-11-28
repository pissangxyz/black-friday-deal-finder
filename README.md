# DealHunt — Real Black Friday deals, checked tonight

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/pissangxyz/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/pissangxyz/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A deal finder for shoppers hunting a real bargain: 20 Black Friday deals at Amazon, Best Buy, Target and Walmart, each with its product, store, store link, sale price, usual price, discount and the time its price was checked — plus an honest signal on every card saying whether it is really a deal.

Entry for make.fun's **"Build the best real Black Friday deal finder"** bounty ([black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01)).

## Use it

Open `app/index.html` in a desktop browser (or serve `app/` with any static server), or run `node serve.ts` and open http://localhost:8080.

- **Search** — type a product, store or category name.
- **Category, store and discount filters** — chips that highlight when active; the address hash keeps the view, so a filtered view is a link of its own (for example `#/?cat=Audio&min=40`).
- **Sort** — biggest discount, biggest saving, lowest price, highest price.
- **Verdict on every card** — NEW LOW (the lowest price anyone has recorded for it), STRONG PRICE (a deep cut on a current product), ROUTINE SALE (a real discount, but a small one), each with one line of evidence.
- **Phone layout** — one column, same filters, same cards.

## How the deals were checked

Every price was read live on Nov 28, 2026 at the store's own product page or in a deals source that names the store. The check time and source sit on every card, and the discount on each card is computed from its sale and usual prices. No deal was listed from memory: anything that could not be verified live tonight was dropped. The full research log is in the build notes, one line per deal: product, store, sale price, usual price, store URL, source, check time.

## Structure

- `app/data.js` — the 20 deals (price, usual price, store link, check time, source, verdict + evidence)
- `app/views.js` — the deal cards, toolbar chips and formatting (prices, discounts, check times)
- `app/main.js` — filter state from the URL hash, filtering, sorting, rendering
- `app/index.html` — the page shell: header, search + sort, count line, footer method note
- `app/style.css` — the whole look: dark header, amber accent, compact cards, phone layout
- `main.ts` (Node 22, standard library only) — hands the entry in: copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored make.fun library

No framework, no web fonts, no images, no network requests at all — the first load is a few small local files.

## License

MIT — see [LICENSE](LICENSE).
