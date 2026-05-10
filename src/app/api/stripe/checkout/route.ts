import { NextResponse } from "next/server";
import { getFirebaseAdminDb } from "@/lib/firebase/admin";
import { absoluteUrl } from "@/lib/utils";
import { getStripe } from "@/lib/stripe";
import { getCurrentUser } from "@/lib/firebase/server";

export async function POST() {
  const stripe = getStripe();
  const user = await getCurrentUser();
  const price = process.env.STRIPE_PRICE_PRO;

  if (!stripe || !price) {
    return NextResponse.redirect(absoluteUrl("/pricing?stripe=missing"));
  }

  if (!user) {
    return NextResponse.redirect(absoluteUrl("/login?next=pricing"));
  }

  const db = getFirebaseAdminDb();
  const profile = db ? (await db.collection("profiles").doc(user.uid).get()).data() : null;
  const existingCustomerId = profile?.stripeCustomerId || undefined;

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer: existingCustomerId,
    customer_email: existingCustomerId ? undefined : user.email || undefined,
    client_reference_id: user.uid,
    line_items: [{ price, quantity: 1 }],
    success_url: absoluteUrl("/dashboard?upgraded=true"),
    cancel_url: absoluteUrl("/pricing?canceled=true"),
    metadata: {
      user_id: user.uid
    },
    subscription_data: {
      metadata: {
        user_id: user.uid
      }
    }
  });

  return NextResponse.redirect(session.url || absoluteUrl("/pricing"));
}
