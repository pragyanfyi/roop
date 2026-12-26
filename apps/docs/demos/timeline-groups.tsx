import {
  Timeline,
  TimelineConnector,
  TimelineGroup,
  TimelineGroupLabel,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@roop/ui";

const days = [
  {
    label: "Today",
    events: [
      { title: "Maya Chen replied", dateTime: "2026-11-10T09:41", time: "9:41 AM" },
      { title: "Ravi Iyer shared a file", dateTime: "2026-11-10T09:12", time: "9:12 AM" },
    ],
  },
  {
    label: "Yesterday",
    events: [{ title: "Review requested", dateTime: "2026-11-09T17:05", time: "5:05 PM" }],
  },
];

export default function TimelineGroups() {
  return (
    <Timeline aria-label="Inbox" className="max-w-sm">
      {days.map((day) => (
        <TimelineGroup key={day.label}>
          <TimelineGroupLabel>{day.label}</TimelineGroupLabel>
          {day.events.map((event) => (
            <TimelineItem key={event.title}>
              <TimelineMarker />
              <TimelineConnector />
              <TimelineTitle>{event.title}</TimelineTitle>
              <TimelineTime dateTime={event.dateTime}>
                <span className="sr-only">{day.label}, </span>
                {event.time}
              </TimelineTime>
            </TimelineItem>
          ))}
        </TimelineGroup>
      ))}
    </Timeline>
  );
}
