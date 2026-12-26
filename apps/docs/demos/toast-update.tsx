"use client";

import { Button, toast } from "@roop/ui";

export default function ToastUpdate() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button variant="outline" onClick={() => toast.loading("Syncing…", { id: "sync" })}>
        Start sync
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.update("sync", { title: "Synced", type: "success", duration: 5000 })}
      >
        Finish
      </Button>
      <Button variant="ghost" onClick={() => toast.dismiss("sync")}>
        Dismiss
      </Button>
    </div>
  );
}
