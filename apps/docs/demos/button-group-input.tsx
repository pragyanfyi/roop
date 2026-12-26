import { Button, ButtonGroup, Input } from "@roop/ui";
import { SearchIcon } from "lucide-react";

export default function ButtonGroupInput() {
  return (
    <ButtonGroup aria-label="Search">
      <Input aria-label="Search" placeholder="Search…" />
      <Button variant="outline" size="icon" aria-label="Search">
        <SearchIcon aria-hidden="true" />
      </Button>
    </ButtonGroup>
  );
}
