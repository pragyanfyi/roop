import { Alert, AlertAction, AlertDescription, AlertTitle, Button } from "@roop/ui";
import { InfoIcon } from "lucide-react";

export default function AlertActionDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Alert role={undefined}>
        <InfoIcon />
        <AlertTitle>Update available</AlertTitle>
        <AlertDescription>Restart the app to finish installing version 2.4.</AlertDescription>
        <AlertAction>
          <Button size="sm">Restart</Button>
        </AlertAction>
      </Alert>
      <Alert role={undefined}>
        <AlertTitle>Grace invited you to a team</AlertTitle>
        <AlertDescription>You'll be able to edit every project in it.</AlertDescription>
        <AlertAction>
          <Button size="sm" variant="ghost">
            Decline
          </Button>
          <Button size="sm">Accept</Button>
        </AlertAction>
      </Alert>
    </div>
  );
}
