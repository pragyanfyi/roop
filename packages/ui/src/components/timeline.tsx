"use client";

import {
  TimelineConnector as TimelineConnectorPrimitive,
  TimelineDescription as TimelineDescriptionPrimitive,
  TimelineItem as TimelineItemPrimitive,
  TimelineMarker as TimelineMarkerPrimitive,
  Timeline as TimelinePrimitive,
  TimelineTime as TimelineTimePrimitive,
  TimelineTitle as TimelineTitlePrimitive,
} from "@ui-sdk/react/timeline";
import type * as React from "react";
import { cn } from "#/lib/utils";

type TimelineProps = Omit<React.ComponentProps<typeof TimelinePrimitive>, "className"> & {
  className?: string;
};

// Dated events in order, like an activity feed or an order's history: a `list`, named with
// `aria-label`, of TimelineItems. The events share one tab stop, and Up and Down (Left and Right
// with `orientation="horizontal"`), Home and End move between them, wrapping unless `loop` is
// false. A `controller`, from `createTimelineController()`, focuses an event from anywhere.
//
// Vertical by default, with the markers in a column of their own. Across, the events share the row
// equally with their text under the markers; for more than fit, give each item a `min-w-*` inside a
// ScrollArea.
//
// `feed` is for a long list that grows as people scroll: the events become articles that say their
// place, and Page Down and Page Up move between them. Load more when the end comes into view, and
// set `busy` while you do, so screen readers wait.
function Timeline({ className, ...props }: TimelineProps) {
  return (
    <TimelinePrimitive
      className={cn(
        "flex w-full",
        "data-[orientation=vertical]:flex-col data-[orientation=vertical]:gap-6",
        className,
      )}
      {...props}
    />
  );
}

type TimelineGroupProps = React.ComponentProps<"div">;

// The events of one day, or any other span, in a vertical timeline: a TimelineGroupLabel, then the
// items. The line stops at the group's last event. The groups are only for looks: they stay one
// list with one tab stop, so arrow keys cross from one to the next. Screen readers moving that way
// don't hear the label, so say the date in each TimelineTime too, visually hidden if need be.
function TimelineGroup({ className, ...props }: TimelineGroupProps) {
  return (
    <div
      data-slot="timeline-group"
      className={cn("flex w-full flex-col gap-6", className)}
      {...props}
    />
  );
}

type TimelineGroupLabelProps = React.ComponentProps<"div">;

// The date over a TimelineGroup, like "Today" or "March 2026".
function TimelineGroupLabel({ className, ...props }: TimelineGroupLabelProps) {
  return (
    <div
      data-slot="timeline-group-label"
      className={cn("-mb-2 text-xs font-medium text-muted-foreground", className)}
      {...props}
    />
  );
}

type TimelineItemProps = Omit<React.ComponentProps<typeof TimelineItemPrimitive>, "className"> & {
  className?: string;
};

// One event: a TimelineMarker and a TimelineConnector, then its TimelineTitle, TimelineTime,
// TimelineDescription and anything else, like links or a Collapsible, all optional. For a process,
// like an order's progress, `status` says where the event stands: `complete`, `current` or
// `upcoming`. The current one takes the tab stop first. `value` names it for the controller.
function TimelineItem({ className, ...props }: TimelineItemProps) {
  return (
    <TimelineItemPrimitive
      className={cn(
        "group/timeline-item relative flex min-w-0 flex-col gap-1 outline-none",
        "after:pointer-events-none after:absolute after:-inset-1.5 after:rounded-lg",
        "focus-visible:after:outline-1 focus-visible:after:outline-solid focus-visible:after:outline-ring focus-visible:after:ring-3 focus-visible:after:ring-ring/50",
        "data-[orientation=vertical]:min-h-8 data-[orientation=vertical]:items-start data-[orientation=vertical]:ps-12 data-[orientation=vertical]:pt-1.5",
        "data-[orientation=horizontal]:flex-1 data-[orientation=horizontal]:items-center data-[orientation=horizontal]:px-2 data-[orientation=horizontal]:text-center",
        className,
      )}
      {...props}
    />
  );
}

type TimelineMarkerProps = Omit<
  React.ComponentProps<typeof TimelineMarkerPrimitive>,
  "className"
> & {
  className?: string;
};

