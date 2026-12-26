import { Calendar } from "@roop/ui";

export default function CalendarRange() {
  return (
    <Calendar
      aria-label="Trip dates"
      mode="range"
      months={2}
      defaultValue={["2026-10-27", "2026-11-05"]}
    />
  );
}
