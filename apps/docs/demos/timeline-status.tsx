import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  type TimelineStatus,
  TimelineTime,
  TimelineTitle,
} from "@roop/ui";
import { CheckIcon } from "lucide-react";

const steps: {
  title: string;
  dateTime: string;
  time: string;
  description: string;
  status: TimelineStatus;
}[] = [
  {
    title: "Order placed",
    dateTime: "2026-11-02",
    time: "Nov 2",
    description: "We received your order.",
    status: "complete",
  },
  {
    title: "Shipped",
    dateTime: "2026-11-03",
    time: "Nov 3",
    description: "On its way with the carrier.",
    status: "complete",
  },
  {
    title: "Out for delivery",
    dateTime: "2026-11-05",
    time: "Nov 5",
    description: "Arriving today.",
    status: "current",
  },
  {
    title: "Delivered",
    dateTime: "2026-11-05",
    time: "Expected Nov 5",
    description: "Not delivered yet.",
    status: "upcoming",
  },
];

export default function TimelineStatusDemo() {
  return (
    <Timeline aria-label="Order status" className="max-w-sm">
      {steps.map((step) => (
        <TimelineItem key={step.title} status={step.status}>
          <TimelineMarker>{step.status === "complete" && <CheckIcon />}</TimelineMarker>
          <TimelineConnector />
          <TimelineTitle>{step.title}</TimelineTitle>
          <TimelineTime dateTime={step.dateTime}>{step.time}</TimelineTime>
          <TimelineDescription>{step.description}</TimelineDescription>
        </TimelineItem>
      ))}
    </Timeline>
  );
}
