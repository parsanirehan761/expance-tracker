import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const url = new URL(request.url);
  const supabase = await getSupabaseServerClient();
  if (!supabase) return NextResponse.redirect(new URL("/setup", url.origin), 303);

  const { error } = await supabase.auth.signOut();
  if (error) {
    console.error("Supabase sign out failed:", error.message);
    return NextResponse.redirect(new URL("/sign-in?error=signout", url.origin), 303);
  }
  return NextResponse.redirect(new URL("/", url.origin), 303);
}
