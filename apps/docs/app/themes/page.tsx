import { cn } from "@roop/ui";
import type { Metadata } from "next";
import { AddTheme } from "@/components/add-theme";
import { ThemeGallery } from "@/components/theme-gallery";
import { siteWidth } from "@/lib/layout";

const title = "Themes";
const description =
  "Every card is drawn in its own theme. Pick one and the whole site changes to it.";

export const metadata: Metadata = { title, description };

export default function ThemesPage() {
  return (
    <main className={cn(siteWidth, "theme-gallery flex-1 pt-10 pb-24 lg:pt-16")}>
      <header className="mb-12 flex flex-col gap-3 lg:mb-16">
        <h1 className="theme-heading text-4xl font-semibold text-balance sm:text-5xl">{title}</h1>
        <p className="text-lg text-pretty text-muted-foreground">{description}</p>
        <div className="mt-5">
          <AddTheme />
        </div>
      </header>
      <ThemeGallery />
    </main>
  );
}
