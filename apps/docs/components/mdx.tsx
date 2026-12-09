import { cn } from "@roop/ui";
import { LinkIcon } from "lucide-react";
import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type * as React from "react";
import { Pre } from "@/components/code";
import { ComponentPreview } from "@/components/component-preview";
import {
  CodeBlockTab,
  CodeBlockTabs,
  CodeBlockTabsList,
  CodeBlockTabsTrigger,
} from "@/components/install-tabs";

// A heading that links to itself, with a link mark on hover. `scroll-mt` clears the sticky header.
function heading(Tag: "h2" | "h3" | "h4", className: string) {
  return function Heading({ id, children, className: _, ...props }: React.ComponentProps<"h2">) {
    return (
      <Tag
        id={id}
        className={cn("group scroll-mt-28 text-foreground lg:scroll-mt-18", className)}
        {...props}
      >
        {id ? (
          <a
            href={`#${id}`}
            className="inline-flex items-center gap-2 outline-none focus-visible:underline"
          >
            {children}
            <LinkIcon
              aria-hidden="true"
              className="size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
            />
          </a>
        ) : (
          children
        )}
      </Tag>
    );
  };
}

const linkClass =
  "font-medium text-foreground underline underline-offset-4 decoration-border transition-colors hover:decoration-foreground";

function Anchor({ href = "", ...props }: React.ComponentProps<"a">) {
  if (href.startsWith("/") || href.startsWith("#")) {
    return <Link href={href} className={linkClass} {...props} />;
  }
  return <a href={href} className={linkClass} target="_blank" rel="noreferrer" {...props} />;
}

// Every element MDX renders, styled with theme tokens instead of a prose plugin.
export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    h2: heading(
      "h2",
      "mt-12 mb-4 border-b border-border pb-2 text-2xl font-semibold tracking-tight",
    ),
    h3: heading("h3", "mt-8 mb-3 text-xl font-semibold tracking-tight"),
    h4: heading("h4", "mt-6 mb-2 text-base font-semibold"),
    p: (props) => <p className="my-4 leading-7 text-foreground" {...props} />,
    a: Anchor,
    strong: (props) => <strong className="font-semibold text-foreground" {...props} />,
    ul: (props) => <ul className="my-4 flex list-disc flex-col gap-2 ps-6 leading-7" {...props} />,
    ol: (props) => (
      <ol className="my-4 flex list-decimal flex-col gap-2 ps-6 leading-7" {...props} />
    ),
    li: (props) => <li className="ps-1 marker:text-muted-foreground" {...props} />,
    blockquote: (props) => (
      <blockquote className="my-6 border-s-2 border-border ps-4 text-muted-foreground" {...props} />
    ),
    hr: () => <hr className="my-10 border-border" />,
    code: (props) => (
      <code
        className="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground"
        {...props}
      />
    ),
    pre: Pre,
    table: (props) => (
      <div className="my-6 overflow-x-auto rounded-lg border border-border">
        <table className="w-full border-collapse text-sm" {...props} />
      </div>
    ),
    th: (props) => (
      <th
        className="border-b border-border bg-muted px-4 py-2 text-start font-medium text-foreground"
        {...props}
      />
    ),
    td: (props) => <td className="border-b border-border px-4 py-2 align-top" {...props} />,
    img: ({ alt = "", ...props }) => (
      <img className="my-6 rounded-lg border border-border" alt={alt} {...props} />
    ),
    CodeBlockTabs,
    CodeBlockTabsList,
    CodeBlockTabsTrigger,
    CodeBlockTab,
    ComponentPreview,
    ...components,
  };
}
