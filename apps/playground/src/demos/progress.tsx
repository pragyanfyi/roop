import {
  Button,
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@roop/ui";
import { useState } from "react";

const sizes = ["sm", "md", "lg"] as const;

const total = 5;

export function ProgressDemo() {
  return (
    <section className="flex max-w-sm flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">default</h2>
        <Progress value={40} aria-label="Export" />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">with a label and value</h2>
        <Progress value={60}>
          <ProgressLabel>Exporting video</ProgressLabel>
          <ProgressValue />
          <ProgressTrack>
            <ProgressIndicator />
          </ProgressTrack>
        </Progress>
        <Progress value={3} min={1} max={5} format={(step) => `Step ${step} of 5`}>
          <ProgressLabel>Account setup</ProgressLabel>
          <ProgressValue />
          <ProgressTrack>
            <ProgressIndicator />
          </ProgressTrack>
        </Progress>
        <Progress value={100}>
          <ProgressLabel>Backup</ProgressLabel>
          <ProgressValue />
          <ProgressTrack>
            <ProgressIndicator />
          </ProgressTrack>
        </Progress>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">sizes</h2>
        {sizes.map((size) => (
          <Progress key={size} size={size} value={55} aria-label={`Progress, ${size}`} />
        ))}
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">indeterminate</h2>
        <Progress value={null}>
          <ProgressLabel>Connecting to server</ProgressLabel>
          <ProgressTrack>
            <ProgressIndicator />
          </ProgressTrack>
        </Progress>
        <Progress value={null} size="sm" aria-label="Loading" />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">changing the value</h2>
        <Uploader />
      </div>
    </section>
  );
}

function Uploader() {
  const [uploaded, setUploaded] = useState(1);
  return (
    <div className="flex flex-col gap-4">
      <Progress value={uploaded} max={total} format={(count) => `${count} of ${total}`}>
        <ProgressLabel>Uploading photos</ProgressLabel>
        <ProgressValue />
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>
      <div className="flex items-center gap-3">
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
