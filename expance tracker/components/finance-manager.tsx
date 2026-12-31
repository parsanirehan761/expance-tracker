"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { ArrowDownLeft, ArrowUpRight, Check, Pencil, Plus, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { FinanceResource } from "@/lib/finance-schemas";
import { formatCurrency } from "@/lib/currency";

type FinanceRow = Record<string, string | number | boolean | null> & { id: string };
type Field = {
  name: string;
  label: string;
  type: "text" | "number" | "date" | "month" | "select" | "textarea";
  options?: string[];
  min?: string;
  step?: string;
};

const configs: Record<FinanceResource, { title: string; description: string; fields: Field[] }> = {
  transactions: {
    title: "Transactions",
    description: "Add, edit, and review your income and spending.",
    fields: [
      { name: "type", label: "Type", type: "select", options: ["expense", "income"] },
      { name: "amount", label: "Amount (INR)", type: "number", min: "0.01", step: "0.01" },
      { name: "category", label: "Category", type: "select", options: ["Housing", "Groceries", "Dining", "Transport", "Utilities", "Shopping", "Health", "Travel", "Income", "Other"] },
      { name: "merchant", label: "Merchant / source", type: "text" },
      { name: "transaction_date", label: "Date", type: "date" },
      { name: "notes", label: "Notes (optional)", type: "textarea" },
    ],
  },
  budgets: {
    title: "Budgets",
    description: "Set monthly category limits that fit your life.",
    fields: [
      { name: "category", label: "Category", type: "select", options: ["Housing", "Groceries", "Dining", "Transport", "Utilities", "Shopping", "Health", "Travel", "Other"] },
      { name: "monthly_limit", label: "Monthly limit (INR)", type: "number", min: "0.01", step: "0.01" },
      { name: "period_month", label: "Month", type: "month" },
    ],
  },
  goals: {
    title: "Savings goals",
    description: "Track the milestones you’re working toward.",
    fields: [
      { name: "name", label: "Goal name", type: "text" },
      { name: "target_amount", label: "Target amount (INR)", type: "number", min: "0.01", step: "0.01" },
      { name: "current_amount", label: "Saved so far (INR)", type: "number", min: "0", step: "0.01" },
      { name: "target_date", label: "Target date (optional)", type: "date" },
    ],
  },
  subscriptions: {
    title: "Recurring subscriptions",
    description: "Keep upcoming renewals and recurring bills in one place.",
    fields: [
      { name: "name", label: "Service or bill", type: "text" },
      { name: "amount", label: "Amount (INR)", type: "number", min: "0.01", step: "0.01" },
      { name: "billing_cycle", label: "Billing cycle", type: "select", options: ["monthly", "weekly", "yearly"] },
      { name: "next_renewal_date", label: "Next renewal", type: "date" },
      { name: "category", label: "Category", type: "select", options: ["Entertainment", "Utilities", "Software", "Health", "Other"] },
      { name: "active", label: "Renewal status", type: "select", options: ["true", "false"] },
    ],
  },
};

function monthValue(date: string) {
  return date.slice(0, 7);
}

function emptyValues(resource: FinanceResource): Record<string, string> {
  const today = new Date().toISOString().slice(0, 10);
  const values: Record<string, string> = {};
  for (const field of configs[resource].fields) {
    if (field.type === "date") values[field.name] = field.name === "target_date" ? "" : today;
    else if (field.type === "month") values[field.name] = today.slice(0, 7);
    else if (field.name === "type") values[field.name] = "expense";
    else if (field.name === "billing_cycle") values[field.name] = "monthly";
    else if (field.name === "active") values[field.name] = "true";
    else if (field.name === "category") values[field.name] = "Other";
    else if (field.name === "current_amount") values[field.name] = "0";
    else values[field.name] = "";
  }
  return values;
}

function valuesFromRow(resource: FinanceResource, row: FinanceRow): Record<string, string> {
  return Object.fromEntries(configs[resource].fields.map(({ name, type }) => {
    const value = row[name];
    return [name, value == null ? "" : type === "month" ? monthValue(String(value)) : String(value)];
  }));
}

