"use client";

import {
  Button,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@roop/ui";
import { FileIcon, RotateCcwIcon } from "lucide-react";
import * as React from "react";
import { CopyButton } from "@/components/copy-button";

type PreviewFrameProps = {
  /** The file name shown beside the code. */
  file: string;
  /** What the copy button copies. */
  source: string;
  /** The highlighted code. */
  code: React.ReactNode;
  /** The live demo. */
  children: React.ReactNode;
};

// One frame for a demo and its code. Both panels have the same fixed height and scroll inside it,
// so switching tabs never moves the page. They stay mounted, so the demo keeps its state while the
// reader looks at the code; Reset mounts a fresh one.
export function PreviewFrame({ file, source, code, children }: PreviewFrameProps) {
  const [tab, setTab] = React.useState("preview");
  const [run, setRun] = React.useState(0);

  return (
    <div className="my-6 rounded-lg border border-border">
      <Tabs value={tab} onValueChange={(next: string | null) => next && setTab(next)}>
        <div>
          <div className="flex h-14 items-center justify-between gap-4 border-b border-border px-2">
            <TabsList aria-label="Example">
              <TabsTab value="preview">Preview</TabsTab>
              <TabsTab value="code">Code</TabsTab>
            </TabsList>
            {tab === "preview" ? (
              <Tooltip>
                <TooltipTrigger
                  render={<Button variant="ghost" size="icon" />}
                  aria-label="Reset"
                  onClick={() => setRun((count) => count + 1)}
                >
                  <RotateCcwIcon
                    aria-hidden="true"
                    className="rotate-(--turn) transition-transform duration-(--duration-slow) ease-out motion-reduce:transition-none"
                    style={{ "--turn": `${run * -360}deg` } as React.CSSProperties}
                  />
                </TooltipTrigger>
                <TooltipContent>Reset</TooltipContent>
              </Tooltip>
            ) : (
              <div className="flex min-w-0 items-center gap-1">
                <span className="flex min-w-0 items-center gap-1.5 font-mono text-xs text-muted-foreground">
                  <FileIcon aria-hidden="true" className="size-3.5 shrink-0" />
                  <span className="truncate">{file}</span>
                </span>
                <CopyButton value={source} />
              </div>
            )}
          </div>
          <TabsPanel value="preview" keepMounted>
            <div className="h-96 overflow-auto rounded-b-lg">
              <div key={run} className="flex min-h-full items-center justify-center p-6 sm:p-10">
                {children}
              </div>
            </div>
          </TabsPanel>
          <TabsPanel value="code" keepMounted>
            <div className="rounded-b-lg has-[pre:focus-visible]:-outline-offset-1 has-[pre:focus-visible]:outline-1 has-[pre:focus-visible]:outline-ring has-[pre:focus-visible]:inset-ring-3 has-[pre:focus-visible]:inset-ring-ring/50">
              {code}
            </div>
          </TabsPanel>
        </div>
      </Tabs>
    </div>
  );
}
