import { Tabs, TabsList, TabsPanel, TabsTab, Textarea } from "@roop/ui";

export default function TabsKeepMounted() {
  return (
    <Tabs defaultValue="write" className="w-full max-w-md">
      <TabsList aria-label="Comment">
        <TabsTab value="write">Write</TabsTab>
        <TabsTab value="guidelines">Guidelines</TabsTab>
      </TabsList>
      <TabsPanel value="write" keepMounted>
        <Textarea aria-label="Comment" placeholder="Write a comment" />
      </TabsPanel>
      <TabsPanel value="guidelines">Be kind, and stay on topic.</TabsPanel>
    </Tabs>
  );
}
