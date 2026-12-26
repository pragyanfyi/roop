import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@roop/ui";

export default function EmptyAvatars() {
  return (
    <Empty bordered>
      <EmptyHeader>
        <EmptyMedia>
          <AvatarGroup size="lg" aria-label="Suggested people">
            <Avatar>
              <AvatarFallback>AL</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>GH</AvatarFallback>
            </Avatar>
            <AvatarGroupCount aria-label="4 more">+4</AvatarGroupCount>
          </AvatarGroup>
        </EmptyMedia>
        <EmptyTitle>No team members</EmptyTitle>
        <EmptyDescription>Invite your team to work on this project together.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">Invite people</Button>
      </EmptyContent>
    </Empty>
  );
}
