"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Bell,
  Check,
  CircleHelp,
  CreditCard,
  Gem,
  Goal,
  Heart,
  Landmark,
  Menu,
  MessageCircle,
  MoreHorizontal,
  PiggyBank,
  Play,
  Shield,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/theme-toggle";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const featureItems = [
  {
    icon: Landmark,
    title: "All your accounts, together",
    text: "Bring your accounts into one beautifully clear view. No more jumping between apps.",
    color: "bg-violet-100 text-violet-700",
  },
  {
    icon: BarChart3,
    title: "Spending that makes sense",
    text: "See where it goes with smart categories that learn what matters to you.",
    color: "bg-blue-100 text-blue-700",
  },
  {
    icon: Goal,
    title: "Goals with a game plan",
    text: "Turn big milestones into small, doable steps you can feel good about.",
    color: "bg-rose-100 text-rose-700",
  },
  {
    icon: Bell,
    title: "A heads-up, not a lecture",
    text: "Get a gentle nudge before a bill lands or a subscription renews.",
    color: "bg-amber-100 text-amber-700",
  },
  {
    icon: CreditCard,
    title: "Subscriptions, uncovered",
    text: "Find recurring charges in seconds and decide what still earns its place.",
    color: "bg-cyan-100 text-cyan-700",
  },
  {
    icon: ShieldCheck,
    title: "Your privacy comes first",
    text: "Bank-level encryption and a read-only connection keep your money yours.",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: TrendingUp,
    title: "A clearer path forward",
    text: "Turn your everyday money habits into a long-term picture you can trust.",
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    icon: MessageCircle,
    title: "A human when you need one",
    text: "Talk to a real, thoughtful person—not a maze of help articles.",
    color: "bg-fuchsia-100 text-fuchsia-700",
  },
];

const questions = [
  {
    question: "Is Finova really free to get started?",
    answer:
      "Yes. Finova Starter is free, forever. It gives you the essentials to connect accounts, understand your spending, and start saving with one goal. Upgrade only when you want more.",
  },
  {
    question: "How does Finova keep my information safe?",
    answer:
      "Your data is protected with bank-level 256-bit encryption, secure infrastructure, and read-only account connections. We never see or store your bank login credentials, and we never sell your data.",
  },
  {
    question: "Which banks can I connect?",
    answer:
      "Finova securely connects to thousands of banks and credit unions across the U.S. If yours isn't available yet, our support team can let you know when it joins.",
  },
  {
    question: "Can I cancel my plan whenever I want?",
    answer:
      "Absolutely. You can change or cancel your plan at any time from your account settings. No calls, no awkward conversations, and no hidden fees.",
  },
  {
    question: "Can I use Finova with a partner?",
    answer:
      "Finova Plus supports shared goals and household spending, so you and your partner can plan together while keeping personal accounts private.",
  },
];

const navLinks = [
  ["Features", "#features"],
  ["How it works", "#how-it-works"],
  ["Our story", "#story"],
  ["Pricing", "/pricing"],
];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 rounded-md font-display text-[1.35rem] font-extrabold tracking-[-0.06em] ${
        light ? "text-white" : "text-ink"
      }`}
      aria-label="Finova home"
    >
      <span className="relative grid h-8 w-8 place-items-center rounded-[11px] bg-violet-600 text-white shadow-md shadow-violet-700/20">
        <span className="absolute left-[9px] top-[7px] h-[14px] w-[14px] rotate-45 rounded-[4px] border-[2.5px] border-white" />
        <span className="absolute bottom-[7px] right-[8px] h-[5px] w-[5px] rounded-full bg-violet-200" />
      </span>
      finova
    </Link>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = true,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      <span className="mb-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.19em] text-violet-700">
        <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-bold leading-[1.13] tracking-[-0.055em] text-ink sm:text-4xl lg:text-[3.25rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">{description}</p>
      )}
    </div>
  );
}

function Chart({ period }: { period: string }) {
  const paths: Record<string, string> = {
    "1W": "M0 123 C22 113 24 90 47 102 S77 125 96 93 S123 92 145 79 S174 91 194 66 S222 73 244 43 S278 54 304 27",
    "1M": "M0 122 C22 111 30 117 48 99 S75 108 96 83 S122 94 145 64 S173 83 194 50 S222 64 244 37 S278 43 304 17",
    "3M": "M0 115 C20 117 25 101 47 108 S76 82 96 91 S121 65 145 76 S172 48 194 58 S221 38 244 46 S279 20 304 13",
    "1Y": "M0 123 C24 102 23 118 48 89 S74 96 96 71 S121 88 145 57 S170 69 194 43 S221 54 244 28 S280 39 304 8",
  };
  const path = paths[period] ?? paths["1M"];

  return (
    <svg
      viewBox="0 0 304 145"
      role="img"
      aria-label={`Net worth trend over the last ${period === "1W" ? "week" : period === "1Y" ? "year" : period === "3M" ? "three months" : "month"}`}
      className="h-full w-full overflow-visible"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#8a5cf6" stopOpacity=".2" />
          <stop offset="100%" stopColor="#8a5cf6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${path} L304 145 L0 145 Z`} fill="url(#chartFill)" />
      <path d="M0 35 H304 M0 82 H304 M0 130 H304" stroke="#eeeaf7" strokeDasharray="3 5" />
      <path d={path} className="line-chart" fill="none" stroke="#7650e9" strokeWidth="3" strokeLinecap="round" />
      <circle cx="304" cy={path.split(" ").slice(-1)[0]?.split(",")[1]} r="5" fill="#fff" stroke="#7650e9" strokeWidth="3" />
    </svg>
  );
}

