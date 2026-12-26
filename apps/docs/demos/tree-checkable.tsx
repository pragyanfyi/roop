"use client";

import { Tree, type TreeItemData } from "@roop/ui";
import { useState } from "react";

const permissions: TreeItemData[] = [
  {
    value: "content",
    label: "Content",
    children: [
      { value: "read", label: "Read" },
      { value: "write", label: "Write" },
      {
        value: "media",
        label: "Media",
        children: [
          { value: "upload", label: "Upload" },
          { value: "delete", label: "Delete", disabled: true },
        ],
      },
    ],
  },
  {
    value: "billing",
    label: "Billing",
    children: [
      { value: "invoices", label: "Invoices" },
      { value: "refunds", label: "Refunds" },
    ],
  },
];

export default function TreeCheckable() {
  const [checked, setChecked] = useState<string[]>(["read"]);
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <div className="rounded-xl border p-1">
        <Tree
          aria-label="Permissions"
          items={permissions}
          mode="none"
          checkable
          checked={checked}
          onCheckedChange={setChecked}
          defaultExpanded={["content"]}
        />
      </div>
      <p className="text-sm text-muted-foreground">
        {checked.length === 0 ? "No permissions." : `Allowed: ${checked.join(", ")}.`}
      </p>
    </div>
  );
}
