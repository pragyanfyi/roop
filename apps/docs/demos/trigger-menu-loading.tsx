"use client";

import {
  Field,
  FieldLabel,
  type TriggerDefinition,
  TriggerMenu,
  TriggerMenuInput,
  TriggerMenuStatus,
} from "@roop/ui";

const channels = ["announcements", "design", "engineering", "general", "launches", "support"];

// Stands in for a search on your server.
async function search(query: string) {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return channels
    .filter((channel) => channel.includes(query.toLowerCase()))
    .map((channel) => ({ value: channel, label: channel }));
}

const triggers: TriggerDefinition[] = [{ char: "#", items: search }];

export default function TriggerMenuLoading() {
  return (
    <div className="w-full max-w-sm">
      <TriggerMenu triggers={triggers}>
        <Field>
          <FieldLabel>Message</FieldLabel>
          <TriggerMenuInput placeholder="Type # to link a channel" />
        </Field>
        <TriggerMenuStatus />
      </TriggerMenu>
    </div>
  );
}
