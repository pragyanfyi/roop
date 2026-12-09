import {
  Button,
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
  createCollapsibleController,
  Field,
  FieldLabel,
  Textarea,
} from "@roop/ui";
import { useState } from "react";

const items = ["2 × Linen shirt", "1 × Canvas tote", "1 × Wool socks"];

// A button outside the collapsible opens and closes it through a controller.
const codes = createCollapsibleController();

export function CollapsibleDemo() {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("none yet");
  const [settled, setSettled] = useState("closed");
  return (
    <section className="flex max-w-xl flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">basic, and open at first</h2>
        <div className="rounded-lg border p-1">
          <Collapsible>
            <CollapsibleTrigger className="w-full">Order #4189</CollapsibleTrigger>
            <CollapsiblePanel>
              <ul className="flex flex-col gap-1 px-4 pt-1 pb-3">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CollapsiblePanel>
          </Collapsible>
        </div>
        <div className="rounded-lg border p-1">
          <Collapsible defaultOpen>
            <CollapsibleTrigger className="w-full">Shipping address</CollapsibleTrigger>
            <CollapsiblePanel>
              <p className="px-4 pt-1 pb-3 text-muted-foreground">
                Ada Lovelace, 12 St James's Square, London
              </p>
            </CollapsiblePanel>
          </Collapsible>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          trigger variants, an icon-only trigger, and disabled
        </h2>
        <div className="flex flex-col gap-3">
          <Collapsible>
            <CollapsibleTrigger variant="outline" className="self-start">
              Outline trigger
            </CollapsibleTrigger>
            <CollapsiblePanel>
              <p className="pt-2 text-muted-foreground">Any Button variant and size works.</p>
            </CollapsiblePanel>
          </Collapsible>
          <Collapsible>
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium">3 starred repositories</span>
              <CollapsibleTrigger size="icon" aria-label="Show all" />
            </div>
            <CollapsiblePanel>
              <ul className="flex flex-col gap-2 pt-2">
                {["roop", "ui-sdk", "tweakcn"].map((repo) => (
                  <li key={repo} className="rounded-md border px-3 py-2 font-mono text-xs">
                    {repo}
                  </li>
                ))}
              </ul>
            </CollapsiblePanel>
          </Collapsible>
          <Collapsible disabled>
            <CollapsibleTrigger className="self-start">Gift options</CollapsibleTrigger>
            <CollapsiblePanel>Add a gift message and wrapping.</CollapsiblePanel>
          </Collapsible>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          keep mounted, and find in page
        </h2>
        <Collapsible>
          <CollapsibleTrigger className="self-start">Add a delivery note</CollapsibleTrigger>
          <CollapsiblePanel keepMounted>
            <div className="pt-2">
              <Field>
                <FieldLabel>Note</FieldLabel>
                <Textarea placeholder="Type, close, reopen: the note stays." />
              </Field>
            </div>
          </CollapsiblePanel>
        </Collapsible>
        <Collapsible>
          <CollapsibleTrigger className="self-start">Ingredients</CollapsibleTrigger>
          <CollapsiblePanel hiddenUntilFound>
            <p className="pt-2 text-muted-foreground">
              Flour, butter, sugar, cardamom. Search the page for cardamom while it's closed.
            </p>
          </CollapsiblePanel>
        </Collapsible>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          controlled, and opened from a controller
        </h2>
        <Collapsible
          open={open}
          onOpenChange={(next, details) => {
            setOpen(next);
            setReason(details.reason);
          }}
          onOpenChangeComplete={(next) => setSettled(next ? "open" : "closed")}
          controller={codes}
        >
          <div className="flex items-center gap-2">
            <CollapsibleTrigger>Recovery codes</CollapsibleTrigger>
            <Button variant="outline" size="sm" onClick={() => codes.toggle()}>
              Toggle
            </Button>
          </div>
          <CollapsiblePanel>
            <div className="flex flex-col gap-2 pt-2">
              <p className="font-mono text-xs text-muted-foreground">
                4f2a-91cd · 7b0e-3a58 · c61d-08ff
              </p>
              <Button size="sm" className="self-start" onClick={() => codes.close()}>
                Done
              </Button>
            </div>
          </CollapsiblePanel>
        </Collapsible>
        <p className="text-sm text-muted-foreground">
          Open: {String(open)}. Last reason: {reason}. Animation finished: {settled}.
        </p>
      </div>
    </section>
  );
}
