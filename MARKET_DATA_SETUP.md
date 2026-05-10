# Market Data Setup Guide

The app can run without a market-data key because it has demo fallback data. Add an Alpha Vantage key when you want real provider data in the dashboard.

## Alpha Vantage

Alpha Vantage offers a free API key for stock, ETF, and cryptocurrency exchange-rate data.

1. Go to https://www.alphavantage.co/support/#api-key
2. Claim a free API key.
3. Add it to `.env.local`:

```bash
ALPHA_VANTAGE_API_KEY=your_alpha_vantage_key
```

The app currently uses Alpha Vantage’s `GLOBAL_QUOTE` endpoint for starter stock/ETF dashboard quotes and `CURRENCY_EXCHANGE_RATE` for starter BTC, ETH, and SOL crypto quotes.

## After Adding Keys

Restart the app so `.env.local` reloads:

```bash
npm run dev
```

Then open `/dashboard` and confirm the market dashboard still loads.

## Sources

- Alpha Vantage docs: https://www.alphavantage.co/documentation/
