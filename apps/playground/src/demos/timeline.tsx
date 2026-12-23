import {
  Avatar,
  AvatarFallback,
  Button,
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
  createTimelineController,
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaViewport,
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineGroup,
  TimelineGroupLabel,
  TimelineItem,
  TimelineMarker,
  type TimelineProps,
  type TimelineStatus,
  TimelineTime,
  TimelineTitle,
} from "@roop/ui";
import { type ReactNode, useEffect, useRef, useState } from "react";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <p className="text-sm text-muted-foreground">{children}</p>;
}

const icons = {
  check: "M20 6 9 17l-5-5",
  rocket: "M12 19V5M5 12l7-7 7 7",
  merge:
    "M6 9v12M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 9a9 9 0 0 0 9 9",
  comment: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
};

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={icons[name]} />
    </svg>
  );
}

function Initials({ children }: { children: string }) {
  return (
    <Avatar>
      <AvatarFallback>{children}</AvatarFallback>
    </Avatar>
  );
}

type Event = {
  title: string;
  dateTime: string;
  time: ReactNode;
  description?: string;
  marker?: ReactNode;
  status?: TimelineStatus;
  value?: string;
  children?: ReactNode;
};

function Events({ events, className }: { events: Event[]; className?: string }) {
  return events.map((event) => (
    <TimelineItem key={event.title} value={event.value} status={event.status} className={className}>
      <TimelineMarker>{event.marker}</TimelineMarker>
      <TimelineConnector />
      <TimelineTitle>{event.title}</TimelineTitle>
      <TimelineTime dateTime={event.dateTime}>{event.time}</TimelineTime>
      {event.description && <TimelineDescription>{event.description}</TimelineDescription>}
      {event.children}
    </TimelineItem>
  ));
}

const activity: Event[] = [
  {
    title: "Deployed to production",
    dateTime: "2026-11-10T14:32",
    time: "Today, 2:32 PM",
    description: "Version 2.4.1 is live in every region.",
  },
  {
    title: "Checks passed",
    dateTime: "2026-11-10T14:20",
    time: "Today, 2:20 PM",
    description: "312 tests and the bundle size budget.",
  },
  {
    title: "Pull request merged",
    dateTime: "2026-11-10T13:58",
    time: "Today, 1:58 PM",
    description: "Ada merged Cache search results into main.",
  },
];

const mixed: Event[] = [
  {
    title: "Deployed to production",
    dateTime: "2026-11-10T14:32",
    time: "2:32 PM",
    marker: <Icon name="rocket" />,
  },
  {
    title: "Grace Hopper commented",
    dateTime: "2026-11-10T14:05",
    time: "2:05 PM",
    description: "Nice, search feels instant now. Can we do the same for the file tree?",
    marker: <Initials>GH</Initials>,
  },
  { title: "Label added: performance", dateTime: "2026-11-10T14:01", time: "2:01 PM" },
  {
    title: "Ada Lovelace merged the pull request",
    dateTime: "2026-11-10T13:58",
    time: "1:58 PM",
    marker: <Icon name="merge" />,
  },
];

const days: { label: string; events: Event[] }[] = [
  {
    label: "Today",
    events: [
      {
        title: "Ada Lovelace replied",
        dateTime: "2026-11-10T09:41",
        time: "9:41 AM",
        marker: <Initials>AL</Initials>,
      },
      {
        title: "Linus commented",
        dateTime: "2026-11-10T09:12",
        time: "9:12 AM",
        marker: <Icon name="comment" />,
      },
    ],
  },
  {
    label: "Yesterday",
    events: [
      {
        title: "Review requested",
        dateTime: "2026-11-09T17:05",
        time: "5:05 PM",
        marker: <Icon name="merge" />,
      },
    ],
  },
];

const order = [
  { value: "placed", title: "Order placed", day: 1, description: "We received your order." },
  { value: "packed", title: "Packed", day: 2, description: "Your items left the shelf." },
  { value: "shipped", title: "Shipped", day: 3, description: "On its way with the carrier." },
  { value: "delivered", title: "Delivered", day: 5, description: "Expected by Thursday." },
];

function orderEvents(current: number): Event[] {
  return order.map(({ day, ...event }, index) => ({
    ...event,
    dateTime: `2026-11-0${day}`,
    time: `Nov ${day}`,
    status: index < current ? "complete" : index === current ? "current" : "upcoming",
    marker: index < current && <Icon name="check" />,
  }));
}

// Buttons outside the timeline focus its events through this controller.
const controller = createTimelineController();

function Order() {
  const [current, setCurrent] = useState(2);
  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={() => controller.focus(order[current]?.value)}>
          Go to current step
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setCurrent((value) => (value + 1) % order.length)}
        >
          Advance the order
        </Button>
      </div>
      <Timeline aria-label="Order status" controller={controller}>
        <Events events={orderEvents(current)} />
      </Timeline>
    </>
  );
}

const roadmap: Event[] = [
  { title: "Kickoff", dateTime: "2026-01", time: "January", status: "complete" },
  { title: "Design review", dateTime: "2026-03", time: "March", status: "complete" },
  { title: "Beta", dateTime: "2026-06", time: "June", status: "current" },
  { title: "Launch", dateTime: "2026-09", time: "September", status: "upcoming" },
];

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
];

const releases: Event[] = months.map((month, index) => ({
  title: `Version 2.${index}`,
  dateTime: `2026-${String(index + 1).padStart(2, "0")}`,
  time: month,
  marker: <Icon name="rocket" />,
}));

