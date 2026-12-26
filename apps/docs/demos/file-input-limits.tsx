"use client";

import {
  FileInput,
  FileInputList,
  FileInputTrigger,
  type FileRejection,
  formatFileSize,
} from "@roop/ui";
import * as React from "react";

const maxSize = 1_000_000;

const messages: Record<string, string> = {
  "file-type": "isn't an image or PDF",
  "file-too-large": `is over ${formatFileSize(maxSize)}`,
  "too-many-files": "is one too many",
};

export default function FileInputLimits() {
  const [rejected, setRejected] = React.useState<FileRejection[]>([]);

  return (
    <div className="w-full max-w-sm">
      <FileInput
        multiple
        accept={["image/*", ".pdf"]}
        maxFiles={2}
        maxSize={maxSize}
        onValueChange={() => setRejected([])}
        onReject={setRejected}
      >
        <FileInputTrigger>Add receipts</FileInputTrigger>
        <p className="text-sm text-muted-foreground">
          Up to 2 images or PDFs, {formatFileSize(maxSize)} each.
        </p>
        <ul className="text-sm text-destructive empty:hidden">
          {rejected.map(({ file, reasons }) => (
            <li key={`${file.name}-${file.lastModified}`}>
              {file.name} {reasons.map((reason) => messages[reason] ?? reason).join(" and ")}.
            </li>
          ))}
        </ul>
        <FileInputList aria-label="Receipts" />
      </FileInput>
    </div>
  );
}
