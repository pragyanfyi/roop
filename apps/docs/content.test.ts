import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import * as roop from "@roop/ui";
import { describe, expect, it } from "vitest";
import { withInstalledImports } from "./lib/demo-source";

const folder = path.join(import.meta.dirname, "content/docs/components");
const pages = readdirSync(folder)
  .filter((file) => file.endsWith(".mdx") && file !== "index.mdx")
  .map((file) => ({
    name: file.slice(0, -4),
    source: readFileSync(path.join(folder, file), "utf8"),
  }));

// The text under a `## Title`, up to the next one.
function section(source: string, title: string) {
  return source.split(/^## /m).find((part) => part.startsWith(`${title}\n`)) ?? "";
}

describe.each(pages)("$name page", ({ name, source }) => {
  it("installs a component that exists", () => {
    expect(source).toContain(`npx shadcn add @roop/${name}\n`);
    const file = path.join(import.meta.dirname, `../../packages/ui/src/components/${name}.tsx`);
    expect(existsSync(file), file).toBe(true);
  });

  it("names only real parts in its composition and API reference", () => {
    const tree = section(source, "Composition").match(/```text\n([\s\S]*?)```/)?.[1] ?? "";
    const parts = [...tree.matchAll(/^[\s│├└─]*([A-Z]\w+)/gm)].map(([, part]) => part);
    const headings = [...section(source, "API reference").matchAll(/^### (.+)$/gm)].flatMap(
      ([, heading = ""]) => heading.split(" and "),
    );
    for (const part of [...parts, ...headings]) expect(roop).toHaveProperty(part as string);
  });

  it("ends its API reference with the ui-sdk link only when it's built on ui-sdk", () => {
    const primitive = source.match(/^primitive: (.+)$/m)?.[1];
    const api = section(source, "API reference").trim();
    if (primitive) {
      const url = `https://ui-sdk.dev/docs/react/components/${primitive}#api-reference`;
      expect(api.split("\n").at(-1)).toContain(`[ui-sdk documentation](${url})`);
    } else {
      expect(api).not.toContain("ui-sdk.dev");
    }
  });
});

const hooksFolder = path.join(import.meta.dirname, "content/docs/hooks");
const hooks = readdirSync(hooksFolder).filter((file) => file !== "index.mdx");

describe.each(hooks)("%s hook page", (file) => {
  it("documents and installs a hook that exists", () => {
    const name = path.basename(file, ".mdx");
    const source = readFileSync(path.join(hooksFolder, file), "utf8");
    expect(roop).toHaveProperty(source.match(/^title: (.+)$/m)?.[1] ?? "");
    expect(source).toContain(`npx shadcn add @roop/${name}\n`);
    const hook = path.join(import.meta.dirname, `../../packages/ui/src/hooks/${name}.ts`);
    expect(existsSync(hook), hook).toBe(true);
  });
});

describe("withInstalledImports", () => {
  const paths = new Map([
    ["Button", "@/components/ui/button"],
    ["Field", "@/components/ui/field"],
    ["FieldLabel", "@/components/ui/field"],
  ]);

  it("splits a package import into one per installed file", () => {
    const code = 'import { Button, Field, FieldLabel } from "@roop/ui";\nimport { X } from "y";';
    expect(withInstalledImports(code, paths)).toBe(
      'import { Button } from "@/components/ui/button";\nimport { Field, FieldLabel } from "@/components/ui/field";\nimport { X } from "y";',
    );
  });

  it("rejects a name the package doesn't export", () => {
    expect(() => withInstalledImports('import { Nope } from "@roop/ui";', paths)).toThrow("Nope");
  });
});
