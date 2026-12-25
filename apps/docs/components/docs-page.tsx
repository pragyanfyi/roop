import { Button, cn } from "@roop/ui";
import { findNeighbour } from "fumadocs-core/page-tree";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMDXComponents } from "@/components/mdx";
import { PageToc } from "@/components/page-toc";
import { source } from "@/lib/source";

// A docs page: title and description, the MDX body, previous and next pages from the tree, and
// the table of contents beside it.
export async function DocsPage({ slug }: { slug?: string[] }) {
  const page = source.getPage(slug);
  if (!page) notFound();
  // Pages load lazily: only the one being rendered is compiled into the server bundle.
  const { body: Content, toc } = await page.data.load();
  const { previous, next } = findNeighbour(source.getPageTree(), page.url);

  return (
    <div className="flex flex-1">
      <article className="w-full min-w-0 flex-1 px-6 pt-8 pb-24 sm:px-8 lg:px-10 lg:pt-10">
        {/* The width ui-sdk.dev reads at: 592px beside the contents, 688px on wide screens. */}
        <div className="mx-auto xl:max-w-148 min-[100rem]:max-w-172">
          <header className="mb-10 flex items-start justify-between gap-4">
            <div className="flex min-w-0 flex-col gap-2">
              <h1 className="text-3xl font-semibold tracking-tight text-balance">
                {page.data.title}
              </h1>
              {page.data.description ? (
                <p className="text-lg text-muted-foreground text-pretty">{page.data.description}</p>
              ) : null}
              {page.data.primitive ? (
                <a
                  href={`https://ui-sdk.dev/docs/react/components/${page.data.primitive}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-flex items-center gap-1 self-start rounded-sm text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  Built on ui-sdk
                  <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
                </a>
              ) : null}
            </div>
            <div className="flex shrink-0 gap-2">
              {previous ? (
                <Button
                  variant="outline"
                  size="icon"
                  aria-label={`Previous: ${previous.name}`}
                  render={<Link href={previous.url} />}
                >
                  <ArrowLeftIcon aria-hidden="true" />
                </Button>
              ) : null}
              {next ? (
                <Button
                  variant="outline"
                  size="icon"
                  aria-label={`Next: ${next.name}`}
                  render={<Link href={next.url} />}
                >
                  <ArrowRightIcon aria-hidden="true" />
                </Button>
              ) : null}
            </div>
          </header>

          <Content components={getMDXComponents()} />

          {previous || next ? (
            <nav aria-label="Pages" className="mt-16 grid grid-cols-2 gap-4">
              {previous ? (
                <Link href={previous.url} className={neighbourClass}>
                  <span className="text-sm text-muted-foreground">Previous</span>
                  <span className="font-medium">{previous.name}</span>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link href={next.url} className={cn(neighbourClass, "items-end text-end")}>
                  <span className="text-sm text-muted-foreground">Next</span>
                  <span className="font-medium">{next.name}</span>
                </Link>
              ) : null}
            </nav>
          ) : null}
        </div>
      </article>
      {/* Keeps its width on pages with no contents, so the article never shifts. */}
      <div className="hidden w-64 shrink-0 border-s border-border xl:block">
        <PageToc toc={toc} />
      </div>
    </div>
  );
}

const neighbourClass =
  "flex flex-col gap-1 rounded-lg border border-border p-4 outline-none transition-colors hover:bg-accent focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";
