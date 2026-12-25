"use client";

import { cn } from "@roop/ui";
import { AnchorProvider, type TableOfContents, useActiveAnchor } from "fumadocs-core/toc";
import { groupLabel } from "@/lib/layout";

// "On this page", beside the article from xl. fumadocs-core watches the headings and reports the
// one in view, which takes the highlight.
export function PageToc({ toc }: { toc: TableOfContents }) {
  const items = toc.filter((item) => item.depth <= 3);
  if (items.length < 2) return null;

  return (
    <nav
      aria-label="On this page"
      className="sticky top-16 max-h-(--below-header) overflow-x-hidden overflow-y-auto overscroll-y-contain pt-10 pb-8 scrollbar-none"
    >
      <AnchorProvider toc={items} single>
        <p className={cn(groupLabel, "ps-6")}>On this page</p>
        <Items items={items} />
      </AnchorProvider>
    </nav>
  );
}

function Items({ items }: { items: TableOfContents }) {
  const active = useActiveAnchor();
  return (
    <ul className="flex flex-col">
      {items.map((item) => {
        const current = active === item.url.slice(1);
        return (
          <li key={item.url}>
            <a
              href={item.url}
              aria-current={current ? "location" : undefined}
              className={cn(
                "-ms-px block border-s py-1 text-sm outline-none transition-colors",
                "focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50",
                item.depth > 2 ? "ps-9" : "ps-6",
                current
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {item.title}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
