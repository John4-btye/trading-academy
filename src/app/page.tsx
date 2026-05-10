import Link from "next/link";
import { ArrowRight, BarChart3, BookOpen, Bot, ShieldCheck } from "lucide-react";
import { tracks } from "@/lib/course";

export default function Home() {
  return (
    <main className="min-h-screen market-grid">
      <section className="mx-auto grid min-h-screen max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_460px] lg:items-center">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-md border border-[#dfe4dc] bg-white px-3 py-2 text-sm font-semibold text-[#17624f]">
            <ShieldCheck size={16} />
            Education-first, not financial advice
          </div>
          <h1 className="max-w-4xl text-5xl font-semibold leading-tight text-[#17211d] sm:text-6xl">
            Trading Academy
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#35423d]">
            A structured course platform for learning markets, risk, filings, crypto, and trading strategy with a built-in AI tutor and live research dashboards.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/dashboard" className="inline-flex items-center justify-center gap-2 rounded-md bg-[#17624f] px-5 py-3 font-semibold text-white">
              Start learning
              <ArrowRight size={18} />
            </Link>
            <Link href="/pricing" className="inline-flex items-center justify-center rounded-md border border-[#cfd7ce] bg-white px-5 py-3 font-semibold">
              View tiers
            </Link>
          </div>
        </div>
        <div className="rounded-md border border-[#dfe4dc] bg-white p-4 shadow-sm">
          <div className="grid gap-3">
            {[
              { icon: BookOpen, title: "Course-first path", body: "Beginner lessons are free, while Pro unlocks advanced research topics." },
              { icon: Bot, title: "AI tutor", body: "Ask questions around concepts, examples, and risk frameworks 24/7." },
              { icon: BarChart3, title: "Market dashboards", body: "Use stock, crypto, and SEC filing data as educational research prompts." }
            ].map((item) => (
              <div key={item.title} className="flex gap-3 rounded-md border border-[#e7ebe4] p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-[#eef4ef] text-[#17624f]">
                  <item.icon size={20} />
                </span>
                <div>
                  <h2 className="font-semibold">{item.title}</h2>
                  <p className="mt-1 text-sm leading-6 text-[#68746f]">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          {tracks.map((track) => (
            <div key={track.level} className="rounded-md border border-[#dfe4dc] bg-white p-5">
              <track.icon className="text-[#17624f]" size={24} />
              <h2 className="mt-4 text-xl font-semibold">{track.title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#68746f]">{track.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
