import { Tree } from "@roop/ui";

const paths = [
  "src/components/button.tsx",
  "src/components/dialog.tsx",
  "src/components/menu.tsx",
  "src/lib/utils.ts",
  "src/index.ts",
  "package.json",
  "README.md",
];

export default function TreeDemo() {
  return (
    <div className="w-full max-w-xs rounded-xl border p-1">
      <Tree aria-label="Files" paths={paths} defaultExpanded={["src"]} />
    </div>
  );
}
