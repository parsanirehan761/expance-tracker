import { NextResponse } from "next/server";
import { z } from "zod";
import { getAuthenticatedApiContext } from "@/lib/api-auth";

const monthSchema = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/);

export async function GET(request: Request) {
  const url = new URL(request.url);
  const month = monthSchema.safeParse(url.searchParams.get("month") ?? new Date().toISOString().slice(0, 7));
  if (!month.success) return NextResponse.json({ error: "Month must use YYYY-MM format." }, { status: 400 });

  const auth = await getAuthenticatedApiContext();
  if (auth.response) return auth.response;

  const startDate = `${month.data}-01`;
  const monthStart = new Date(`${startDate}T00:00:00.000Z`);
  const nextMonth = new Date(Date.UTC(monthStart.getUTCFullYear(), monthStart.getUTCMonth() + 1, 1))
    .toISOString()
    .slice(0, 10);

  const [transactionResult, budgetResult] = await Promise.all([
    auth.context.supabase
      .from("transactions")
      .select("amount,type,category,transaction_date")
      .eq("user_id", auth.context.user.id)
      .gte("transaction_date", startDate)
      .lt("transaction_date", nextMonth)
      .order("transaction_date", { ascending: true }),
    auth.context.supabase
      .from("budgets")
      .select("category,monthly_limit")
      .eq("user_id", auth.context.user.id)
      .eq("period_month", startDate),
  ]);

  if (transactionResult.error || budgetResult.error) {
    console.error("Unable to build financial report:", transactionResult.error?.message ?? budgetResult.error?.message);
    return NextResponse.json({ error: "Unable to load this report. Check your database setup and try again." }, { status: 500 });
  }

  const categories = new Map<string, number>();
  const days = new Map<string, { income: number; expenses: number }>();
  let income = 0;
  let expenses = 0;
  for (const transaction of transactionResult.data) {
    const cents = Math.round(Number(transaction.amount) * 100);
    const day = days.get(transaction.transaction_date) ?? { income: 0, expenses: 0 };
    if (transaction.type === "income") {
      income += cents;
      day.income += cents;
    } else {
      expenses += cents;
      categories.set(transaction.category, (categories.get(transaction.category) ?? 0) + cents);
      day.expenses += cents;
    }
    days.set(transaction.transaction_date, day);
  }

  return NextResponse.json({
    month: month.data,
    currency: "INR",
    totals: { income: income / 100, expenses: expenses / 100, net: (income - expenses) / 100 },
    categories: [...categories.entries()]
      .map(([category, total]) => ({ category, total: total / 100 }))
      .sort((a, b) => b.total - a.total),
    daily: [...days.entries()].map(([date, values]) => ({ date, income: values.income / 100, expenses: values.expenses / 100 })),
    budgets: budgetResult.data,
  });
}
