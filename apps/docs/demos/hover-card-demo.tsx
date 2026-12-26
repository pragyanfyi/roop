import { HoverCard, HoverCardContent, HoverCardTrigger } from "@roop/ui";

export default function HoverCardDemo() {
  return (
    <div className="max-w-sm text-sm text-muted-foreground">
      A hover card sits on the same surface as a{" "}
      <HoverCard>
        <HoverCardTrigger href="/docs/components/popover">Popover</HoverCardTrigger>
        <HoverCardContent>
          <div className="flex flex-col gap-1">
            <p className="font-medium">Popover</p>
            <p className="text-muted-foreground">
              A small panel beside its trigger, for a short form, details or a few actions.
            </p>
          </div>
          <p className="text-xs text-muted-foreground">Overlays · Built on ui-sdk</p>
        </HoverCardContent>
      </HoverCard>
      , but opens from a link instead of a button.
    </div>
  );
}
