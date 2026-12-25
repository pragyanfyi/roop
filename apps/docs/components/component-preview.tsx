import { CodeBlockContent, CodeBlockLine, highlightCode } from "@roop/ui";
import { PreviewFrame } from "@/components/preview-frame";
import { demos } from "@/demos";
import { demoSource } from "@/lib/demo-source";

// A demo from `demos/<name>.tsx`, rendered live, with its source in a second tab.
export async function ComponentPreview({ name }: { name: string }) {
  const Demo = demos[name];
  if (!Demo) throw new Error(`No demo named "${name}" in apps/docs/demos.`);
  const source = await demoSource(name);
  const lines = (await highlightCode(source, "tsx")) ?? source.split("\n");

  return (
    <PreviewFrame
      file={`${name}.tsx`}
      source={source}
      code={
        <CodeBlockContent lineNumbers className="h-96">
          {lines.map((line, index) => (
            <CodeBlockLine key={index}>{line}</CodeBlockLine>
          ))}
        </CodeBlockContent>
      }
    >
      <Demo />
    </PreviewFrame>
  );
}
