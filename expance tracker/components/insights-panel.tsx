"use client";

import { useState } from "react";
import { ArrowRight, BrainCircuit, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function InsightsPanel() {
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState("");
  const [error, setError] = useState("");

  async function generateInsight() {
    setLoading(true);
    setError("");
    setInsight("");
    try {
      const response = await fetch("/api/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ consent }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Unable to generate insights.");
      setInsight(body.insight as string);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to generate insights.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">A fresh perspective</p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.06em] text-ink dark:text-white sm:text-4xl">AI money insights</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">Thoughtful, non-judgmental observations based on your recent spending—not financial advice.</p>

      <section className="mt-7 max-w-3xl rounded-[24px] border border-violet-100 bg-white p-5 shadow-sm sm:p-7 dark:border-white/10 dark:bg-[#111827]">
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-200"><BrainCircuit className="h-5 w-5" /></span>
          <div><h2 className="font-display text-lg font-bold text-ink dark:text-white">A little more perspective</h2><p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">Finova sends aggregated monthly category totals to OpenAI to generate your insight.</p></div>
        </div>

        <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-5 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
          <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-0.5 h-4 w-4 accent-violet-600" />
          <span><strong className="text-ink dark:text-white">I agree to share aggregated transaction totals with OpenAI for this request.</strong> Merchant names, email, account identifiers, and raw transaction descriptions are not sent. The request is not stored by the OpenAI API.</span>
        </label>

        <Button type="button" variant="violet" onClick={() => void generateInsight()} disabled={!consent || loading} className="mt-5">
          {loading ? "Finding a pattern…" : "Generate my insight"} {!loading && <ArrowRight className="h-4 w-4" />}
        </Button>

        {error && <p role="alert" className="mt-4 rounded-xl bg-rose-50 p-4 text-sm leading-6 text-rose-800 dark:bg-rose-400/10 dark:text-rose-200">{error}</p>}
        {insight && (
          <div role="status" aria-live="polite" className="mt-5 rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-indigo-50 p-5 dark:border-white/10 dark:from-violet-500/10 dark:to-indigo-500/10">
            <div className="flex items-center gap-2 text-xs font-bold text-violet-800 dark:text-violet-200"><Sparkles className="h-4 w-4" />Your Finova read</div>
            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-700 dark:text-slate-200">{insight}</p>
          </div>
        )}
      </section>

      <div className="mt-5 flex max-w-3xl items-start gap-2 rounded-xl px-1 text-[10px] leading-5 text-slate-400"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />Insights use only the data you authorize, and are intended for education—not investment, credit, tax, or legal advice.</div>
    </div>
  );
}
