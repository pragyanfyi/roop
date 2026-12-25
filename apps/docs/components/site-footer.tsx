import { siteWidth } from "@/lib/layout";
import { githubUrl } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className={siteWidth}>
      <p className="border-t border-border py-8 text-sm text-muted-foreground">
        roop is MIT licensed. The source is on{" "}
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-sm font-medium text-foreground underline underline-offset-4 outline-none focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          GitHub
        </a>
        .
      </p>
    </footer>
  );
}
