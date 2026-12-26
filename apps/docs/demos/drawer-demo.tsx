import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerGrip,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Field,
  FieldLabel,
  Input,
} from "@roop/ui";

export default function DrawerDemo() {
  return (
    <Drawer>
      <DrawerTrigger>Edit profile</DrawerTrigger>
      <DrawerContent>
        <DrawerGrip />
        <div className="mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col">
          <DrawerHeader>
            <DrawerTitle>Edit profile</DrawerTitle>
            <DrawerDescription>This is how others see you.</DrawerDescription>
          </DrawerHeader>
          <DrawerBody>
            <Field>
              <FieldLabel>Name</FieldLabel>
              <Input defaultValue="Ada Lovelace" />
            </Field>
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose variant="default">Save</DrawerClose>
            <DrawerClose>Cancel</DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
