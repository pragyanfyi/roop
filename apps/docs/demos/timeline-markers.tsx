import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@roop/ui";
import { GitMergeIcon, RocketIcon } from "lucide-react";

export default function TimelineMarkers() {
  return (
    <Timeline aria-label="Pull request" className="max-w-sm">
      <TimelineItem>
        <TimelineMarker>
          <RocketIcon />
        </TimelineMarker>
        <TimelineConnector />
        <TimelineTitle>Deployed to production</TimelineTitle>
        <TimelineTime dateTime="2026-11-10T14:32">2:32 PM</TimelineTime>
      </TimelineItem>
      <TimelineItem>
        <TimelineMarker>
          <Avatar>
            <AvatarImage src="/images/avatar-2.svg" alt="" />
            <AvatarFallback>SO</AvatarFallback>
          </Avatar>
        </TimelineMarker>
        <TimelineConnector />
        <TimelineTitle>Sam Okafor commented</TimelineTitle>
        <TimelineTime dateTime="2026-11-10T14:05">2:05 PM</TimelineTime>
        <TimelineDescription>
          Search feels instant now. Can we do the same for files?
        </TimelineDescription>
      </TimelineItem>
      <TimelineItem>
        <TimelineMarker />
        <TimelineConnector />
        <TimelineTitle>Label added: performance</TimelineTitle>
        <TimelineTime dateTime="2026-11-10T14:01">2:01 PM</TimelineTime>
      </TimelineItem>
      <TimelineItem>
        <TimelineMarker>
          <GitMergeIcon />
        </TimelineMarker>
        <TimelineConnector />
        <TimelineTitle>Maya Chen merged the pull request</TimelineTitle>
        <TimelineTime dateTime="2026-11-10T13:58">1:58 PM</TimelineTime>
      </TimelineItem>
    </Timeline>
  );
}
