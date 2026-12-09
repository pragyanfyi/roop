import { readFile } from "node:fs/promises";
import path from "node:path";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@roop/ui";
import { highlight } from "fumadocs-core/highlight";
import { BareCode, Pre } from "@/components/code";
import { CopyButton } from "@/components/copy-button";
import { demos } from "@/demos";

// Read on the server at build time, so the Code tab always matches the demo it shows. A leading
// "use client" is how Next renders the demo here, not part of the example, so it's left out.
async function demoSource(name: string) {
  const file = path.join(process.cwd(), "demos", `${name}.tsx`);
  const code = await readFile(file, "utf8");
  return code.replace(/^["']use client["'];?\s*/, "").trimEnd();
}

// A demo from `demos/<name>.tsx`, rendered live, with its source in a second tab.
export async function ComponentPreview({ name }: { name: string }) {
  const Demo = demos[name];
  if (!Demo) throw new Error(`No demo named "${name}" in apps/docs/demos.`);
  const code = await demoSource(name);
  const highlighted = await highlight(code, {
    lang: "tsx",
    themes: { light: "github-light-default", dark: "github-dark-default" },
    defaultColor: false,
    components: { pre: Pre },
  });

  return (
    <Tabs defaultValue="preview" className="my-6">
      <TabsList aria-label="Example">
        <TabsTab value="preview">Preview</TabsTab>
        <TabsTab value="code">Code</TabsTab>
      </TabsList>
      <TabsPanel value="preview">
        <div className="flex min-h-48 items-center justify-center rounded-lg border border-border p-8">
          <Demo />
        </div>
      </TabsPanel>
      <TabsPanel value="code">
        <div
          data-copy-scope=""
          className="relative overflow-hidden rounded-lg border border-border bg-muted pt-4"
        >
          <div className="absolute end-1 top-1">
            <CopyButton />
          </div>
          <BareCode>{highlighted}</BareCode>
        </div>
      </TabsPanel>
    </Tabs>
  );
}
