"use client";

import {
  Tree,
  TreeGroup,
  TreeItem,
  type TreeItemData,
  TreeItemIndicator,
  TreeItemLabel,
  treeFromPaths,
} from "@roop/ui";
import { FileIcon, FolderIcon, FolderOpenIcon } from "lucide-react";

const files = treeFromPaths([
  "app/layout.tsx",
  "app/page.tsx",
  "app/docs/page.tsx",
  "components/header.tsx",
  "components/sidebar.tsx",
  "next.config.mjs",
]);

function Items({ items }: { items: TreeItemData[] }) {
  return items.map((item) => (
    <TreeItem key={item.value} value={item.value}>
      <TreeItemLabel>
        {(state) => (
          <>
            <TreeItemIndicator />
            {state.branch ? state.expanded ? <FolderOpenIcon /> : <FolderIcon /> : <FileIcon />}
            {item.label}
          </>
        )}
      </TreeItemLabel>
      {item.children && (
        <TreeGroup>
          <Items items={item.children} />
        </TreeGroup>
      )}
    </TreeItem>
  ));
}

export default function TreeIcons() {
  return (
    <div className="w-full max-w-xs rounded-xl border p-1">
      <Tree aria-label="Project" items={files} guides defaultExpanded={["app", "app/docs"]}>
        <Items items={files} />
      </Tree>
    </div>
  );
}
