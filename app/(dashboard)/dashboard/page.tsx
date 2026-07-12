import { kpiCards, revenueData, topCustomers, recentOrders } from "@/lib/mock-data";
import { StatsGrid } from "@/components/dashboard/stats-grid";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { TableCard } from "@/components/dashboard/table-card";
import { FilterToolbar } from "@/components/ui/filter-toolbar";
import { PageHeader } from "@/components/ui/page-header";

export default function DashboardHomePage() {
  return (
      <div className="space-y-6">
        <PageHeader
          eyebrow="Executive overview"
          title="Business performance dashboard"
          description="Track revenue, orders, customer health, and product growth across the company."
        />

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-lg font-semibold">Filters</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Quick controls for the current performance view</p>
            </div>
          </div>
          <FilterToolbar options={["All regions", "Enterprise", "Retail", "QTD", "FY25"]} />
        </section>

        <StatsGrid items={kpiCards} />

        <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
          <RevenueChart data={revenueData} />
          <TableCard
            title="Top customers"
            subtitle="High-value accounts"
            columns={[
              { key: "name", label: "Customer" },
              { key: "value", label: "Revenue" },
            ]}
            rows={topCustomers}
          />
        </div>

        <TableCard
          title="Recent orders"
          subtitle="Latest operational activity"
          columns={[
            { key: "orderId", label: "Order" },
            { key: "customer", label: "Customer" },
            { key: "status", label: "Status" },
            { key: "amount", label: "Amount" },
          ]}
          rows={recentOrders}
        />
      </div>
  );
}
