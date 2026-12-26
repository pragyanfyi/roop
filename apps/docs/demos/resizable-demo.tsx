import { Resizable, ResizableHandle, ResizablePanel } from "@roop/ui";

export default function ResizableDemo() {
  return (
    <div className="h-48 w-full max-w-md overflow-hidden rounded-lg border">
      <Resizable>
        <ResizablePanel defaultSize={35} minSize={20}>
          <div className="flex flex-col gap-1 p-4 text-sm">
            <span className="font-medium">Files</span>
            <span className="text-muted-foreground">page.tsx</span>
            <span className="text-muted-foreground">layout.tsx</span>
          </div>
        </ResizablePanel>
        <ResizableHandle aria-label="Resize files" />
        <ResizablePanel minSize={30}>
          <div className="flex flex-col gap-1 p-4 text-sm">
            <span className="font-medium">Editor</span>
            <span className="text-muted-foreground">page.tsx</span>
          </div>
        </ResizablePanel>
      </Resizable>
    </div>
  );
}
