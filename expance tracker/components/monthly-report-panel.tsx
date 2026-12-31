"use client";

import { useEffect, useState } from "react";
import { ArrowDownLeft, ArrowUpRight, BarChart3 } from "lucide-react";
import { formatCurrency } from "@/lib/currency";

type MonthlyReport = {
  month: string;
  totals: { income: number; expenses: number; net: number };
  categories: { category: string; total: number }[];
  daily: { date: string; income: number; expenses: number }[];
  budgets: { category: string; monthly_limit: number }[];
};

export default function MonthlyReportPanel({ compact = false }: { compact?: boolean }) {
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [report, setReport] = useState<MonthlyReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    fetch(`/api/reports?month=${encodeURIComponent(month)}`, { signal: controller.signal })
      .then(async (response) => {
        const body = await response.json();
        if (!response.ok) throw new Error(body.error || "Unable to load this report.");
        setReport(body as MonthlyReport);
      })
      .catch((requestError: unknown) => {
        if (requestError instanceof DOMException && requestError.name === "AbortError") return;
        setError(requestError instanceof Error ? requestError.message : "Unable to load this report.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [month]);

  const maxCategory = Math.max(1, ...(report?.categories.map((item) => item.total) ?? []));
  const budgetByCategory = new Map((report?.budgets ?? []).map((budget) => [budget.category, Number(budget.monthly_limit)]));

  return (
    <section className="rounded-[22px] border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 dark:border-white/10 dark:bg-[#111827]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          {!compact && <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">Monthly report</p>}
          <h2 className={`${compact ? "text-base" : "mt-2 text-xl"} font-display font-bold tracking-[-0.04em] text-ink dark:text-white`}>
            {compact ? "Spending overview" : "Your monthly picture"}
          </h2>
        </div>
        <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
          <span className="sr-only">Choose report month</span>
          <input type="month" value={month} onChange={(event) => setMonth(event.target.value)} className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-ink outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100 dark:border-white/10 dark:bg-[#111827] dark:text-white dark:focus:ring-violet-500/10" />
        </label>
      </div>

      {loading ? (
        <p role="status" className="py-12 text-center text-sm text-slate-400">Building your report…</p>
      ) : error ? (
        <p role="alert" className="mt-5 rounded-xl bg-rose-50 p-4 text-sm text-rose-800 dark:bg-rose-400/10 dark:text-rose-200">{error}</p>
      ) : report ? (
        <>
          <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
            {[
              ["Income", report.totals.income, ArrowDownLeft, "text-emerald-700 dark:text-emerald-300"],
              ["Spent", report.totals.expenses, ArrowUpRight, "text-coral dark:text-orange-300"],
              ["Net", report.totals.net, BarChart3, "text-violet-700 dark:text-violet-300"],
            ].map(([label, value, Icon, color]) => {
              const DisplayIcon = Icon as typeof BarChart3;
              return (
                <div key={String(label)} className="rounded-2xl bg-slate-50 p-3 dark:bg-white/5 sm:p-4">
                  <div className={`flex items-center gap-1.5 text-[9px] font-semibold sm:text-[10px] ${String(color)}`}><DisplayIcon className="h-3.5 w-3.5" />{String(label)}</div>
                  <div className="mt-2 truncate font-display text-sm font-bold tracking-[-0.04em] text-ink dark:text-white sm:text-lg">{formatCurrency(Number(value))}</div>
                </div>
              );
            })}
          </div>

          {report.categories.length ? (
            <div className="mt-6">
              <h3 className="text-xs font-bold text-ink dark:text-white">Where your spending went</h3>
              <div className="mt-3 space-y-3">
                {report.categories.slice(0, compact ? 4 : 8).map((category) => {
                  const budget = budgetByCategory.get(category.category);
                  const progress = budget ? Math.min(100, (category.total / budget) * 100) : null;
                  return (
                    <div key={category.category}>
                      <div className="mb-1.5 flex items-center justify-between gap-3 text-[10px]">
                        <span className="truncate font-semibold text-slate-600 dark:text-slate-300">{category.category}</span>
                        <span className="shrink-0 font-bold text-ink dark:text-white">{formatCurrency(category.total)}{budget ? <span className="font-medium text-slate-400"> / {formatCurrency(budget)}</span> : null}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-violet-50 dark:bg-white/10">
                        <div className={`h-full rounded-full ${progress !== null && progress >= 100 ? "bg-coral" : "bg-gradient-to-r from-royal to-electric"}`} style={{ width: `${progress === null ? (category.total / maxCategory) * 100 : progress}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-200 p-7 text-center dark:border-white/10">
              <p className="text-sm font-semibold text-ink dark:text-white">No spending to chart yet.</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Add transactions and this report will update automatically.</p>
            </div>
          )}
        </>
      ) : null}
    </section>
  );
}
