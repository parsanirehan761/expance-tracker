import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const supabase = await getSupabaseServerClient();
  if (!code || !supabase) {
    return NextResponse.redirect(new URL("/setup", url.origin));
  }

  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    console.error("Supabase auth callback failed:", error.message);
    return NextResponse.redirect(new URL("/sign-in?error=confirmation", url.origin));
  }

  return NextResponse.redirect(new URL("/dashboard", url.origin));
}
