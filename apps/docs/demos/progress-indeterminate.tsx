import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from "@roop/ui";

export default function ProgressIndeterminate() {
  return (
    <Progress value={null} className="max-w-xs">
      <ProgressLabel>Connecting to server</ProgressLabel>
      <ProgressValue />
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </Progress>
  );
}
