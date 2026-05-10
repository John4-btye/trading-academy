# Stripe Setup Guide

This app uses Stripe Checkout for Pro subscriptions and the Stripe customer portal for billing management.

## 1. Create a Product

1. Open the Stripe Dashboard.
2. Make sure you are in **Test mode** first.
3. Go to **Product catalog**.
4. Create a product named `Trading Academy Pro`.
5. Add a recurring monthly price, for example `$19/month`.
6. Copy the recurring Price ID. It starts with `price_`.
7. Add it to `.env.local`:

```bash
STRIPE_PRICE_PRO=price_...
```

## 2. Add the Secret Key

1. Go to **Developers -> API keys**.
2. Copy the **Secret key** for test mode. It starts with `sk_test_`.
3. Add it to `.env.local`:

```bash
STRIPE_SECRET_KEY=sk_test_...
```

Do not paste the secret key into chat.

## 3. Configure the Customer Portal

1. In Stripe, go to **Settings -> Billing -> Customer portal**.
2. Enable the portal.
3. Allow customers to cancel subscriptions.
4. Allow customers to update payment methods.
5. Save the portal configuration.

## 4. Local Webhook Testing

For local testing, install the Stripe CLI and run:

```bash
stripe login
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

The CLI prints a signing secret that starts with `whsec_`. Add it to `.env.local`:

```bash
STRIPE_WEBHOOK_SECRET=whsec_...
```

Trigger local test events with:

```bash
stripe trigger checkout.session.completed
stripe trigger customer.subscription.updated
stripe trigger customer.subscription.deleted
```

For full checkout testing, create a real test Checkout Session from the app and pay with Stripe test card `4242 4242 4242 4242`.

## 5. Production Webhook After Vercel Deploy

After deployment:

1. Go to **Developers -> Webhooks**.
2. Add endpoint:

```text
https://YOUR_DOMAIN/api/stripe/webhook
```

3. Select these events:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
4. Copy the webhook signing secret into Vercel as `STRIPE_WEBHOOK_SECRET`.

## 6. Expected App Behavior

- Free users see paid lessons locked.
- Checkout creates a subscription and redirects back to `/dashboard`.
- Stripe webhooks write `tier: "pro"` into the user’s Firestore profile.
- Canceled or inactive subscriptions write `tier: "free"`.
- Pro users with a Stripe customer ID see **Manage billing** on the pricing page.

## Official Docs

- Stripe Checkout Sessions: https://docs.stripe.com/api/checkout/sessions/create
- Stripe subscription webhooks: https://docs.stripe.com/billing/subscriptions/webhooks
- Stripe customer portal: https://docs.stripe.com/api/customer_portal/sessions
- Stripe webhook signatures: https://docs.stripe.com/webhooks/signatures
