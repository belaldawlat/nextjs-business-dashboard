import Link from "next/link";

const highlights = [
  { label: "KPI visibility", value: "Enterprise-grade" },
  { label: "Page coverage", value: "6 core screens" },
  { label: "Theme support", value: "Dark / Light" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#dbeafe,_#f8fafc_55%)] px-6 py-10 text-slate-900 dark:bg-[radial-gradient(circle_at_top,_#172554,_#020617_55%)] dark:text-slate-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <span className="rounded-full bg-sky-600 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Northstar Commerce
            </span>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
              Portfolio-ready business dashboard.
            </h1>
          </div>
          <Link href="/login" className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white dark:bg-sky-500 dark:text-slate-950">
            Open app
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {highlights.map((item) => (
            <article key={item.label} className="rounded-2xl border border-white/50 bg-white/70 p-5 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
              <p className="text-sm text-slate-500 dark:text-slate-400">{item.label}</p>
              <p className="mt-3 text-lg font-semibold">{item.value}</p>
            </article>
          ))}
        </div>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-2xl font-semibold">Business operations at a glance</h2>
            <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-300">
              This dashboard includes a responsive shell, KPI cards, charts, filtering, customer and order management views, and a reusable UI design system.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/dashboard" className="rounded-xl bg-sky-600 px-4 py-2 font-semibold text-white">Dashboard home</Link>
              <Link href="/analytics" className="rounded-xl border border-slate-200 px-4 py-2 font-semibold dark:border-slate-700">Analytics</Link>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-950 p-8 text-white dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-semibold">Included capabilities</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>• Responsive navigation</li>
              <li>• App Router pages</li>
              <li>• Mock API endpoint</li>
              <li>• Reusable components</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
