"use client";

import {
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@roop/ui";
import type * as PageTree from "fumadocs-core/page-tree";
import { MenuIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import * as React from "react";
import { Sidebar } from "@/components/sidebar";

function findName(nodes: PageTree.Node[], url: string): React.ReactNode {
  for (const node of nodes) {
    if (node.type === "page" && node.url === url) return node.name;
    if (node.type === "folder") {
      if (node.index?.url === url) return node.index.name;
      const found = findName(node.children, url);
      if (found) return found;
    }
  }
  return undefined;
}

// Below lg the sidebar is hidden: this bar names the page and opens the same tree in a drawer.
export function MobileDocsNav({ tree }: { tree: PageTree.Root }) {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();
  const name = findName(tree.children, pathname);

  return (
    <div className="sticky top-14 z-10 flex h-12 items-center gap-2 border-b border-border bg-background px-3 sm:px-5 lg:hidden">
      <Drawer side="left" open={open} onOpenChange={setOpen}>
        <DrawerTrigger variant="ghost" size="sm">
          <MenuIcon aria-hidden="true" />
          Menu
        </DrawerTrigger>
        <DrawerBackdrop />
        <DrawerContent>
          <DrawerHeader className="flex-row items-center justify-between">
            <DrawerTitle>Docs</DrawerTitle>
            <DrawerClose />
          </DrawerHeader>
          <DrawerBody>
            <div className="pb-6">
              <Sidebar tree={tree} onNavigate={() => setOpen(false)} />
            </div>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
      {name ? (
        <span className="truncate text-sm text-muted-foreground">
          <span aria-hidden="true">/ </span>
          {name}
        </span>
      ) : null}
    </div>
  );
}
