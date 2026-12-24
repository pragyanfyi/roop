import { Button } from "@roop/ui";
import { ArrowRightIcon, DownloadIcon } from "lucide-react";

export default function ButtonIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>
        <DownloadIcon aria-hidden="true" />
        Download
      </Button>
      <Button variant="outline">
        Continue
        <ArrowRightIcon aria-hidden="true" />
      </Button>
    </div>
  );
}
