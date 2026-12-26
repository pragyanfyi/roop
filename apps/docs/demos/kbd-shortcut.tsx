"use client";

import { Button, Kbd } from "@roop/ui";
import { useShortcut } from "@ui-sdk/react/shortcuts";
import * as React from "react";

export default function KbdShortcut() {
  const [muted, setMuted] = React.useState(false);
  useShortcut("m", () => setMuted(!muted));

  return (
    <Button variant="outline" aria-keyshortcuts="m" onClick={() => setMuted(!muted)}>
      {muted ? "Unmute" : "Mute"}
      <Kbd keys="m" />
    </Button>
  );
}
