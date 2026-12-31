import Link from "next/link";
import { ArrowRight, CircleAlert, ExternalLink } from "lucide-react";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

export default function SetupNotice({ database = false, error = false }: { database?: boolean; error?: boolean }) {
  return (
    <main className="min-h-screen bg-[#fbfaff]">
      <SiteHeader />
      <section className="aurora px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl rounded-[28px] border border-violet-100 bg-white p-7 shadow-soft sm:p-10">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-amber-50 text-amber-600"><CircleAlert className="h-5 w-5" /></span>
          <p className="mt-7 text-[11px] font-bold uppercase tracking-[0.18em] text-violet-700">One quick setup step</p>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.06em] text-ink sm:text-4xl">
            {error ? "Supabase could not be reached." : database ? "Connect the Finova database." : "Connect your Supabase project."}
          </h1>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            {error
              ? "Finova could not verify your session or profile. Check Supabase availability and project configuration, then try again."
              : database
                ? "Supabase is configured, but the profile query failed or the required schema is not available. Verify the migration and project connectivity, then refresh this page."
                : "Authentication and financial data are intentionally disabled until your own Supabase project is configured. No demo account or fake data is used."}
          </p>
          <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h2 className="text-sm font-bold text-ink">Set these local environment variables</h2>
            <p className="mt-2 font-mono text-xs leading-6 text-slate-600">NEXT_PUBLIC_SUPABASE_URL<br />NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</p>
            <p className="mt-3 text-xs leading-5 text-slate-500">Copy <code className="rounded bg-white px-1 py-0.5">.env.example</code> to <code className="rounded bg-white px-1 py-0.5">.env.local</code>. Never add a service-role key to a NEXT_PUBLIC variable or commit any secrets.</p>
          </div>
          <ol className="mt-6 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-600">
            <li>Create a Supabase project and add its URL and anon key to .env.local.</li>
            <li>Run the SQL migration in <code className="rounded bg-violet-50 px-1.5 py-0.5 text-xs text-violet-800">supabase/migrations</code>.</li>
            <li>Restart the Next.js server and return to sign in.</li>
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/sign-in" className="inline-flex h-11 items-center gap-2 rounded-full bg-violet-600 px-5 text-sm font-semibold text-white hover:bg-violet-700">Go to sign in <ArrowRight className="h-4 w-4" /></Link>
            <Link href="https://supabase.com/dashboard" target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full border border-slate-200 px-5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Supabase dashboard <ExternalLink className="h-3.5 w-3.5" /></Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
