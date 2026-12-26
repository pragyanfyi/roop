import { Spinner } from "@roop/ui";

export default function SpinnerText() {
  return (
    <p className="flex items-center gap-2 text-sm text-muted-foreground">
      <Spinner aria-hidden="true" />
      Loading comments…
    </p>
  );
}
