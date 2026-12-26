"use client";

import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  useHighlightedCode,
} from "@roop/ui";

const output = [
  "\u001b[1m RUN \u001b[22m \u001b[36mv4.0.2\u001b[39m",
  "",
  " \u001b[32m✓\u001b[39m src/cart.test.ts \u001b[2m(14 tests)\u001b[22m",
  " \u001b[32m✓\u001b[39m src/checkout.test.ts \u001b[2m(9 tests)\u001b[22m",
  " \u001b[31m✗\u001b[39m src/refund.test.ts \u001b[2m(1 failed)\u001b[22m",
].join("\n");

export default function CodeBlockTerminal() {
  const lines = useHighlightedCode(output, "ansi");
  return (
    <CodeBlock size="sm">
      <CodeBlockHeader>
        <CodeBlockTitle>npm test</CodeBlockTitle>
      </CodeBlockHeader>
      <CodeBlockContent>
        {lines.map((line, index) => (
          <CodeBlockLine key={index}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  );
}
