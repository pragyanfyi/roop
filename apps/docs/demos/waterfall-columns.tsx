"use client";

import {
  Waterfall,
  WaterfallAxis,
  WaterfallBar,
  type WaterfallBarVariant,
  WaterfallCell,
  WaterfallColumnHeader,
  type WaterfallDataItem,
  WaterfallHeaderRow,
  WaterfallMark,
  WaterfallRow,
  WaterfallRowHeader,
} from "@roop/ui";

type Request = WaterfallDataItem & { status: number; size: string; kind: WaterfallBarVariant };

const requests: Request[] = [
  {
    value: "document",
    label: "/",
    start: 0,
    duration: 182,
    status: 200,
    size: "14 kB",
    kind: "chart-1",
  },
  {
    value: "styles",
    label: "app.css",
    start: 190,
    duration: 96,
    status: 200,
    size: "8 kB",
    kind: "chart-2",
  },
  {
    value: "script",
    label: "app.js",
    start: 192,
    duration: 410,
    status: 200,
    size: "212 kB",
    kind: "chart-3",
  },
  {
    value: "font",
    label: "inter.woff2",
    start: 300,
    duration: 220,
    status: 200,
    size: "48 kB",
    kind: "chart-5",
  },
  {
    value: "user",
    label: "api/user",
    start: 610,
    duration: 240,
    status: 500,
    size: "1 kB",
    kind: "chart-3",
  },
  {
    value: "avatar",
    label: "avatar.png",
    start: 860,
    duration: 150,
    status: 200,
    size: "36 kB",
    kind: "chart-4",
  },
];

export default function WaterfallColumns() {
  return (
    <Waterfall
      aria-label="Network requests"
      items={requests}
      getBarLabel={(item, { start, duration }) => {
        const failed = requests.find(({ value }) => value === item.value)?.status === 500;
        return `${failed ? "Failed, " : ""}starts at ${start}, takes ${duration}`;
      }}
    >
      <WaterfallHeaderRow>
        <WaterfallColumnHeader>Name</WaterfallColumnHeader>
        <WaterfallColumnHeader>Status</WaterfallColumnHeader>
        <WaterfallColumnHeader align="end">Size</WaterfallColumnHeader>
        <WaterfallColumnHeader aria-label="Timeline">
          <WaterfallAxis maxTicks={5} />
          <WaterfallMark time={290}>First paint</WaterfallMark>
        </WaterfallColumnHeader>
      </WaterfallHeaderRow>
      {requests.map((request) => (
        <WaterfallRow key={request.value} value={request.value} invalid={request.status >= 400}>
          <WaterfallRowHeader>{request.label}</WaterfallRowHeader>
          <WaterfallCell>{request.status}</WaterfallCell>
          <WaterfallCell align="end">{request.size}</WaterfallCell>
          <WaterfallBar variant={request.kind} />
        </WaterfallRow>
      ))}
    </Waterfall>
  );
}
