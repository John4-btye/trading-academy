import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import Stripe from "stripe";
import { getFirebaseAdminDb } from "@/lib/firebase/admin";
import { getStripe } from "@/lib/stripe";

export async function POST(request: Request) {
  const stripe = getStripe();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!stripe || !webhookSecret) {
    return NextResponse.json({ error: "Stripe webhook is not configured" }, { status: 400 });
  }

  const body = await request.text();
  const signature = (await headers()).get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const userId = session.client_reference_id || session.metadata?.user_id;
    if (userId && userId !== "anonymous") {
      await updateTier(userId, "pro", session.customer?.toString() || null, session.subscription?.toString() || null);
    }
  }

  if (event.type === "customer.subscription.created" || event.type === "customer.subscription.updated") {
    const subscription = event.data.object as Stripe.Subscription;
    await syncSubscription(subscription);
  }

  if (event.type === "customer.subscription.deleted") {
    const subscription = event.data.object as Stripe.Subscription;
    await syncSubscription(subscription);
  }

  return NextResponse.json({ received: true });
}

async function updateTier(userId: string, tier: "free" | "pro", customerId: string | null, subscriptionId: string | null) {
  const db = getFirebaseAdminDb();

  if (!db) {
    return;
  }

  await db.collection("profiles").doc(userId).set({
    tier,
      stripeCustomerId: customerId,
      stripeSubscriptionId: subscriptionId,
      stripeSubscriptionStatus: tier === "pro" ? "active" : "inactive",
      updatedAt: FieldValue.serverTimestamp()
  }, { merge: true });
}

async function syncSubscription(subscription: Stripe.Subscription) {
  const db = getFirebaseAdminDb();

  if (!db) {
    return;
  }

  const userId = subscription.metadata?.user_id;
  const tier = ["active", "trialing"].includes(subscription.status) ? "pro" : "free";

  if (userId) {
    await db.collection("profiles").doc(userId).set(
      {
        tier,
        stripeCustomerId: subscription.customer?.toString() || null,
        stripeSubscriptionId: subscription.id,
        stripeSubscriptionStatus: subscription.status,
        updatedAt: FieldValue.serverTimestamp()
      },
      { merge: true }
    );
    return;
  }

  const snapshot = await db.collection("profiles").where("stripeSubscriptionId", "==", subscription.id).get();
  await Promise.all(
    snapshot.docs.map((doc) =>
      doc.ref.set(
        {
          tier,
          stripeSubscriptionStatus: subscription.status,
          updatedAt: FieldValue.serverTimestamp()
        },
        { merge: true }
      )
    )
  );
}
