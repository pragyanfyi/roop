"use client";

import { type ChartConfig, ChartContainer, ChartTooltip } from "@roop/ui";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

const data = [
  { month: "January", visitors: 1860 },
  { month: "February", visitors: 3050 },
  { month: "March", visitors: 2370 },
  { month: "April", visitors: 1730 },
  { month: "May", visitors: 2090 },
  { month: "June", visitors: 2140 },
];

const config = {
  visitors: { label: "Visitors", color: "var(--chart-2)" },
} satisfies ChartConfig;

export default function ChartDemo() {
  return (
    <ChartContainer config={config} className="h-64 max-w-xl">
      <BarChart data={data} aria-label="Visitors by month, January to June">
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(month: string) => month.slice(0, 3)}
        />
        <YAxis tickLine={false} axisLine={false} width={36} />
        <ChartTooltip />
        <Bar
          dataKey="visitors"
          fill="var(--color-visitors)"
          radius={[4, 4, 0, 0]}
          maxBarSize={24}
        />
      </BarChart>
    </ChartContainer>
  );
}
