"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@roop/ui";

const publish = () => new Promise((resolve) => setTimeout(resolve, 1500));

export default function DialogAction() {
  return (
    <Dialog pendingAnnouncement="Publishing">
      <DialogTrigger>Publish</DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Publish the post?</DialogTitle>
          <DialogDescription>Everyone with the link will be able to read it.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose>Cancel</DialogClose>
          <DialogClose variant="default" action={publish}>
            {(state) => (state.pending ? "Publishing…" : "Publish")}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
