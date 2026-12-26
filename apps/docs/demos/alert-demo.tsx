import { Alert, AlertDescription, AlertTitle } from "@roop/ui";
import { InfoIcon } from "lucide-react";

export default function AlertDemo() {
  return (
    <Alert role={undefined} className="max-w-md">
      <InfoIcon />
      <AlertTitle>Scheduled maintenance</AlertTitle>
      <AlertDescription>
        The dashboard will be read-only on Sunday morning. Follow the{" "}
        <a href="#status">status page</a> for updates.
      </AlertDescription>
    </Alert>
  );
}
