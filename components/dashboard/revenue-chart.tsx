type RevenueChartProps = {
  data: { month: string; revenue: number }[];
};

export function RevenueChart({ data }: RevenueChartProps) {
  const highest = Math.max(...data.map((item) => item.revenue));

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Revenue trend</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Monthly performance</p>
        </div>
        <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-900/40 dark:text-sky-300">
          7 month view
        </span>
      </div>

      <div className="flex h-64 items-end gap-3">
        {data.map((item) => (
          <div key={item.month} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex w-full items-end justify-center rounded-t-xl bg-sky-100 dark:bg-sky-900/40">
              <div
                className="w-full rounded-t-xl bg-sky-600"
                style={{ height: `${(item.revenue / highest) * 100}%` }}
                aria-label={`${item.month} revenue ${item.revenue}`}
              />
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">{item.month}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
