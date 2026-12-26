import { Button, ButtonGroup, Separator } from "@roop/ui";
import { ChevronDownIcon } from "lucide-react";

export default function ButtonGroupSplit() {
  return (
    <ButtonGroup aria-label="Merge">
      <Button variant="secondary">Merge</Button>
      <Separator orientation="vertical" decorative />
      <Button variant="secondary" size="icon" aria-label="More ways to merge">
        <ChevronDownIcon aria-hidden="true" />
      </Button>
    </ButtonGroup>
  );
}
