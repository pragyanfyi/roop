import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from "@roop/ui";

const members = [
  { name: "Maya Chen", initials: "MC", src: "/images/avatar-1.svg" },
  { name: "Sam Okafor", initials: "SO", src: "/images/avatar-2.svg" },
  { name: "Lena Novak", initials: "LN", src: "/images/avatar-3.svg" },
  { name: "Ravi Iyer", initials: "RI", src: "/images/avatar-4.svg" },
];

export default function AvatarGroupDemo() {
  return (
    <AvatarGroup aria-label="Project members">
      {members.map((member) => (
        <Avatar key={member.name}>
          <AvatarImage src={member.src} alt={member.name} />
          <AvatarFallback>{member.initials}</AvatarFallback>
        </Avatar>
      ))}
      <AvatarGroupCount aria-label="3 more">+3</AvatarGroupCount>
    </AvatarGroup>
  );
}
