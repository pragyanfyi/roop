import { Separator } from "@roop/ui";

export default function SeparatorDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4 text-sm">
      <div className="flex flex-col gap-1">
        <p className="font-medium">roop</p>
        <p className="text-muted-foreground">Components you copy into your project.</p>
      </div>
      <Separator />
      <nav aria-label="Project" className="flex h-5 items-center gap-4">
        <a href="#docs">Docs</a>
        <Separator orientation="vertical" />
        <a href="#components">Components</a>
        <Separator orientation="vertical" />
        <a href="#themes">Themes</a>
      </nav>
    </div>
  );
}
