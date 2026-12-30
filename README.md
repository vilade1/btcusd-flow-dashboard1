# BTCUSD Institutional Flow Dashboard (Delta Exchange India)

## Included
- `index.html`: mobile-first dashboard.
- `functions/api/etf-flows.js`: server-side SoSoValue ETF-flow proxy.
- `functions/api/liquidations.js`: optional CoinGlass Binance BTCUSDT liquidation-history proxy.

## Live data and limitations
1. Delta BTCUSD last price, L2 order book, funding and open interest: Delta public market feeds.
2. Spot CVD: Coinbase BTC-USD public `market_trades` feed (Coinbase-only, not whole-market aggregate).
3. ETF flows: SoSoValue daily US spot BTC ETF data. It is settled on a T+1 basis, not intraday.
4. Liquidations: optional CoinGlass endpoint at 4-hour interval. The lowest CoinGlass Hobbyist interval is 4h; this is not a 5-minute liquidation heatmap.
5. Perpetual premium: Delta BTCUSD versus Delta underlying spot index. This is a live perp/spot proxy, NOT CME futures basis.

The BUY BIAS / SELL BIAS / WAIT label is deliberately conservative. It requires at least 4 of 5 live checks and is not an order signal. Missing feeds are not treated as neutral. ETF flows are context only and are excluded from the intraday score.

## Deploy to Cloudflare Pages
1. Create a free Cloudflare account and a GitHub account if you do not already have them.
2. Create a new GitHub repository, e.g. `btcusd-flow-dashboard`.
3. Upload the files/folders in this package to the repository root. Keep the `functions/api/` folder structure.
4. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git** and select the repository.
5. Framework preset: **None**. Build command: leave blank. Build output directory: `/` (root).
6. Deploy. Open the generated `*.pages.dev` URL on your iPhone.

## Add API keys securely (do not put keys in index.html)
Cloudflare Pages → your project → Settings → Variables and Secrets → add encrypted secrets:
- `SOSO_API_KEY`: create a free key at https://sosovalue.com/developer/docs
- `CG_API_KEY`: optional CoinGlass API key. CoinGlass Hobbyist is subscription-based; check plan/interval access before subscribing.

After adding or changing secrets, trigger a new deployment.

## iPhone
Open the Cloudflare Pages URL in Safari → Share → Add to Home Screen.

## Troubleshooting
- If ETF tile says not connected, verify `SOSO_API_KEY` is saved as an encrypted secret and redeploy.
- If liquidation tile says not connected, add `CG_API_KEY`; otherwise leave it optional.
- If Delta or Coinbase data is blocked by a network, try another network and reload.
- Do not share API keys in chat or place them in browser code.

This project is read-only: it does not authenticate to your Delta account or place trades.
