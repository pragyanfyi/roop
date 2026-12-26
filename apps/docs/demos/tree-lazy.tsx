"use client";

import { Tree, TreeGroup, TreeItem, TreeItemIndicator, TreeItemLabel } from "@roop/ui";
import { useState } from "react";

type Row = { value: string; label: string };

const tables: Row[] = [
  { value: "users", label: "users" },
  { value: "orders", label: "orders" },
  { value: "invoices", label: "invoices" },
];

export default function TreeLazy() {
  const [loaded, setLoaded] = useState<Record<string, Row[]>>({});
  return (
    <div className="w-full max-w-xs rounded-xl border p-1">
      <Tree
        aria-label="Database"
        loadChildren={async (value, { signal }) => {
          await new Promise((resolve) => setTimeout(resolve, 800));
          if (signal.aborted) return;
          const columns = ["id", "created_at", "updated_at"].map((column) => ({
            value: `${value}.${column}`,
            label: column,
          }));
          setLoaded((before) => ({ ...before, [value]: columns }));
        }}
      >
        {tables.map((table) => (
          <TreeItem key={table.value} value={table.value} branch>
            <TreeItemLabel>
              <TreeItemIndicator />
              {table.label}
            </TreeItemLabel>
            {loaded[table.value] && (
              <TreeGroup>
                {loaded[table.value]?.map((column) => (
                  <TreeItem key={column.value} value={column.value}>
                    <TreeItemLabel>
                      <TreeItemIndicator />
                      {column.label}
                    </TreeItemLabel>
                  </TreeItem>
                ))}
              </TreeGroup>
            )}
          </TreeItem>
        ))}
      </Tree>
    </div>
  );
}
