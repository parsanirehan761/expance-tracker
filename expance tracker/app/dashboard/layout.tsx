import { redirect } from "next/navigation";
import DashboardShell from "@/components/dashboard-shell";
import SetupNotice from "@/components/setup-notice";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await getSupabaseServerClient();
  if (!supabase) return <SetupNotice />;

  const { data: auth, error: authError } = await supabase.auth.getUser();
  if (authError && authError.name !== "AuthSessionMissingError") {
    console.error("Supabase user lookup failed:", authError.message);
    return <SetupNotice error />;
  }
  if (!auth.user) redirect("/sign-in");

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", auth.user.id)
    .maybeSingle();

  if (profileError) {
    console.error("Finova profile lookup failed:", profileError.message);
    return <SetupNotice database />;
  }
  if (!profile) return <SetupNotice database />;

  const role = profile.role === "admin" ? "admin" : "user";
  return <DashboardShell name={profile.full_name} role={role}>{children}</DashboardShell>;
}
