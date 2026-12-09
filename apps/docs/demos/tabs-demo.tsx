import { Tabs, TabsList, TabsPanel, TabsTab } from "@roop/ui";

export default function TabsDemo() {
  return (
    <Tabs defaultValue="account" className="w-full max-w-md">
      <TabsList aria-label="Settings">
        <TabsTab value="account">Account</TabsTab>
        <TabsTab value="password">Password</TabsTab>
        <TabsTab value="notifications">Notifications</TabsTab>
      </TabsList>
      <TabsPanel value="account">Manage your name, email and default workspace.</TabsPanel>
      <TabsPanel value="password">Choose a new password.</TabsPanel>
      <TabsPanel value="notifications">Pick which updates reach your inbox.</TabsPanel>
    </Tabs>
  );
}
