import { NextResponse } from "next/server";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { getSupabaseServerClient } from "@/lib/supabase/server";

type AuthenticatedContext = {
  supabase: SupabaseClient;
  user: User;
};

export async function getAuthenticatedApiContext(): Promise<
  { context: AuthenticatedContext; response?: never } | { context?: never; response: NextResponse }
> {
  const supabase = await getSupabaseServerClient();
  if (!supabase) {
    return {
      response: NextResponse.json(
        { error: "Supabase is not configured. Add the local environment values and restart the app." },
        { status: 503 },
      ),
    };
  }

  const { data, error } = await supabase.auth.getUser();
  if (error?.name === "AuthSessionMissingError") {
    return { response: NextResponse.json({ error: "Sign in to continue." }, { status: 401 }) };
  }
  if (error) {
    console.error("Supabase API authentication failed:", error.message);
    return { response: NextResponse.json({ error: "Unable to verify your session." }, { status: 503 }) };
  }
  if (!data.user) return { response: NextResponse.json({ error: "Sign in to continue." }, { status: 401 }) };
  return { context: { supabase, user: data.user } };
}

export async function readJson(request: Request): Promise<
  { body: unknown; response?: never } | { body?: never; response: NextResponse }
> {
  try {
    return { body: await request.json() };
  } catch {
    return { response: NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 }) };
  }
}
