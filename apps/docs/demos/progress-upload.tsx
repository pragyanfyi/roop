"use client";

import {
  Button,
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@roop/ui";
import { useState } from "react";

const total = 5;

export default function ProgressUpload() {
  const [uploaded, setUploaded] = useState(1);

  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Progress
        value={uploaded}
        max={total}
        format={(count) => `${count} of ${total}`}
        getValueLabel={(count) => `${count} of ${total} photos uploaded`}
      >
        <ProgressLabel>Uploading photos</ProgressLabel>
        <ProgressValue />
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>
      <div className="flex gap-3">
        <Button disabled={uploaded >= total} onClick={() => setUploaded(uploaded + 1)}>
          Upload next
        </Button>
        <Button variant="outline" onClick={() => setUploaded(0)}>
          Reset
        </Button>
      </div>
    </div>
  );
}
