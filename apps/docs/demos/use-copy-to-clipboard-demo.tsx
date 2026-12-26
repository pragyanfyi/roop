"use client";

import { Button, useCopyToClipboard } from "@roop/ui";
import { CheckIcon, LinkIcon } from "lucide-react";

export default function UseCopyToClipboardDemo() {
  const { copied, copy } = useCopyToClipboard();

  return (
    <>
      <Button variant="outline" onClick={() => copy(window.location.href)}>
        {copied ? <CheckIcon /> : <LinkIcon />}
        Copy link
      </Button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </>
  );
}
