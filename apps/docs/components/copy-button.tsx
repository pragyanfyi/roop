"use client";

import { Button, Tooltip, TooltipContent, TooltipTrigger, useCopyToClipboard } from "@roop/ui";
import { CheckIcon, CopyIcon } from "lucide-react";
import type * as React from "react";

// Copies `value`, or the code in the nearest copy scope: the visible tab's `pre`, or the only one.
export function CopyButton({ value, className }: { value?: string; className?: string }) {
  const { copied, copy } = useCopyToClipboard();

  function onClick(event: React.MouseEvent<HTMLButtonElement>) {
    const scope = event.currentTarget.closest("[data-copy-scope]");
    const text =
      value ??
      (scope?.querySelector('[role="tabpanel"]:not([hidden]) pre') ?? scope?.querySelector("pre"))
        ?.textContent;
    if (text) copy(text);
  }

  const label = copied ? "Copied" : "Copy code";
  return (
    <Tooltip>
      <TooltipTrigger
        render={<Button variant="ghost" size="icon" className={className} />}
        aria-label={label}
        onClick={onClick}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}
