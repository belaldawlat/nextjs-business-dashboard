import { TableCard } from "@/components/dashboard/table-card";
import { PageHeader } from "@/components/ui/page-header";

const products = [
  { sku: "SKU-001", name: "Enterprise Core", stock: "128", margin: "34%" },
  { sku: "SKU-014", name: "Signal Hub", stock: "96", margin: "29%" },
  { sku: "SKU-022", name: "Atlas Pro", stock: "74", margin: "41%" },
  { sku: "SKU-032", name: "Pulse Kit", stock: "52", margin: "27%" },
];

export default function ProductsPage() {
  return (
      <div className="space-y-6">
        <PageHeader
          title="Products"
          description="Inventory visibility, product mix, and margin profile."
        />

        <TableCard
          title="Catalog overview"
          subtitle="Top-selling product portfolio"
          columns={[
            { key: "sku", label: "SKU" },
            { key: "name", label: "Product" },
            { key: "stock", label: "Stock" },
            { key: "margin", label: "Margin" },
          ]}
          rows={products}
        />
      </div>
  );
}
