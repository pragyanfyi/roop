"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
} from "@roop/ui";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

const data = [
  { month: "July", signups: 412 },
  { month: "August", signups: 468 },
  { month: "September", signups: 451 },
  { month: "October", signups: 530 },
  { month: "November", signups: 587 },
  { month: "December", signups: 642 },
];

const config = {
  signups: { label: "Sign-ups", color: "var(--chart-2)" },
} satisfies ChartConfig;

export default function ChartCard() {
  return (
    <Card role="region" aria-labelledby="signups-title" className="w-full max-w-md">
      <CardHeader>
        <CardTitle id="signups-title">Sign-ups</CardTitle>
        <CardDescription>July to December 2026</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="h-40">
          <AreaChart
            data={data}
            margin={{ top: 8, left: 12, right: 12 }}
            aria-labelledby="signups-title"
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
            <Area
              dataKey="signups"
              type="monotone"
              fill="var(--color-signups)"
              fillOpacity={0.1}
              stroke="var(--color-signups)"
              strokeWidth={2}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <CardDescription>Up 56% since July, with 642 in December.</CardDescription>
      </CardFooter>
    </Card>
  );
}
