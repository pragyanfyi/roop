import { Resizable, ResizableHandle, ResizablePanel } from "@roop/ui";

export default function ResizableVertical() {
  return (
    <div className="h-64 w-full max-w-md overflow-hidden rounded-lg border">
      <Resizable orientation="vertical">
        <ResizablePanel defaultSize={40} minSize={25}>
          <div className="flex flex-col gap-1 p-4 text-sm">
            <span className="font-medium">Inbox</span>
            <span className="text-muted-foreground">3 unread messages</span>
          </div>
        </ResizablePanel>
        <ResizableHandle grip aria-label="Resize inbox" />
        <ResizablePanel minSize={25}>
          <div className="flex flex-col gap-1 p-4 text-sm">
            <span className="font-medium">Quarterly report</span>
            <span className="text-muted-foreground">From Hollis Grant</span>
          </div>
        </ResizablePanel>
      </Resizable>
    </div>
  );
}
