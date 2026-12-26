import {
  Field,
  FieldLabel,
  Input,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@roop/ui";

export default function PopoverSheet() {
  return (
    <Popover presentation="sheet">
      <PopoverTrigger>Add reminder</PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>New reminder</PopoverTitle>
          <PopoverDescription>We'll notify you tomorrow at 9:00.</PopoverDescription>
        </PopoverHeader>
        <Field>
          <FieldLabel>Remind me to</FieldLabel>
          <Input defaultValue="Send the roadmap" />
        </Field>
        <div className="flex justify-end gap-2">
          <PopoverClose>Cancel</PopoverClose>
          <PopoverClose variant="default">Save</PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  );
}
