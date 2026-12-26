import { Badge } from "@roop/ui";
import { ArrowRightIcon, BadgeCheckIcon, CheckIcon } from "lucide-react";

export default function BadgeIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge>
        <BadgeCheckIcon data-icon="inline-start" />
        Verified
      </Badge>
      <Badge variant="secondary">
        <CheckIcon data-icon="inline-start" />
        Published
      </Badge>
      <Badge variant="outline">
        Next step
        <ArrowRightIcon data-icon="inline-end" className="rtl:-scale-x-100" />
      </Badge>
    </div>
  );
}
