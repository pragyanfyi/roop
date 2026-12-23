import {
  Button,
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  type CodeBlockContentProps,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  type CodeBlockLineProps,
  CodeBlockTitle,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  useHighlightedCode,
} from "@roop/ui";
import * as React from "react";

const component = `import * as React from "react";

// Counts how many times it was pressed.
export function Counter({ start = 0 }: { start?: number }) {
  const [count, setCount] = React.useState(start);

  return (
    <button type="button" onClick={() => setCount(count + 1)}>
      Pressed {count} times
    </button>
  );
}
`;

const python = `def fibonacci(limit: int) -> list[int]:
    """Every Fibonacci number below the limit."""
    numbers = []
    a, b = 0, 1
    while a < limit:
        numbers.append(a)
        a, b = b, a + b
    return numbers


print(fibonacci(1000))
`;

const longLine = `const message = "A long line scrolls sideways by default. Wrap it when reading matters more than keeping each line on one row.";
console.log(message);`;

const installs = {
  pnpm: "pnpm dlx shadcn@latest add https://roop.dev/r/code-block.json",
  npm: "npx shadcn@latest add https://roop.dev/r/code-block.json",
  bun: "bunx --bun shadcn@latest add https://roop.dev/r/code-block.json",
};

const diff: { text: string; variant?: CodeBlockLineProps["variant"] }[] = [
  { text: "export function greet(name: string) {" },
  { text: '  return "Hello " + name;', variant: "removed" },
  { text: "  return `Hello, ${name}!`;", variant: "added" },
  { text: "}" },
];

const ansi = [
  "\u001b[1m RUN \u001b[22m \u001b[36mv5.1.2\u001b[39m",
  "",
  " \u001b[32m✓\u001b[39m src/button.test.tsx \u001b[2m(12 tests)\u001b[22m",
  " \u001b[32m✓\u001b[39m src/card.test.tsx \u001b[2m(17 tests)\u001b[22m",
  " \u001b[31m✗\u001b[39m src/dialog.test.tsx \u001b[2m(1 failed)\u001b[22m",
].join("\n");

const failure = `Error: Cannot find module "./theme"
    at resolve (src/loader.ts:42:11)
    at load (src/loader.ts:18:5)`;

// A CodeBlockContent whose lines are highlighted. `highlight` picks line numbers to mark.
function Highlighted({
  code,
  language,
  highlight = [],
  ...props
}: CodeBlockContentProps & { code: string; language: string; highlight?: number[] }) {
  const lines = useHighlightedCode(code, language);
  return (
    <CodeBlockContent {...props}>
      {lines.map((line, index) => (
        <CodeBlockLine
          key={index}
          variant={highlight.includes(index + 1) ? "highlighted" : "default"}
        >
          {line}
        </CodeBlockLine>
      ))}
    </CodeBlockContent>
  );
}

