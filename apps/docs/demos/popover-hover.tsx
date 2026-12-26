import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@roop/ui";

export default function PopoverHover() {
  return (
    <Popover openOnHover delay={200} closeDelay={150}>
      <PopoverTrigger variant="link">@grace</PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Grace Hopper</PopoverTitle>
          <PopoverDescription>Compilers, Navy. Joined in March.</PopoverDescription>
        </PopoverHeader>
        <PopoverClose variant="default">Follow</PopoverClose>
      </PopoverContent>
    </Popover>
  );
}
