# Trading Academy

A deployable trading education app with tiered courses, quizzes, an AI tutor with educational guardrails, Stripe subscriptions, Firebase-backed progress, and market dashboards.

## Run Locally

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and add keys as needed. The app works without keys by using local demo states and graceful fallbacks.

For Firebase setup, follow [FIREBASE_SETUP.md](./FIREBASE_SETUP.md).
For Stripe setup, follow [STRIPE_SETUP.md](./STRIPE_SETUP.md).
For market data setup, follow [MARKET_DATA_SETUP.md](./MARKET_DATA_SETUP.md).

## Integrations

- Firebase: auth, profile, subscription tier, progress, quiz attempts, AI usage, watchlist preferences.
- Stripe: checkout, billing portal, subscription webhooks.
- OpenAI: tutor API route with strict educational guardrails.
- Alpha Vantage: stock quote/chart endpoint.
- SEC EDGAR: public filings endpoint with fair-access user agent.

## Compliance Posture

This product is educational software. It does not provide personalized buy, sell, or hold recommendations, brokerage services, trade execution, or registered investment-adviser services.
