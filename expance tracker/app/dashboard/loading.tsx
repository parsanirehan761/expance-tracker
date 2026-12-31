export default function DashboardLoading() {
  return (
    <div className="animate-pulse space-y-5" aria-label="Loading your workspace">
      <div className="h-8 w-48 rounded bg-violet-100 dark:bg-white/10" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => <div key={index} className="h-32 rounded-2xl bg-white dark:bg-white/5" />)}
      </div>
      <div className="h-64 rounded-2xl bg-white dark:bg-white/5" />
    </div>
  );
}
