import { loader } from "fumadocs-core/source";
import { metaSchema, pageSchema } from "fumadocs-core/source/schema";
import { applyMdxPreset } from "fumadocs-mdx/config";
import { defineDocs } from "fumadocs-mdx/macro";
import { z } from "zod";

type MdastNode = { type: string; lang?: string | null; value?: string; children?: MdastNode[] };

const installLangs = [undefined, null, "", "bash", "sh", "shell"];
const installLine = /^(?:npm\s+(?:i|install|add)|npx|pnpm\s+(?:add|dlx))\s+\S/;

// Authors write a plain `npm install` or `npx` block. This hands it to remark-npm, which turns it
// into pnpm, npm, yarn and bun tabs. remark-npm only converts `npm install`, so `add` is rewritten.
function remarkInstall() {
  return (tree: MdastNode) => {
    const visit = (node: MdastNode) => {
      if (node.type === "code" && installLangs.includes(node.lang) && node.value) {
        const lines = node.value.trim().split("\n");
        if (lines.every((line) => installLine.test(line.trim()))) {
          node.lang = "npm";
          node.value = lines
            .map((line) =>
              line
                .trim()
                .replace(/^(?:npm add|npm i|pnpm add)\s+/, "npm install ")
                .replace(/^pnpm dlx\s+/, "npx "),
            )
            .join("\n");
        }
      }
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}

const docs = defineDocs({
  dir: "content/docs",
  docs: {
    // `primitive` is the ui-sdk component a page's component is built on, for the link to its docs.
    schema: pageSchema.extend({ primitive: z.string().optional() }),
    mdxOptions: applyMdxPreset({
      rehypeCodeOptions: {
        // No default color: tokens carry both themes as CSS variables, and `Pre` picks one by `.dark`.
        themes: { light: "github-light-default", dark: "github-dark-default" },
        defaultColor: false,
      },
      remarkPlugins: (plugins) => [remarkInstall, ...plugins],
      remarkNpmOptions: { persist: { id: "package-manager" } },
    }),
  },
  meta: { schema: metaSchema },
});

// Every page under /docs: Get Started at /docs, then Components, Hooks and Blocks, each a folder.
export const source = loader({
  baseUrl: "/docs",
  source: docs.toFumadocsSource(),
});
