import { NextResponse } from "next/server";
import { getFirebaseAdminDb } from "@/lib/firebase/admin";
import { getCurrentUser } from "@/lib/firebase/server";
import { getStripe } from "@/lib/stripe";
import { absoluteUrl } from "@/lib/utils";

export async function POST() {
  const stripe = getStripe();
  const user = await getCurrentUser();

  if (!stripe) {
    return NextResponse.redirect(absoluteUrl("/pricing?stripe=missing"));
  }

  if (!user) {
    return NextResponse.redirect(absoluteUrl("/login?next=pricing"));
  }

  const db = getFirebaseAdminDb();
  const profile = db ? (await db.collection("profiles").doc(user.uid).get()).data() : null;
  const customerId = profile?.stripeCustomerId;

  if (!customerId) {
    return NextResponse.redirect(absoluteUrl("/pricing?portal=missing_customer"));
  }

  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: absoluteUrl("/pricing")
  });

  return NextResponse.redirect(session.url);
}
