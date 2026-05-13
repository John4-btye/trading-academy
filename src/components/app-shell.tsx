import Link from "next/link";
import { BookOpen, GraduationCap, LayoutDashboard, MessageSquare, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AppProfile } from "@/lib/profile";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/pricing", label: "Upgrade", icon: TrendingUp }
];

export function AppShell({
  profile,
  children,
  className
}: {
  profile: AppProfile;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className="min-h-screen bg-[#f7f7f2]">
      <header className="sticky top-0 z-20 border-b border-[#dfe4dc] bg-[#f7f7f2]/92 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/dashboard" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-[#17624f] text-white">
              <GraduationCap size={22} />
            </span>
            <span>
              <span className="block text-base font-semibold">Trading Academy</span>
              <span className="block text-xs text-[#68746f]">Education-first market training</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-2 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-[#35423d] hover:bg-white"
              >
                <item.icon size={16} />
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <span className="hidden rounded-md border border-[#dfe4dc] bg-white px-3 py-2 text-xs font-semibold uppercase tracking-wide text-[#17624f] sm:inline">
              {profile.tier}
            </span>
            <Link href={profile.id === "demo" ? "/login" : "/account"} className="rounded-md bg-[#17211d] px-3 py-2 text-sm font-semibold text-white">
              {profile.id === "demo" ? "Sign in" : "Account"}
            </Link>
          </div>
        </div>
      </header>
      <main className={cn("mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8", className)}>{children}</main>
      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-[#dfe4dc] bg-white md:hidden">
        <div className="grid grid-cols-4 text-xs font-medium">
          <Link className="flex flex-col items-center gap-1 py-2 text-[#17624f]" href="/dashboard">
            <LayoutDashboard size={18} />
            Home
          </Link>
          <Link className="flex flex-col items-center gap-1 py-2 text-[#35423d]" href="/dashboard#courses">
            <BookOpen size={18} />
            Learn
          </Link>
          <Link className="flex flex-col items-center gap-1 py-2 text-[#35423d]" href="/dashboard#tutor">
            <MessageSquare size={18} />
            Tutor
          </Link>
          <Link className="flex flex-col items-center gap-1 py-2 text-[#35423d]" href="/pricing">
            <TrendingUp size={18} />
            Pro
          </Link>
        </div>
      </nav>
    </div>
  );
}
