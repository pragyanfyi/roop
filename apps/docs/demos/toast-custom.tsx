"use client";

import {
  Avatar,
  AvatarFallback,
  Button,
  createToaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastRegion,
  ToastTitle,
} from "@roop/ui";
import type * as React from "react";

const messages = createToaster<React.ReactNode>();

export default function ToastCustom() {
  return (
    <>
      <Button
        variant="outline"
        onClick={() =>
          messages("Ada Lovelace", {
            description: "Can you review the release notes?",
            action: { label: "Reply" },
            data: { initials: "AL" },
          })
        }
      >
        New message
      </Button>
      <ToastRegion toaster={messages} side="top" align="end" shortcut={null} aria-label="Messages">
        {(toast) => (
          <Toast>
            <Avatar>
              <AvatarFallback>{(toast.data as { initials: string }).initials}</AvatarFallback>
            </Avatar>
            <ToastContent>
              <ToastTitle />
              <ToastDescription />
            </ToastContent>
            <ToastAction />
            <ToastClose />
          </Toast>
        )}
      </ToastRegion>
    </>
  );
}
