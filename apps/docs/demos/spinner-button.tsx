"use client";

import { Button, Spinner } from "@roop/ui";
import { RefreshCwIcon } from "lucide-react";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function SpinnerButton() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button onClick={() => wait(2000)} pendingAnnouncement="Saving">
        {({ pending }) =>
          pending ? (
            <>
              <Spinner aria-hidden="true" />
              Saving…
            </>
          ) : (
            "Save"
          )
        }
      </Button>
      <Button
        variant="outline"
        size="icon"
        aria-label="Refresh"
        onClick={() => wait(2000)}
        pendingAnnouncement="Refreshing"
      >
        {({ pending }) => (pending ? <Spinner aria-hidden="true" /> : <RefreshCwIcon />)}
      </Button>
    </div>
  );
}
