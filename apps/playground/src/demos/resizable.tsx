import {
  Button,
  createResizableController,
  Resizable,
  ResizableHandle,
  ResizablePanel,
} from "@roop/ui";
import { type ReactNode, useState } from "react";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <p className="text-sm text-muted-foreground">{children}</p>;
}

// The box around a group. It clips the panels to its rounded corners.
function Frame({ children }: { children: ReactNode }) {
  return <div className="overflow-hidden rounded-lg border">{children}</div>;
}

function Pane({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 p-4 text-sm">
      <span className="truncate font-medium">{title}</span>
      {children && <div className="text-muted-foreground">{children}</div>}
    </div>
  );
}

const format = (layout: number[]) => layout.map((size) => `${Math.round(size)}%`).join(" / ");

const files = ["page.tsx", "layout.tsx", "globals.css", "loading.tsx", "error.tsx", "route.ts"];

// Buttons outside the group resize it through this controller.
const controller = createResizableController();

export function ResizableDemo() {
  const [log, setLog] = useState("Drag the line, or focus it and press an arrow key.");
  const [layout, setLayout] = useState([30, 70]);

  return (
    <section className="flex flex-col gap-8">
      <Section title="default">
        <Note>
          The line can be grabbed from a few pixels around it. Arrow keys move it by 1%, with Shift
          by 10%, and Home and End as far as it goes. Escape cancels a drag, and a double-click puts
          the line back where it started.
        </Note>
        <Frame>
          <Resizable
            className="h-48"
            onLayoutCommit={(next, details) => setLog(`${format(next)} (${details.reason})`)}
          >
            <ResizablePanel defaultSize={35} minSize={20}>
              <Pane title="Files">Between 20% and 80%</Pane>
            </ResizablePanel>
            <ResizableHandle aria-label="Resize files" />
            <ResizablePanel minSize={20}>
              <Pane title="Editor">Takes what's left</Pane>
            </ResizablePanel>
          </Resizable>
        </Frame>
        <Note>{log}</Note>
      </Section>

      <Section title="vertical, with a grip">
        <Note>Up and Down move the line. The grip makes it plain that it can be dragged.</Note>
        <Frame>
          <Resizable orientation="vertical" className="h-64">
            <ResizablePanel defaultSize={45} minSize={25}>
              <Pane title="Inbox">3 unread messages</Pane>
            </ResizablePanel>
            <ResizableHandle grip aria-label="Resize inbox" />
            <ResizablePanel minSize={25}>
              <Pane title="Quarterly report">From Hollis Grant</Pane>
            </ResizablePanel>
          </Resizable>
        </Frame>
      </Section>

      <Section title="three panels, nested">
        <Note>
          A panel at its minimum passes the rest of a move on to the next one. The editor and
          terminal are a vertical group inside the middle panel; drag where the lines meet to move
          both.
        </Note>
        <Frame>
          <Resizable className="h-72" defaultLayout={[25, 50, 25]}>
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
        </Frame>
      </Section>

      <Section title="collapsible, with a controller">
        <Note>
          Drag Files well past its minimum to close it, or press Enter or double-click on its line.
          Doing it again brings back the size it had. The buttons do it from outside.
        </Note>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={() => controller.collapse("demo-files")}>
            Collapse
          </Button>
          <Button variant="outline" size="sm" onClick={() => controller.expand("demo-files")}>
            Expand
          </Button>
          <Button variant="outline" size="sm" onClick={() => controller.resize("demo-files", 50)}>
            Half
          </Button>
        </div>
        <Frame>
          <Resizable className="h-48" controller={controller}>
            <ResizablePanel id="demo-files" defaultSize={35} minSize={25} collapsible>
              <Pane title="Files" />
            </ResizablePanel>
            <ResizableHandle grip aria-label="Resize collapsible files" />
            <ResizablePanel minSize={30}>
              <Pane title="Editor" />
            </ResizablePanel>
          </Resizable>
        </Frame>
      </Section>

      <Section title="collapsed to a rail">
        <Note>
          This sidebar collapses to 48px instead of closing, and its content follows. Open, it stays
          between 120px and 240px however wide the group is.
        </Note>
        <Frame>
          <Resizable className="h-40">
            <ResizablePanel
              defaultSize="160px"
              minSize="120px"
              maxSize="240px"
              collapsible
              collapsedSize="48px"
            >
              {({ collapsed }) =>
                ["Home", "Search", "Settings"].map((item) => (
                  <div key={item} className="flex h-10 items-center gap-2 px-3 text-sm">
                    <span className="grid size-6 shrink-0 place-items-center rounded-md bg-muted text-xs font-medium">
                      {item[0]}
                    </span>
                    <span className={collapsed ? "sr-only" : "truncate"}>{item}</span>
                  </div>
                ))
              }
            </ResizablePanel>
            <ResizableHandle aria-label="Resize sidebar" />
            <ResizablePanel>
              <Pane title="Home" />
            </ResizablePanel>
          </Resizable>
        </Frame>
      </Section>

      <Section title="controlled">
        <Note>The layout lives in state. A change that would take Files past 60% is canceled.</Note>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setLayout([50, 50])}>
            Split evenly
          </Button>
          <Button variant="outline" size="sm" onClick={() => setLayout([30, 70])}>
            Reset
          </Button>
          <Note>{format(layout)}</Note>
        </div>
        <Frame>
          <Resizable
            className="h-32"
            step={5}
            largeStep={20}
            layout={layout}
            onLayoutChange={(next, details) => {
              if ((next[0] ?? 0) > 60) details.cancel();
              else setLayout(next);
            }}
          >
            <ResizablePanel minSize={20}>
              <Pane title="Files" />
            </ResizablePanel>
            <ResizableHandle aria-label="Resize controlled files" />
            <ResizablePanel minSize={20}>
              <Pane title="Editor" />
            </ResizablePanel>
          </Resizable>
        </Frame>
      </Section>

      <Section title="saved, with a panel that scrolls">
        <Note>
          Resize it, then reload and come back to this page: the layout is restored from
          localStorage.
        </Note>
        <Frame>
          <Resizable className="h-32" autoSaveId="playground">
            <ResizablePanel
              id="demo-saved-files"
              defaultSize={40}
              minSize={25}
              className="overflow-auto"
            >
              <Pane title="Files">
                {files.map((file) => (
                  <div key={file}>{file}</div>
                ))}
              </Pane>
            </ResizablePanel>
            <ResizableHandle grip aria-label="Resize saved files" />
            <ResizablePanel id="demo-saved-editor" minSize={25}>
              <Pane title="Editor" />
            </ResizablePanel>
          </Resizable>
        </Frame>
      </Section>

      <Section title="disabled">
        <Note>
          The first handle is fixed, so Pinned keeps its size. In the second group, every handle is.
        </Note>
        <Frame>
          <Resizable className="h-24">
            <ResizablePanel minSize={15}>
              <Pane title="Pinned" />
            </ResizablePanel>
            <ResizableHandle disabled grip aria-label="Resize pinned" />
            <ResizablePanel minSize={15}>
              <Pane title="Inbox" />
            </ResizablePanel>
            <ResizableHandle grip aria-label="Resize messages" />
            <ResizablePanel minSize={15}>
              <Pane title="Message" />
            </ResizablePanel>
          </Resizable>
        </Frame>
        <Frame>
          <Resizable className="h-24" disabled>
            <ResizablePanel>
              <Pane title="Before" />
            </ResizablePanel>
            <ResizableHandle aria-label="Resize before" />
            <ResizablePanel>
              <Pane title="After" />
            </ResizablePanel>
          </Resizable>
        </Frame>
      </Section>

      <Section title="right to left">
        <Note>The first panel starts on the right, and Left grows it.</Note>
        <div dir="rtl">
          <Frame>
            <Resizable className="h-32">
              <ResizablePanel defaultSize={30} minSize={20} collapsible>
                <Pane title="Files" />
              </ResizablePanel>
              <ResizableHandle grip aria-label="Resize right-to-left files" />
              <ResizablePanel minSize={20}>
                <Pane title="Editor" />
              </ResizablePanel>
            </Resizable>
          </Frame>
        </div>
      </Section>
    </section>
  );
}