function Example({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex max-w-2xl min-w-0 flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

function Diff() {
  const lines = useHighlightedCode(diff.map((line) => line.text).join("\n"), "ts");
  return (
    <CodeBlock>
      <CodeBlockContent lineNumbers>
        {diff.map((line, index) => (
          <CodeBlockLine key={line.text} variant={line.variant}>
            {lines[index]}
          </CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  );
}

function WrapToggle() {
  const [wrap, setWrap] = React.useState(false);
  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>message.ts</CodeBlockTitle>
        <CodeBlockActions>
          <Button
            variant={wrap ? "secondary" : "ghost"}
            size="sm"
            aria-pressed={wrap}
            onClick={() => setWrap(!wrap)}
          >
            Wrap
          </Button>
          <CodeBlockCopyButton value={longLine} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <Highlighted code={longLine} language="ts" wrap={wrap} lineNumbers />
    </CodeBlock>
  );
}

function ShowMore() {
  const [open, setOpen] = React.useState(false);
  const id = React.useId();
  return (
    <CodeBlock>
      <Highlighted
        id={id}
        code={component}
        language="tsx"
        className={open ? undefined : "max-h-32"}
      />
      <CodeBlockFooter>
        <Button
          variant="outline"
          size="sm"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          {open ? "Show less" : "Show more"}
        </Button>
      </CodeBlockFooter>
    </CodeBlock>
  );
}

function Streaming() {
  const [length, setLength] = React.useState(component.length);
  const done = length >= component.length;

  React.useEffect(() => {
    if (done) return;
    const timeout = setTimeout(() => setLength(length + 4), 30);
    return () => clearTimeout(timeout);
  }, [length, done]);

  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>counter.tsx</CodeBlockTitle>
        <CodeBlockActions>
          <Button variant="outline" size="sm" disabled={!done} onClick={() => setLength(0)}>
            Stream again
          </Button>
          <CodeBlockCopyButton value={component} disabled={!done} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <Highlighted code={component.slice(0, length)} language="tsx" className="h-80" />
    </CodeBlock>
  );
}

export function CodeBlockDemo() {
  return (
    <section className="flex min-w-0 flex-col gap-10">
      <Example title="header, line numbers and highlighted lines">
        <CodeBlock>
          <CodeBlockHeader>
            <CodeBlockTitle>counter.tsx</CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton value={component} />
            </CodeBlockActions>
          </CodeBlockHeader>
          <Highlighted code={component} language="tsx" lineNumbers highlight={[5, 8]} />
        </CodeBlock>
      </Example>

      <Example title="no header: the copy button floats, on hover and focus">
        <CodeBlock>
          <CodeBlockActions>
            <CodeBlockCopyButton value={python} />
          </CodeBlockActions>
          <Highlighted code={python} language="python" />
        </CodeBlock>
      </Example>

      <Example title="diff">
        <Diff />
      </Example>

      <Example title="start line">
        <CodeBlock>
          <CodeBlockContent lineNumbers startLine={98}>
            {"plain text, with no highlighter\n\nnumbers widen the gutter\nas they grow\n"}
          </CodeBlockContent>
        </CodeBlock>
      </Example>

      <Example title="wrap">
        <WrapToggle />
      </Example>

      <Example title="show more">
        <ShowMore />
      </Example>

      <Example title="tabs">
        <Tabs defaultValue="pnpm">
          <TabsList aria-label="Package manager">
            {Object.keys(installs).map((name) => (
              <TabsTab key={name} value={name}>
                {name}
              </TabsTab>
            ))}
          </TabsList>
          {Object.entries(installs).map(([name, command]) => (
            <TabsPanel key={name} value={name}>
              <CodeBlock>
                <CodeBlockActions>
                  <CodeBlockCopyButton value={command} />
                </CodeBlockActions>
                <Highlighted code={command} language="bash" />
              </CodeBlock>
            </TabsPanel>
          ))}
        </Tabs>
      </Example>

      <Example title="streaming">
        <Streaming />
      </Example>

      <Example title="small, with terminal colors">
        <CodeBlock size="sm">
          <CodeBlockHeader>
            <CodeBlockTitle>pnpm test</CodeBlockTitle>
          </CodeBlockHeader>
          <Highlighted code={ansi} language="ansi" />
        </CodeBlock>
      </Example>

      <Example title="destructive">
        <CodeBlock variant="destructive" size="sm">
          <CodeBlockHeader>
            <CodeBlockTitle>Build failed</CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton value={failure} />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent>{failure}</CodeBlockContent>
        </CodeBlock>
      </Example>

      <Example title="right-to-left: the header follows the page, the code doesn't">
        <div dir="rtl">
          <CodeBlock>
            <CodeBlockHeader>
              <CodeBlockTitle>مثال</CodeBlockTitle>
              <CodeBlockActions>
                <CodeBlockCopyButton value={longLine} />
              </CodeBlockActions>
            </CodeBlockHeader>
            <Highlighted code={longLine} language="ts" lineNumbers />
          </CodeBlock>
        </div>
      </Example>
    </section>
  );
}
