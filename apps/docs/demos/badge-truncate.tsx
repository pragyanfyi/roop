import { Badge } from "@roop/ui";

const label = "Waiting for a review from the design systems team";

export default function BadgeTruncate() {
  return (
    <div className="flex w-56 flex-col gap-2 rounded-lg border p-3">
      <Badge variant="secondary">{label}</Badge>
      <Badge variant="secondary">
        <span className="truncate">{label}</span>
      </Badge>
    </div>
  );
}
