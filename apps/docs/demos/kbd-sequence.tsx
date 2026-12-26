import { Kbd, KbdGroup } from "@roop/ui";

export default function KbdSequence() {
  return (
    <p className="text-sm text-muted-foreground">
      Press{" "}
      <KbdGroup>
        <Kbd>G</Kbd>
        <span>then</span>
        <Kbd>I</Kbd>
      </KbdGroup>{" "}
      to open your inbox.
    </p>
  );
}
