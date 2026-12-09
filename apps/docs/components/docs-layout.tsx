import { ScrollArea, ScrollAreaFade, ScrollAreaScrollbar, ScrollAreaViewport } from "@roop/ui";
import type { ReactNode } from "react";
import { MobileDocsNav } from "@/components/mobile-docs-nav";
import { Sidebar } from "@/components/sidebar";
import { source } from "@/lib/source";

// The docs shell: a sticky sidebar from lg, the mobile nav bar below it, and the page beside.
// `top-14` clears the site header.
export function DocsLayout({ children }: { children: ReactNode }) {
  const tree = source.getPageTree();

  return (
    <div className="mx-auto flex w-full max-w-(--breakpoint-2xl) flex-1">
      {/* Size containment keeps a tall sidebar from stretching a short page. */}
      <aside className="hidden w-64 shrink-0 border-e border-border contain-size lg:block">
        {/* As tall as the window; the bottom padding is the part the header pushes off screen. */}
        <div className="sticky top-14 h-dvh pb-16">
          <ScrollArea className="relative h-full">
            <ScrollAreaViewport>
              <div className="px-4 py-8">
                <Sidebar tree={tree} />
              </div>
            </ScrollAreaViewport>
            <ScrollAreaFade edge="top" />
            <ScrollAreaFade edge="bottom" />
            <ScrollAreaScrollbar />
          </ScrollArea>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <MobileDocsNav tree={tree} />
        {children}
      </div>
    </div>
  );
}
