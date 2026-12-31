"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

export default function AuthForm({ mode }: { mode: "sign-in" | "sign-up" }) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const signUp = mode === "sign-up";

  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("error");
    if (code === "confirmation") setErrorMessage("We couldn’t verify that confirmation link. Request a new link and try again.");
    if (code === "signout") setErrorMessage("We couldn’t sign you out. Please try again.");
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setNotice("");
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim().toLowerCase();
    const password = String(formData.get("password") ?? "");
    const fullName = String(formData.get("name") ?? "").trim();
    const supabase = getSupabaseBrowserClient();

    if (!supabase) {
      setErrorMessage("Authentication is not configured yet. Add the Supabase URL and anon key in .env.local, then restart the app.");
      return;
    }

    setBusy(true);
    try {
      if (signUp) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName },
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });
        if (error) throw error;
        if (data.session) {
          router.replace("/dashboard");
          router.refresh();
        } else {
          setNotice("Check your email for a confirmation link. You can sign in after confirming your address.");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace("/dashboard");
        router.refresh();
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Authentication failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="aurora flex min-h-[calc(100vh-72px)] items-center justify-center px-5 py-12 sm:px-8">
      <div className="w-full max-w-[460px] rounded-[28px] border border-violet-100 bg-white p-6 shadow-soft sm:p-9">
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-violet-700"><ArrowLeft className="h-3.5 w-3.5" /> Back to home</Link>
        <div className="mt-7">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-700">{signUp ? "Your fresh start" : "Welcome back"}</span>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.06em] text-ink">{signUp ? "Make money feel simpler." : "Good to see you again."}</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">{signUp ? "Create your account and start with a clearer picture." : "Sign in to pick up right where you left off."}</p>
        </div>
        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          {signUp && (
            <label className="block text-xs font-semibold text-slate-700">
              Your name
              <input required autoComplete="name" name="name" type="text" maxLength={100} placeholder="Alex Morgan" className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm font-normal text-ink outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100" />
            </label>
          )}
          <label className="block text-xs font-semibold text-slate-700">
            Email address
            <span className="relative mt-2 block">
              <Mail aria-hidden="true" className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input required autoComplete="email" name="email" type="email" maxLength={254} placeholder="you@example.com" className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm font-normal text-ink outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100" />
            </span>
          </label>
          <label className="block text-xs font-semibold text-slate-700">
            Password
            <span className="relative mt-2 block">
              <LockKeyhole aria-hidden="true" className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input required autoComplete={signUp ? "new-password" : "current-password"} minLength={8} maxLength={128} name="password" type={showPassword ? "text" : "password"} placeholder="At least 8 characters" className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-12 text-sm font-normal text-ink outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-slate-400 hover:bg-slate-50 hover:text-slate-700">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </span>
          </label>
          {errorMessage && (
            <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs leading-5 text-rose-800">
              {errorMessage}{" "}
              {errorMessage.includes("not configured") && <Link href="/setup" className="font-bold underline underline-offset-2">View setup</Link>}
            </div>
          )}
          {notice && <p role="status" aria-live="polite" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs leading-5 text-emerald-800">{notice}</p>}
          <Button type="submit" variant="violet" disabled={busy} className="mt-2 w-full">
            {busy ? "Please wait…" : signUp ? "Create account" : "Sign in"} {!busy && <ArrowRight className="h-4 w-4" />}
          </Button>
        </form>
        <p className="mt-6 text-center text-xs text-slate-500">
          {signUp ? "Already have an account?" : "New to Finova?"}{" "}
          <Link href={signUp ? "/sign-in" : "/sign-up"} className="font-semibold text-violet-700 hover:text-violet-900">{signUp ? "Log in" : "Get started"}</Link>
        </p>
        <p className="mt-6 border-t border-slate-100 pt-5 text-center text-[10px] leading-5 text-slate-400">
          Your information stays yours. Read our <Link href="/privacy" className="underline decoration-violet-300 underline-offset-2 hover:text-violet-700">privacy policy</Link>.
        </p>
      </div>
    </main>
  );
}
