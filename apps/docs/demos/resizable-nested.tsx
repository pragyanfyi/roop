import { Resizable, ResizableHandle, ResizablePanel } from "@roop/ui";

function Pane({ title }: { title: string }) {
  return <div className="p-4 text-sm font-medium">{title}</div>;
}

export default function ResizableNested() {
  return (
    <div className="h-72 w-full max-w-lg overflow-hidden rounded-lg border">
      <Resizable defaultLayout={[25, 50, 25]}>
        <ResizablePanel minSize={15}>
          <Pane title="Files" />
        </ResizablePanel>
        <ResizableHandle aria-label="Resize files" />
        <ResizablePanel minSize={25}>
          <Resizable orientation="vertical">
            <ResizablePanel defaultSize={65} minSize={25}>
              <Pane title="Editor" />
            </ResizablePanel>
            <ResizableHandle aria-label="Resize editor" />
            <ResizablePanel minSize={25}>
              <Pane title="Terminal" />
            </ResizablePanel>
          </Resizable>
        </ResizablePanel>
        <ResizableHandle aria-label="Resize outline" />
        <ResizablePanel minSize={15}>
          <Pane title="Outline" />
        </ResizablePanel>
      </Resizable>
    </div>
  );
}
