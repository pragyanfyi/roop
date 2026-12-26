import { Avatar, AvatarFallback, AvatarImage } from "@roop/ui";

export default function AvatarName() {
  return (
    <div className="flex items-center gap-3">
      <Avatar size="lg">
        <AvatarImage src="/images/avatar-3.svg" alt="" />
        <AvatarFallback aria-hidden="true">LN</AvatarFallback>
      </Avatar>
      <div className="flex flex-col">
        <span className="text-sm font-medium">Lena Novak</span>
        <span className="text-sm text-muted-foreground">lena@acme.app</span>
      </div>
    </div>
  );
}
