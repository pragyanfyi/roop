import { CodeBlock, CodeBlockActions, CodeBlockContent, CodeBlockCopyButton } from "@roop/ui";

const command = "npx shadcn add @roop/code-block";

export default function CodeBlockFloating() {
  return (
    <CodeBlock>
      <CodeBlockActions>
        <CodeBlockCopyButton value={command} />
      </CodeBlockActions>
      <CodeBlockContent>{command}</CodeBlockContent>
    </CodeBlock>
  );
}
