import { notFound } from "next/navigation";
import { ShieldCheck, Users } from "lucide-react";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export default async function AdminPage() {
  const supabase = await getSupabaseServerClient();
  if (!supabase) return null;
  const { data: auth, error: authError } = await supabase.auth.getUser();
  if (authError && authError.name !== "AuthSessionMissingError") {
    console.error("Supabase admin authentication failed:", authError.message);
    return <p role="alert" className="rounded-xl bg-rose-50 p-4 text-sm text-rose-800">Unable to verify admin access. Please try again later.</p>;
  }
  if (!auth.user) notFound();

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", auth.user.id)
    .maybeSingle();
  if (profileError) {
    console.error("Unable to verify Finova admin role:", profileError.message);
    return <p role="alert" className="rounded-xl bg-rose-50 p-4 text-sm text-rose-800">Unable to verify admin access. Please try again later.</p>;
  }
  if (profile?.role !== "admin") notFound();

  const { count, error: countError } = await supabase
    .from("profiles")
    .select("id", { count: "exact", head: true });
  if (countError) {
    console.error("Unable to load admin account count:", countError.message);
    return <p role="alert" className="rounded-xl bg-rose-50 p-4 text-sm text-rose-800">Unable to load account totals. Please try again later.</p>;
  }

  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">Restricted workspace</p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.06em] text-ink dark:text-white">Administration</h1>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Administrative access is checked server-side against the protected profile role.</p>
      <div className="mt-7 grid max-w-2xl gap-4 sm:grid-cols-2">
        <article className="rounded-[22px] border border-slate-200/80 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#111827]">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300"><Users className="h-5 w-5" /></span>
          <div className="mt-4 font-display text-3xl font-bold text-ink dark:text-white">{count ?? 0}</div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">registered profiles</p>
        </article>
        <article className="rounded-[22px] border border-emerald-100 bg-emerald-50/50 p-5 dark:border-emerald-400/10 dark:bg-emerald-400/5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-emerald-700 dark:bg-white/10 dark:text-emerald-300"><ShieldCheck className="h-5 w-5" /></span>
          <p className="mt-4 text-sm font-semibold text-ink dark:text-white">Financial records stay private</p>
          <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">Admin role does not grant access to users’ transactions or budgets.</p>
        </article>
      </div>
    </div>
  );
}
