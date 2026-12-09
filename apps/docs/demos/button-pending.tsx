"use client";

import { Button } from "@roop/ui";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function ButtonPending() {
  return (
    <Button onClick={() => wait(1500)} pendingAnnouncement="Saving">
      Save
    </Button>
  );
}
