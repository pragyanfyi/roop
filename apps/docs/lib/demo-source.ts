import { readFile } from "node:fs/promises";
import path from "node:path";

// Where each @roop/ui export lands once installed: `Button` is in `@/components/ui/button`.
async function installedPaths() {
  const index = path.join(process.cwd(), "../../packages/ui/src/index.ts");
  const source = await readFile(index, "utf8");
  const paths = new Map<string, string>();
  for (const [, names = "", folder, file] of source.matchAll(
    /export (?:type )?\{([^}]*)\} from "\.\/(components|hooks|lib)\/([^"]+)"/g,
  )) {
    const target = folder === "components" ? `@/components/ui/${file}` : `@/${folder}/${file}`;
    for (const name of names.split(",")) {
      const exported = name.replace(/^\s*type\s/, "").trim();
      if (exported) paths.set(exported, target);
    }
  }
  return paths;
}

function importLine(names: string[], from: string) {
  const line = `import { ${names.join(", ")} } from "${from}";`;
  return line.length <= 100 ? line : `import {\n  ${names.join(",\n  ")},\n} from "${from}";`;
}

// Demos import from the workspace package, which nobody can install. Readers copy this code into a
// project that has the components themselves, so point each import at its installed file.
export function withInstalledImports(code: string, paths: Map<string, string>) {
  return code.replace(/import \{([^}]*)\} from "@roop\/ui";/g, (_, names: string) => {
    const byFile = new Map<string, string[]>();
    for (const name of names.split(",").map((part) => part.trim())) {
      if (!name) continue;
      const file = paths.get(name.replace(/^type\s+/, ""));
      if (!file) throw new Error(`@roop/ui has no export named "${name}".`);
      byFile.set(file, [...(byFile.get(file) ?? []), name]);
    }
    return [...byFile].map(([file, group]) => importLine(group, file)).join("\n");
  });
}

// A demo's source as a reader would write it. Read on the server at build time, so the Code tab
// always matches the demo it shows. A leading "use client" is how Next renders the demo here, not
// part of the example, so it's left out.
export async function demoSource(name: string) {
  const file = path.join(process.cwd(), "demos", `${name}.tsx`);
  const [code, paths] = await Promise.all([readFile(file, "utf8"), installedPaths()]);
  return withInstalledImports(code.replace(/^["']use client["'];?\s*/, "").trimEnd(), paths);
}
