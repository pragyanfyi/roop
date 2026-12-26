"use client";

import { Button, toast } from "@roop/ui";

export default function ToastActionDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button
        variant="outline"
        onClick={() =>
          toast("Message archived", {
            action: { label: "Undo", onAction: () => toast("Message restored") },
          })
        }
      >
        Archive
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast("Enable notifications?", {
            description: "Hear about replies.",
            duration: Number.POSITIVE_INFINITY,
            cancel: { label: "Not now" },
            action: { label: "Enable", onAction: () => toast.success("Notifications enabled") },
          })
        }
      >
        Ask first
      </Button>
    </div>
  );
}
