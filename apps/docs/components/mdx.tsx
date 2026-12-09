import type { MDXComponents } from "mdx/types";

// The elements MDX renders. The docs layout PR fills this in with headings, code blocks and previews.
export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return { ...components };
}
