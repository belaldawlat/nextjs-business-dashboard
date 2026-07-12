import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { StatsGrid } from "@/components/dashboard/stats-grid";
import { PageHeader } from "@/components/ui/page-header";
import { revenueData } from "@/lib/mock-data";

const analyticsKpis: Array<{
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
}> = [
  { label: "Conversion rate", value: "4.8%", change: "+0.7%", trend: "up" },
  { label: "Average order value", value: "$1,920", change: "+3.1%", trend: "up" },
  { label: "Retention", value: "88.4%", change: "+2.4%", trend: "up" },
  { label: "Churn", value: "3.6%", change: "-0.4%", trend: "down" },
];

export default function AnalyticsPage() {
  return (
      <div className="space-y-6">
        <PageHeader
          title="Analytics"
          description="Performance tracing for acquisition, retention, and revenue quality."
        />

        <StatsGrid items={analyticsKpis} />
        <RevenueChart data={revenueData} />
      </div>
  );
}
