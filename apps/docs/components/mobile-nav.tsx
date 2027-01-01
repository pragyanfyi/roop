"use client";

import {
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@roop/ui";
import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { GitHubLink } from "@/components/github-link";
import { ThemeTrigger } from "@/components/theme-picker";
import { ThemeToggle } from "@/components/theme-toggle";
import { isCurrentSection, mainNav } from "@/lib/nav";

// Below lg the header's links, theme button, color scheme and GitHub link move into a drawer from the end edge.
export function MobileNav({ className }: { className?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <Drawer side="end" open={open} onOpenChange={setOpen}>
      <DrawerTrigger variant="ghost" size="icon" aria-label="Open menu" className={className}>
        <MenuIcon aria-hidden="true" />
      </DrawerTrigger>
      <DrawerBackdrop />
      <DrawerContent>
        <DrawerHeader className="flex-row items-center justify-between">
          <DrawerTitle>Menu</DrawerTitle>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody>
          <nav aria-label="Main">
            <ul className="flex flex-col gap-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isCurrentSection(pathname, item.href) ? "page" : undefined}
                    className="flex h-10 items-center rounded-md px-3 text-sm text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-foreground"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeTrigger className="mt-4 w-full" onClick={() => setOpen(false)} />
        </DrawerBody>
        <DrawerFooter className="flex-row items-center justify-between">
          <ThemeToggle />
          <GitHubLink />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
