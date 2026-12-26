import { Kbd } from "@roop/ui";

export default function KbdPlatform() {
  return (
    <div className="flex items-center gap-2">
      <Kbd keys="mod+k" />
      <Kbd keys="mod+shift+p" />
      <Kbd keys="alt+enter" />
    </div>
  );
}
