import { TableCard } from "@/components/dashboard/table-card";
import { PageHeader } from "@/components/ui/page-header";

const orders = [
  { orderId: "ORD-1048", customer: "Beacon Retail", status: "Paid", amount: "$8,420" },
  { orderId: "ORD-1049", customer: "Crest Health", status: "Processing", amount: "$6,860" },
  { orderId: "ORD-1050", customer: "Northwind Labs", status: "Shipped", amount: "$5,210" },
  { orderId: "ORD-1051", customer: "Apex Foods", status: "Pending", amount: "$4,980" },
];

export default function OrdersPage() {
  return (
      <div className="space-y-6">
        <PageHeader
          title="Orders"
          description="Operational command center for pending and active orders."
        />

        <TableCard
          title="Order pipeline"
          subtitle="Status-driven fulfillment view"
          columns={[
            { key: "orderId", label: "Order" },
            { key: "customer", label: "Customer" },
            { key: "status", label: "Status" },
            { key: "amount", label: "Amount" },
          ]}
          rows={orders}
        />
      </div>
  );
}
