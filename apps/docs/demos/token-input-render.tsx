"use client";

import {
  type Token,
  TokenInput,
  TokenInputEditor,
  TokenInputToken,
  TokenInputTokenRemove,
} from "@roop/ui";
import { FileIcon, UserIcon } from "lucide-react";

function renderToken(token: Token) {
  return (
    <TokenInputToken>
      {token.type === "file" ? <FileIcon aria-hidden="true" /> : <UserIcon aria-hidden="true" />}
      {token.label}
      <TokenInputTokenRemove />
    </TokenInputToken>
  );
}

export default function TokenInputRender() {
  return (
    <div className="w-full max-w-sm">
      <TokenInput
        renderToken={renderToken}
        defaultValue={[
          "Ask ",
          { type: "person", value: "grace", label: "Grace Hopper" },
          " to review ",
          { type: "file", value: "src/routes.ts", label: "routes.ts" },
        ]}
      >
        <TokenInputEditor aria-label="Request" />
      </TokenInput>
    </div>
  );
}
