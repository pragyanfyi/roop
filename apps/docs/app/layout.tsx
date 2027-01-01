import { ToastRegion } from "@roop/ui";
import type { Metadata } from "next";
import { type ReactNode, Suspense } from "react";
import { SearchProvider } from "@/components/search-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeSync } from "@/components/theme-sync";
import { colorSchemeScript } from "@/lib/color-scheme-script";
import { siteDescription, siteName, siteUrl } from "@/lib/site";
import { themeScript } from "@/lib/theme-script";
import "./global.css";
import "./themes.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: `%s · ${siteName}` },
  description: siteDescription,
  // `?theme=` shows the same page, so search engines should only list the plain address.
  alternates: { canonical: "./" },
  openGraph: { title: siteName, description: siteDescription, url: siteUrl, siteName },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The head script changes <html>'s class and style before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Applies the saved color scheme before first paint, so a dark page never flashes light. */}
        <script dangerouslySetInnerHTML={{ __html: colorSchemeScript }} />
        {/* The same for the theme. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col bg-background font-sans text-foreground antialiased">
        <SearchProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </SearchProvider>
        <ToastRegion />
        <Suspense>
          <ThemeSync />
        </Suspense>
      </body>
    </html>
  );
}
