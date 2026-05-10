# Vercel Deployment Checklist

The app is ready to deploy. Local preflight has confirmed the required environment values are present and `npm run build` passes.

## 1. Create or Import the Project

Recommended path:

1. Push this project to GitHub.
2. Open Vercel.
3. Choose **Add New -> Project**.
4. Import the GitHub repository.
5. Framework preset should be **Next.js**.
6. Build command should be:

```bash
npm run build
```

The project includes `vercel.json`, so Vercel should use the correct build command.

## 2. Add Environment Variables

In Vercel Project Settings -> Environment Variables, add every value from `.env.local`.

Required:

```bash
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
OPENAI_API_KEY=
AI_MODEL=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PRICE_PRO=
ALPHA_VANTAGE_API_KEY=
```

For the first deployment, set:

```bash
NEXT_PUBLIC_SITE_URL=https://YOUR_VERCEL_DOMAIN
```

After Vercel gives you the real domain, update this value if needed and redeploy.

## 3. Firebase Authorized Domain

After deployment:

1. Open Firebase Console.
2. Go to **Authentication -> Settings -> Authorized domains**.
3. Add your Vercel domain, for example:

```text
your-app.vercel.app
```

## 4. Stripe Webhook

After deployment:

1. Open Stripe Dashboard.
2. Go to **Developers -> Webhooks**.
3. Add endpoint:

```text
https://YOUR_VERCEL_DOMAIN/api/stripe/webhook
```

4. Subscribe to:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
5. Copy the new `whsec_...` signing secret.
6. Update `STRIPE_WEBHOOK_SECRET` in Vercel.
7. Redeploy.

## 5. Production QA

Test these flows on the live site:

1. Create a new account.
2. Log in and open `/dashboard`.
3. Complete a free lesson quiz.
4. Refresh and confirm progress remains saved.
5. Ask the AI tutor a normal educational question.
6. Ask the AI tutor a direct buy/sell question and confirm it refuses.
7. Upgrade to Pro with Stripe test checkout.
8. Confirm paid lessons unlock.
9. Cancel in the billing portal.
10. Confirm the account returns to Free after Stripe webhook processing.
