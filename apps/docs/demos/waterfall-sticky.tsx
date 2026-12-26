"use client";

import { Waterfall, type WaterfallData } from "@roop/ui";

const build: WaterfallData = Array.from({ length: 10 }, (_, job) => ({
  value: `job-${job + 1}`,
  label: `Job ${job + 1}`,
  start: job * 9000,
  duration: 24000,
  children: ["install", "compile", "test"].map((step, index) => ({
    value: `job-${job + 1}/${step}`,
    label: step,
    start: job * 9000 + index * 8000,
    duration: 8000,
  })),
}));

const clock = (ms: number) =>
  `${Math.floor(ms / 60000)}:${String(Math.round(ms / 1000) % 60).padStart(2, "0")}`;

export default function WaterfallSticky() {
  return (
    <Waterfall
      aria-label="Build"
      items={build}
      defaultExpanded={["job-1", "job-2"]}
      format={clock}
      className="max-h-72"
    />
  );
}
