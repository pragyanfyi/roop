import { HoverCard, HoverCardContent, HoverCardTrigger } from "@roop/ui";

export default function HoverCardDelay() {
  return (
    <div className="flex flex-wrap justify-center gap-6 text-sm">
      <HoverCard>
        <HoverCardTrigger href="/docs/components/tooltip">Tooltip</HoverCardTrigger>
        <HoverCardContent>
          <p className="text-muted-foreground">
            Opens after 600ms and closes 300ms after you leave.
          </p>
        </HoverCardContent>
      </HoverCard>
      <HoverCard delay={150} closeDelay={100}>
        <HoverCardTrigger href="/docs/components/toast">Toast</HoverCardTrigger>
        <HoverCardContent>
          <p className="text-muted-foreground">
            Opens after 150ms and closes 100ms after you leave.
          </p>
        </HoverCardContent>
      </HoverCard>
    </div>
  );
}
