import { Tabs, TabsList, TabsPanel, TabsTab } from "@roop/ui";

export default function TabsManual() {
  return (
    <Tabs defaultValue="day" activation="manual" className="w-full max-w-md">
      <TabsList aria-label="Report">
        <TabsTab value="day">Day</TabsTab>
        <TabsTab value="week">Week</TabsTab>
        <TabsTab value="month">Month</TabsTab>
      </TabsList>
      <TabsPanel value="day">24 visits today.</TabsPanel>
      <TabsPanel value="week">180 visits this week.</TabsPanel>
      <TabsPanel value="month">760 visits this month.</TabsPanel>
    </Tabs>
  );
}
