import { expect, it } from "vitest";
import { parseTheme } from "./lib/parse-theme";

it.each([
  ["https://tweakcn.com/themes/cmabc123", "tweakcn-cmabc123"],
  ["tweakcn.com/themes/cmabc123?tab=code", "tweakcn-cmabc123"],
  ["https://tweakcn.com/r/themes/bubblegum.json", "tweakcn-bubblegum"],
  ["npx shadcn@latest add https://tweakcn.com/r/themes/cmabc123", "tweakcn-cmabc123"],
  ["https://tweakcn.com/editor/theme?theme=bubblegum", "tweakcn-bubblegum"],
  [" b1YnQPaeA ", "shadcn-b1YnQPaeA"],
  ["https://ui.shadcn.com/create?preset=b1YnQPaeA&item=x", "shadcn-b1YnQPaeA"],
  ["pnpm dlx shadcn@latest init --preset b1YnQPaeA --template next", "shadcn-b1YnQPaeA"],
  ["b1Z6B4ZQQ", "roop"],
])("reads %s", (text, id) => {
  expect(parseTheme(text)).toBe(id);
});

it.each(["", "amber", "bubblegum", "https://github.com/some/repo", "https://tweakcn.com/themes"])(
  "finds no theme in %s",
  (text) => {
    expect(parseTheme(text)).toBeUndefined();
  },
);
