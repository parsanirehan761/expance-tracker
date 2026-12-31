import MonthlyReportPanel from "@/components/monthly-report-panel";

export default function ReportsPage() {
  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">Your money studio</p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.06em] text-ink dark:text-white sm:text-4xl">Reports</h1>
      <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">Understand the month, category by category. Your reports are built from your own records.</p>
      <div className="mt-7"><MonthlyReportPanel /></div>
    </div>
  );
}
