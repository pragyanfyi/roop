import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@roop/ui";

const sections = [
  "Using the service",
  "Your account",
  "Content you share",
  "Privacy",
  "Payments and refunds",
  "Ending these terms",
  "Changes to these terms",
  "Contact",
];

export default function DialogScrolling() {
  return (
    <Dialog>
      <DialogTrigger>Read the terms</DialogTrigger>
      <DialogContent initialFocus="content">
        <DialogHeader bordered>
          <DialogTitle>Terms of service</DialogTitle>
          <DialogDescription>Please read before you continue.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <div className="flex flex-col gap-4">
            {sections.map((section) => (
              <div key={section} className="flex flex-col gap-1">
                <h3 className="font-medium">{section}</h3>
                <p className="text-muted-foreground">
                  These terms explain what you can expect from us and what we expect from you. If
                  something here is unclear, write to us and we'll explain it in plain words.
                </p>
              </div>
            ))}
          </div>
        </DialogBody>
        <DialogFooter bordered>
          <DialogClose>Decline</DialogClose>
          <DialogClose variant="default">Accept</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
