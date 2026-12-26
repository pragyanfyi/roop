import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@roop/ui";
import { InfoIcon } from "lucide-react";

export default function TooltipToggleable() {
  return (
    <div className="flex items-center gap-1 text-sm">
      <span className="font-medium">Storage</span>
      <Tooltip toggleable>
        <TooltipTrigger
          render={<Button variant="ghost" size="icon-sm" />}
          aria-label="About storage"
        >
          <InfoIcon aria-hidden="true" />
        </TooltipTrigger>
        <TooltipContent>Files in the trash still use storage.</TooltipContent>
      </Tooltip>
      <span className="text-muted-foreground">12.4 of 15 GB used</span>
    </div>
  );
}