// The event's mark on the line, hidden from screen readers. Empty, it's a dot; put an icon in it
// for a circle around the icon, or an Avatar, which fills it. All three share the same column, so
// they mix. It's filled with primary once the event is complete, outlined in primary while it's
// current and outlined while it's ahead. Say what the status means in the event's text too.
function TimelineMarker({ className, ...props }: TimelineMarkerProps) {
  return (
    <TimelineMarkerPrimitive
      className={cn(
        "peer/timeline-marker flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-medium",
        "transition duration-(--duration-normal) ease-out",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "border-border bg-background text-muted-foreground",
        "data-current:border-primary data-current:text-foreground",
        "data-complete:border-primary data-complete:bg-primary data-complete:text-primary-foreground",
        "data-[orientation=horizontal]:mb-1",
        "empty:m-2.5 empty:size-3 data-[orientation=horizontal]:empty:mb-2.5",
        "empty:not-data-complete:not-data-current:not-data-upcoming:border-muted-foreground empty:not-data-complete:not-data-current:not-data-upcoming:bg-muted-foreground",
        "has-data-[slot=avatar]:border-0 has-data-[slot=avatar]:bg-transparent",
        "data-[orientation=vertical]:absolute data-[orientation=vertical]:start-0 data-[orientation=vertical]:top-0",
        className,
      )}
      {...props}
    />
  );
}

type TimelineConnectorProps = Omit<
  React.ComponentProps<typeof TimelineConnectorPrimitive>,
  "className"
> & {
  className?: string;
};

// The line from its event to the next, primary once the event is complete. Put it in every item,
// after the marker: it hides itself on the last event of the timeline or of a group.
function TimelineConnector({ className, ...props }: TimelineConnectorProps) {
  return (
    <TimelineConnectorPrimitive
      className={cn(
        "pointer-events-none absolute bg-border bg-clip-content transition-colors duration-(--duration-normal) ease-out",
        "data-complete:bg-primary",
        "group-last/timeline-item:hidden group-data-last/timeline-item:hidden",
        "data-[orientation=horizontal]:start-1/2 data-[orientation=horizontal]:top-3.75 data-[orientation=horizontal]:h-0.5 data-[orientation=horizontal]:w-full data-[orientation=horizontal]:px-6",
        "data-[orientation=vertical]:start-3.75 data-[orientation=vertical]:top-8 data-[orientation=vertical]:-bottom-6 data-[orientation=vertical]:w-0.5 data-[orientation=vertical]:py-1.5",
        // A dot is smaller than its column, so a line starts and ends closer in beside one.
        "data-[orientation=horizontal]:peer-empty/timeline-marker:ps-3 data-[orientation=horizontal]:group-has-[+*>[data-slot=timeline-marker]:empty]/timeline-item:pe-3",
        "data-[orientation=vertical]:peer-empty/timeline-marker:top-5.5 data-[orientation=vertical]:group-has-[+*>[data-slot=timeline-marker]:empty]/timeline-item:-bottom-8.5",
        className,
      )}
      {...props}
    />
  );
}

type TimelineTitleProps = Omit<React.ComponentProps<typeof TimelineTitlePrimitive>, "className"> & {
  className?: string;
};

// What happened. It names the event. Muted while the event is ahead. Render it as a heading, with
// `render={<h3 />}`, so people can move between events by heading.
function TimelineTitle({ className, ...props }: TimelineTitleProps) {
  return (
    <TimelineTitlePrimitive
      className={cn(
        "max-w-full text-sm leading-snug font-medium wrap-break-word text-foreground",
        "data-upcoming:text-muted-foreground data-[orientation=horizontal]:hyphens-auto",
        className,
      )}
      {...props}
    />
  );
}

type TimelineTimeProps = Omit<React.ComponentProps<typeof TimelineTimePrimitive>, "className"> & {
  className?: string;
};

// When it happened, a `time` element: friendly text, with the machine-readable date in `dateTime`.
// It describes the event.
function TimelineTime({ className, ...props }: TimelineTimeProps) {
  return (
    <TimelineTimePrimitive
      className={cn("max-w-full text-xs text-muted-foreground tabular-nums", className)}
      {...props}
    />
  );
}

type TimelineDescriptionProps = Omit<
  React.ComponentProps<typeof TimelineDescriptionPrimitive>,
  "className"
> & {
  className?: string;
};

// More about the event, in muted text. It describes the event after its time.
function TimelineDescription({ className, ...props }: TimelineDescriptionProps) {
  return (
    <TimelineDescriptionPrimitive
      className={cn("max-w-full text-sm wrap-break-word text-muted-foreground", className)}
      {...props}
    />
  );
}

export {
  createTimelineController,
  type TimelineController,
  type TimelineItemState,
  type TimelineOrientation,
  type TimelineState,
  type TimelineStatus,
} from "@ui-sdk/react/timeline";
export type {
  TimelineConnectorProps,
  TimelineDescriptionProps,
  TimelineGroupLabelProps,
  TimelineGroupProps,
  TimelineItemProps,
  TimelineMarkerProps,
  TimelineProps,
  TimelineTimeProps,
  TimelineTitleProps,
};
export {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineGroup,
  TimelineGroupLabel,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
};
