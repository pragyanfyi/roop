import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SearchProvider } from "@/components/search-provider";
import { siteDescription, siteName, siteUrl } from "@/lib/site";
import "./global.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: `%s · ${siteName}` },
  description: siteDescription,
  openGraph: { title: siteName, description: siteDescription, url: siteUrl, siteName },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col bg-background font-sans text-foreground antialiased">
        <SearchProvider>{children}</SearchProvider>
      </body>
    </html>
  );
}
