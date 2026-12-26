import { Avatar, AvatarFallback, AvatarImage } from "@roop/ui";

export default function AvatarDemo() {
  return (
    <Avatar>
      <AvatarImage src="/images/avatar-1.svg" alt="Maya Chen" />
      <AvatarFallback>MC</AvatarFallback>
    </Avatar>
  );
}
