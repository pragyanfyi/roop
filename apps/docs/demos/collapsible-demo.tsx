import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@roop/ui";

const items = ["2 × Linen shirt", "1 × Canvas tote", "1 × Wool socks"];

export default function CollapsibleDemo() {
  return (
    <div className="w-full max-w-xs rounded-lg border p-1">
      <Collapsible>
        <CollapsibleTrigger className="w-full">Order #4189</CollapsibleTrigger>
        <CollapsiblePanel>
          <ul className="flex flex-col gap-1 px-3 pt-1 pb-2">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </CollapsiblePanel>
      </Collapsible>
    </div>
  );
}
