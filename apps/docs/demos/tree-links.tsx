"use client";

import { Tree, type TreeItemData } from "@roop/ui";
import { useState } from "react";

const pages: TreeItemData[] = [
  {
    value: "start",
    label: "Getting started",
    children: [
      { value: "/docs", label: "Introduction", href: "/docs" },
      { value: "/docs/installation", label: "Installation", href: "/docs/installation" },
    ],
  },
  {
    value: "navigation",
    label: "Navigation",
    children: [
      { value: "/docs/components/tabs", label: "Tabs", href: "/docs/components/tabs" },
      { value: "/docs/components/tree", label: "Tree", href: "/docs/components/tree" },
    ],
  },
];

export default function TreeLinks() {
  const [current, setCurrent] = useState("/docs/components/tree");
  return (
    <div className="w-full max-w-3xs">
      <Tree
        aria-label="Docs"
        items={pages}
        mode="none"
        current={current}
        defaultExpanded={["start", "navigation"]}
        onAction={(value, { event }) => {
          // A router would go to the page here. The demo stays put and marks it current.
          event?.preventDefault();
          if (value.startsWith("/")) setCurrent(value);
        }}
      />
    </div>
  );
}
