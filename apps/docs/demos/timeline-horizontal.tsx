import {
  Timeline,
  TimelineConnector,
  TimelineItem,
  TimelineMarker,
  type TimelineStatus,
  TimelineTime,
  TimelineTitle,
} from "@roop/ui";

const milestones: { title: string; dateTime: string; time: string; status: TimelineStatus }[] = [
  { title: "Design review", dateTime: "2026-03", time: "March", status: "complete" },
  { title: "Beta", dateTime: "2026-06", time: "June", status: "current" },
  { title: "Launch", dateTime: "2026-09", time: "September", status: "upcoming" },
];

export default function TimelineHorizontal() {
  return (
    <Timeline aria-label="Roadmap" orientation="horizontal" loop={false} className="max-w-lg">
      {milestones.map((milestone) => (
        <TimelineItem key={milestone.title} status={milestone.status}>
          <TimelineMarker />
          <TimelineConnector />
          <TimelineTitle>{milestone.title}</TimelineTitle>
          <TimelineTime dateTime={milestone.dateTime}>{milestone.time}</TimelineTime>
        </TimelineItem>
      ))}
    </Timeline>
  );
}
