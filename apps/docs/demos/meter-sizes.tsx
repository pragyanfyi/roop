import { Meter } from "@roop/ui";

const sizes = [
  { size: "sm", label: "CPU, small" },
  { size: "md", label: "CPU, medium" },
  { size: "lg", label: "CPU, large" },
] as const;

export default function MeterSizes() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      {sizes.map(({ size, label }) => (
        <Meter key={size} size={size} value={55} aria-label={label} />
      ))}
    </div>
  );
}
