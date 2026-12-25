import type { ReactNode } from "react";
import { MobileDocsNav } from "@/components/mobile-docs-nav";
import { Sidebar } from "@/components/sidebar";
import { SidebarScroller } from "@/components/sidebar-scroller";
import { siteWidth } from "@/lib/layout";
import { source } from "@/lib/source";

// The docs shell, laid out like ui-sdk.dev: a sticky sidebar from lg, the mobile nav bar below it,
// and the page beside. `top-16` clears the site header.
export function DocsLayout({ children }: { children: ReactNode }) {
  const tree = source.getPageTree();

  return (
    <div className={`${siteWidth} flex flex-1 max-lg:px-0`}>
      {/* Size containment keeps a tall sidebar from stretching a short page. */}
      <aside className="hidden w-64 shrink-0 border-e border-border contain-size lg:block">
        <SidebarScroller>
          <Sidebar tree={tree} />
        </SidebarScroller>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <MobileDocsNav tree={tree} />
        {children}
      </div>
    </div>
  );
}
