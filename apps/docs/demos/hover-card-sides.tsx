import { HoverCard, HoverCardArrow, HoverCardContent, HoverCardTrigger } from "@roop/ui";

const sides = [
  { side: "top", label: "Top" },
  { side: "right", label: "Right" },
  { side: "bottom", label: "Bottom" },
  { side: "left", label: "Left" },
] as const;

export default function HoverCardSides() {
  return (
    <div className="grid grid-cols-2 gap-x-12 gap-y-6 text-sm">
      {sides.map(({ side, label }) => (
        <HoverCard key={side} delay={200}>
          <HoverCardTrigger href="/docs/components/hover-card">{label}</HoverCardTrigger>
          <HoverCardContent side={side} sideOffset={10} className="w-48">
            <HoverCardArrow />
            <p>Opens on the {side}, and flips when there isn't room.</p>
          </HoverCardContent>
        </HoverCard>
      ))}
    </div>
  );
}
