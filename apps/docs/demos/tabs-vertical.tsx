import { Tabs, TabsList, TabsPanel, TabsTab } from "@roop/ui";

export default function TabsVertical() {
  return (
    <Tabs defaultValue="general" orientation="vertical" className="w-full max-w-md">
      <TabsList aria-label="Preferences" className="w-36">
        <TabsTab value="general">General</TabsTab>
        <TabsTab value="appearance">Appearance</TabsTab>
        <TabsTab value="shortcuts">Shortcuts</TabsTab>
      </TabsList>
      <TabsPanel value="general">Language, region and start page.</TabsPanel>
      <TabsPanel value="appearance">Theme and density.</TabsPanel>
      <TabsPanel value="shortcuts">Keyboard shortcuts for common actions.</TabsPanel>
    </Tabs>
  );
}
