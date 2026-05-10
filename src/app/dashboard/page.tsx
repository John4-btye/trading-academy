import { AppShell } from "@/components/app-shell";
import { AiTutor } from "@/components/ai-tutor";
import { CourseList } from "@/components/course-list";
import { MarketDashboard } from "@/components/market-dashboard";
import { lessons } from "@/lib/course";
import { getCryptoQuotes, getRecentFilings, getStockQuotes } from "@/lib/market-data";
import { getAppProfile } from "@/lib/profile";
import { getCurrentUser } from "@/lib/firebase/server";
import { tierConfig } from "@/lib/tiers";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  const profile = await getAppProfile(user);
  const [stocks, crypto, filings] = await Promise.all([getStockQuotes(), getCryptoQuotes(), getRecentFilings()]);
  const completion = Math.round((profile.completedLessons.length / lessons.length) * 100);
  const tier = tierConfig[profile.tier];

  return (
    <AppShell profile={profile}>
      <div className="space-y-6 pb-16 md:pb-0">
        <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-md border border-[#dfe4dc] bg-white p-5">
            <p className="text-sm font-semibold uppercase tracking-wide text-[#17624f]">Learning command center</p>
            <h1 className="mt-2 text-3xl font-semibold">Build market skill without chasing signals</h1>
            <p className="mt-3 max-w-3xl leading-7 text-[#68746f]">
              Work through structured lessons, test your understanding, then use the dashboards and tutor to practice research habits.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <Metric label="Course progress" value={`${completion}%`} />
              <Metric label="Current tier" value={tier.name} />
              <Metric label="Tutor limit" value={`${tier.aiDailyLimit}/day`} />
            </div>
          </div>
          <div className="rounded-md border border-[#dfe4dc] bg-[#17211d] p-5 text-white">
            <p className="text-sm font-semibold uppercase tracking-wide text-[#9dd5c5]">Risk reminder</p>
            <h2 className="mt-2 text-2xl font-semibold">Process beats prediction</h2>
            <p className="mt-3 leading-7 text-[#dbe7df]">
              The app teaches how to evaluate information. It does not provide personalized buy, sell, or hold recommendations.
            </p>
          </div>
        </section>
        <MarketDashboard stocks={stocks} crypto={crypto} filings={filings} />
        <CourseList profile={profile} />
        <AiTutor dailyLimit={tier.aiDailyLimit} used={profile.aiMessagesToday} />
      </div>
    </AppShell>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-[#e7ebe4] p-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-[#68746f]">{label}</p>
      <p className="mt-1 text-2xl font-semibold">{value}</p>
    </div>
  );
}