function rowTitle(resource: FinanceResource, row: FinanceRow) {
  if (resource === "transactions") return String(row.merchant || row.category);
  if (resource === "budgets") return String(row.category);
  if (resource === "goals") return String(row.name);
  return String(row.name);
}

function rowDetails(resource: FinanceResource, row: FinanceRow) {
  if (resource === "transactions") return `${String(row.category)} · ${String(row.transaction_date)}`;
  if (resource === "budgets") return `Monthly limit · ${monthValue(String(row.period_month))}`;
  if (resource === "goals") {
    const progress = Math.min(100, Math.round((Number(row.current_amount) / Number(row.target_amount)) * 100));
    return `${progress}% of ${formatCurrency(Number(row.target_amount))} goal`;
  }
  return `${String(row.billing_cycle)} · Next renewal ${String(row.next_renewal_date)}${row.active ? "" : " · Paused"}`;
}

export default function FinanceManager({ resource }: { resource: FinanceResource }) {
  const config = configs[resource];
  const [rows, setRows] = useState<FinanceRow[]>([]);
  const [values, setValues] = useState(() => emptyValues(resource));
  const [editing, setEditing] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const title = config.title;

  const reload = useCallback(async (signal?: AbortSignal) => {
    setError("");
    try {
      const response = await fetch(`/api/finance/${resource}`, { signal });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || `Unable to load ${config.title.toLowerCase()}.`);
      setRows(body.data as FinanceRow[]);
    } catch (loadError) {
      if (loadError instanceof DOMException && loadError.name === "AbortError") return;
      setError(loadError instanceof Error ? loadError.message : "Unable to load your data.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [config.title, resource]);

  useEffect(() => {
    const controller = new AbortController();
    void reload(controller.signal);
    return () => controller.abort();
  }, [reload]);

  function resetForm() {
    setValues(emptyValues(resource));
    setEditing(null);
    setError("");
    setMessage("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    const payload: Record<string, string | number | boolean | null> = { ...values };
    for (const key of ["amount", "monthly_limit", "target_amount", "current_amount"]) {
      if (key in payload && payload[key] !== "") payload[key] = Number(payload[key]);
    }
    if (resource === "goals" && !payload.target_date) payload.target_date = null;
    if (resource === "subscriptions") payload.active = values.active === "true";

    try {
      const response = await fetch(`/api/finance/${resource}`, {
        method: editing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing ? { id: editing, ...payload } : payload),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Unable to save this item.");
      const successMessage = editing ? "Changes saved." : `${config.title.slice(0, -1)} added.`;
      resetForm();
      setMessage(successMessage);
      await reload();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Unable to save this item.");
    } finally {
      setSaving(false);
    }
  }

  async function removeRow(id: string) {
    if (!window.confirm("Delete this item? This action cannot be undone.")) return;
    setError("");
    setMessage("");
    try {
      const response = await fetch(`/api/finance/${resource}?id=${encodeURIComponent(id)}`, { method: "DELETE" });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Unable to delete this item.");
      setRows((current) => current.filter((row) => row.id !== id));
      if (editing === id) resetForm();
      setMessage("Item deleted.");
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Unable to delete this item.");
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">Your money studio</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.06em] text-ink dark:text-white">{title}</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{config.description}</p>
        </div>
        <div className="rounded-full border border-violet-100 bg-white px-3 py-1.5 text-[10px] font-semibold text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
          {rows.length} {rows.length === 1 ? "item" : "items"}
        </div>
      </div>

      <div className="mt-7 grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        {error && <p role="alert" className="xl:col-span-2 rounded-xl bg-rose-50 p-3 text-xs leading-5 text-rose-800 dark:bg-rose-400/10 dark:text-rose-200">{error}</p>}
        <section aria-label={`${title} list`} className="order-2 rounded-[22px] border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5 xl:order-1 dark:border-white/10 dark:bg-[#111827]">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold tracking-[-0.03em] text-ink dark:text-white">Your records</h2>
            <button type="button" onClick={() => void reload()} className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-violet-700 hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-violet-500/10">Refresh</button>
          </div>
          {loading ? (
            <p className="py-12 text-center text-sm text-slate-400" role="status">Loading your data…</p>
          ) : error && rows.length === 0 ? (
            <p className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">{error}</p>
          ) : rows.length === 0 ? (
            <div className="py-12 text-center">
              <span className="mx-auto grid h-11 w-11 place-items-center rounded-2xl bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300"><Plus className="h-5 w-5" /></span>
              <p className="mt-3 text-sm font-semibold text-ink dark:text-white">A clean slate.</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Add your first {title.toLowerCase().replace(/s$/, "")} to get started.</p>
            </div>
          ) : (
            <ul className="mt-3 divide-y divide-slate-100 dark:divide-white/10">
              {rows.map((row) => (
                <li key={row.id} className="flex items-center gap-3 py-3.5">
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${resource === "transactions" && row.type === "income" ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300" : "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300"}`}>
                    {resource === "transactions" && row.type === "income" ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-ink dark:text-white">{rowTitle(resource, row)}</div>
                    <div className="mt-1 truncate text-[10px] text-slate-500 dark:text-slate-400">{rowDetails(resource, row)}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-ink dark:text-white">
                      {formatCurrency(Number(row.amount ?? row.monthly_limit ?? row.target_amount))}
                    </div>
                    {resource === "goals" && <div className="mt-1 text-[9px] text-slate-400">saved {formatCurrency(Number(row.current_amount))}</div>}
                  </div>
                  <div className="flex shrink-0">
                    <button type="button" aria-label={`Edit ${rowTitle(resource, row)}`} onClick={() => { setEditing(row.id); setValues(valuesFromRow(resource, row)); setMessage(""); setError(""); }} className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 hover:bg-violet-50 hover:text-violet-700 dark:hover:bg-white/10">
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button type="button" aria-label={`Delete ${rowTitle(resource, row)}`} onClick={() => void removeRow(row.id)} className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-400/10">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="order-1 rounded-[22px] border border-violet-100 bg-white p-5 shadow-sm xl:sticky xl:top-28 xl:order-2 dark:border-white/10 dark:bg-[#111827]">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold tracking-[-0.03em] text-ink dark:text-white">{editing ? "Edit item" : "Add to your plan"}</h2>
            {editing && <button type="button" onClick={resetForm} aria-label="Cancel editing" className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10"><X className="h-4 w-4" /></button>}
          </div>
          <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
            {config.fields.map((field) => (
              <label key={field.name} className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                {field.label}
                {field.type === "select" ? (
                  <select required value={values[field.name] ?? ""} onChange={(event) => setValues({ ...values, [field.name]: event.target.value })} className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-ink outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100 dark:border-white/10 dark:bg-[#111827] dark:text-white dark:focus:ring-violet-500/10">
                    {field.options?.map((option) => <option key={option} value={option}>{field.name === "active" ? option === "true" ? "Active" : "Paused" : `${option[0]?.toUpperCase()}${option.slice(1)}`}</option>)}
                  </select>
                ) : field.type === "textarea" ? (
                  <textarea value={values[field.name] ?? ""} maxLength={1000} onChange={(event) => setValues({ ...values, [field.name]: event.target.value })} rows={2} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-normal text-ink outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100 dark:border-white/10 dark:bg-[#111827] dark:text-white dark:focus:ring-violet-500/10" />
                ) : (
                  <input
                    required={!["target_date"].includes(field.name)}
                    type={field.type}
                    min={field.min}
                    step={field.step}
                    maxLength={field.type === "text" ? 120 : undefined}
                    value={values[field.name] ?? ""}
                    onChange={(event) => setValues({ ...values, [field.name]: event.target.value })}
                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-ink outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100 dark:border-white/10 dark:bg-[#111827] dark:text-white dark:focus:ring-violet-500/10"
                  />
                )}
              </label>
            ))}
            {error && <p role="alert" className="rounded-xl bg-rose-50 px-3 py-2 text-xs leading-5 text-rose-800 dark:bg-rose-400/10 dark:text-rose-200">{error}</p>}
            {message && <p role="status" aria-live="polite" className="flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-300"><Check className="h-3.5 w-3.5" />{message}</p>}
            <Button type="submit" variant="violet" disabled={saving} className="w-full">
              {saving ? "Saving…" : editing ? "Save changes" : "Save item"} {!saving && <Check className="h-4 w-4" />}
            </Button>
          </form>
        </section>
      </div>
    </div>
  );
}
