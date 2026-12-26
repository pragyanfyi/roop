import { Button, ButtonGroup } from "@roop/ui";
import { MinusIcon, PlusIcon } from "lucide-react";

export default function ButtonGroupVertical() {
  return (
    <ButtonGroup orientation="vertical" aria-label="Zoom">
      <Button variant="outline" size="icon" aria-label="Zoom in">
        <PlusIcon aria-hidden="true" />
      </Button>
      <Button variant="outline" size="icon" aria-label="Zoom out">
        <MinusIcon aria-hidden="true" />
      </Button>
    </ButtonGroup>
  );
}
