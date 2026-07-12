import { TableCard } from "@/components/dashboard/table-card";
import { PageHeader } from "@/components/ui/page-header";

const customers = [
  { name: "Beacon Retail", segment: "Enterprise", health: "Strong", annualValue: "$420K" },
  { name: "Crest Health", segment: "Healthcare", health: "Stable", annualValue: "$310K" },
  { name: "Northwind Labs", segment: "Technology", health: "Strong", annualValue: "$278K" },
  { name: "Apex Foods", segment: "Consumer", health: "Watch", annualValue: "$190K" },
];

export default function CustomersPage() {
  return (
      <div className="space-y-6">
        <PageHeader
          title="Customers"
          description="Account health, segment mix, and revenue outlook."
        />

        <TableCard
          title="Customer portfolio"
          subtitle="Segment performance"
          columns={[
            { key: "name", label: "Customer" },
            { key: "segment", label: "Segment" },
            { key: "health", label: "Health" },
            { key: "annualValue", label: "Annual value" },
          ]}
          rows={customers}
        />
      </div>
  );
}
