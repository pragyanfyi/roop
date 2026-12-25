"use client";

import { Collapsible, CollapsiblePanel, CollapsibleTrigger, cn } from "@roop/ui";
import type * as PageTree from "fumadocs-core/page-tree";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { groupLabel } from "@/lib/layout";

const itemClass = cn(
  "block rounded-md py-1 text-sm text-muted-foreground outline-none transition-colors max-lg:py-2",
  "hover:text-foreground focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50",
  "aria-[current=page]:font-medium aria-[current=page]:text-foreground",
);

// The docs page tree: pages as links, top-level folders as labelled groups, deeper folders as
// collapsibles that open on the current page. `onNavigate` lets the mobile drawer close itself.
export function Sidebar({ tree, onNavigate }: { tree: PageTree.Root; onNavigate?: () => void }) {
  const current = usePathname();
  return (
    <nav aria-label="Docs" className="flex flex-col gap-8">
      {group(tree.children).map((nodes, index) => (
        <Nodes key={index} nodes={nodes} current={current} onNavigate={onNavigate} depth={0} />
      ))}
    </nav>
  );
}

// Consecutive top-level pages share a group; each top-level folder or separator starts its own.
function group(nodes: PageTree.Node[]) {
  const groups: PageTree.Node[][] = [];
  for (const node of nodes) {
    const last = groups.at(-1);
    if (node.type === "page" && last?.every((item) => item.type === "page")) last.push(node);
    else groups.push([node]);
  }
  return groups;
}

type NodesProps = {
  nodes: PageTree.Node[];
  current: string;
  onNavigate?: () => void;
  depth: number;
};

function Nodes({ nodes, current, onNavigate, depth }: NodesProps) {
  return (
    <ul className="flex flex-col">
      {nodes.map((node, index) => {
        if (node.type === "separator") {
          return (
            <li key={node.$id ?? index} className={groupLabel}>
              {node.name}
            </li>
          );
        }
        if (node.type === "folder") {
          return (
            <li key={node.$id ?? index}>
              <Folder folder={node} current={current} onNavigate={onNavigate} depth={depth} />
            </li>
          );
        }
        return (
          <li key={node.url}>
            <PageLink page={node} current={current} onNavigate={onNavigate} />
          </li>
        );
      })}
    </ul>
  );
}

function PageLink({
  page,
  current,
  onNavigate,
}: {
  page: PageTree.Item;
  current: string;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={page.url}
      onClick={onNavigate}
      aria-current={page.url === current ? "page" : undefined}
      className={itemClass}
    >
      {page.name}
    </Link>
  );
}

function contains(folder: PageTree.Folder, url: string): boolean {
  if (folder.index?.url === url) return true;
  return folder.children.some((node) =>
    node.type === "folder" ? contains(node, url) : node.type === "page" && node.url === url,
  );
}

function Folder({
  folder,
  current,
  onNavigate,
  depth,
}: {
  folder: PageTree.Folder;
  current: string;
  onNavigate?: () => void;
  depth: number;
}) {
  const children = folder.index ? [folder.index, ...folder.children] : folder.children;

  // A section like Components: a label, then its pages. Its index page reads as "Overview".
  if (depth === 0) {
    return (
      <div>
        <div className={groupLabel}>{folder.name}</div>
        <Nodes
          nodes={children.map((node) =>
            node === folder.index ? { ...node, name: "Overview" } : node,
          )}
          current={current}
          onNavigate={onNavigate}
          depth={depth + 1}
        />
      </div>
    );
  }

  return (
    <Collapsible defaultOpen={folder.defaultOpen ?? contains(folder, current)}>
      <CollapsibleTrigger size="sm" className="w-full">
        {folder.name}
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <div className="ms-3 border-s border-border ps-2 pt-0.5">
          <Nodes nodes={children} current={current} onNavigate={onNavigate} depth={depth + 1} />
        </div>
      </CollapsiblePanel>
    </Collapsible>
  );
}
