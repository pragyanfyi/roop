import { Button, Separator } from "@roop/ui";

export default function SeparatorDecorative() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Button variant="outline">Continue with SSO</Button>
      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <Separator decorative className="flex-1" />
        or
        <Separator decorative className="flex-1" />
      </div>
      <Button>Continue with email</Button>
    </div>
  );
}
