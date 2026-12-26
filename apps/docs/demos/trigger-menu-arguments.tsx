"use client";

import {
  Field,
  FieldLabel,
  type TriggerDefinition,
  TriggerMenu,
  TriggerMenuHint,
  TriggerMenuInput,
  TriggerMenuStatus,
} from "@roop/ui";
import * as React from "react";

const triggers: TriggerDefinition[] = [
  {
    char: "/",
    boundary: "start",
    items: [
      {
        value: "status",
        label: "status",
        arguments: [
          { name: "status", required: true, items: ["available", "away", "busy"] },
          { name: "until", hint: "[until]", items: ["30m", "1h", "today"] },
        ],
      },
      { value: "clear", label: "clear" },
    ],
  },
];

export default function TriggerMenuArguments() {
  const [ran, setRan] = React.useState("");

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <TriggerMenu
        triggers={triggers}
        onSelect={(value, details) =>
          setRan([`/${value}`, ...Object.values(details.arguments)].join(" "))
        }
      >
        <Field>
          <FieldLabel>Command</FieldLabel>
          <TriggerMenuInput placeholder="Type /status" />
        </Field>
        <TriggerMenuStatus />
        <TriggerMenuHint />
      </TriggerMenu>
      <p role="status" className="text-sm text-muted-foreground">
        {ran ? `Ran ${ran}` : "Nothing ran yet."}
      </p>
    </div>
  );
}
