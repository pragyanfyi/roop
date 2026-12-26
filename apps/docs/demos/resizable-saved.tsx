import { Resizable, ResizableHandle, ResizablePanel } from "@roop/ui";

const files = ["page.tsx", "layout.tsx", "globals.css", "loading.tsx", "error.tsx", "route.ts"];

export default function ResizableSaved() {
  return (
    <div className="h-40 w-full max-w-md overflow-hidden rounded-lg border">
      <Resizable autoSaveId="docs-resizable-saved">
        <ResizablePanel id="files" defaultSize={40} minSize={25} className="overflow-auto">
          <ul className="flex flex-col gap-1 p-4 text-sm">
            {files.map((file) => (
              <li key={file}>{file}</li>
            ))}
          </ul>
        </ResizablePanel>
        <ResizableHandle grip aria-label="Resize files" />
        <ResizablePanel id="editor" minSize={25}>
          <div className="p-4 text-sm font-medium">Editor</div>
        </ResizablePanel>
      </Resizable>
    </div>
  );
}
