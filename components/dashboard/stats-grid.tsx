type StatCardProps = {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
};

function StatCard({ label, value, change, trend }: StatCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
      <div className="mt-4 flex items-end justify-between gap-4">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">{value}</h2>
        <span className={trend === "up" ? "text-emerald-600" : "text-rose-600"}>{change}</span>
      </div>
    </article>
  );
}

type StatsGridProps = {
  items: StatCardProps[];
};

export function StatsGrid({ items }: StatsGridProps) {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <StatCard key={item.label} {...item} />
      ))}
    </section>
  );
}
