"use client";

import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockLine,
  type CodeBlockLineProps,
  CodeBlockTitle,
  useHighlightedCode,
} from "@roop/ui";

const diff: { text: string; variant?: CodeBlockLineProps["variant"] }[] = [
  { text: "export function greet(name: string) {" },
  { text: '  return "Hello " + name;', variant: "removed" },
  { text: "  return `Hello, ${name}!`;", variant: "added" },
  { text: "}" },
];

export default function CodeBlockDiff() {
  const lines = useHighlightedCode(diff.map((line) => line.text).join("\n"), "ts");
  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>greet.ts</CodeBlockTitle>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers startLine={12}>
        {diff.map((line, index) => (
          <CodeBlockLine key={line.text} variant={line.variant}>
            {lines[index]}
          </CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  );
}
