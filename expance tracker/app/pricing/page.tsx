import Link from "next/link";
import { ArrowRight, Check, Gem, Wallet } from "lucide-react";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const plans = [
  {
    name: "Starter",
    summary: "A better start, at your pace.",
    price: "₹0",
    cadence: "forever",
    icon: Wallet,
    featured: false,
    features: [
      "Connect up to 3 accounts",
      "Spending insights & budgets",
      "One savings goal",
      "Monthly money check-in",
      "Bank-level security",
    ],
  },
  {
    name: "Plus",
    summary: "For all the good things ahead.",
    price: "₹499",
    cadence: "month",
    icon: Gem,
    featured: true,
    features: [
      "Unlimited connected accounts",
      "Everything in Starter",
      "Unlimited savings goals",
      "Shared household planning",
      "Subscription tracking",
      "Priority human support",
    ],
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-[#fbfaff]">
      <SiteHeader />
      <section className="aurora px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-violet-700">Simple, honest pricing</span>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-[-0.06em] text-ink sm:text-6xl">A little clarity.<br />A lot of possibility.</h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">Start with the essentials. Find your rhythm. Add a little more when you’re ready—no pressure, ever.</p>
        </div>
      </section>
      <section className="px-5 pb-24 sm:px-8">
        <div className="mx-auto grid max-w-[850px] gap-5 md:grid-cols-2">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <article key={plan.name} id={plan.featured ? "plus" : "starter"} className={`relative overflow-hidden rounded-[28px] p-7 sm:p-9 ${plan.featured ? "bg-gradient-to-br from-violet-700 to-indigo-800 text-white shadow-[0_24px_70px_-34px_rgba(87,47,185,.75)]" : "border border-violet-100 bg-white shadow-card"}`}>
                {plan.featured && <span className="absolute right-0 top-0 rounded-bl-2xl bg-white/15 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.13em] text-violet-50">Most popular</span>}
                <div className="flex items-center justify-between">
                  <div><h2 className="font-display text-2xl font-bold tracking-[-0.04em]">{plan.name}</h2><p className={`mt-1 text-sm ${plan.featured ? "text-violet-100/70" : "text-slate-500"}`}>{plan.summary}</p></div>
                  <span className={`grid h-11 w-11 place-items-center rounded-2xl ${plan.featured ? "bg-white/10 text-violet-100" : "bg-violet-100 text-violet-700"}`}><Icon className="h-5 w-5" /></span>
                </div>
                <div className="mt-8 flex items-baseline gap-1"><span className="font-display text-5xl font-bold tracking-[-0.07em]">{plan.price}</span><span className={`text-sm ${plan.featured ? "text-violet-100/70" : "text-slate-500"}`}>/ {plan.cadence}</span></div>
                <Link href="/sign-up" className={`mt-6 flex h-12 items-center justify-center rounded-full text-sm font-semibold transition hover:-translate-y-0.5 ${plan.featured ? "bg-white text-violet-800 hover:bg-violet-50" : "border border-violet-200 bg-white text-ink hover:bg-violet-50"}`}>
                  Create a free account <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <ul className="mt-8 space-y-3.5 text-sm">
                  {plan.features.map((feature) => <li key={feature} className={`flex gap-2.5 ${plan.featured ? "text-violet-50/90" : "text-slate-600"}`}><Check className={`h-4 w-4 shrink-0 ${plan.featured ? "text-emerald-300" : "text-emerald-600"}`} />{feature}</li>)}
                </ul>
              </article>
            );
          })}
        </div>
        <p className="mt-7 text-center text-xs text-slate-400">Plan prices are informational in this build; paid checkout is not connected. Account creation uses your own Supabase project.</p>
        <div className="mt-6 text-center"><Link href="/#faq" className="text-sm font-semibold text-violet-700 hover:text-violet-900">Questions? Visit our FAQ <ArrowRight className="ml-1 inline h-4 w-4" /></Link></div>
      </section>
      <SiteFooter />
    </main>
  );
}
