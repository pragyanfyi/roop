"use client";

import { CodeBlock, CodeBlockContent, CodeBlockLine, useHighlightedCode } from "@roop/ui";

const code = `import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
});`;

// The line numbers to mark, counting from 1.
const marked = [2, 5];

export default function CodeBlockHighlight() {
  const lines = useHighlightedCode(code, "ts");
  return (
    <CodeBlock>
      <CodeBlockContent lineNumbers>
        {lines.map((line, index) => (
          <CodeBlockLine
            key={index}
            variant={marked.includes(index + 1) ? "highlighted" : "default"}
          >
            {line}
          </CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  );
}
