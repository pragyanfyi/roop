import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@roop/ui";

const error = `Error: Cannot find module "./theme"
    at resolve (src/loader.ts:42:11)
    at load (src/loader.ts:18:5)`;

export default function CodeBlockError() {
  return (
    <CodeBlock variant="destructive" size="sm">
      <CodeBlockHeader>
        <CodeBlockTitle>Build failed</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={error} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent>{error}</CodeBlockContent>
    </CodeBlock>
  );
}
