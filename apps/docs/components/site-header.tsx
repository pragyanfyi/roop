"use client";

import { Button, cn } from "@roop/ui";
import { SearchIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GitHubLink } from "@/components/github-link";
import { Logo } from "@/components/logo";
import { MobileNav } from "@/components/mobile-nav";
import { SearchTrigger } from "@/components/search";
import { useSearch } from "@/components/search-provider";
import { ThemeTrigger } from "@/components/theme-picker";
import { ThemeToggle } from "@/components/theme-toggle";
import { siteWidth } from "@/lib/layout";
import { isCurrentSection, mainNav } from "@/lib/nav";

function MobileSearchButton() {
  const { open } = useSearch();
  return (
    <Button variant="ghost" size="icon" aria-label="Search docs" onClick={open}>
      <SearchIcon aria-hidden="true" />
    </Button>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-border bg-background max-lg:border-b",
        // On /themes the header keeps its height too, or the cards below would move with it.
        pathname === "/themes" && "theme-gallery",
      )}
    >
      <div className={cn(siteWidth, "flex h-14 items-center gap-10 lg:h-16")}>
        <Link
          href="/"
          aria-label="roop home"
          className="rounded-md text-foreground outline-none focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Logo className="h-5 w-auto" aria-hidden="true" />
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrentSection(pathname, item.href) ? "page" : undefined}
                  className="rounded-md text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:font-medium aria-[current=page]:text-foreground"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ms-auto hidden items-center gap-2 lg:flex">
          <SearchTrigger />
          <ThemeTrigger />
          <ThemeToggle />
          <GitHubLink />
        </div>
        <div className="ms-auto flex items-center gap-1 lg:hidden">
          <MobileSearchButton />
          <MobileNav />
        </div>
      </div>
      {/* From lg the line stops at the sidebar's and contents' edges. */}
      <div aria-hidden="true" className={cn(siteWidth, "-mt-px hidden lg:block")}>
        <div className="h-px bg-border" />
      </div>
    </header>
  );
}