function DashboardPreview() {
  const [period, setPeriod] = useState("1M");
  const periods = ["1W", "1M", "3M", "1Y"];
  return (
    <div className="relative mx-auto w-full max-w-[600px] animate-float">
      <div className="absolute -inset-8 rounded-[40px] bg-violet-400/20 blur-3xl" />
      <div className="relative rounded-[25px] border border-white/90 bg-white p-3 shadow-[0_35px_100px_-42px_rgba(46,27,102,0.38)] sm:rounded-[30px] sm:p-4">
        <div className="flex items-center justify-between border-b border-slate-100 px-2 pb-3 sm:px-3">
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-violet-100 text-violet-700">
              <Wallet className="h-[18px] w-[18px]" />
            </div>
            <div>
              <div className="text-xs font-bold text-ink">Your overview</div>
              <div className="mt-0.5 text-[10px] text-slate-400">All accounts · Just now</div>
            </div>
          </div>
          <Link href="/sign-up" aria-label="Open your Finova dashboard" className="rounded-full p-2 text-slate-400 hover:bg-slate-50">
            <MoreHorizontal className="h-5 w-5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2.5 px-1 pt-3 sm:gap-3 sm:px-2 sm:pt-4">
          <div className="rounded-2xl bg-[#f7f5fc] p-3.5 sm:p-4">
            <div className="flex items-center gap-1.5 text-[10px] font-medium text-slate-500 sm:text-[11px]">
              Total balance <CircleHelp className="h-3 w-3" />
            </div>
            <div className="mt-2 font-display text-xl font-bold tracking-[-0.05em] text-ink sm:text-[26px]">₹24,680</div>
            <div className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 sm:text-[11px]">
              <TrendingUp className="h-3 w-3" /> 12.8% <span className="font-normal text-slate-400">this month</span>
            </div>
          </div>
          <div className="rounded-2xl bg-[#f7f5fc] p-3.5 sm:p-4">
            <div className="flex items-center gap-1.5 text-[10px] font-medium text-slate-500 sm:text-[11px]">
              Left to spend <CircleHelp className="h-3 w-3" />
            </div>
            <div className="mt-2 font-display text-xl font-bold tracking-[-0.05em] text-ink sm:text-[26px]">₹1,240</div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-violet-100">
              <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-violet-600 to-indigo-400" />
            </div>
            <div className="mt-1.5 text-[10px] text-slate-400">68% of monthly budget</div>
          </div>
        </div>

        <div className="px-1 pb-1 pt-4 sm:px-2 sm:pt-5">
          <div className="mb-2 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-ink">Net worth</div>
              <div className="mt-1 text-[10px] text-slate-400">You’re trending in the right direction</div>
            </div>
            <div className="flex rounded-lg bg-[#f6f4fa] p-0.5" role="group" aria-label="Net worth chart time period">
              {periods.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPeriod(item)}
                  aria-pressed={period === item}
                  className={`rounded-md px-2 py-1 text-[9px] font-semibold transition sm:px-2.5 ${
                    period === item ? "bg-white text-violet-700 shadow-sm" : "text-slate-400 hover:text-slate-700"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="h-[118px] sm:h-[140px]">
            <Chart period={period} />
          </div>
          <div className="mt-1 flex justify-between px-1 text-[9px] text-slate-400">
            <span>May 1</span><span>May 8</span><span>May 15</span><span>May 22</span><span>May 31</span>
          </div>
        </div>

        <div className="mx-1 mt-3 flex items-center justify-between rounded-2xl border border-slate-100 px-3 py-2.5 sm:mx-2 sm:py-3">
          <div className="flex items-center gap-2.5">
            <div className="grid h-8 w-8 place-items-center rounded-full bg-amber-50 text-amber-600">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <div className="text-[10px] font-bold text-ink sm:text-[11px]">You’re building a great habit</div>
              <div className="mt-0.5 text-[9px] text-slate-400 sm:text-[10px]">Savings are up 8% this month</div>
            </div>
          </div>
          <ArrowRight aria-hidden="true" className="h-4 w-4 text-violet-500" />
        </div>
      </div>
      <div className="absolute -bottom-8 -left-5 hidden items-center gap-3 rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-card sm:flex">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
          <PiggyBank className="h-5 w-5" />
        </div>
        <div>
          <div className="text-[10px] text-slate-400">This month saved</div>
          <div className="mt-0.5 text-sm font-bold text-ink">+₹420.00 <span className="text-[10px] font-medium text-emerald-600">↑ 18%</span></div>
        </div>
      </div>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Logo />
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {navLinks.map(([label, href]) => (
            <Link key={label} href={href} className="text-[13px] font-medium text-slate-600 transition hover:text-violet-700">
              {label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Link href="/sign-in" className="rounded-full px-3 py-2 text-[13px] font-semibold text-slate-600 hover:text-ink">Log in</Link>
          <ThemeToggle />
          <Button asChild size="sm" className="h-10 px-5">
            <Link href="/sign-up">Get started <ArrowRight className="h-3.5 w-3.5" /></Link>
          </Button>
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid h-10 w-10 place-items-center rounded-full border border-violet-100 bg-white/80 text-ink"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-4 rounded-2xl border border-violet-100 bg-white p-3 shadow-soft md:hidden"
          >
            {navLinks.map(([label, href]) => (
              <Link key={label} href={href} onClick={() => setMenuOpen(false)} className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-violet-50">
                {label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
              <Button variant="outline" asChild className="w-full">
                <Link href="/sign-in" onClick={() => setMenuOpen(false)}>Log in</Link>
              </Button>
              <Button variant="violet" asChild className="w-full">
                <Link href="/sign-up" onClick={() => setMenuOpen(false)}>Get started</Link>
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export default function FinovaLanding() {
  const reduceMotion = useReducedMotion();
  const reveal = {
    initial: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: 0.55, ease: "easeOut" as const },
  };

  return (
    <main className="overflow-hidden">
      <section className="aurora relative min-h-[785px] overflow-hidden pb-20 pt-[122px] sm:pt-[142px] lg:min-h-[850px] lg:pb-28 lg:pt-[174px]">
        <div className="pointer-events-none absolute inset-0 opacity-35">
          <div className="grid-dots absolute inset-x-0 top-0 h-[540px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <div className="absolute -left-40 top-16 h-80 w-80 animate-aurora rounded-full bg-violet-300/30 blur-[90px]" />
          <div className="absolute -right-32 top-32 h-96 w-96 animate-aurora rounded-full bg-indigo-300/30 blur-[110px]" />
        </div>
        <Header />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-6 lg:px-12">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mx-auto w-full max-w-[560px] text-center lg:mx-0 lg:text-left"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-200/70 bg-white/65 px-3.5 py-2 text-[11px] font-semibold text-violet-800 shadow-sm backdrop-blur">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-violet-600 text-white"><Sparkles className="h-3 w-3" /></span>
              Money, meet a fresh perspective
              <ArrowRight className="h-3 w-3 text-violet-500" />
            </div>
            <h1 className="font-display text-[3.25rem] font-bold leading-[1.04] tracking-[-0.075em] text-ink sm:text-6xl lg:text-[4.45rem]">
              Make money
              <br />
              <span className="bg-gradient-to-r from-violet-700 via-violet-600 to-indigo-500 bg-clip-text text-transparent">feel simpler.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-[460px] text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 lg:mx-0">
              A clearer picture of your money, and a calmer path to what comes next. Finally, finance that feels like it’s on your side.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              <Button variant="violet" size="lg" asChild>
                <Link href="/sign-up">Start for free <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Link href="#how-it-works" className="group inline-flex h-14 items-center gap-2 rounded-full px-5 text-sm font-semibold text-ink transition hover:bg-white/70">
                <span className="grid h-8 w-8 place-items-center rounded-full border border-violet-200 bg-white text-violet-700 transition group-hover:scale-105"><Play className="ml-0.5 h-3.5 w-3.5 fill-current" /></span>
                See how it works
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-medium text-slate-500 lg:justify-start">
              <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-emerald-600" /> Free forever plan</span>
              <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-emerald-600" /> No credit card needed</span>
            </div>
            <div className="mt-9 flex items-center justify-center gap-3 lg:justify-start">
              <div className="flex -space-x-2">
                {["M", "J", "A", "S"].map((initial, index) => (
                  <span key={initial} className={`grid h-8 w-8 place-items-center rounded-full border-2 border-[#f6f3ff] text-[10px] font-bold text-white ${["bg-violet-500", "bg-indigo-500", "bg-rose-400", "bg-amber-500"][index]}`}>
                    {initial}
                  </span>
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1 text-[11px] font-bold text-ink">
                  <span className="tracking-[0.07em] text-amber-500">★★★★★</span> 4.9/5
                </div>
                <div className="mt-0.5 text-[10px] text-slate-500">Loved by 24,000+ money people</div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[620px] lg:ml-auto"
          >
            <DashboardPreview />
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#fbfaff] to-transparent" />
      </section>

      <section aria-label="Trusted by" className="relative border-y border-violet-100/70 bg-[#fbfaff] py-7">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-center gap-x-10 gap-y-4 px-5 text-slate-400 sm:gap-x-14">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">A little more peace of mind</span>
          <span className="font-display text-sm font-extrabold tracking-tight sm:text-base">the<span className="text-violet-500">financial</span>brand</span>
          <span className="font-display text-sm font-bold tracking-[-0.06em] sm:text-base">bloom<span className="font-normal">berg</span></span>
          <span className="flex items-center gap-1.5 text-sm font-bold tracking-tight sm:text-base"><span className="h-3.5 w-3.5 rounded-full border-[3px] border-current" />NORTHSTAR</span>
          <span className="font-display text-sm font-extrabold tracking-[-0.04em] sm:text-base">good<span className="font-normal">money</span></span>
        </div>
      </section>

      <section id="features" className="bg-[#fbfaff] px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto max-w-[1180px]">
          <motion.div {...reveal}>
            <SectionHeading
              eyebrow="A better relationship with money"
              title={<>Everything you need.<br className="hidden sm:block" /> Nothing you don’t.</>}
              description="The tools to see the whole picture, make a plan that fits your real life, and feel a little more in control every day."
            />
          </motion.div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featureItems.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.article
                  key={feature.title}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: (index % 4) * 0.05 }}
                  className="group rounded-[22px] border border-violet-100/80 bg-white/80 p-6 shadow-[0_10px_35px_-28px_rgba(51,36,96,.2)] transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-card sm:p-7"
                >
                  <div className={`grid h-12 w-12 place-items-center rounded-[15px] ${feature.color} transition-transform duration-300 group-hover:scale-105`}>
                    <Icon className="h-[21px] w-[21px]" strokeWidth={1.8} />
                  </div>
                  <h3 className="mt-5 font-display text-[17px] font-bold tracking-[-0.04em] text-ink">{feature.title}</h3>
                  <p className="mt-2.5 text-sm leading-6 text-slate-500">{feature.text}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="relative overflow-hidden bg-white px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-100/70 blur-[100px]" />
        <div className="relative mx-auto grid max-w-[1180px] items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <motion.div {...reveal}>
            <SectionHeading
              eyebrow="It’s easy from here"
              title={<>A little clarity<br />goes a long way.</>}
              description="No spreadsheets, financial jargon, or overnight life changes. Just a few small steps toward feeling better about your money."
              centered={false}
            />
            <div className="mt-10 space-y-7">
              {[
                ["01", "Bring it all together", "Securely connect your accounts in a few taps. Your whole financial picture, finally in one place."],
                ["02", "See what’s really going on", "Get a friendly, no-judgment breakdown of where things stand and what you can do next."],
                ["03", "Make your next move", "Choose a goal, make a plan that works for you, and watch your progress add up."],
              ].map(([number, title, text]) => (
                <div key={number} className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-violet-200 bg-violet-50 font-display text-xs font-bold text-violet-700">{number}</span>
                  <div>
                    <h3 className="font-display text-base font-bold tracking-[-0.03em] text-ink">{title}</h3>
                    <p className="mt-1.5 max-w-md text-sm leading-6 text-slate-500">{text}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" asChild className="mt-9">
              <Link href="/sign-up">Find your fresh start <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </motion.div>

          <motion.div {...reveal} className="relative mx-auto w-full max-w-[540px]">
            <div className="absolute inset-8 rounded-[35px] bg-violet-200/60 blur-3xl" />
            <div className="relative rounded-[28px] border border-violet-100 bg-[#f9f7ff] p-4 shadow-soft sm:p-6">
              <div className="rounded-[22px] border border-white bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-400">Your next chapter</div>
                    <div className="mt-1.5 font-display text-xl font-bold tracking-[-0.05em] text-ink">Emergency fund</div>
                  </div>
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-violet-100 text-violet-700"><Goal className="h-5 w-5" /></div>
                </div>
                <div className="mt-8 flex items-end justify-between">
                  <div>
                    <div className="font-display text-[2rem] font-bold tracking-[-0.06em] text-ink">₹3,240</div>
                    <div className="mt-1 text-xs text-slate-500">of your ₹5,000 goal</div>
                  </div>
                  <span className="mb-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">65% there</span>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-violet-100">
                  <motion.div initial={{ width: "0%" }} whileInView={{ width: "65%" }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 }} className="h-full rounded-full bg-gradient-to-r from-violet-600 to-indigo-400" />
                </div>
                <div className="mt-3 flex justify-between text-[10px] text-slate-400"><span>Started in January</span><span>On track for August ✨</span></div>
                <div className="mt-7 rounded-2xl bg-[#f8f6fd] p-4">
                  <div className="flex items-start gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white text-violet-600 shadow-sm"><Sparkles className="h-4 w-4" /></span>
                    <p className="text-xs leading-5 text-slate-600">You’ve saved <strong className="text-ink">₹180 more</strong> this month than last. Keep doing your thing.</p>
                  </div>
                </div>
                <Link href="/sign-up" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 hover:text-violet-900">
                  Explore your goals <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="absolute -right-3 top-1/3 hidden rounded-2xl border border-white bg-white px-4 py-3 shadow-card sm:block">
                <div className="flex items-center gap-2">
                  <div className="grid h-8 w-8 place-items-center rounded-full bg-emerald-50 text-emerald-600"><Check className="h-4 w-4" /></div>
                  <div><div className="text-[9px] text-slate-400">Automatic save</div><div className="text-xs font-bold text-ink">+₹25 this week</div></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="analytics" className="relative overflow-hidden bg-[#17132c] px-5 py-24 text-white sm:px-8 sm:py-28 lg:px-12">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full bg-violet-600/30 blur-[120px]" />
          <div className="absolute -bottom-64 left-1/4 h-[500px] w-[500px] rounded-full bg-indigo-700/20 blur-[120px]" />
          <div className="dashboard-grid absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]" />
        </div>
        <div className="relative mx-auto grid max-w-[1180px] items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <motion.div {...reveal}>
            <span className="mb-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.19em] text-violet-300"><span className="h-1.5 w-1.5 rounded-full bg-violet-300" />The bigger picture</span>
            <h2 className="font-display text-3xl font-bold leading-[1.13] tracking-[-0.055em] text-white sm:text-4xl lg:text-[3.2rem]">
              Your money story,<br /><span className="text-violet-300">beautifully told.</span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-violet-100/70 sm:text-lg">
              Numbers are useful. Knowing what they mean for you is everything. See the patterns, celebrate the wins, and get a better feel for what’s ahead.
            </p>
            <div className="mt-9 space-y-4">
              {[
                ["The good stuff, made visible", "Simple, visual insights—not walls of numbers."],
                ["Forward-looking, never judgmental", "A clear view of what’s possible from here."],
                ["Made for your real life", "Personalized context that gets more useful over time."],
              ].map(([title, detail]) => (
                <div key={title} className="flex gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-violet-400/20 text-violet-200"><Check className="h-3 w-3" /></span>
                  <div><h3 className="text-sm font-semibold text-white">{title}</h3><p className="mt-1 text-xs leading-5 text-violet-100/55">{detail}</p></div>
                </div>
              ))}
            </div>
            <Button variant="light" asChild className="mt-9">
              <Link href="/sign-up">See your full picture <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </motion.div>
          <motion.div {...reveal} className="relative mx-auto w-full max-w-[560px]">
            <div className="rounded-[25px] border border-white/10 bg-white/[0.07] p-4 shadow-[0_35px_100px_-40px_rgba(0,0,0,.6)] backdrop-blur-xl sm:rounded-[30px] sm:p-6">
              <div className="flex items-center justify-between">
                <div><div className="text-xs font-semibold text-white/70">Financial wellness</div><div className="mt-1 font-display text-2xl font-bold tracking-[-0.05em] text-white">Looking good, Alex.</div></div>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-violet-200"><Sparkles className="h-5 w-5" /></span>
              </div>
              <div className="mt-7 grid grid-cols-3 gap-2.5 sm:gap-3">
                {[
                  ["Savings rate", "18%", "+4.2%"],
                  ["Debt paid", "₹2.4k", "this year"],
                  ["On track", "3 of 4", "goals"],
                ].map(([label, value, change]) => (
                  <div key={label} className="rounded-2xl border border-white/[0.08] bg-white/[0.05] p-3 sm:p-4">
                    <div className="text-[9px] text-violet-100/50 sm:text-[10px]">{label}</div>
                    <div className="mt-2 font-display text-lg font-bold tracking-[-0.04em] sm:text-xl">{value}</div>
                    <div className="mt-1 text-[9px] font-medium text-emerald-300 sm:text-[10px]">{change}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4 sm:p-5">
                <div className="flex items-start justify-between">
                <div><div className="text-[10px] text-violet-100/55">Your net worth</div><div className="mt-1.5 font-display text-2xl font-bold tracking-[-0.05em]">₹38,920 <span className="text-sm font-medium text-emerald-300">↗ 12.8%</span></div></div>
                  <div className="rounded-lg bg-emerald-400/10 px-2 py-1 text-[9px] font-bold text-emerald-300">ON THE RISE</div>
                </div>
                <div className="mt-5 h-[160px] rounded-xl bg-gradient-to-b from-violet-400/[0.08] to-transparent p-2">
                  <svg viewBox="0 0 460 150" className="h-full w-full" role="img" aria-label="Net worth chart trending upward">
                    <defs><linearGradient id="darkChartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#a78bfa" stopOpacity=".25" /><stop offset="100%" stopColor="#a78bfa" stopOpacity="0" /></linearGradient></defs>
                    <path d="M0 128 C35 122 40 99 75 106 S110 113 145 87 S180 101 214 70 S250 84 285 53 S320 65 355 36 S395 52 460 9 L460 150 L0 150 Z" fill="url(#darkChartFill)" />
                    <path d="M0 128 C35 122 40 99 75 106 S110 113 145 87 S180 101 214 70 S250 84 285 53 S320 65 355 36 S395 52 460 9" fill="none" stroke="#b9a1ff" strokeWidth="3" strokeLinecap="round" />
                    <path d="M0 40 H460 M0 85 H460 M0 130 H460" stroke="rgba(255,255,255,.09)" strokeDasharray="4 7" />
                    <circle cx="460" cy="9" r="5" fill="#fff" stroke="#b9a1ff" strokeWidth="3" />
                  </svg>
                </div>
                <div className="mt-1 flex justify-between px-1 text-[9px] text-violet-100/40"><span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span></div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-white/10 bg-[#282141] px-4 py-3 shadow-xl sm:block">
              <div className="flex items-center gap-2.5"><span className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-400/10 text-emerald-300"><ArrowUpRight className="h-4 w-4" /></span><div><div className="text-[9px] text-violet-100/50">A little progress</div><div className="mt-0.5 text-xs font-bold text-white">You’re up 12.8% this year</div></div></div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="story" className="bg-[#fbfaff] px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto max-w-[1180px]">
          <motion.div {...reveal}><SectionHeading eyebrow="Good people. Good money." title={<>For real life. <span className="text-violet-600">And all its what-ifs.</span></>} description="Good with money doesn’t mean perfect with money. It means knowing where you stand, and feeling like you have options." /></motion.div>
          <div className="mt-14 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <motion.div {...reveal} className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-violet-700 via-violet-700 to-indigo-800 p-7 text-white shadow-soft sm:p-10">
              <div className="absolute -right-14 -top-14 h-52 w-52 rounded-full border border-white/10" />
              <div className="absolute -right-3 -top-3 h-32 w-32 rounded-full border border-white/10" />
              <div className="relative z-10 max-w-lg">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-violet-100"><Heart className="h-5 w-5" /></div>
                <h3 className="mt-8 font-display text-2xl font-bold leading-tight tracking-[-0.05em] sm:text-3xl">We believe feeling good about money should feel good.</h3>
                <p className="mt-4 text-sm leading-7 text-violet-100/75">That means no shame, no jargon, and no “one-size-fits-all” advice. Just a thoughtful little corner of the internet that helps you make sense of your money—and your next move.</p>
                <Link href="/our-story" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:gap-3">A little more about us <ArrowRight className="h-4 w-4" /></Link>
              </div>
              <div className="absolute bottom-0 right-0 hidden h-56 w-56 translate-x-8 translate-y-8 items-center justify-center rounded-full border border-white/10 sm:flex">
                <div className="h-40 w-40 rounded-full border border-white/10" />
              </div>
            </motion.div>
            <motion.div {...reveal} className="rounded-[28px] border border-violet-100 bg-white p-7 shadow-card sm:p-9">
              <div className="flex gap-1 text-amber-500" aria-label="5 out of 5 stars">★★★★★</div>
              <blockquote className="mt-5 font-display text-xl font-semibold leading-[1.55] tracking-[-0.035em] text-ink sm:text-[22px]">
                “For the first time, I don’t dread looking at my bank account. Finova made money feel manageable—and even a little exciting.”
              </blockquote>
              <div className="mt-8 flex items-center gap-3 border-t border-slate-100 pt-6">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-rose-200 to-amber-100 font-display text-sm font-bold text-rose-800">JM</div>
                <div><div className="text-sm font-bold text-ink">Jordan M.</div><div className="mt-0.5 text-xs text-slate-500">Finova member since 2022</div></div>
                <BadgeCheck className="ml-auto h-5 w-5 text-violet-500" aria-label="Verified member" />
              </div>
            </motion.div>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {[
              ["“I finally know where my paycheck goes—and I actually have money left at the end of the month.”", "Taylor R.", "Saving for their first home"],
              ["“It’s the first finance app that talks to me like a person, not a portfolio.”", "Alex C.", "Building better habits"],
              ["“We made our first shared savings goal. It’s the most optimistic our finances have felt.”", "Sam & Lee", "Planning their next chapter"],
            ].map(([quote, name, detail], index) => (
              <motion.article {...reveal} key={`testimonial-${index}-${name}`} className="rounded-[22px] border border-violet-100/80 bg-white p-6 shadow-[0_10px_35px_-28px_rgba(51,36,96,.2)]">
                <blockquote>
                  <div className="text-xs tracking-[0.1em] text-amber-500" aria-label="5 out of 5 stars">★★★★★</div>
                  <p className="mt-4 text-sm leading-6 text-slate-700">{quote}</p>
                  <footer className="mt-5 border-t border-slate-100 pt-4"><div className="text-xs font-bold text-ink">{name}</div><div className="mt-1 text-[10px] text-slate-400">{detail}</div></footer>
                </blockquote>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing-preview" className="bg-white px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto max-w-[1180px]">
          <motion.div {...reveal}><SectionHeading eyebrow="Room to grow" title={<>A plan for where you are.<br className="hidden sm:block" /> And where you’re headed.</>} description="Start with the essentials. Find your rhythm. Add a little more when you’re ready." /></motion.div>
          <div className="mx-auto mt-12 grid max-w-[850px] gap-4 md:grid-cols-2">
            <motion.article {...reveal} className="rounded-[26px] border border-violet-100 bg-[#fbfaff] p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <div><h3 className="font-display text-xl font-bold tracking-[-0.04em] text-ink">Starter</h3><p className="mt-1 text-sm text-slate-500">A better start, at your pace.</p></div>
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-100 text-violet-700"><Wallet className="h-5 w-5" /></div>
              </div>
              <div className="mt-7 flex items-baseline gap-1"><span className="font-display text-4xl font-bold tracking-[-0.07em] text-ink">₹0</span><span className="text-sm text-slate-500">/ forever</span></div>
              <Link href="/sign-up" className="mt-6 flex h-12 items-center justify-center rounded-full border border-violet-200 bg-white text-sm font-semibold text-ink transition hover:border-violet-400 hover:bg-violet-50">Get started free <ArrowRight className="ml-2 h-4 w-4" /></Link>
              <ul className="mt-7 space-y-3 text-sm text-slate-600">
                {["Connect up to 3 accounts", "Spending insights & budgets", "One savings goal", "Monthly money check-in"].map((item) => <li key={item} className="flex gap-2.5"><Check className="h-4 w-4 shrink-0 text-emerald-600" />{item}</li>)}
              </ul>
            </motion.article>
            <motion.article {...reveal} className="relative overflow-hidden rounded-[26px] border border-violet-600 bg-gradient-to-br from-violet-700 via-violet-700 to-indigo-800 p-7 text-white shadow-[0_24px_70px_-34px_rgba(87,47,185,.75)] sm:p-8">
              <div className="absolute right-0 top-0 rounded-bl-2xl bg-white/15 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.13em] text-violet-50">A little extra</div>
              <div className="flex items-center justify-between">
                <div><h3 className="font-display text-xl font-bold tracking-[-0.04em]">Plus</h3><p className="mt-1 text-sm text-violet-100/70">For all the good things ahead.</p></div>
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-violet-100"><Gem className="h-5 w-5" /></div>
              </div>
              <div className="mt-7 flex items-baseline gap-1"><span className="font-display text-4xl font-bold tracking-[-0.07em]">₹499</span><span className="text-sm text-violet-100/70">/ month</span></div>
              <Link href="/pricing#plus" className="mt-6 flex h-12 items-center justify-center rounded-full bg-white text-sm font-semibold text-violet-800 transition hover:-translate-y-0.5 hover:bg-violet-50">Compare plan details <ArrowRight className="ml-2 h-4 w-4" /></Link>
              <ul className="mt-7 space-y-3 text-sm text-violet-50/90">
                {["Unlimited connected accounts", "Everything in Starter", "Unlimited savings goals", "Shared household planning", "Priority human support"].map((item) => <li key={item} className="flex gap-2.5"><Check className="h-4 w-4 shrink-0 text-emerald-300" />{item}</li>)}
              </ul>
            </motion.article>
          </div>
          <p className="mt-6 text-center text-xs text-slate-400">Plan pricing is informational in this build; paid checkout is not connected.</p>
          <div className="mt-5 text-center"><Link href="/pricing" className="inline-flex items-center gap-2 text-sm font-semibold text-violet-700 hover:text-violet-900">See the full plan comparison <ArrowRight className="h-4 w-4" /></Link></div>
        </div>
      </section>

      <section id="faq" className="bg-[#fbfaff] px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto grid max-w-[1050px] gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <motion.div {...reveal}>
            <SectionHeading eyebrow="The little details" title={<>Good questions.<br />Clear answers.</>} description="Still wondering about something? We’re happy to help you feel good about getting started." centered={false} />
            <Link href="mailto:hello@finova.example" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-violet-700 hover:text-violet-900">Talk to our team <ArrowRight className="h-4 w-4" /></Link>
          </motion.div>
          <motion.div {...reveal} className="rounded-[24px] border border-violet-100 bg-white px-5 shadow-card sm:px-7">
            <Accordion type="single" collapsible>
              {questions.map((item, index) => (
                <AccordionItem key={item.question} value={`question-${index}`}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-12">
        <motion.div {...reveal} className="relative mx-auto max-w-[1180px] overflow-hidden rounded-[30px] bg-gradient-to-br from-violet-700 via-violet-700 to-indigo-800 px-6 py-14 text-center text-white shadow-[0_25px_80px_-38px_rgba(82,47,172,.65)] sm:px-12 sm:py-[72px]">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-16 -top-36 h-80 w-80 rounded-full border border-white/[0.08]" />
            <div className="absolute -left-4 -top-24 h-56 w-56 rounded-full border border-white/[0.08]" />
            <div className="absolute -bottom-48 -right-16 h-96 w-96 rounded-full bg-indigo-400/20 blur-2xl" />
          </div>
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-semibold text-violet-50"><Sparkles className="h-3 w-3" />Your next chapter starts here</span>
            <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl font-bold leading-tight tracking-[-0.06em] sm:text-5xl">Feel a little better about money.</h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-violet-100/75 sm:text-base">A clearer view. A plan that’s yours. And the confidence to take the next step.</p>
            <Button variant="light" size="lg" asChild className="mt-7">
              <Link href="/sign-up">Make your free account <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <p className="mt-4 text-[10px] text-violet-100/60">No credit card. No pressure. Just a fresh start.</p>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}

function Footer() {
  return (
    <footer className="border-t border-violet-100 bg-white px-5 pb-8 pt-14 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.7fr_0.8fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-500">A little more clarity. A lot less worry. Money management that meets you where you are.</p>
            <div className="mt-5 flex items-center gap-2 text-xs font-medium text-slate-400"><Shield className="h-4 w-4 text-violet-500" /> Your data is always yours.</div>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-ink">Explore</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-500">
              <Link className="block hover:text-violet-700" href="/#features">Features</Link>
              <Link className="block hover:text-violet-700" href="/pricing">Pricing</Link>
              <Link className="block hover:text-violet-700" href="/#how-it-works">How it works</Link>
              <Link className="block hover:text-violet-700" href="/our-story">Our story</Link>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-ink">The details</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-500">
              <Link className="block hover:text-violet-700" href="/privacy">Privacy</Link>
              <Link className="block hover:text-violet-700" href="/security">Security</Link>
              <Link className="block hover:text-violet-700" href="/terms">Terms</Link>
              <Link className="block hover:text-violet-700" href="/faq">Help & FAQ</Link>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-ink">Say hello</h3>
            <p className="mt-4 text-sm leading-6 text-slate-500">Real humans, happy to help.</p>
            <Link className="mt-2 inline-block text-sm font-semibold text-violet-700 hover:text-violet-900" href="/contact">Contact our team</Link>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-slate-100 pt-6 text-[10px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Finova Financial, Inc. All rights reserved.</span>
          <span>Made for a more feel-good money life. ✳</span>
        </div>
      </div>
    </footer>
  );
}
