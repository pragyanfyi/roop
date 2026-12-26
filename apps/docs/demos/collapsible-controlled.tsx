"use client";

import { Button, Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@roop/ui";
import { useState } from "react";

const codes = ["4f2a-91cd", "7b0e-3a58", "c61d-08ff", "e93b-5d20"];

export default function CollapsibleControlled() {
  const [open, setOpen] = useState(false);
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="w-full max-w-xs">
      <CollapsibleTrigger variant="outline" className="self-start">
        Recovery codes
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <div className="flex flex-col gap-3 pt-3">
          <ul className="grid grid-cols-2 gap-2 font-mono text-xs text-muted-foreground">
            {codes.map((code) => (
              <li key={code}>{code}</li>
            ))}
          </ul>
          <Button size="sm" className="self-start" onClick={() => setOpen(false)}>
            I've saved them
          </Button>
        </div>
      </CollapsiblePanel>
    </Collapsible>
  );
}
