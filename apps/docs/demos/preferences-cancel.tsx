"use client";

import {
  createPreference,
  Field,
  FieldDescription,
  FieldLabel,
  Preferences,
  SegmentedControl,
  SegmentedControlItem,
  usePreference,
} from "@roop/ui";
import * as React from "react";

type Sharing = "personal" | "team" | "everyone";

export default function PreferencesCancel() {
  const [message, setMessage] = React.useState("New files are only yours.");
  const [sharing] = React.useState(() =>
    createPreference<Sharing>({
      values: ["personal", "team", "everyone"],
      defaultValue: "personal",
      attribute: "data-sharing",
      onValueChange: (value, details) => {
        if (value === "everyone") {
          details.cancel();
          setMessage("Your organization doesn't allow sharing with everyone.");
        } else {
          setMessage(value === "team" ? "New files go to your team." : "New files are only yours.");
        }
      },
    }),
  );
  const { value } = usePreference(sharing);

  return (
    <Preferences preferences={[sharing]}>
      <Field className="w-full max-w-xs">
        <FieldLabel>Share new files with</FieldLabel>
        <SegmentedControl<Sharing>
          size="sm"
          value={value}
          onValueChange={(next, details) => {
            if (!next || !sharing.set(next, details)) details.cancel();
          }}
        >
          <SegmentedControlItem value="personal">Only me</SegmentedControlItem>
          <SegmentedControlItem value="team">Team</SegmentedControlItem>
          <SegmentedControlItem value="everyone">Everyone</SegmentedControlItem>
        </SegmentedControl>
        <FieldDescription>
          <output>{message}</output>
        </FieldDescription>
      </Field>
    </Preferences>
  );
}
