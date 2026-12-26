import { Command, type CommandData, CommandEmpty, CommandInput, CommandList } from "@roop/ui";

const items: CommandData = [
  {
    type: "group",
    label: "Create",
    items: [
      { value: "document", label: "New document", keywords: ["file", "page"] },
      { value: "folder", label: "New folder" },
    ],
  },
  { type: "separator" },
  {
    value: "help",
    label: "Help…",
    items: [
      { value: "docs", label: "Documentation" },
      { value: "support", label: "Contact support" },
    ],
  },
];

export default function CommandDataDemo() {
  return (
    <div className="w-full max-w-md">
      <Command items={items}>
        <CommandInput aria-label="Search actions" placeholder="Search actions…" />
        <CommandEmpty />
        <CommandList />
      </Command>
    </div>
  );
}
