"use client";

import { Alert, AlertAction, AlertDescription, AlertTitle, Button } from "@roop/ui";
import { CircleAlertIcon } from "lucide-react";
import { useState } from "react";

export default function AlertDestructive() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-4">
      <Button variant="outline" onClick={() => setFailed(true)}>
        Pay now
      </Button>
      {failed && (
        <Alert variant="destructive">
          <CircleAlertIcon />
          <AlertTitle>Payment failed</AlertTitle>
          <AlertDescription>Your card was declined. Try another card.</AlertDescription>
          <AlertAction>
            <Button size="sm" variant="outline" onClick={() => setFailed(false)}>
              Dismiss
            </Button>
          </AlertAction>
        </Alert>
      )}
    </div>
  );
}
