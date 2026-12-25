import { Tabs, TabsList, TabsPanel, TabsTab, TabsTabIcon } from "@roop/ui";
import { InboxIcon, SendIcon, StarIcon } from "lucide-react";

export default function TabsIcons() {
  return (
    <Tabs defaultValue="inbox" className="w-full max-w-md">
      <TabsList aria-label="Mail">
        <TabsTab value="inbox">
          <TabsTabIcon>
            <InboxIcon />
          </TabsTabIcon>
          Inbox
        </TabsTab>
        <TabsTab value="sent">
          <TabsTabIcon>
            <SendIcon />
          </TabsTabIcon>
          Sent
        </TabsTab>
        <TabsTab value="starred" aria-label="Starred">
          <TabsTabIcon>
            <StarIcon />
          </TabsTabIcon>
        </TabsTab>
      </TabsList>
      <TabsPanel value="inbox">3 unread conversations.</TabsPanel>
      <TabsPanel value="sent">Last sent yesterday.</TabsPanel>
      <TabsPanel value="starred">Nothing starred yet.</TabsPanel>
    </Tabs>
  );
}
