import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from "@roop/ui";

export default function ProgressLabelDemo() {
  return (
    <Progress value={60} className="max-w-xs">
      <ProgressLabel>Exporting video</ProgressLabel>
      <ProgressValue />
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </Progress>
  );
}
