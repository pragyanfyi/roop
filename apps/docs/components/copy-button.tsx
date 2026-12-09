"use client";

import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@roop/ui";
import { CheckIcon, CopyIcon } from "lucide-react";
import * as React from "react";

// Copies `value`, or the code in the nearest copy scope: the visible tab's `pre`, or the only one.
export function CopyButton({ value, className }: { value?: string; className?: string }) {
  const [copied, setCopied] = React.useState(false);
  const timeout = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  React.useEffect(() => () => clearTimeout(timeout.current), []);

  async function copy(event: React.MouseEvent<HTMLButtonElement>) {
    const scope = event.currentTarget.closest("[data-copy-scope]");
    const text =
      value ??
      (scope?.querySelector('[role="tabpanel"]:not([hidden]) pre') ?? scope?.querySelector("pre"))
        ?.textContent;
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setCopied(false), 1500);
  }

  const label = copied ? "Copied" : "Copy code";
  return (
    <Tooltip>
      <TooltipTrigger
        render={<Button variant="ghost" size="icon" className={className} />}
        aria-label={label}
        onClick={copy}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}
