import {
  Popover,
  PopoverArrow,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@roop/ui";

const sides = [
  { side: "left", label: "Left" },
  { side: "top", label: "Top" },
  { side: "bottom", label: "Bottom" },
  { side: "right", label: "Right" },
] as const;

export default function PopoverSides() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {sides.map(({ side, label }) => (
        <Popover key={side}>
          <PopoverTrigger>{label}</PopoverTrigger>
          <PopoverContent side={side} sideOffset={10} className="w-56">
            <PopoverArrow />
            <PopoverHeader>
              <PopoverTitle>{label}</PopoverTitle>
              <PopoverDescription>It flips when there isn't room.</PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  );
}
