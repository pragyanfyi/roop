"use client";

import { Button, toast } from "@roop/ui";

export default function ToastDemo() {
  return (
    <Button
      variant="outline"
      onClick={() => toast("Event created", { description: "Friday at 10:00 AM" })}
    >
      Create event
    </Button>
  );
}
