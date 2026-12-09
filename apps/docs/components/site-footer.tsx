import { githubUrl } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <p className="mx-auto w-full max-w-7xl px-4 py-6 text-sm text-muted-foreground lg:px-6">
        roop is MIT licensed. The source is on{" "}
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-sm font-medium text-foreground underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          GitHub
        </a>
        .
      </p>
    </footer>
  );
}
