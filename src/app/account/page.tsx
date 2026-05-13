import Link from "next/link";
import { redirect } from "next/navigation";
import { CreditCard, LogOut, ShieldCheck, UserRound } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { getCurrentUser } from "@/lib/firebase/server";
import { getAppProfile } from "@/lib/profile";
import { tierConfig } from "@/lib/tiers";

export default async function AccountPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const profile = await getAppProfile(user);
  const tier = tierConfig[profile.tier];

  return (
    <AppShell profile={profile}>
      <section className="mx-auto max-w-3xl space-y-4">
        <div className="rounded-md border border-[#dfe4dc] bg-white p-5">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#17624f]">Account</p>
          <h1 className="mt-2 text-3xl font-semibold">Your learner profile</h1>
          <p className="mt-3 text-[#68746f]">Manage access, billing, and your signed-in session.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-md border border-[#dfe4dc] bg-white p-5">
            <UserRound className="text-[#17624f]" size={24} />
            <h2 className="mt-4 text-xl font-semibold">Profile</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-[#68746f]">Email</dt>
                <dd className="mt-1 font-medium">{profile.email}</dd>
              </div>
              <div>
                <dt className="text-[#68746f]">Current tier</dt>
                <dd className="mt-1 font-medium capitalize">{tier.name}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-md border border-[#dfe4dc] bg-white p-5">
            <ShieldCheck className="text-[#17624f]" size={24} />
            <h2 className="mt-4 text-xl font-semibold">Learning access</h2>
            <p className="mt-3 text-sm leading-6 text-[#68746f]">
              You have completed {profile.completedLessons.length} lesson{profile.completedLessons.length === 1 ? "" : "s"} and have {Math.max(tier.aiDailyLimit - profile.aiMessagesToday, 0)} AI tutor messages left today.
            </p>
          </div>
        </div>

        <div className="rounded-md border border-[#dfe4dc] bg-white p-5">
          <CreditCard className="text-[#17624f]" size={24} />
          <h2 className="mt-4 text-xl font-semibold">Billing</h2>
          <p className="mt-2 text-sm text-[#68746f]">Upgrade, manage, or cancel your Pro subscription through Stripe.</p>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            {profile.stripeCustomerId ? (
              <form action="/api/stripe/portal" method="POST">
                <button className="rounded-md bg-[#17624f] px-4 py-3 font-semibold text-white">Manage billing</button>
              </form>
            ) : (
              <Link href="/pricing" className="rounded-md bg-[#17624f] px-4 py-3 text-center font-semibold text-white">
                View Pro
              </Link>
            )}
            <form action="/auth/signout" method="POST">
              <button className="inline-flex items-center gap-2 rounded-md border border-[#cfd7ce] px-4 py-3 font-semibold">
                <LogOut size={17} />
                Sign out
              </button>
            </form>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
