import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    overview: {
      revenue: "$2.4M",
      orders: 1284,
      customers: 312,
      conversion: "4.8%",
    },
    alerts: [
      "Order backlog reduced by 8% this week.",
      "Top customer segment remains enterprise retail.",
    ],
  });
}
