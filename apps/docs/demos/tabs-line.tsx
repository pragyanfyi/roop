import { Tabs, TabsList, TabsPanel, TabsTab } from "@roop/ui";

export default function TabsLine() {
  return (
    <Tabs defaultValue="overview" className="w-full max-w-md">
      <TabsList aria-label="Project" variant="line">
        <TabsTab value="overview">Overview</TabsTab>
        <TabsTab value="activity">Activity</TabsTab>
        <TabsTab value="settings">Settings</TabsTab>
      </TabsList>
      <TabsPanel value="overview">A summary of the project.</TabsPanel>
      <TabsPanel value="activity">Recent changes, newest first.</TabsPanel>
      <TabsPanel value="settings">Name, visibility and members.</TabsPanel>
    </Tabs>
  );
}
