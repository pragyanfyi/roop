import { Button } from "@roop/ui";
import { PlusIcon } from "lucide-react";

export default function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button>Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Add">
        <PlusIcon aria-hidden="true" />
      </Button>
    </div>
  );
}
