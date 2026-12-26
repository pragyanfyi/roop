import { Avatar, AvatarFallback } from "@roop/ui";

export default function AvatarFallbackDemo() {
  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarFallback>
          <span aria-hidden="true">JR</span>
          <span className="sr-only">Jonah Reyes</span>
        </AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback />
      </Avatar>
    </div>
  );
}
