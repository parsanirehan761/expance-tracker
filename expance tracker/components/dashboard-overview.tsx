"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowDownLeft, ArrowRight, ArrowUpRight, CirclePlus, Clock3, Sparkles, Wallet } from "lucide-react";
import MonthlyReportPanel from "@/components/monthly-report-panel";
import { formatCurrency } from "@/lib/currency";

type Transaction = {
  id: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  merchant: string;
  transaction_date: string;
};
type Subscription = { id: string; name: string; amount: number; next_renewal_date: string; active: boolean };
type Report = { totals: { income: number; expenses: number; net: number } };
async function getJson<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(path, { signal });
  const body = await response.json();
  if (!response.ok) throw new Error(body.error || "Unable to load your dashboard.");
  return body.data ?? body;
}

export default function DashboardOverview({ name }: { name: string }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const currentMonth = new Date().toISOString().slice(0, 7);
    Promise.all([
      getJson<Transaction[]>("/api/finance/transactions", controller.signal),
      getJson<Subscription[]>("/api/finance/subscriptions", controller.signal),
      getJson<Report>(`/api/reports?month=${currentMonth}`, controller.signal),
    ])
      .then(([transactionData, subscriptionData, reportData]) => {
        setTransactions(transactionData);
        setSubscriptions(subscriptionData);
        setReport(reportData);
      })
      .catch((loadError: unknown) => {
        if (loadError instanceof DOMException && loadError.name === "AbortError") return;
        setError(loadError instanceof Error ? loadError.message : "Unable to load your dashboard.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  const activeSubscriptions = subscriptions.filter((subscription) => subscription.active);
  const today = new Date().toISOString().slice(0, 10);
  const nextRenewals = activeSubscriptions.filter((subscription) => subscription.next_renewal_date >= today)
    .sort((a, b) => a.next_renewal_date.localeCompare(b.next_renewal_date))
    .slice(0, 3);
  const cards = [
    { label: "Income this month", amount: report?.totals.income, color: "text-emerald-700 dark:text-emerald-300" },
    { label: "Spent this month", amount: report?.totals.expenses, color: "text-coral dark:text-orange-300" },
    { label: "Money left over", amount: report?.totals.net, color: "text-violet-700 dark:text-violet-300" },
    { label: "Active renewals", amount: activeSubscriptions.length, color: "text-royal dark:text-indigo-300", count: true },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">Your money studio</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.06em] text-ink dark:text-white sm:text-4xl">A fresh look, {name.split(" ")[0] || "friend"}.</h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Here’s where things stand this month.</p>
        </div>
        <Link href="/dashboard/transactions" className="inline-flex h-10 items-center gap-2 rounded-full bg-royal px-4 text-xs font-semibold text-white transition hover:bg-indigo-700">
          <CirclePlus className="h-4 w-4" /> Add transaction
        </Link>
      </div>

      {error && <p role="alert" className="mt-5 rounded-xl bg-rose-50 p-4 text-sm text-rose-800 dark:bg-rose-400/10 dark:text-rose-200">{error}</p>}

      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <article key={card.label} className="rounded-[20px] border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5 dark:border-white/10 dark:bg-[#111827]">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">{card.label}</span>
              <span className={`grid h-8 w-8 place-items-center rounded-xl bg-slate-50 dark:bg-white/5 ${card.color}`}><Wallet className="h-4 w-4" /></span>
            </div>
            <div className="mt-3 font-display text-2xl font-bold tracking-[-0.06em] text-ink dark:text-white">
              {loading ? "—" : card.count ? String(card.amount ?? 0) : formatCurrency(Number(card.amount ?? 0))}
            </div>
            <div className={`mt-2 flex items-center gap-1 text-[9px] font-semibold ${card.color}`}><ArrowUpRight className="h-3 w-3" /> Updated from your records</div>
          </article>
        ))}
      </div>

      <div className="mt-5 grid items-start gap-5 xl:grid-cols-[1.05fr_0.95fr]">
        <MonthlyReportPanel compact />
        <div className="space-y-5">
          <section className="rounded-[22px] border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 dark:border-white/10 dark:bg-[#111827]">
            <div className="flex items-center justify-between">
              <div><h2 className="font-display text-base font-bold tracking-[-0.04em] text-ink dark:text-white">Recent activity</h2><p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">Your latest entries</p></div>
              <Link href="/dashboard/transactions" aria-label="See all transactions" className="grid h-9 w-9 place-items-center rounded-full text-violet-700 hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-violet-500/10"><ArrowRight className="h-4 w-4" /></Link>
            </div>
            {loading ? <p role="status" className="py-8 text-center text-xs text-slate-400">Loading transactions…</p> : transactions.length ? (
              <ul className="mt-3 divide-y divide-slate-100 dark:divide-white/10">
                {transactions.slice(0, 5).map((transaction) => (
                  <li key={transaction.id} className="flex items-center gap-3 py-3">
                    <span className={`grid h-9 w-9 place-items-center rounded-xl ${transaction.type === "income" ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300" : "bg-orange-50 text-coral dark:bg-orange-400/10 dark:text-orange-300"}`}>
                      {transaction.type === "income" ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                    </span>
                    <div className="min-w-0 flex-1"><div className="truncate text-xs font-semibold text-ink dark:text-white">{transaction.merchant || transaction.category}</div><div className="mt-1 text-[9px] text-slate-400">{transaction.category} · {transaction.transaction_date}</div></div>
                    <div className={`text-xs font-bold ${transaction.type === "income" ? "text-emerald-700 dark:text-emerald-300" : "text-ink dark:text-white"}`}>{transaction.type === "income" ? "+" : "−"}{formatCurrency(Number(transaction.amount))}</div>
                  </li>
                ))}
              </ul>
            ) : <p className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">No transactions yet. Add one to start your money story.</p>}
          </section>
          <section className="rounded-[22px] border border-violet-100 bg-gradient-to-br from-violet-50 to-indigo-50 p-5 dark:border-white/10 dark:from-violet-500/10 dark:to-indigo-500/10">
            <div className="flex gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-violet-700 shadow-sm dark:bg-white/10 dark:text-violet-200"><Sparkles className="h-5 w-5" /></span>
              <div><h2 className="text-sm font-bold text-ink dark:text-white">A little more perspective</h2><p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">Ask Finova AI for a thoughtful read on your monthly spending patterns.</p><Link href="/dashboard/insights" className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 hover:text-violet-900 dark:text-violet-300">Explore insights <ArrowRight className="h-3.5 w-3.5" /></Link></div>
            </div>
          </section>
          <section className="rounded-[22px] border border-slate-200/80 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#111827]">
            <div className="flex items-center gap-2"><Clock3 className="h-4 w-4 text-gold" /><h2 className="font-display text-sm font-bold text-ink dark:text-white">Coming up</h2></div>
            {nextRenewals.length ? (
              <ul className="mt-3 space-y-2.5">
                {nextRenewals.map((item) => <li key={item.id} className="flex justify-between gap-3 text-xs"><span className="truncate text-slate-600 dark:text-slate-300">{item.name} · {item.next_renewal_date}</span><strong className="shrink-0 text-ink dark:text-white">{formatCurrency(Number(item.amount))}</strong></li>)}
              </ul>
            ) : <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">No upcoming renewals. <Link href="/dashboard/subscriptions" className="font-semibold text-violet-700 dark:text-violet-300">Add a subscription</Link></p>}
          </section>
        </div>
      </div>
    </div>
  );
}
