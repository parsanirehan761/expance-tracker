import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import ContactForm from "@/components/contact-form";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#fbfaff]">
      <SiteHeader />
      <section className="aurora px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-violet-700">We’re here for you</span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-[-0.06em] text-ink sm:text-5xl">Talk to a real human.</h1>
            <p className="mt-5 text-base leading-7 text-slate-600">Questions about getting started, your plan, or just want to say hi? We’d love to hear from you.</p>
          </div>
          <div className="rounded-[26px] border border-violet-100 bg-white p-6 shadow-card sm:p-8">
            <ContactForm />
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
