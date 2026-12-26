"use client";

import { Button, toast } from "@roop/ui";

// Stands in for a request that takes a moment.
async function upload(online: boolean) {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  if (!online) throw new Error("You're offline.");
  return "report.pdf";
}

function start(online: boolean) {
  toast.promise(upload(online), {
    loading: "Uploading report…",
    success: (file) => ({ title: "Report uploaded", description: file }),
    error: (error) => ({
      title: "Upload failed",
      description: error instanceof Error ? error.message : undefined,
      action: { label: "Retry", onAction: () => start(true) },
    }),
  });
}

export default function ToastPromise() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button variant="outline" onClick={() => start(true)}>
        Upload
      </Button>
      <Button variant="outline" onClick={() => start(false)}>
        Upload while offline
      </Button>
    </div>
  );
}
