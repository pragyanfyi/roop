import {
  Button,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Field,
  FieldGroup,
  FieldLabel,
  Input,
} from "@roop/ui";

export default function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger>Edit profile</DialogTrigger>
      <DialogContent>
        {/* `method="dialog"` closes the dialog on a valid submit. */}
        <form method="dialog" className="contents">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Change how others see you. Save when you're done.</DialogDescription>
          </DialogHeader>
          <DialogBody>
            <FieldGroup>
              <Field>
                <FieldLabel>Name</FieldLabel>
                <Input name="name" defaultValue="Ada Lovelace" required />
              </Field>
              <Field>
                <FieldLabel>Username</FieldLabel>
                <Input name="username" defaultValue="@ada" required />
              </Field>
            </FieldGroup>
          </DialogBody>
          <DialogFooter bordered>
            <DialogClose>Cancel</DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
