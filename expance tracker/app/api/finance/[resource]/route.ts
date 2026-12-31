import { NextResponse } from "next/server";
import { z } from "zod";
import { getAuthenticatedApiContext, readJson } from "@/lib/api-auth";
import { financeSchemas, isFinanceResource } from "@/lib/finance-schemas";

type RouteProps = { params: Promise<{ resource: string }> };

export async function GET(_request: Request, { params }: RouteProps) {
  const { resource } = await params;
  if (!isFinanceResource(resource)) return NextResponse.json({ error: "Unknown finance resource." }, { status: 404 });

  const auth = await getAuthenticatedApiContext();
  if (auth.response) return auth.response;
  const { data, error } = await auth.context.supabase
    .from(resource)
    .select("*")
    .eq("user_id", auth.context.user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error(`Unable to read ${resource}:`, error.message);
    return NextResponse.json({ error: "Unable to load this data. Check the database setup and try again." }, { status: 500 });
  }
  return NextResponse.json({ data });
}

export async function POST(request: Request, { params }: RouteProps) {
  const { resource } = await params;
  if (!isFinanceResource(resource)) return NextResponse.json({ error: "Unknown finance resource." }, { status: 404 });
  const parsedBody = await readJson(request);
  if (parsedBody.response) return parsedBody.response;

  const parsed = financeSchemas[resource].safeParse(parsedBody.body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Please check the submitted fields." }, { status: 400 });
  }

  const auth = await getAuthenticatedApiContext();
  if (auth.response) return auth.response;
  const { data, error } = await auth.context.supabase
    .from(resource)
    .insert({ ...parsed.data, user_id: auth.context.user.id })
    .select("*")
    .single();

  if (error) {
    console.error(`Unable to create ${resource}:`, error.message);
    return NextResponse.json({ error: "Unable to save this item. Please verify your data and database setup." }, { status: 500 });
  }
  return NextResponse.json({ data }, { status: 201 });
}

const updateSchema = z.object({ id: z.string().uuid() });

export async function PATCH(request: Request, { params }: RouteProps) {
  const { resource } = await params;
  if (!isFinanceResource(resource)) return NextResponse.json({ error: "Unknown finance resource." }, { status: 404 });
  const parsedBody = await readJson(request);
  if (parsedBody.response) return parsedBody.response;

  const identity = updateSchema.safeParse(parsedBody.body);
  if (!identity.success) return NextResponse.json({ error: "A valid item id is required." }, { status: 400 });
  const parsed = financeSchemas[resource].safeParse(parsedBody.body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Please check the submitted fields." }, { status: 400 });
  }

  const auth = await getAuthenticatedApiContext();
  if (auth.response) return auth.response;
  const { data, error } = await auth.context.supabase
    .from(resource)
    .update(parsed.data)
    .eq("id", identity.data.id)
    .eq("user_id", auth.context.user.id)
    .select("*")
    .maybeSingle();

  if (error) {
    console.error(`Unable to update ${resource}:`, error.message);
    return NextResponse.json({ error: "Unable to update this item." }, { status: 500 });
  }
  if (!data) return NextResponse.json({ error: "Item not found." }, { status: 404 });
  return NextResponse.json({ data });
}

export async function DELETE(request: Request, { params }: RouteProps) {
  const { resource } = await params;
  if (!isFinanceResource(resource)) return NextResponse.json({ error: "Unknown finance resource." }, { status: 404 });
  const id = new URL(request.url).searchParams.get("id");
  const parsedId = z.string().uuid().safeParse(id);
  if (!parsedId.success) return NextResponse.json({ error: "A valid item id is required." }, { status: 400 });

  const auth = await getAuthenticatedApiContext();
  if (auth.response) return auth.response;
  const { data, error } = await auth.context.supabase
    .from(resource)
    .delete()
    .eq("id", parsedId.data)
    .eq("user_id", auth.context.user.id)
    .select("id")
    .maybeSingle();

  if (error) {
    console.error(`Unable to delete ${resource}:`, error.message);
    return NextResponse.json({ error: "Unable to delete this item." }, { status: 500 });
  }
  if (!data) return NextResponse.json({ error: "Item not found." }, { status: 404 });
  return NextResponse.json({ success: true });
}