const changelog = [
  {
    title: "Version 2.4",
    dateTime: "2026-10-28",
    time: "October 28",
    description: "Faster search and resumable uploads.",
    changes: ["Search matches file contents.", "Uploads resume after the connection drops."],
  },
  {
    title: "Version 2.3",
    dateTime: "2026-09-30",
    time: "September 30",
    description: "Shared links and a new sidebar.",
    changes: ["Shared links remember their folder.", "The sidebar collapses to icons."],
  },
].map(
  ({ changes, ...release }): Event => ({
    ...release,
    children: (
      <Collapsible>
        <CollapsibleTrigger>What changed</CollapsibleTrigger>
        <CollapsiblePanel>
          <ul>
            {changes.map((change) => (
              <li key={change}>{change}</li>
            ))}
          </ul>
        </CollapsiblePanel>
      </Collapsible>
    ),
  }),
);

const authors = ["Ada Lovelace", "Grace Hopper", "Linus Torvalds", "Margaret Hamilton"];
const updates: Event[] = Array.from({ length: 20 }, (_, index) => {
  const author = authors[index % authors.length] ?? "Ada Lovelace";
  const day = 30 - index;
  return {
    title: `${author} posted update ${20 - index}`,
    dateTime: `2026-11-${String(day).padStart(2, "0")}`,
    time: `Nov ${day}`,
    description: "Shipped a fix and wrote down what's next.",
    marker: (
      <Initials>
        {author
          .split(" ")
          .map((word) => word[0])
          .join("")}
      </Initials>
    ),
  };
});

const pageSize = 5;

// Loads the next page when the line after the feed scrolls into view.
function Feed() {
  const [count, setCount] = useState(pageSize);
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLParagraphElement>(null);
  const done = count >= updates.length;

  useEffect(() => {
    if (!end.current || busy || done) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) setBusy(true);
    });
    observer.observe(end.current);
    return () => observer.disconnect();
  }, [busy, done]);

  useEffect(() => {
    if (!busy) return;
    const id = setTimeout(() => {
      setCount((value) => value + pageSize);
      setBusy(false);
    }, 800);
    return () => clearTimeout(id);
  }, [busy]);

  return (
    <div className="rounded-lg border">
      <ScrollArea className="h-80">
        <ScrollAreaViewport>
          <ScrollAreaContent>
            <div className="flex flex-col gap-6 p-4">
              <Timeline feed busy={busy} aria-label="Team updates">
                <Events events={updates.slice(0, count)} />
              </Timeline>
              <p ref={end} role="status" className="text-center text-sm text-muted-foreground">
                {done ? "You're all caught up." : busy ? "Loading more…" : "Scroll for more"}
              </p>
            </div>
          </ScrollAreaContent>
        </ScrollAreaViewport>
        <ScrollAreaScrollbar />
      </ScrollArea>
    </div>
  );
}

function Basic({ events, ...props }: TimelineProps & { events: Event[] }) {
  return (
    <Timeline {...props}>
      <Events events={events} />
    </Timeline>
  );
}

export function TimelineDemo() {
  return (
    <section className="flex flex-col gap-8">
      <Section title="default">
        <Note>
          Tab lands on one event, and Up, Down, Home and End move between them, wrapping around. An
          empty marker is a dot.
        </Note>
        <Basic aria-label="Activity" events={activity} />
      </Section>

      <Section title="icon, avatar and dot markers">
        <Note>All three share one column, so they mix. The title says who, not the avatar.</Note>
        <Basic aria-label="Pull request" events={mixed} />
      </Section>

      <Section title="status and controller">
        <Note>
          Complete events fill, the current one is outlined and takes the tab stop first, and
          upcoming ones are muted. The buttons are outside the timeline.
        </Note>
        <Order />
      </Section>

      <Section title="grouped by date">
        <Note>The line stops at each day's last event, and arrow keys cross between days.</Note>
        <Timeline aria-label="Inbox">
          {days.map((day) => (
            <TimelineGroup key={day.label}>
              <TimelineGroupLabel>{day.label}</TimelineGroupLabel>
              <Events
                events={day.events.map((event) => ({
                  ...event,
                  time: (
                    <>
                      <span className="sr-only">{day.label}, </span>
                      {event.time}
                    </>
                  ),
                }))}
              />
            </TimelineGroup>
          ))}
        </Timeline>
      </Section>

      <Section title="with details">
        <Note>Tab moves from an event to the controls inside it, which keep their arrow keys.</Note>
        <Basic aria-label="Changelog" events={changelog} />
      </Section>

      <Section title="horizontal">
        <Note>Left and Right move between events. This one stops at either end.</Note>
        <Basic aria-label="Roadmap" orientation="horizontal" loop={false} events={roadmap} />
      </Section>

      <Section title="horizontal, scrolling">
        <Note>With a minimum width on each event, a long row scrolls inside a Scroll Area.</Note>
        <ScrollArea>
          <ScrollAreaViewport>
            <ScrollAreaContent>
              <div className="p-3">
                <Timeline aria-label="Releases" orientation="horizontal">
                  <Events events={releases} className="min-w-32" />
                </Timeline>
              </div>
            </ScrollAreaContent>
          </ScrollAreaViewport>
          <ScrollAreaScrollbar orientation="horizontal" />
        </ScrollArea>
      </Section>

      <Section title="feed">
        <Note>
          Loads five more updates as you reach the end, and is busy while it does. Page Down and
          Page Up move between articles.
        </Note>
        <Feed />
      </Section>

      <Section title="right to left">
        <div dir="rtl" className="flex flex-col gap-8">
          <Basic aria-label="Right to left" events={mixed} />
          <Basic aria-label="Right to left roadmap" orientation="horizontal" events={roadmap} />
        </div>
      </Section>
    </section>
  );
}
