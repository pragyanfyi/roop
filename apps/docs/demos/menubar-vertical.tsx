import { Menu, Menubar, MenubarTrigger, MenuContent, MenuItem, MenuSeparator } from "@roop/ui";

const mailboxes = ["Inbox", "Drafts", "Archive"];

export default function MenubarVertical() {
  return (
    <Menubar aria-label="Mailboxes" orientation="vertical" className="w-40">
      {mailboxes.map((mailbox) => (
        <Menu key={mailbox}>
          <MenubarTrigger>{mailbox}</MenubarTrigger>
          <MenuContent className="w-48">
            <MenuItem value="open">Open {mailbox}</MenuItem>
            <MenuItem value="read">Mark all as read</MenuItem>
            <MenuSeparator />
            <MenuItem value="empty" destructive>
              Empty {mailbox}
            </MenuItem>
          </MenuContent>
        </Menu>
      ))}
    </Menubar>
  );
}
