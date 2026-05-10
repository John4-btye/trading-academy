import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { getAppProfile } from "@/lib/profile";
import { getCurrentUser } from "@/lib/firebase/server";
import { tierConfig } from "@/lib/tiers";

export default async function PricingPage() {
  const user = await getCurrentUser();
  const profile = await getAppProfile(user);

  return (
    <AppShell profile={profile}>
      <section className="mx-auto max-w-5xl">
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#17624f]">Course tiers</p>
          <h1 className="mt-2 text-3xl font-semibold">Start free, upgrade when the course gets deeper</h1>
          <p className="mt-3 max-w-2xl text-[#68746f]">Free learners get foundations. Pro unlocks analysis, filings, crypto risk, strategy evaluation, and expanded tutor access.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {Object.entries(tierConfig).map(([key, tier]) => (
            <div key={key} className="rounded-md border border-[#dfe4dc] bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-semibold">{tier.name}</h2>
                  <p className="mt-2 text-[#68746f]">{tier.description}</p>
                </div>
                <p className="text-2xl font-semibold">{tier.price}</p>
              </div>
              <div className="mt-5 space-y-3">
                {tier.features.map((feature) => (
                  <p key={feature} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="text-[#17624f]" size={17} />
                    {feature}
                  </p>
                ))}
              </div>
              {key === "free" ? (
                <Link href="/dashboard" className="mt-6 inline-flex w-full justify-center rounded-md border border-[#cfd7ce] px-4 py-3 font-semibold">
                  Continue free
                </Link>
              ) : profile.tier === "pro" && profile.stripeCustomerId ? (
                <form action="/api/stripe/portal" method="POST">
                  <button className="mt-6 w-full rounded-md bg-[#17211d] px-4 py-3 font-semibold text-white">Manage billing</button>
                </form>
              ) : (
                <form action="/api/stripe/checkout" method="POST">
                  <button className="mt-6 w-full rounded-md bg-[#17624f] px-4 py-3 font-semibold text-white">Upgrade to Pro</button>
                </form>
              )}
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
