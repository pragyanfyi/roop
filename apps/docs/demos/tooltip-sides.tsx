import { Button, Tooltip, TooltipArrow, TooltipContent, TooltipTrigger } from "@roop/ui";

const sides = [
  { side: "left", label: "Left" },
  { side: "top", label: "Top" },
  { side: "bottom", label: "Bottom" },
  { side: "right", label: "Right" },
] as const;

export default function TooltipSides() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {sides.map(({ side, label }) => (
        <Tooltip key={side}>
          <TooltipTrigger render={<Button variant="outline" />}>{label}</TooltipTrigger>
          <TooltipContent side={side} sideOffset={8}>
            <TooltipArrow />
            Add to library
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}
