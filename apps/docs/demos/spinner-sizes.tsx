import { Spinner } from "@roop/ui";

export default function SpinnerSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <Spinner className="size-3" aria-label="Loading, extra small" />
      <Spinner aria-label="Loading, small" />
      <Spinner className="size-6" aria-label="Loading, medium" />
      <span className="text-primary">
        <Spinner className="size-8" aria-label="Loading, large" />
      </span>
      <span className="text-muted-foreground">
        <Spinner className="size-12" aria-label="Loading, extra large" />
      </span>
    </div>
  );
}
