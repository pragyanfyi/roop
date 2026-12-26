"use client";

import { Alert, AlertTitle, Button } from "@roop/ui";
import { CheckIcon, InfoIcon } from "lucide-react";
import { useState } from "react";

export default function AlertStatus() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-4">
      <Button variant="outline" onClick={() => setSaved(!saved)}>
        {saved ? "Undo" : "Save"}
      </Button>
      <Alert role="status">
        {saved ? <CheckIcon /> : <InfoIcon />}
        <AlertTitle>{saved ? "Changes saved" : "You have unsaved changes"}</AlertTitle>
      </Alert>
    </div>
  );
}
