import { z } from "zod";

const shortText = (max: number) => z.string().trim().min(1).max(max);
const amount = z.coerce.number().finite().positive().max(1_000_000_000);
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => {
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value;
}, "Enter a valid calendar date.");

export const transactionSchema = z.object({
  amount,
  type: z.enum(["income", "expense"]),
  category: shortText(60),
  merchant: z.string().trim().max(120).default(""),
  transaction_date: isoDate,
  notes: z.string().trim().max(1000).default(""),
});

export const budgetSchema = z.object({
  category: shortText(60),
  monthly_limit: amount,
  period_month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/).transform((value) => `${value}-01`),
});

export const goalSchema = z.object({
  name: shortText(100),
  target_amount: amount,
  current_amount: z.coerce.number().finite().min(0).max(1_000_000_000).default(0),
  target_date: isoDate.nullable().default(null),
});

export const subscriptionSchema = z.object({
  name: shortText(100),
  amount,
  billing_cycle: z.enum(["weekly", "monthly", "yearly"]),
  next_renewal_date: isoDate,
  category: z.string().trim().min(1).max(60).default("Other"),
  active: z.boolean().default(true),
});

export const financeSchemas = {
  transactions: transactionSchema,
  budgets: budgetSchema,
  goals: goalSchema,
  subscriptions: subscriptionSchema,
} as const;

export type FinanceResource = keyof typeof financeSchemas;

export function isFinanceResource(resource: string): resource is FinanceResource {
  return Object.hasOwn(financeSchemas, resource);
}
