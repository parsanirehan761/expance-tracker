"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { Camera, Check, FileImage, LoaderCircle, ScanLine, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

type ScanValues = { merchant: string; amount: string; category: string; transaction_date: string };

function extractReceipt(text: string): ScanValues {
  const lines = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const totalLine = [...lines].reverse().find((line) => /\b(total|amount due|balance due|grand total)\b/i.test(line));
  const totalMatch = totalLine?.match(/(?:₹|Rs\.?|INR)?\s*(\d{1,7}(?:,\d{3})*(?:\.\d{2})?)/gi)?.at(-1);
  const dateMatch = text.match(/\b(0?[1-9]|1[0-2])[/-](0?[1-9]|[12]\d|3[01])[/-](\d{2,4})\b/);
  let date = new Date().toISOString().slice(0, 10);
  if (dateMatch) {
    const year = Number(dateMatch[3].length === 2 ? `20${dateMatch[3]}` : dateMatch[3]);
    const candidate = new Date(Date.UTC(year, Number(dateMatch[1]) - 1, Number(dateMatch[2])));
    if (!Number.isNaN(candidate.valueOf())) date = candidate.toISOString().slice(0, 10);
  }
  return {
    merchant: lines[0]?.slice(0, 120) ?? "",
    amount: totalMatch?.replace(/(?:Rs\.?|INR)/gi, "").replace(/[₹,$\s]/g, "") ?? "",
    category: "Other",
    transaction_date: date,
  };
}

export default function ReceiptScanner() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [values, setValues] = useState<ScanValues | null>(null);
  const [progress, setProgress] = useState(0);
  const [scanning, setScanning] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function chooseFile(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0] ?? null;
    setError("");
    setMessage("");
    setValues(null);
    if (!selected) {
      setFile(null);
      return;
    }
    if (!selected.type.startsWith("image/")) {
      setFile(null);
      setError("Choose an image file, such as a JPEG or PNG.");
      event.target.value = "";
      return;
    }
    if (selected.size > 10 * 1024 * 1024) {
      setFile(null);
      setError("Choose an image smaller than 10 MB.");
      event.target.value = "";
      return;
    }
    setFile(selected);
  }

  async function scanReceipt() {
    if (!file) {
      setError("Choose a receipt image first.");
      return;
    }
    setScanning(true);
    setError("");
    setMessage("");
    setProgress(0);
    try {
      const { createWorker } = await import("tesseract.js");
      const worker = await createWorker("eng", 1, {
        logger: (status) => setProgress(status.progress ?? 0),
      });
      try {
        const result = await worker.recognize(file);
        setValues(extractReceipt(result.data.text));
        setMessage("Scan complete. Review every field before saving; OCR can make mistakes.");
      } finally {
        await worker.terminate();
      }
    } catch (scanError) {
      setError(scanError instanceof Error ? scanError.message : "Receipt scanning failed. Try a clearer image.");
    } finally {
      setScanning(false);
    }
  }

  async function saveTransaction() {
    if (!values) return;
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const response = await fetch("/api/finance/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          type: "expense",
          notes: "Created from an in-browser receipt scan.",
        }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Unable to save this transaction.");
      setMessage("Expense saved to your transactions.");
      setValues(null);
      setFile(null);
      if (fileRef.current) fileRef.current.value = "";
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Unable to save this transaction.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">Less typing, more clarity</p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.06em] text-ink dark:text-white sm:text-4xl">Scan a receipt</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">Read a receipt in your browser, review the suggested details, then choose whether to save it as an expense.</p>

      <section className="mt-7 max-w-3xl rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7 dark:border-white/10 dark:bg-[#111827]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-200"><ScanLine className="h-5 w-5" /></span>
            <div><h2 className="font-display text-base font-bold text-ink dark:text-white">Receipt details</h2><p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">Image files up to 10 MB</p></div>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[9px] font-bold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300"><ShieldCheck className="h-3 w-3" /> Processed in your browser</div>
        </div>

        <label className="mt-6 flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-violet-200 bg-violet-50/50 px-5 py-6 text-center transition hover:border-violet-400 hover:bg-violet-50 dark:border-white/15 dark:bg-white/[0.03] dark:hover:bg-white/[0.06]">
          <FileImage className="h-7 w-7 text-violet-600 dark:text-violet-300" />
          <span className="mt-2 text-sm font-semibold text-ink dark:text-white">{file ? file.name : "Choose a receipt image"}</span>
          <span className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">JPEG, PNG, or another browser-supported image format</span>
          <input ref={fileRef} type="file" accept="image/*" onChange={chooseFile} className="sr-only" />
        </label>

        <div className="mt-4 flex flex-wrap gap-3">
          <Button type="button" variant="violet" disabled={!file || scanning} onClick={() => void scanReceipt()}>
            {scanning ? <><LoaderCircle className="h-4 w-4 animate-spin" /> Scanning {Math.round(progress * 100)}%</> : <><Camera className="h-4 w-4" /> Scan receipt</>}
          </Button>
          {file && <button type="button" onClick={() => { setFile(null); setValues(null); setMessage(""); if (fileRef.current) fileRef.current.value = ""; }} className="h-11 rounded-full px-4 text-xs font-semibold text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10">Remove image</button>}
        </div>

        {scanning && <div role="status" className="mt-4 h-2 overflow-hidden rounded-full bg-violet-100 dark:bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-royal to-electric transition-all" style={{ width: `${Math.round(progress * 100)}%` }} /></div>}
        {error && <p role="alert" className="mt-4 rounded-xl bg-rose-50 p-3 text-xs leading-5 text-rose-800 dark:bg-rose-400/10 dark:text-rose-200">{error}</p>}
        {message && <p role="status" aria-live="polite" className="mt-4 flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-300"><Check className="h-4 w-4" />{message}</p>}

        {values && (
          <div className="mt-6 border-t border-slate-100 pt-5 dark:border-white/10">
            <h3 className="font-display text-sm font-bold text-ink dark:text-white">Review before saving</h3>
            <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">Check the amount, date, and merchant against your receipt. Nothing is saved until you confirm.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                ["merchant", "Merchant", "text"],
                ["amount", "Total (INR)", "number"],
                ["category", "Category", "text"],
                ["transaction_date", "Date", "date"],
              ].map(([key, label, type]) => (
                <label key={key} className="text-[10px] font-semibold text-slate-600 dark:text-slate-300">{label}
                  <input type={type} required={key !== "merchant"} min={type === "number" ? "0.01" : undefined} step={type === "number" ? "0.01" : undefined} value={values[key as keyof ScanValues]} onChange={(event) => setValues({ ...values, [key]: event.target.value })} className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-ink outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100 dark:border-white/10 dark:bg-[#111827] dark:text-white dark:focus:ring-violet-500/10" />
                </label>
              ))}
            </div>
            <Button type="button" variant="violet" disabled={saving} onClick={() => void saveTransaction()} className="mt-4">
              {saving ? "Saving…" : "Save as expense"} {!saving && <Check className="h-4 w-4" />}
            </Button>
          </div>
        )}
      </section>
      <p className="mt-4 max-w-3xl text-[10px] leading-5 text-slate-400">Receipt images are processed locally by the browser OCR engine and are not uploaded to Finova. The OCR engine may download language data from its configured public CDN. Only the fields you confirm are saved.</p>
    </div>
  );
}
