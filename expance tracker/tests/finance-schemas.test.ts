import { describe, expect, it } from "vitest";
import {
  budgetSchema,
  goalSchema,
  isFinanceResource,
  subscriptionSchema,
  transactionSchema,
} from "../lib/finance-schemas";

describe("finance input validation", () => {
  it("accepts a valid INR transaction and rejects invalid amounts or calendar dates", () => {
    expect(transactionSchema.safeParse({
      amount: "125.50",
      type: "expense",
      category: "Groceries",
      merchant: "Local market",
      transaction_date: "2026-12-31",
    }).success).toBe(true);

    expect(transactionSchema.safeParse({
      amount: "-2",
      type: "expense",
      category: "Groceries",
      transaction_date: "2026-12-31",
    }).success).toBe(false);

    expect(transactionSchema.safeParse({
      amount: "20",
      type: "expense",
      category: "Groceries",
      transaction_date: "2026-02-30",
    }).success).toBe(false);
  });

  it("normalizes budget months to the first day and validates month bounds", () => {
    expect(budgetSchema.parse({
      category: "Dining",
      monthly_limit: "4500",
      period_month: "2026-07",
    }).period_month).toBe("2026-07-01");

    expect(budgetSchema.safeParse({
      category: "Dining",
      monthly_limit: "4500",
      period_month: "2026-13",
    }).success).toBe(false);
  });

  it("allows an optional goal date and validates subscription cadence", () => {
    expect(goalSchema.parse({
      name: "Rainy day fund",
      target_amount: "50000",
      target_date: null,
    }).current_amount).toBe(0);

    expect(subscriptionSchema.safeParse({
      name: "Music",
      amount: "199",
      billing_cycle: "monthly",
      next_renewal_date: "2026-12-31",
      category: "Entertainment",
      active: false,
    }).success).toBe(true);
  });

  it("rejects unknown finance resources", () => {
    expect(isFinanceResource("transactions")).toBe(true);
    expect(isFinanceResource("profiles")).toBe(false);
  });
});
