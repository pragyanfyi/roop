import { Alert, AlertDescription, AlertTitle } from "@roop/ui";
import { CircleAlertIcon } from "lucide-react";

export default function AlertRich() {
  return (
    <Alert role={undefined} variant="destructive" className="max-w-md">
      <CircleAlertIcon />
      <AlertTitle>We couldn't verify your address</AlertTitle>
      <AlertDescription>
        Check these and try again:
        <ul className="list-disc ps-4">
          <li>The postal code matches the city</li>
          <li>The street number is included</li>
        </ul>
      </AlertDescription>
    </Alert>
  );
}
