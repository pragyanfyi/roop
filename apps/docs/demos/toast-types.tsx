"use client";

import { Button, toast } from "@roop/ui";

export default function ToastTypes() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button variant="outline" onClick={() => toast.success("Changes saved")}>
        Success
      </Button>
      <Button variant="outline" onClick={() => toast.info("A new version is available")}>
        Info
      </Button>
      <Button variant="outline" onClick={() => toast.warning("Storage is almost full")}>
        Warning
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.error("Payment failed", { description: "Your card was declined." })}
      >
        Error
      </Button>
    </div>
  );
}
