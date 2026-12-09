"use client";

import { Button } from "@roop/ui";
import { SearchIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GitHubLink } from "@/components/github-link";
import { Logo } from "@/components/logo";
import { MobileNav } from "@/components/mobile-nav";
import { SearchTrigger } from "@/components/search";
import { useSearch } from "@/components/search-provider";
import { ThemeToggle } from "@/components/theme-toggle";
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
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center gap-8 px-4 lg:px-6">
        <Link
          href="/"
          aria-label="roop home"
          className="rounded-md text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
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
                  className="rounded-md text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:font-medium aria-[current=page]:text-foreground"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ms-auto hidden items-center gap-2 lg:flex">
          <SearchTrigger />
          <ThemeToggle />
          <GitHubLink />
        </div>
        <div className="ms-auto flex items-center gap-1 lg:hidden">
          <MobileSearchButton />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
