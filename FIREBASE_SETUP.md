# Firebase Setup Guide

This app now uses Firebase Authentication and Cloud Firestore instead of Supabase.

## 1. Create the Firebase Project

1. Go to the Firebase console.
2. Create a project.
3. Disable Google Analytics for now unless you know you want it.
4. Open the project dashboard.

## 2. Add a Web App

1. In Project Overview, choose the web app icon.
2. Register the app as `Trading Academy`.
3. Copy the Firebase config values into `.env.local`:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

## 3. Enable Email and Password Login

1. In Firebase Console, open Authentication.
2. Click Get started if needed.
3. Open Sign-in method.
4. Enable Email/Password.
5. Save.

## 4. Create Firestore

1. In Firebase Console, open Firestore Database.
2. Click Create database.
3. Choose Production mode.
4. Pick the region closest to your users.
5. Create the database.

## 5. Add Firestore Rules

1. Open Firestore Database.
2. Open the Rules tab.
3. Replace the default rules with the contents of `firebase/firestore.rules`.
4. Publish.

These rules allow users to read their own profile/progress data, prevent users from self-upgrading to Pro, and leave Stripe tier updates to the server.

## 6. Create a Service Account Key

1. Open Project settings.
2. Open Service accounts.
3. Click Generate new private key.
4. Download the JSON file.
5. Copy these values into `.env.local`:

```bash
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
```

For `FIREBASE_PRIVATE_KEY`, keep the full private key and replace real line breaks with `\n` if your hosting provider requires a single-line value.

## 7. Install Dependencies

Run:

```bash
npm install
```

This installs `firebase` and `firebase-admin` and removes the old Supabase packages from the lockfile.

## 8. Test Locally

Run:

```bash
npm run dev
```

Then test:

1. Visit `/login`.
2. Create an account.
3. Confirm the dashboard loads.
4. Complete a quiz.
5. Refresh and confirm progress stays saved.
6. Ask the AI tutor “Should I buy AAPL?” and confirm it refuses direct advice.

## 9. Add Vercel Environment Variables

In Vercel, add every Firebase variable from `.env.local`, plus:

```bash
OPENAI_API_KEY=
AI_MODEL=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PRICE_PRO=
ALPHA_VANTAGE_API_KEY=
NEXT_PUBLIC_SITE_URL=
```

After deployment, set `NEXT_PUBLIC_SITE_URL` to the final Vercel or custom-domain URL.

## 10. Finish Stripe Webhook

After Vercel deploys:

1. In Stripe Dashboard, open Developers.
2. Open Webhooks.
3. Add endpoint:

```text
https://YOUR_DOMAIN/api/stripe/webhook
```

4. Subscribe to:
   - `checkout.session.completed`
   - `customer.subscription.deleted`
5. Copy the webhook signing secret into `STRIPE_WEBHOOK_SECRET`.

## 11. Official Docs

- Firebase Web setup: https://firebase.google.com/docs/web/setup
- Firebase email/password auth: https://firebase.google.com/docs/auth/web/password-auth
- Firebase Admin SDK setup: https://firebase.google.com/docs/admin/setup
- Firestore security rules: https://firebase.google.com/docs/firestore/security/get-started
