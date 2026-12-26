"use client";

import {
  Button,
  createTokenInputController,
  TokenInput,
  TokenInputEditor,
  type TokenInputValue,
  type TriggerDefinition,
  TriggerMenu,
  toLabel,
} from "@roop/ui";
import { ArrowUpIcon, PaperclipIcon } from "lucide-react";
import * as React from "react";

const triggers: TriggerDefinition[] = [
  { char: "@", type: "file", items: ["README.md", "package.json", "routes.ts"] },
  { char: "/", type: "skill", boundary: "start", items: ["review", "summarize", "test"] },
];

const upload = () => new Promise<void>((resolve) => setTimeout(resolve, 1200));

export default function TokenInputPrompt() {
  const [prompt] = React.useState(createTokenInputController);
  const [sent, setSent] = React.useState("");

  function send(value: TokenInputValue) {
    const text = toLabel(value).trim();
    if (!text) return;
    setSent(text);
    prompt.clear();
  }

  function attach() {
    prompt.insert(
      { type: "file", value: "design.pdf", label: "design.pdf" },
      { resolve: upload() },
    );
    prompt.focus();
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <TokenInput controller={prompt} onSubmit={send}>
        <TokenInputEditor
          aria-label="Prompt"
          placeholder="Ask anything. @ for files, / for skills"
          className="max-h-40"
        />
        <TriggerMenu triggers={triggers} />
      </TokenInput>
      <div className="flex justify-between">
        <Button variant="ghost" size="sm" onClick={attach}>
          <PaperclipIcon aria-hidden="true" />
          Attach
        </Button>
        <Button size="icon-sm" aria-label="Send" onClick={() => send(prompt.getValue())}>
          <ArrowUpIcon aria-hidden="true" />
        </Button>
      </div>
      <p role="status" className="text-sm text-muted-foreground">
        {sent ? `Sent “${sent}”` : "Nothing sent yet."}
      </p>
    </div>
  );
}
