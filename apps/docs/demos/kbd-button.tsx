import { Button, Kbd } from "@roop/ui";

export default function KbdButton() {
  return (
    <Button variant="outline">
      Save
      <Kbd keys="mod+s" />
    </Button>
  );
}
