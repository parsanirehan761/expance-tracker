export const FINOVA_CURRENCY = "INR" as const;

const formatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: FINOVA_CURRENCY,
  maximumFractionDigits: 2,
});

export function formatCurrency(value: number) {
  return formatter.format(Number.isFinite(value) ? value : 0);
}
