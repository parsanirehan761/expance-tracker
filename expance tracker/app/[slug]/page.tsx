import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Heart, ShieldCheck } from "lucide-react";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const content: Record<string, { eyebrow: string; title: string; paragraphs: string[]; icon: "heart" | "shield" }> = {
  "our-story": {
    eyebrow: "A little about us",
    title: "Money should feel like a tool—not a test.",
    paragraphs: [
      "Finova started with a simple belief: everyone deserves to feel more confident about money, without needing a finance degree or a perfect budget.",
      "We’re building thoughtful tools that bring the big picture into focus, help make progress feel possible, and leave judgment out of the conversation.",
      "The best financial plan is the one that works in your real life. We’re here to help you find yours, one small step at a time.",
    ],
    icon: "heart",
  },
  privacy: {
    eyebrow: "Your information is yours",
    title: "Privacy, by design.",
    paragraphs: [
      "This Finova preview does not connect to a bank or collect submitted account data. Form submissions are handled only in your current browser session.",
      "In a live Finova service, any financial account connection should use a secure, read-only provider, and data practices must be disclosed before information is collected.",
      "We believe your data belongs to you. A production service should never sell personal financial data, and should offer clear controls to review and remove it.",
    ],
    icon: "shield",
  },
  security: {
    eyebrow: "Built with care",
    title: "Security is part of the foundation.",
    paragraphs: [
      "This website is a design prototype and does not connect to financial institutions or store personal financial information.",
      "Before a live launch, Finova would need a production security program, audited infrastructure, secure account-linking, and a clear incident response process.",
      "Never share your bank password or sensitive financial details through this demo. For questions, visit our contact page.",
    ],
    icon: "shield",
  },
  terms: {
    eyebrow: "A note about this preview",
    title: "Clear expectations matter.",
    paragraphs: [
      "This website is a non-production Finova concept. Its forms and account flows are illustrative only and do not create an account, initiate a subscription, or transmit data to a service.",
      "Product descriptions, features, prices, testimonials, and financial examples are illustrative design content and do not constitute a financial offer or advice.",
      "Do not use this demo for financial decisions. Always consult a qualified professional for advice tailored to your situation.",
    ],
    icon: "heart",
  },
  faq: {
    eyebrow: "Questions, answered",
    title: "A little more clarity.",
    paragraphs: [
      "Finova is a personal finance SaaS concept designed to help people understand their money, plan for goals, and feel more confident about what comes next.",
      "The demo includes sample dashboard data only. It does not connect to banks, create user accounts, or send messages to a support team.",
      "You can explore the plans on our pricing page, start the example sign-up flow, or contact us using the demo form.",
    ],
    icon: "heart",
  },
};

export function generateStaticParams() {
  return Object.keys(content).map((slug) => ({ slug }));
}

export default async function InformationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = content[slug];
  if (!page) notFound();
  const Icon = page.icon === "shield" ? ShieldCheck : Heart;

  return (
    <main className="min-h-screen bg-[#fbfaff]">
      <SiteHeader />
      <section className="aurora px-5 py-16 sm:px-8 sm:py-24">
        <article className="mx-auto max-w-3xl rounded-[28px] border border-violet-100 bg-white p-7 shadow-soft sm:p-12">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-100 text-violet-700"><Icon className="h-5 w-5" /></span>
          <p className="mt-7 text-[11px] font-bold uppercase tracking-[0.18em] text-violet-700">{page.eyebrow}</p>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.06em] text-ink sm:text-5xl">{page.title}</h1>
          <div className="mt-7 space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
            {page.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <Link href="/contact" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-violet-700 hover:text-violet-900">Still have a question? Contact us <ArrowRight className="h-4 w-4" /></Link>
        </article>
      </section>
      <SiteFooter />
    </main>
  );
}
