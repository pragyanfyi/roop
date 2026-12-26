"use client";

import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
  ChartTooltipContent,
} from "@roop/ui";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

const data = [
  { week: "2026-11-02", revenue: 12400, refunds: 1800 },
  { week: "2026-11-09", revenue: 15100, refunds: 2100 },
  { week: "2026-11-16", revenue: 13800, refunds: 1300 },
  { week: "2026-11-23", revenue: 18900, refunds: 2600 },
];

const config = {
  revenue: { label: "Revenue", color: "var(--chart-1)" },
  refunds: { label: "Refunds", color: "var(--chart-3)" },
} satisfies ChartConfig;

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const compact = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
});
const week = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

function weekOf(value: unknown) {
  return `Week of ${week.format(new Date(String(value)))}`;
}

export default function ChartTooltipDemo() {
  return (
    <ChartContainer config={config} className="h-64 max-w-xl">
      <BarChart data={data} barGap={2} aria-label="Weekly revenue and refunds, November">
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="week"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value: string) => week.format(new Date(value))}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          width={48}
          tickFormatter={(value: number) => compact.format(value)}
        />
        <ChartTooltip
          content={
            <ChartTooltipContent
              indicator="line"
              labelFormatter={(_, payload) => weekOf(payload[0]?.payload?.week)}
              valueFormatter={(value) => currency.format(Number(value))}
            />
          }
        />
        <ChartLegend />
        <Bar dataKey="revenue" fill="var(--color-revenue)" radius={[4, 4, 0, 0]} maxBarSize={24} />
        <Bar dataKey="refunds" fill="var(--color-refunds)" radius={[4, 4, 0, 0]} maxBarSize={24} />
      </BarChart>
    </ChartContainer>
  );
}
