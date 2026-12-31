"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  FileChartColumnIncreasing,
  Goal,
  LayoutDashboard,
  LogOut,
  ReceiptText,
  Repeat2,
  Shield,
  Sparkles,
  Wallet,
} from "lucide-react";
import ThemeToggle from "@/components/theme-toggle";

const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/transactions", label: "Transactions", icon: ReceiptText },
  { href: "/dashboard/budgets", label: "Budgets", icon: Wallet },
  { href: "/dashboard/reports", label: "Reports", icon: FileChartColumnIncreasing },
  { href: "/dashboard/goals", label: "Goals", icon: Goal },
  { href: "/dashboard/subscriptions", label: "Subscriptions", icon: Repeat2 },
  { href: "/dashboard/receipts", label: "Receipt scan", icon: BarChart3 },
  { href: "/dashboard/insights", label: "AI insights", icon: Sparkles },
];

export default function DashboardShell({
  children,
  name,
  role,
}: {
  children: React.ReactNode;
  name: string;
  role: "user" | "admin";
}) {
  const pathname = usePathname();
  const navigationLinks = role === "admin"
    ? [...links, { href: "/dashboard/admin", label: "Admin", icon: Shield }]
    : links;

  return (
    <div className="min-h-screen bg-[#f7f8fc] text-ink dark:bg-[#0b1020] dark:text-slate-100">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-white/10 dark:bg-[#101728]/90">
        <div className="mx-auto flex h-[68px] max-w-[1500px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/dashboard" className="inline-flex items-center gap-2.5 font-display text-xl font-extrabold tracking-[-0.06em] text-ink dark:text-white" aria-label="Finova dashboard">
            <span className="relative grid h-8 w-8 place-items-center rounded-[11px] bg-royal text-white">
              <span className="absolute left-[9px] top-[7px] h-[14px] w-[14px] rotate-45 rounded-[4px] border-[2.5px] border-white" />
              <span className="absolute bottom-[7px] right-[8px] h-[5px] w-[5px] rounded-full bg-violet-200" />
            </span>
            finova<span className="ml-1 hidden text-[10px] font-semibold tracking-normal text-slate-400 sm:inline">MONEY STUDIO</span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden max-w-40 truncate text-xs font-medium text-slate-500 dark:text-slate-300 sm:block">{name || "Your account"}</span>
            <ThemeToggle />
            <form action="/auth/sign-out" method="post">
              <button type="submit" aria-label="Sign out" className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-violet-200 hover:text-violet-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                <LogOut className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1500px]">
        <aside className="sticky top-[68px] hidden h-[calc(100vh-68px)] w-[240px] shrink-0 border-r border-slate-200/80 bg-white/80 p-4 dark:border-white/10 dark:bg-[#101728] lg:block">
          <p className="mb-3 px-3 pt-2 text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">Your money</p>
          <nav aria-label="Finance workspace" className="space-y-1">
            {navigationLinks.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition ${active ? "bg-violet-50 text-violet-800 dark:bg-violet-500/15 dark:text-violet-200" : "text-slate-500 hover:bg-slate-50 hover:text-ink dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"}`}>
                  <Icon className="h-[17px] w-[17px]" strokeWidth={1.8} />{item.label}
                </Link>
              );
            })}
          </nav>
          <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-indigo-50 p-4 dark:border-white/10 dark:from-violet-500/10 dark:to-indigo-500/10">
            <div className="text-xs font-bold text-ink dark:text-white">Your data is yours.</div>
            <p className="mt-1.5 text-[10px] leading-4 text-slate-500 dark:text-slate-400">Finova never sells your personal financial data.</p>
            <Link href="/privacy" className="mt-2 inline-flex items-center text-[10px] font-bold text-violet-700 hover:text-violet-900 dark:text-violet-300">Privacy promise <span aria-hidden="true" className="ml-1">→</span></Link>
          </div>
        </aside>

        <div className="min-w-0 flex-1 pb-24 lg:pb-0">
          <nav aria-label="Mobile workspace navigation" className="sticky top-[68px] z-30 flex gap-1 overflow-x-auto border-b border-slate-200/80 bg-white/95 px-3 py-2 backdrop-blur lg:hidden dark:border-white/10 dark:bg-[#101728]/95">
            {navigationLinks.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-semibold ${active ? "bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-100" : "text-slate-500 dark:text-slate-300"}`}>
                  <Icon className="h-3.5 w-3.5" />{item.label}
                </Link>
              );
            })}
          </nav>
          <main className="mx-auto w-full max-w-[1180px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
