import { cn } from "@roop/ui";

const swatches = ["bg-primary", "bg-secondary", "bg-chart-1", "bg-chart-3", "bg-chart-5"];

// The colors of the theme around it, in its corners.
export function ThemeSwatches({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <span aria-hidden="true" className={size === "sm" ? "flex gap-1" : "flex gap-1.5"}>
      {swatches.map((color) => (
        <span
          key={color}
          className={cn(
            color,
            size === "sm" ? "size-3.5" : "size-5",
            "rounded-sm ring-1 ring-foreground/10 ring-inset",
          )}
        />
      ))}
    </span>
  );
}
