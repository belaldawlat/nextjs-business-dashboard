type KpiCard = {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
};

export const kpiCards: KpiCard[] = [
  { label: "Net revenue", value: "$2.4M", change: "+12.8%", trend: "up" },
  { label: "Orders", value: "1,284", change: "+5.4%", trend: "up" },
  { label: "Customer satisfaction", value: "96.2%", change: "+1.9%", trend: "up" },
  { label: "Returns", value: "1.8%", change: "-0.6%", trend: "down" },
];

export const revenueData = [
  { month: "Jan", revenue: 120 },
  { month: "Feb", revenue: 160 },
  { month: "Mar", revenue: 145 },
  { month: "Apr", revenue: 190 },
  { month: "May", revenue: 210 },
  { month: "Jun", revenue: 255 },
  { month: "Jul", revenue: 240 },
];

export const topCustomers = [
  { name: "Beacon Retail", value: "$420K" },
  { name: "Crest Health", value: "$310K" },
  { name: "Northwind Labs", value: "$278K" },
];

export const recentOrders = [
  { orderId: "ORD-1048", customer: "Beacon Retail", status: "Paid", amount: "$8,420" },
  { orderId: "ORD-1049", customer: "Crest Health", status: "Processing", amount: "$6,860" },
  { orderId: "ORD-1050", customer: "Northwind Labs", status: "Shipped", amount: "$5,210" },
  { orderId: "ORD-1051", customer: "Apex Foods", status: "Pending", amount: "$4,980" },
];
