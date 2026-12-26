"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@roop/ui";
import * as React from "react";

export default function AlertDialogActionDemo() {
  const attempts = React.useRef(0);

  // Fails the first time, to show the error.
  async function cancelPlan() {
    attempts.current += 1;
    await new Promise((resolve) => setTimeout(resolve, 1500));
    if (attempts.current === 1) throw new Error("Offline");
  }

  return (
    <AlertDialog pendingAnnouncement="Canceling the plan">
      <AlertDialogTrigger>Cancel plan</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Cancel your plan?</AlertDialogTitle>
          <AlertDialogDescription>
            You keep Pro until March 31, then move to Free.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep plan</AlertDialogCancel>
          <AlertDialogAction variant="destructive" action={cancelPlan}>
            {({ pending, error }) => {
              if (pending) return "Canceling…";
              return error ? "Failed, try again" : "Cancel plan";
            }}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
