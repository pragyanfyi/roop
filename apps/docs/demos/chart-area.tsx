"use client";

import { type ChartConfig, ChartContainer, ChartLegend, ChartTooltip } from "@roop/ui";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

const data = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 173, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
];

// Two series: the palest and the middle chart colors, named in the legend.
const config = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
  mobile: { label: "Mobile", color: "var(--chart-3)" },
} satisfies ChartConfig;

export default function ChartArea() {
  return (
    <ChartContainer config={config} className="h-64 max-w-xl">
      <AreaChart
        data={data}
        margin={{ left: 12, right: 12 }}
        aria-label="Visitors by device, stacked"
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(month: string) => month.slice(0, 3)}
        />
        <ChartTooltip />
        <ChartLegend />
        <Area
          dataKey="mobile"
          type="natural"
          stackId="visitors"
          fill="var(--color-mobile)"
          fillOpacity={0.4}
          stroke="var(--color-mobile)"
          strokeWidth={2}
        />
        <Area
          dataKey="desktop"
          type="natural"
          stackId="visitors"
          fill="var(--color-desktop)"
          fillOpacity={0.4}
          stroke="var(--color-desktop)"
          strokeWidth={2}
        />
      </AreaChart>
    </ChartContainer>
  );
}
