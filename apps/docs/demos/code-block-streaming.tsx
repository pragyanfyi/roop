"use client";

import {
  Button,
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  useHighlightedCode,
} from "@roop/ui";
import * as React from "react";

const answer = `def fibonacci(limit: int) -> list[int]:
    """Every Fibonacci number below the limit."""
    numbers = []
    a, b = 0, 1
    while a < limit:
        numbers.append(a)
        a, b = b, a + b
    return numbers`;

export default function CodeBlockStreaming() {
  const [length, setLength] = React.useState(answer.length);
  const done = length >= answer.length;
  const lines = useHighlightedCode(answer.slice(0, length), "python");

  // Adds a few characters at a time, like a model writing its answer.
  React.useEffect(() => {
    if (done) return;
    const timeout = setTimeout(() => setLength(length + 4), 30);
    return () => clearTimeout(timeout);
  }, [length, done]);

  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>fibonacci.py</CodeBlockTitle>
        <CodeBlockActions>
          <Button variant="outline" size="sm" disabled={!done} onClick={() => setLength(0)}>
            Stream again
          </Button>
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent className="h-56">
        {lines.map((line, index) => (
          <CodeBlockLine key={index}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  );
}
