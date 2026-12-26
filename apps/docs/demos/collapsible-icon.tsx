import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@roop/ui";

const repositories = ["roop", "ui-sdk", "tweakcn"];

export default function CollapsibleIcon() {
  return (
    <Collapsible className="w-full max-w-xs">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium">3 starred repositories</span>
        <CollapsibleTrigger size="icon" aria-label="Show repositories" />
      </div>
      <CollapsiblePanel>
        <ul className="flex flex-col gap-2 pt-2">
          {repositories.map((repository) => (
            <li key={repository} className="rounded-md border px-3 py-2 font-mono text-xs">
              {repository}
            </li>
          ))}
        </ul>
      </CollapsiblePanel>
    </Collapsible>
  );
}
