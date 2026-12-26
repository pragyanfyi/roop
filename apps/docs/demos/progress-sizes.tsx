import { Progress } from "@roop/ui";

const sizes = [
  { size: "sm", label: "Download, small" },
  { size: "md", label: "Download, medium" },
  { size: "lg", label: "Download, large" },
] as const;

export default function ProgressSizes() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      {sizes.map(({ size, label }) => (
        <Progress key={size} size={size} value={55} aria-label={label} />
      ))}
    </div>
  );
}
