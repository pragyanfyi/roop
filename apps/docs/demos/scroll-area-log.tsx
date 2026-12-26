"use client";

import {
  Button,
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaScrollToEnd,
  ScrollAreaViewport,
} from "@roop/ui";
import { useState } from "react";

const line = (index: number) => `Build ${index + 1} passed in ${40 + ((index * 7) % 30)}s`;

export default function ScrollAreaLog() {
  const [lines, setLines] = useState(() => Array.from({ length: 12 }, (_, index) => line(index)));
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Button
        variant="outline"
        size="sm"
        className="self-start"
        onClick={() => setLines((current) => [...current, line(current.length)])}
      >
        Add a line
      </Button>
      <div className="overflow-hidden rounded-md border">
        <ScrollArea stickToEnd className="h-48">
          <ScrollAreaViewport role="log" aria-label="Build log">
            <ScrollAreaContent>
              <div className="flex flex-col gap-1 p-3 font-mono text-xs">
                {lines.map((text) => (
                  <div key={text}>{text}</div>
                ))}
              </div>
            </ScrollAreaContent>
          </ScrollAreaViewport>
          <ScrollAreaScrollbar />
          <ScrollAreaScrollToEnd>Jump to latest</ScrollAreaScrollToEnd>
        </ScrollArea>
      </div>
    </div>
  );
}
