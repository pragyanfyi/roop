"use client";

import { usePathname } from "next/navigation";
import * as React from "react";

// The sidebar's own scroll area. A long list opens at its top, so when the current page's link is
// out of sight, it scrolls to the middle.
export function SidebarScroller({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const list = ref.current;
    const link = list?.querySelector('[aria-current="page"]');
    if (!list || !link) return;
    const box = list.getBoundingClientRect();
    const item = link.getBoundingClientRect();
    if (item.top >= box.top && item.bottom <= box.bottom) return;
    list.scrollTop += item.top - box.top - (box.height - item.height) / 2;
  }, [pathname]);

  return (
    <div
      ref={ref}
      className="sticky top-16 -mx-1 max-h-(--sidebar-height) overflow-x-hidden overflow-y-auto overscroll-y-contain px-1 pt-10 pb-8 scrollbar-none"
    >
      {children}
    </div>
  );
}
